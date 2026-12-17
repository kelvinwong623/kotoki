import { getState, subscribe, updateProfile, mergeRemoteState } from "./state.js";

const FIREBASE_CDN_VERSION = "11.6.0";
const FIREBASE_APP_CDN = `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}/firebase-app.js`;
const FIREBASE_AUTH_CDN = `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}/firebase-auth.js`;
const FIREBASE_FIRESTORE_CDN = `https://www.gstatic.com/firebasejs/${FIREBASE_CDN_VERSION}/firebase-firestore.js`;
const AUTO_SYNC_DEBOUNCE_MS = 2500;

const statusListeners = new Set();

let firebaseMods = null;
let firebaseApp = null;
let firebaseAuth = null;
let firebaseDb = null;
let firebaseUser = null;
let initializedConfigKey = "";
let authUnsubscribe = null;
let stateUnsubscribe = null;
let initPromise = null;
let activeSyncPromise = null;
let debounceTimerId = null;

let lanAvailable = false;
let syncing = false;
let syncError = null;
let isApplyingSync = false;
let suppressAuthListenerSync = false;
let lastSyncedUpdatedAt = 0;

function normalizeEmail(email) {
  const clean = String(email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    throw new Error("Please enter a valid email address.");
  }
  return clean;
}

function getConfigKey(cfg) {
  if (!isFirebaseConfigured(cfg)) return "";
  return JSON.stringify({
    apiKey: cfg.apiKey.trim(),
    authDomain: cfg.authDomain.trim(),
    projectId: cfg.projectId.trim(),
    appId: cfg.appId.trim(),
  });
}

function isStandaloneIOS() {
  if (typeof navigator === "undefined" || typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  const isAppleTouch = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (!isAppleTouch) return false;
  const standaloneDisplay =
    typeof window.matchMedia === "function" && window.matchMedia("(display-mode: standalone)").matches;
  return navigator.standalone === true || Boolean(standaloneDisplay);
}

function emitStatus() {
  const snapshot = getSyncRuntimeStatus();
  for (const listener of statusListeners) {
    try {
      listener(snapshot);
    } catch (_) {
      // Isolate listener errors
    }
  }
}

function withSyncGuard(fn) {
  isApplyingSync = true;
  try {
    return fn();
  } finally {
    isApplyingSync = false;
  }
}

export function isFirebaseConfigured(cfg) {
  const target = cfg === undefined ? getState().settings?.firebaseConfig : cfg;
  if (!target || typeof target !== "object") return false;
  return ["apiKey", "authDomain", "projectId", "appId"].every(
    (key) => typeof target[key] === "string" && target[key].trim().length > 0
  );
}

export function getSyncRuntimeStatus() {
  const profile = getState().profile || {};
  const mode =
    profile.syncMode === "firebase" || profile.syncMode === "lan" ? profile.syncMode : "local";

  const activeUid = firebaseUser?.uid || profile.uid || "";
  const activeEmail = firebaseUser?.email || profile.email || "";
  const activeDisplayName = firebaseUser?.displayName || profile.displayName || "";
  const activePhotoURL = firebaseUser?.photoURL || profile.photoURL || "";

  let connected = false;
  if (mode === "firebase") {
    connected = firebaseAuth ? Boolean(firebaseUser?.uid) : Boolean(activeUid);
  } else if (mode === "lan") {
    connected = Boolean(profile.email && profile.email.includes("@"));
  }

  return {
    mode,
    connected,
    email: activeEmail,
    displayName: activeDisplayName,
    uid: activeUid,
    photoURL: activePhotoURL,
    lastSyncedAt: profile.lastSyncedAt ?? null,
    syncing,
    error: syncError,
    lanAvailable,
  };
}

async function ensureFirebaseModules() {
  if (firebaseMods) return firebaseMods;
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("Offline: Firebase SDK cannot be loaded right now.");
  }

  let timeoutId = null;
  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error("Timed out loading Firebase SDK."));
    }, 10000);
  });

  try {
    const [appMod, authMod, firestoreMod] = await Promise.race([
      Promise.all([
        import(FIREBASE_APP_CDN),
        import(FIREBASE_AUTH_CDN),
        import(FIREBASE_FIRESTORE_CDN),
      ]),
      timeoutPromise,
    ]);
    firebaseMods = { appMod, authMod, firestoreMod };
    return firebaseMods;
  } finally {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  }
}

async function pushStateToFirestore(user) {
  const { firestoreMod } = await ensureFirebaseModules();
  const now = Date.now();
  withSyncGuard(() => updateProfile({ lastSyncedAt: now }, { bumpUpdatedAt: false }));
  const mergedState = getState();
  const userRef = firestoreMod.doc(firebaseDb, "users", user.uid);
  await firestoreMod.setDoc(
    userRef,
    {
      uid: user.uid,
      email: user.email || mergedState.profile?.email || "",
      updatedAt: now,
      state: mergedState,
    },
    { merge: true }
  );
  lastSyncedUpdatedAt = mergedState.profile?.updatedAt || 0;
  return mergedState;
}

async function syncUserWithFirestore(user) {
  const { firestoreMod } = await ensureFirebaseModules();
  const userRef = firestoreMod.doc(firebaseDb, "users", user.uid);
  const snap = await firestoreMod.getDoc(userRef);
  if (snap.exists()) {
    const data = snap.data();
    if (data && data.state && typeof data.state === "object") {
      withSyncGuard(() => mergeRemoteState(data.state));
    }
  }
  return pushStateToFirestore(user);
}

async function setupFirebaseRuntime() {
  const cfg = getState().settings?.firebaseConfig;
  if (!isFirebaseConfigured(cfg)) {
    return false;
  }

  const nextConfigKey = getConfigKey(cfg);
  if (firebaseApp && firebaseAuth && firebaseDb && initializedConfigKey === nextConfigKey) {
    return true;
  }

  const { appMod, authMod, firestoreMod } = await ensureFirebaseModules();
  const existingApps = appMod.getApps();
  if (existingApps.length === 0) {
    firebaseApp = appMod.initializeApp(cfg);
  } else if (initializedConfigKey === nextConfigKey || !initializedConfigKey) {
    firebaseApp = appMod.getApp();
  } else {
    const appName = `kotopad-${cfg.projectId.trim()}`;
    firebaseApp =
      existingApps.find((app) => app.name === appName) || appMod.initializeApp(cfg, appName);
  }

  initializedConfigKey = nextConfigKey;
  firebaseAuth = authMod.getAuth(firebaseApp);
  firebaseDb = firestoreMod.getFirestore(firebaseApp);

  if (authUnsubscribe) {
    try {
      authUnsubscribe();
    } catch (_) {
      // Ignore unsubscribe errors
    }
    authUnsubscribe = null;
  }

  let redirectUser = null;
  try {
    const redirectResult = await authMod.getRedirectResult(firebaseAuth);
    if (redirectResult?.user) {
      redirectUser = redirectResult.user;
    }
  } catch (err) {
    syncError = err?.message || "Google redirect sign-in failed.";
  }

  if (redirectUser) {
    firebaseUser = redirectUser;
    suppressAuthListenerSync = true;
    try {
      withSyncGuard(() =>
        updateProfile(
          {
            syncMode: "firebase",
            uid: redirectUser.uid,
            email: redirectUser.email || "",
            displayName: redirectUser.displayName || "",
            photoURL: redirectUser.photoURL || "",
          },
          { bumpUpdatedAt: false }
        )
      );
      await syncCloudNow();
    } finally {
      suppressAuthListenerSync = false;
    }
  }

  authUnsubscribe = authMod.onAuthStateChanged(firebaseAuth, (user) => {
    firebaseUser = user || null;
    if (user && getState().profile?.syncMode === "firebase" && !suppressAuthListenerSync) {
      withSyncGuard(() =>
        updateProfile(
          {
            uid: user.uid,
            email: user.email || getState().profile?.email || "",
            displayName: user.displayName || getState().profile?.displayName || "",
            photoURL: user.photoURL || getState().profile?.photoURL || "",
          },
          { bumpUpdatedAt: false }
        )
      );
      syncCloudNow().catch(() => {});
    }
    emitStatus();
  });

  emitStatus();
  return true;
}

export async function checkLanApiAvailable() {
  let available = false;
  let controller = null;
  let timeoutId = null;
  try {
    if (typeof fetch === "function") {
      const fetchOpts = { method: "GET", cache: "no-store" };
      if (typeof AbortController === "function") {
        controller = new AbortController();
        fetchOpts.signal = controller.signal;
        timeoutId = setTimeout(() => controller.abort(), 3000);
      }
      const res = await fetch("/api/health", fetchOpts);
      if (res.ok) {
        const data = await res.json();
        available = Boolean(data?.ok && data?.lanSync);
      }
    }
  } catch (_) {
    available = false;
  } finally {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  }

  if (lanAvailable !== available) {
    lanAvailable = available;
    emitStatus();
  } else {
    lanAvailable = available;
  }
  return available;
}

export async function initCloudSync(onStatusChange) {
  if (typeof onStatusChange === "function") {
    statusListeners.add(onStatusChange);
  }

  if (initPromise) {
    await initPromise;
    emitStatus();
    return getSyncRuntimeStatus();
  }

  initPromise = (async () => {
    await checkLanApiAvailable();
    const cfg = getState().settings?.firebaseConfig;
    if (isFirebaseConfigured(cfg)) {
      try {
        await setupFirebaseRuntime();
      } catch (err) {
        if (getState().profile?.syncMode === "firebase") {
          syncError = err?.message || "Cloud sync unavailable offline.";
        }
      }
    }
    emitStatus();
  })();

  try {
    await initPromise;
  } finally {
    initPromise = null;
  }
  return getSyncRuntimeStatus();
}

export async function signInWithGoogle() {
  const cfg = getState().settings?.firebaseConfig;
  if (!isFirebaseConfigured(cfg)) {
    syncError = "Firebase configuration is incomplete.";
    emitStatus();
    throw new Error(syncError);
  }

  syncError = null;
  syncing = true;
  emitStatus();

  try {
    await setupFirebaseRuntime();
    const { authMod } = await ensureFirebaseModules();
    const provider = new authMod.GoogleAuthProvider();

    if (isStandaloneIOS()) {
      await authMod.signInWithRedirect(firebaseAuth, provider);
      return getSyncRuntimeStatus();
    }

    let credential;
    suppressAuthListenerSync = true;
    try {
      credential = await authMod.signInWithPopup(firebaseAuth, provider);
    } catch (popupErr) {
      if (
        popupErr?.code === "auth/popup-blocked" ||
        popupErr?.code === "auth/operation-not-supported-in-this-environment"
      ) {
        await authMod.signInWithRedirect(firebaseAuth, provider);
        return getSyncRuntimeStatus();
      }
      throw popupErr;
    }

    const user = credential?.user;
    if (!user) {
      throw new Error("Google sign-in did not return a user account.");
    }

    firebaseUser = user;
    withSyncGuard(() =>
      updateProfile(
        {
          syncMode: "firebase",
          uid: user.uid,
          email: user.email || "",
          displayName: user.displayName || "",
          photoURL: user.photoURL || "",
        },
        { bumpUpdatedAt: false }
      )
    );

    await syncUserWithFirestore(user);
    return getSyncRuntimeStatus();
  } catch (err) {
    syncError = err?.message || "Google sign-in failed.";
    throw err;
  } finally {
    suppressAuthListenerSync = false;
    syncing = false;
    emitStatus();
  }
}

export async function signOutGoogle() {
  syncError = null;
  try {
    if (firebaseAuth && firebaseMods?.authMod?.signOut) {
      await firebaseMods.authMod.signOut(firebaseAuth);
    }
  } catch (err) {
    syncError = err?.message || "Failed to sign out cleanly.";
  } finally {
    firebaseUser = null;
    withSyncGuard(() =>
      updateProfile(
        {
          syncMode: "local",
          uid: "",
          photoURL: "",
        },
        { bumpUpdatedAt: false }
      )
    );
    emitStatus();
  }
  return getSyncRuntimeStatus();
}

export async function syncCloudNow() {
  if (activeSyncPromise) {
    return activeSyncPromise;
  }

  activeSyncPromise = (async () => {
    const cfg = getState().settings?.firebaseConfig;
    if (!isFirebaseConfigured(cfg)) {
      throw new Error("Firebase configuration is incomplete.");
    }

    syncError = null;
    syncing = true;
    emitStatus();

    try {
      await setupFirebaseRuntime();
      const user = firebaseUser || firebaseAuth?.currentUser;
      if (!user?.uid) {
        throw new Error("Sign in with Google before syncing to Cloud.");
      }
      firebaseUser = user;
      await syncUserWithFirestore(user);
      return getSyncRuntimeStatus();
    } catch (err) {
      syncError = err?.message || "Cloud sync failed.";
      throw err;
    } finally {
      syncing = false;
      activeSyncPromise = null;
      emitStatus();
    }
  })();

  return activeSyncPromise;
}

async function fetchLanProfile(cleanEmail) {
  const res = await fetch(`/api/profile?key=${encodeURIComponent(cleanEmail)}`, {
    method: "GET",
    cache: "no-store",
  });
  if (!res.ok) {
    const errPayload = await res.json().catch(() => ({}));
    throw new Error(errPayload.error || `LAN profile fetch failed (${res.status}).`);
  }
  lanAvailable = true;
  return res.json();
}

async function pushLanProfile(cleanEmail) {
  const now = Date.now();
  withSyncGuard(() => updateProfile({ lastSyncedAt: now }, { bumpUpdatedAt: false }));
  const stateToPush = getState();

  const res = await fetch(`/api/profile?key=${encodeURIComponent(cleanEmail)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify({
      key: cleanEmail,
      updatedAt: now,
      state: stateToPush,
    }),
  });
  if (!res.ok) {
    const errPayload = await res.json().catch(() => ({}));
    throw new Error(errPayload.error || `LAN profile save failed (${res.status}).`);
  }
  lanAvailable = true;
  lastSyncedUpdatedAt = stateToPush.profile?.updatedAt || 0;
  return res.json();
}

export async function connectLanProfile(email, displayName = "") {
  const cleanEmail = normalizeEmail(email);
  const cleanName = String(displayName ?? "").trim();

  syncError = null;
  syncing = true;
  emitStatus();

  try {
    const remotePayload = await fetchLanProfile(cleanEmail);
    withSyncGuard(() => {
      if (remotePayload?.found && remotePayload.state && typeof remotePayload.state === "object") {
        mergeRemoteState(remotePayload.state);
      }
      const current = getState().profile || {};
      updateProfile(
        {
          syncMode: "lan",
          email: cleanEmail,
          displayName: cleanName || current.displayName || cleanEmail.split("@")[0],
        },
        { bumpUpdatedAt: false }
      );
    });

    await pushLanProfile(cleanEmail);
    return getSyncRuntimeStatus();
  } catch (err) {
    syncError = err?.message || "Failed to connect LAN profile.";
    throw err;
  } finally {
    syncing = false;
    emitStatus();
  }
}

export function disconnectLanProfile() {
  syncError = null;
  withSyncGuard(() =>
    updateProfile(
      {
        syncMode: "local",
      },
      { bumpUpdatedAt: false }
    )
  );
  emitStatus();
  return getSyncRuntimeStatus();
}

export async function syncLanNow() {
  if (activeSyncPromise) {
    return activeSyncPromise;
  }

  activeSyncPromise = (async () => {
    const profile = getState().profile || {};
    const cleanEmail = normalizeEmail(profile.email);

    syncError = null;
    syncing = true;
    emitStatus();

    try {
      const remotePayload = await fetchLanProfile(cleanEmail);
      if (remotePayload?.found && remotePayload.state && typeof remotePayload.state === "object") {
        withSyncGuard(() => mergeRemoteState(remotePayload.state));
      }
      await pushLanProfile(cleanEmail);
      return getSyncRuntimeStatus();
    } catch (err) {
      syncError = err?.message || "LAN sync failed.";
      throw err;
    } finally {
      syncing = false;
      activeSyncPromise = null;
      emitStatus();
    }
  })();

  return activeSyncPromise;
}

function scheduleDebouncedSync(nextState) {
  if (isApplyingSync || syncing) return;

  const mode = nextState?.profile?.syncMode;
  if (mode !== "firebase" && mode !== "lan") return;

  const nextUpdatedAt = Number(nextState?.profile?.updatedAt) || 0;
  if (nextUpdatedAt <= lastSyncedUpdatedAt) return;

  if (debounceTimerId !== null) {
    clearTimeout(debounceTimerId);
  }

  debounceTimerId = setTimeout(() => {
    debounceTimerId = null;
    const latest = getState();
    const latestMode = latest.profile?.syncMode;
    if (latestMode === "firebase") {
      if (firebaseUser || firebaseAuth?.currentUser) {
        syncCloudNow().catch(() => {});
      }
    } else if (latestMode === "lan" && latest.profile?.email) {
      syncLanNow().catch(() => {});
    }
  }, AUTO_SYNC_DEBOUNCE_MS);
}

export function startAutoSync(onStatusChange) {
  if (stateUnsubscribe) {
    stateUnsubscribe();
    stateUnsubscribe = null;
  }

  lastSyncedUpdatedAt = Number(getState().profile?.updatedAt) || 0;

  stateUnsubscribe = subscribe((nextState) => {
    const cfg = nextState?.settings?.firebaseConfig;
    const nextConfigKey = getConfigKey(cfg);
    if (nextConfigKey && nextConfigKey !== initializedConfigKey) {
      setupFirebaseRuntime().catch(() => {});
    }
    scheduleDebouncedSync(nextState);
  });

  return initCloudSync(onStatusChange);
}
