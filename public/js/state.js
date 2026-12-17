const STORAGE_KEY = "kotoki_state_v1";
const LEGACY_STORAGE_KEY = "kotopad_state_v1";
const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;
const VALID_SYNC_MODES = new Set(["local", "firebase", "lan"]);

function getLocalDateStr(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateDayIndex(dateStr) {
  if (typeof dateStr !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  return Math.floor(Date.UTC(y, m - 1, d) / DAY_MS);
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function toNonNegativeNumber(value, fallback = 0) {
  if (typeof value === "boolean" || value === null || value === undefined || value === "") {
    return fallback;
  }
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? num : fallback;
}

function cloneData(value) {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
}

function createDefaultFirebaseConfig() {
  return {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: "",
  };
}

function createDefaultSettings() {
  return {
    showFurigana: true,
    showRomaji: true,
    theme: "light",
    autoSpeak: false,
    apiProvider: "gemini",
    apiKey: "",
    apiModel: "gemini-2.5-flash",
    firebaseConfig: createDefaultFirebaseConfig(),
  };
}

function createDefaultStats() {
  return {
    xp: 0,
    streak: 1,
    lastStudyDate: getLocalDateStr(),
    bestSpeedScore: 0,
    quizzesCompleted: 0,
    reviewsCompleted: 0,
  };
}

function createDefaultProfile() {
  return {
    displayName: "",
    email: "",
    photoURL: "",
    uid: "",
    syncMode: "local",
    updatedAt: 0,
    lastSyncedAt: null,
  };
}

function createDefaultState() {
  return {
    settings: createDefaultSettings(),
    stats: createDefaultStats(),
    lessons: {},
    srs: {},
    customCards: [],
    lessonNotes: {},
    profile: createDefaultProfile(),
  };
}

function normalizeFirebaseConfig(rawConfig) {
  const defaults = createDefaultFirebaseConfig();
  if (!isPlainObject(rawConfig)) return defaults;
  return {
    apiKey: typeof rawConfig.apiKey === "string" ? rawConfig.apiKey.trim() : "",
    authDomain: typeof rawConfig.authDomain === "string" ? rawConfig.authDomain.trim() : "",
    projectId: typeof rawConfig.projectId === "string" ? rawConfig.projectId.trim() : "",
    appId: typeof rawConfig.appId === "string" ? rawConfig.appId.trim() : "",
  };
}

function normalizeProfile(rawProfile) {
  const defaults = createDefaultProfile();
  if (!isPlainObject(rawProfile)) return defaults;
  const syncModeRaw = typeof rawProfile.syncMode === "string" ? rawProfile.syncMode.trim() : "local";
  const lastSyncedNum = toNonNegativeNumber(rawProfile.lastSyncedAt, 0);
  return {
    displayName: typeof rawProfile.displayName === "string" ? rawProfile.displayName : "",
    email: typeof rawProfile.email === "string" ? rawProfile.email : "",
    photoURL: typeof rawProfile.photoURL === "string" ? rawProfile.photoURL : "",
    uid: typeof rawProfile.uid === "string" ? rawProfile.uid : "",
    syncMode: VALID_SYNC_MODES.has(syncModeRaw) ? syncModeRaw : "local",
    updatedAt: toNonNegativeNumber(rawProfile.updatedAt, 0),
    lastSyncedAt: lastSyncedNum > 0 ? lastSyncedNum : null,
  };
}

function normalizeCustomCard(card) {
  const now = Date.now();
  return {
    id:
      typeof card?.id === "string" && card.id.trim()
        ? card.id.trim()
        : `custom-${now}-${Math.random().toString(36).slice(2, 7)}`,
    jp: String(card?.jp ?? "").trim(),
    reading: String(card?.reading ?? "").trim(),
    romaji: String(card?.romaji ?? "").trim(),
    en: String(card?.en ?? "").trim(),
    lesson: String(card?.lesson ?? "Custom").trim() || "Custom",
    notes: String(card?.notes ?? "").trim(),
    createdAt: Number.isFinite(Number(card?.createdAt)) ? Number(card.createdAt) : now,
  };
}

function normalizeState(raw) {
  const defaults = createDefaultState();
  if (!isPlainObject(raw)) return defaults;

  const rawSettings = isPlainObject(raw.settings) ? raw.settings : {};
  const settings = {
    ...defaults.settings,
    ...rawSettings,
  };
  settings.showFurigana = Boolean(settings.showFurigana);
  settings.showRomaji = Boolean(settings.showRomaji);
  settings.autoSpeak = Boolean(settings.autoSpeak);
  settings.theme = settings.theme === "dark" ? "dark" : "light";
  settings.apiProvider =
    typeof settings.apiProvider === "string" && settings.apiProvider ? settings.apiProvider : "gemini";
  settings.apiKey = typeof settings.apiKey === "string" ? settings.apiKey : "";
  settings.apiModel =
    typeof settings.apiModel === "string" && settings.apiModel ? settings.apiModel : "gemini-2.5-flash";
  settings.firebaseConfig = normalizeFirebaseConfig(rawSettings.firebaseConfig);

  const rawStats = isPlainObject(raw.stats) ? raw.stats : {};
  const stats = {
    xp: Math.max(0, Number(rawStats.xp) || 0),
    streak: Math.max(1, Number(rawStats.streak) || 1),
    lastStudyDate:
      parseDateDayIndex(rawStats.lastStudyDate) !== null
        ? rawStats.lastStudyDate
        : defaults.stats.lastStudyDate,
    bestSpeedScore: Math.max(0, Number(rawStats.bestSpeedScore) || 0),
    quizzesCompleted: Math.max(0, Number(rawStats.quizzesCompleted) || 0),
    reviewsCompleted: Math.max(0, Number(rawStats.reviewsCompleted) || 0),
  };

  const lessons = {};
  if (isPlainObject(raw.lessons)) {
    for (const [lessonId, entry] of Object.entries(raw.lessons)) {
      if (!isPlainObject(entry)) continue;
      const score = entry.quizBestScore;
      lessons[lessonId] = {
        grammarRead: Boolean(entry.grammarRead),
        quizBestScore: typeof score === "number" && Number.isFinite(score) ? score : null,
        completed: Boolean(entry.completed),
      };
    }
  }

  const srs = {};
  if (isPlainObject(raw.srs)) {
    for (const [cardId, card] of Object.entries(raw.srs)) {
      if (!isPlainObject(card)) continue;
      srs[cardId] = {
        reps: Math.max(0, Math.floor(Number(card.reps) || 0)),
        interval: Math.max(0, Number(card.interval) || 0),
        ease: Math.max(1.3, Number(card.ease) || 2.5),
        due: Number.isFinite(Number(card.due)) ? Number(card.due) : 0,
        lapses: Math.max(0, Math.floor(Number(card.lapses) || 0)),
        lastReviewed: Number.isFinite(Number(card.lastReviewed)) ? Number(card.lastReviewed) : 0,
      };
    }
  }

  const customCards = Array.isArray(raw.customCards)
    ? raw.customCards.filter((c) => isPlainObject(c)).map(normalizeCustomCard)
    : [];

  const lessonNotes = {};
  if (isPlainObject(raw.lessonNotes)) {
    for (const [lessonId, text] of Object.entries(raw.lessonNotes)) {
      if (typeof text === "string") {
        lessonNotes[lessonId] = text;
      }
    }
  }

  const profile = normalizeProfile(raw.profile);

  return {
    settings,
    stats,
    lessons,
    srs,
    customCards,
    lessonNotes,
    profile,
  };
}

function readFromStorage() {
  try {
    if (typeof localStorage === "undefined") {
      return createDefaultState();
    }
    const primaryRaw = localStorage.getItem(STORAGE_KEY);
    const raw = primaryRaw && primaryRaw.trim() ? primaryRaw : localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return createDefaultState();
    return normalizeState(JSON.parse(raw));
  } catch (_) {
    return createDefaultState();
  }
}

function writeToStorage(nextState) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    }
  } catch (_) {
    // Ignore quota or restricted storage errors gracefully
  }
}

let state = readFromStorage();
const listeners = new Set();

function notify() {
  const snapshot = cloneData(state);
  for (const listener of listeners) {
    try {
      listener(snapshot);
    } catch (_) {
      // Protect other subscribers if one throws
    }
  }
}

function persistAndNotify({ bumpUpdatedAt = true } = {}) {
  if (!isPlainObject(state.profile)) {
    state.profile = createDefaultProfile();
  }
  if (bumpUpdatedAt) {
    state.profile.updatedAt = Date.now();
  }
  writeToStorage(state);
  notify();
}

function touchStudyDate() {
  const today = getLocalDateStr();
  const prevDate = state.stats.lastStudyDate;
  if (prevDate === today) {
    state.stats.streak = Math.max(1, state.stats.streak || 1);
    return;
  }
  const todayIdx = parseDateDayIndex(today);
  const prevIdx = parseDateDayIndex(prevDate);
  if (prevIdx !== null && todayIdx !== null && todayIdx - prevIdx === 1) {
    state.stats.streak = Math.max(1, (state.stats.streak || 1) + 1);
  } else {
    state.stats.streak = 1;
  }
  state.stats.lastStudyDate = today;
}

export function getState() {
  return cloneData(state);
}

export function subscribe(fn) {
  if (typeof fn !== "function") {
    return () => {};
  }
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function updateSettings(patch) {
  if (!isPlainObject(patch)) return cloneData(state.settings);
  const nextSettings = {
    ...state.settings,
    ...patch,
  };
  if (isPlainObject(patch.firebaseConfig)) {
    nextSettings.firebaseConfig = {
      ...normalizeFirebaseConfig(state.settings.firebaseConfig),
      ...patch.firebaseConfig,
    };
  }
  state = normalizeState({
    ...state,
    settings: nextSettings,
  });
  persistAndNotify();
  return cloneData(state.settings);
}

export function updateProfile(patch, { bumpUpdatedAt = true } = {}) {
  if (!isPlainObject(patch)) return cloneData(state.profile);
  const hasExplicitUpdatedAt =
    typeof patch.updatedAt === "number" && Number.isFinite(patch.updatedAt) && patch.updatedAt >= 0;
  state = normalizeState({
    ...state,
    profile: {
      ...state.profile,
      ...patch,
    },
  });
  persistAndNotify({ bumpUpdatedAt: bumpUpdatedAt && !hasExplicitUpdatedAt });
  return cloneData(state.profile);
}

function pickLatestDateStr(localDateStr, remoteDateStr) {
  const localIdx = parseDateDayIndex(localDateStr);
  const remoteIdx = parseDateDayIndex(remoteDateStr);
  if (localIdx !== null && remoteIdx !== null) {
    return remoteIdx > localIdx ? remoteDateStr : localDateStr;
  }
  if (remoteIdx !== null) return remoteDateStr;
  if (localIdx !== null) return localDateStr;
  return getLocalDateStr();
}

export function mergeRemoteState(remoteState) {
  if (!isPlainObject(remoteState)) {
    return getState();
  }

  const local = normalizeState(state);
  const remote = normalizeState(remoteState);
  const localUpdatedAt = local.profile.updatedAt || 0;
  const remoteUpdatedAt = remote.profile.updatedAt || 0;

  const rawRemoteDate = isPlainObject(remoteState.stats) ? remoteState.stats.lastStudyDate : null;
  const mergedStats = {
    xp: Math.max(local.stats.xp, remote.stats.xp),
    streak: Math.max(local.stats.streak, remote.stats.streak),
    lastStudyDate: pickLatestDateStr(local.stats.lastStudyDate, rawRemoteDate),
    bestSpeedScore: Math.max(local.stats.bestSpeedScore, remote.stats.bestSpeedScore),
    quizzesCompleted: Math.max(local.stats.quizzesCompleted, remote.stats.quizzesCompleted),
    reviewsCompleted: Math.max(local.stats.reviewsCompleted, remote.stats.reviewsCompleted),
  };

  const mergedLessons = {};
  const lessonIds = new Set([...Object.keys(local.lessons), ...Object.keys(remote.lessons)]);
  for (const id of lessonIds) {
    const lEntry = local.lessons[id];
    const rEntry = remote.lessons[id];
    const lScore = typeof lEntry?.quizBestScore === "number" && Number.isFinite(lEntry.quizBestScore)
      ? lEntry.quizBestScore
      : null;
    const rScore = typeof rEntry?.quizBestScore === "number" && Number.isFinite(rEntry.quizBestScore)
      ? rEntry.quizBestScore
      : null;
    let quizBestScore = null;
    if (lScore !== null && rScore !== null) {
      quizBestScore = Math.max(lScore, rScore);
    } else if (lScore !== null) {
      quizBestScore = lScore;
    } else if (rScore !== null) {
      quizBestScore = rScore;
    }
    mergedLessons[id] = {
      grammarRead: Boolean(lEntry?.grammarRead) || Boolean(rEntry?.grammarRead),
      quizBestScore,
      completed: Boolean(lEntry?.completed) || Boolean(rEntry?.completed),
    };
  }

  const mergedSrs = {};
  const srsIds = new Set([...Object.keys(local.srs), ...Object.keys(remote.srs)]);
  for (const cardId of srsIds) {
    const lCard = local.srs[cardId];
    const rCard = remote.srs[cardId];
    if (!lCard) {
      mergedSrs[cardId] = cloneData(rCard);
    } else if (!rCard) {
      mergedSrs[cardId] = cloneData(lCard);
    } else {
      const lReviewed = Number(lCard.lastReviewed) || 0;
      const rReviewed = Number(rCard.lastReviewed) || 0;
      if (rReviewed > lReviewed) {
        mergedSrs[cardId] = cloneData(rCard);
      } else if (lReviewed > rReviewed) {
        mergedSrs[cardId] = cloneData(lCard);
      } else {
        const lReps = Number(lCard.reps) || 0;
        const rReps = Number(rCard.reps) || 0;
        mergedSrs[cardId] = cloneData(rReps > lReps ? rCard : lCard);
      }
    }
  }

  const cardsById = new Map();
  const cardOrder = [];
  for (const card of local.customCards) {
    if (!cardsById.has(card.id)) {
      cardOrder.push(card.id);
    }
    cardsById.set(card.id, cloneData(card));
  }
  for (const card of remote.customCards) {
    if (!cardsById.has(card.id)) {
      cardOrder.push(card.id);
      cardsById.set(card.id, cloneData(card));
      continue;
    }
    const existing = cardsById.get(card.id);
    const localTs = Number(existing?.createdAt) || 0;
    const remoteTs = Number(card?.createdAt) || 0;
    if (remoteTs > localTs || (remoteTs === localTs && remoteUpdatedAt > localUpdatedAt)) {
      cardsById.set(card.id, cloneData(card));
    }
  }
  const mergedCustomCards = cardOrder.map((id) => cardsById.get(id)).filter(Boolean);

  const mergedNotes = {};
  const noteIds = new Set([...Object.keys(local.lessonNotes), ...Object.keys(remote.lessonNotes)]);
  for (const lessonId of noteIds) {
    const lNote = typeof local.lessonNotes[lessonId] === "string" ? local.lessonNotes[lessonId] : "";
    const rNote = typeof remote.lessonNotes[lessonId] === "string" ? remote.lessonNotes[lessonId] : "";
    const hasLocal = lNote.trim().length > 0;
    const hasRemote = rNote.trim().length > 0;
    if (!hasLocal && !hasRemote) continue;
    if (!hasLocal && hasRemote) {
      mergedNotes[lessonId] = rNote;
    } else if (hasLocal && !hasRemote) {
      mergedNotes[lessonId] = lNote;
    } else {
      mergedNotes[lessonId] = remoteUpdatedAt > localUpdatedAt ? rNote : lNote;
    }
  }

  const localFb = normalizeFirebaseConfig(local.settings.firebaseConfig);
  const remoteFb = normalizeFirebaseConfig(remote.settings.firebaseConfig);
  const mergedFirebaseConfig = {
    apiKey: localFb.apiKey || remoteFb.apiKey || "",
    authDomain: localFb.authDomain || remoteFb.authDomain || "",
    projectId: localFb.projectId || remoteFb.projectId || "",
    appId: localFb.appId || remoteFb.appId || "",
  };

  const mergedSettings = {
    ...local.settings,
    firebaseConfig: mergedFirebaseConfig,
  };

  const mergedProfile = {
    displayName: local.profile.displayName || remote.profile.displayName || "",
    email: local.profile.email || remote.profile.email || "",
    photoURL: local.profile.photoURL || remote.profile.photoURL || "",
    uid: local.profile.uid || remote.profile.uid || "",
    syncMode: local.profile.syncMode,
    updatedAt: Math.max(localUpdatedAt, remoteUpdatedAt),
    lastSyncedAt: Date.now(),
  };

  state = normalizeState({
    settings: mergedSettings,
    stats: mergedStats,
    lessons: mergedLessons,
    srs: mergedSrs,
    customCards: mergedCustomCards,
    lessonNotes: mergedNotes,
    profile: mergedProfile,
  });

  persistAndNotify({ bumpUpdatedAt: false });
  return getState();
}

function detectScriptCategory(item, fallbackKey = "") {
  const candidates = [item?.script, item?.category, item?.type, item?.course, item?.id, fallbackKey];
  for (const val of candidates) {
    if (typeof val !== "string") continue;
    const lower = val.toLowerCase();
    if (lower.includes("hiragana")) return "hiragana";
    if (lower.includes("katakana")) return "katakana";
    if (lower.includes("kanji")) return "kanji";
  }
  return null;
}

function extractNestedScriptItems(entry) {
  if (!isPlainObject(entry)) return [];
  for (const key of ["subLessons", "lessons", "units", "modules", "items"]) {
    if (Array.isArray(entry[key])) {
      return entry[key];
    }
  }
  return [];
}

function isEntryCompleted(lessonMap, id, subItems = null) {
  if (id !== undefined && id !== null && Boolean(lessonMap[String(id)]?.completed)) {
    return true;
  }
  if (Array.isArray(subItems) && subItems.length > 0) {
    return subItems.every((sub) => {
      const subId = isPlainObject(sub) ? sub.id ?? sub.lessonId : sub;
      return subId !== undefined && subId !== null && Boolean(lessonMap[String(subId)]?.completed);
    });
  }
  return false;
}

function computeLearnerRank(xp, completedCount) {
  const score = Math.max(0, Number(xp) || 0) + Math.max(0, Number(completedCount) || 0) * 25;
  if (score >= 700) return "Fluent Seeker (達人への道)";
  if (score >= 300) return "Conversationalist (中級準備)";
  if (score >= 100) return "Explorer (初級 II)";
  return "Beginner (初級 I)";
}

export function getProfileSummary(allLessons = [], scriptCourses = []) {
  const snapshot = state;
  const lessonMap = snapshot.lessons || {};
  const lessonsList = Array.isArray(allLessons) ? allLessons : [];

  let track1Total = 0;
  let track1Completed = 0;
  let track2Total = 0;
  let track2Completed = 0;
  let lessonSubTotal = 0;
  let lessonSubDone = 0;
  let hasExplicitSubLessons = false;

  for (const lesson of lessonsList) {
    if (!isPlainObject(lesson)) continue;
    const track = lesson.track === 1 || lesson.track === 2 ? lesson.track : Number(lesson.id) >= 13 ? 2 : 1;
    const subLessons = Array.isArray(lesson.subLessons) ? lesson.subLessons : [];
    const done = isEntryCompleted(lessonMap, lesson.id, subLessons);

    if (track === 2) {
      track2Total += 1;
      if (done) track2Completed += 1;
    } else {
      track1Total += 1;
      if (done) track1Completed += 1;
    }

    if (subLessons.length > 0) {
      hasExplicitSubLessons = true;
      for (const sub of subLessons) {
        const subId = isPlainObject(sub) ? sub.id ?? sub.lessonId : sub;
        lessonSubTotal += 1;
        if (subId !== undefined && subId !== null && Boolean(lessonMap[String(subId)]?.completed)) {
          lessonSubDone += 1;
        }
      }
    }
  }

  const grammarTotal = lessonsList.length;
  const grammarCompleted = track1Completed + track2Completed;

  const scripts = {
    hiragana: { done: 0, total: 0 },
    katakana: { done: 0, total: 0 },
    kanji: { done: 0, total: 0 },
  };

  const countScriptEntry = (entry, fallbackCategory = "") => {
    if (Array.isArray(entry)) {
      for (const item of entry) countScriptEntry(item, fallbackCategory);
      return;
    }
    if (!isPlainObject(entry)) return;

    const nested = extractNestedScriptItems(entry);
    const category = detectScriptCategory(entry, fallbackCategory);
    if (nested.length > 0) {
      for (const child of nested) {
        const childCat = detectScriptCategory(child, category || fallbackCategory);
        if (childCat && scripts[childCat]) {
          scripts[childCat].total += 1;
          const childId = isPlainObject(child) ? child.id ?? child.lessonId : child;
          if (isEntryCompleted(lessonMap, childId, extractNestedScriptItems(child))) {
            scripts[childCat].done += 1;
          }
        }
      }
      return;
    }

    if (category && scripts[category]) {
      scripts[category].total += 1;
      const entryId = entry.id ?? entry.lessonId;
      if (isEntryCompleted(lessonMap, entryId)) {
        scripts[category].done += 1;
      }
    }
  };

  if (Array.isArray(scriptCourses)) {
    for (const course of scriptCourses) {
      countScriptEntry(course);
    }
  } else if (isPlainObject(scriptCourses)) {
    for (const [key, value] of Object.entries(scriptCourses)) {
      countScriptEntry(value, key);
    }
  }

  const scriptsTotal = scripts.hiragana.total + scripts.katakana.total + scripts.kanji.total;
  const scriptsDone = scripts.hiragana.done + scripts.katakana.done + scripts.kanji.done;

  const totalSubLessons = (hasExplicitSubLessons ? lessonSubTotal : grammarTotal) + scriptsTotal;
  const totalSubLessonsDone = (hasExplicitSubLessons ? lessonSubDone : grammarCompleted) + scriptsDone;

  const xp = Math.max(0, Number(snapshot.stats?.xp) || 0);
  const streak = Math.max(1, Number(snapshot.stats?.streak) || 1);
  const quizzesCompleted = Math.max(0, Number(snapshot.stats?.quizzesCompleted) || 0);
  const reviewsCompleted = Math.max(0, Number(snapshot.stats?.reviewsCompleted) || 0);

  return {
    rank: computeLearnerRank(xp, totalSubLessonsDone),
    xp,
    streak,
    quizzesCompleted,
    reviewsCompleted,
    grammarCompleted,
    grammarTotal,
    track1Completed,
    track1Total,
    track2Completed,
    track2Total,
    scripts,
    totalSubLessonsDone,
    totalSubLessons,
    srsStarted: Object.keys(snapshot.srs || {}).length,
    customCardsCount: Array.isArray(snapshot.customCards) ? snapshot.customCards.length : 0,
  };
}

export function addXP(amount, reason = "") {
  void reason;
  const pts = Number(amount);
  touchStudyDate();
  if (Number.isFinite(pts) && pts > 0) {
    state.stats.xp = Math.max(0, Math.round((state.stats.xp || 0) + pts));
  }
  persistAndNotify();
  return cloneData(state.stats);
}

export function recordSpeedScore(score) {
  const numeric = Math.max(0, Math.round(Number(score) || 0));
  touchStudyDate();
  state.stats.bestSpeedScore = Math.max(state.stats.bestSpeedScore || 0, numeric);
  persistAndNotify();
  return state.stats.bestSpeedScore;
}

export function markLessonProgress(lessonId, patch) {
  if (!lessonId || !isPlainObject(patch)) return null;
  const prev = state.lessons[lessonId] || {
    grammarRead: false,
    quizBestScore: null,
    completed: false,
  };
  const next = {
    ...prev,
    ...patch,
  };

  if (typeof patch.quizBestScore === "number" && Number.isFinite(patch.quizBestScore)) {
    const score = Math.max(0, Math.min(100, patch.quizBestScore));
    next.quizBestScore = prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score);
    state.stats.quizzesCompleted = (state.stats.quizzesCompleted || 0) + 1;
    if (score >= 60 || next.quizBestScore >= 60) {
      next.completed = true;
    }
  } else if (patch.quizBestScore === undefined) {
    next.quizBestScore = prev.quizBestScore;
  }

  if (patch.completed === true) {
    next.completed = true;
  }

  state.lessons[lessonId] = {
    grammarRead: Boolean(next.grammarRead),
    quizBestScore: typeof next.quizBestScore === "number" ? next.quizBestScore : null,
    completed: Boolean(next.completed),
  };

  touchStudyDate();
  persistAndNotify();
  return cloneData(state.lessons[lessonId]);
}

function defaultSRSCard() {
  return {
    reps: 0,
    interval: 0,
    ease: 2.5,
    due: 0,
    lapses: 0,
    lastReviewed: 0,
  };
}

export function getSRSCard(cardId) {
  if (!cardId) return defaultSRSCard();
  const existing = state.srs[cardId];
  return existing ? cloneData(existing) : defaultSRSCard();
}

function computeSM2(card, quality, now = Date.now()) {
  const q = Number(quality);
  const current = card || defaultSRSCard();
  const prevEase = Math.max(1.3, Number(current.ease) || 2.5);
  const prevReps = Math.max(0, Math.floor(Number(current.reps) || 0));
  const prevInterval = Math.max(0, Number(current.interval) || 0);
  const prevLapses = Math.max(0, Math.floor(Number(current.lapses) || 0));

  if (q < 3) {
    return {
      reps: 0,
      interval: 0,
      ease: Math.max(1.3, Number((prevEase - 0.2).toFixed(4))),
      due: now + MINUTE_MS,
      lapses: prevLapses + 1,
      lastReviewed: now,
    };
  }

  const clampedQ = Math.min(5, Math.max(3, q));
  const easeDelta = 0.1 - (5 - clampedQ) * (0.08 + (5 - clampedQ) * 0.02);
  const nextEase = Math.max(1.3, Number((prevEase + easeDelta).toFixed(4)));

  let nextInterval;
  let nextReps;

  if (prevReps === 0) {
    nextReps = 1;
    if (clampedQ === 5) {
      nextInterval = 4;
    } else if (clampedQ === 3) {
      nextInterval = 0.5;
    } else {
      nextInterval = 1;
    }
  } else if (prevReps === 1) {
    nextReps = 2;
    if (clampedQ === 5) {
      nextInterval = 8;
    } else if (clampedQ === 3) {
      nextInterval = Math.max(2, Math.round(Math.max(1, prevInterval) * 1.5));
    } else {
      nextInterval = 6;
    }
  } else {
    nextReps = prevReps + 1;
    const base = Math.max(1, prevInterval);
    if (clampedQ === 3) {
      nextInterval = Math.max(Math.ceil(base) + 1, Math.round(base * 1.2));
    } else if (clampedQ === 5) {
      nextInterval = Math.max(Math.ceil(base) + 2, Math.round(base * nextEase * 1.3));
    } else {
      nextInterval = Math.max(Math.ceil(base) + 1, Math.round(base * nextEase));
    }
  }

  return {
    reps: nextReps,
    interval: nextInterval,
    ease: nextEase,
    due: now + Math.round(nextInterval * DAY_MS),
    lapses: prevLapses,
    lastReviewed: now,
  };
}

function formatIntervalLabel(intervalDays, dueMs, nowMs) {
  if (intervalDays <= 0) {
    const mins = Math.max(1, Math.round((dueMs - nowMs) / MINUTE_MS));
    return `${mins}m`;
  }
  if (intervalDays < 1) {
    const hours = Math.max(1, Math.round(intervalDays * 24));
    return `${hours}h`;
  }
  if (intervalDays < 30) {
    return `${Math.round(intervalDays)}d`;
  }
  if (intervalDays < 365) {
    return `${Math.round(intervalDays / 30)}mo`;
  }
  return `${(intervalDays / 365).toFixed(1).replace(/\.0$/, "")}y`;
}

export function previewIntervals(cardId) {
  const card = getSRSCard(cardId);
  const now = Date.now();
  const againRes = computeSM2(card, 0, now);
  const hardRes = computeSM2(card, 3, now);
  const goodRes = computeSM2(card, 4, now);
  const easyRes = computeSM2(card, 5, now);

  return {
    again: formatIntervalLabel(againRes.interval, againRes.due, now),
    hard: formatIntervalLabel(hardRes.interval, hardRes.due, now),
    good: formatIntervalLabel(goodRes.interval, goodRes.due, now),
    easy: formatIntervalLabel(easyRes.interval, easyRes.due, now),
  };
}

export function reviewSRSCard(cardId, quality) {
  if (!cardId) return null;
  const now = Date.now();
  const current = getSRSCard(cardId);
  const q = Number(quality);
  const next = computeSM2(current, Number.isFinite(q) ? q : 4, now);
  state.srs[cardId] = next;
  state.stats.reviewsCompleted = (state.stats.reviewsCompleted || 0) + 1;

  const xpReward = q < 3 ? 2 : q === 3 ? 5 : q === 5 ? 12 : 10;
  touchStudyDate();
  state.stats.xp = (state.stats.xp || 0) + xpReward;

  persistAndNotify();
  return cloneData(next);
}

export function getDueCards(allCards) {
  if (!Array.isArray(allCards)) return [];
  const now = Date.now();
  return allCards.filter((card) => {
    const id = typeof card === "string" ? card : card?.id;
    if (!id) return false;
    const record = state.srs[id];
    if (!record) return true;
    return (record.due ?? 0) <= now;
  });
}

export function getCustomCards() {
  return cloneData(state.customCards);
}

export function addCustomCard(card) {
  const normalized = normalizeCustomCard(card);
  state.customCards.push(normalized);
  persistAndNotify();
  return cloneData(normalized);
}

export function updateCustomCard(id, patch) {
  if (!id || !isPlainObject(patch)) return null;
  const idx = state.customCards.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  const existing = state.customCards[idx];
  const updated = normalizeCustomCard({
    ...existing,
    ...patch,
    id: existing.id,
    createdAt: existing.createdAt,
  });
  state.customCards[idx] = updated;
  persistAndNotify();
  return cloneData(updated);
}

export function deleteCustomCard(id) {
  if (!id) return false;
  const before = state.customCards.length;
  state.customCards = state.customCards.filter((c) => c.id !== id);
  if (state.customCards.length === before) return false;
  persistAndNotify();
  return true;
}

export function getLessonNote(lessonId) {
  if (!lessonId) return "";
  return state.lessonNotes[lessonId] || "";
}

export function saveLessonNote(lessonId, text) {
  if (!lessonId) return "";
  const value = String(text ?? "");
  if (value) {
    state.lessonNotes[lessonId] = value;
  } else {
    delete state.lessonNotes[lessonId];
  }
  persistAndNotify();
  return value;
}

export function exportAllData() {
  return JSON.stringify(getState(), null, 2);
}

export function importAllData(jsonString) {
  if (typeof jsonString !== "string" || !jsonString.trim()) {
    throw new Error("Import data must be a non-empty JSON string.");
  }
  let parsed;
  try {
    parsed = JSON.parse(jsonString);
  } catch (err) {
    throw new Error(`Invalid JSON backup: ${err.message}`);
  }
  if (!isPlainObject(parsed)) {
    throw new Error("Invalid Kotoki backup: root value must be an object.");
  }
  const knownKeys = ["settings", "stats", "lessons", "srs", "customCards", "lessonNotes", "profile"];
  if (!knownKeys.some((k) => Object.prototype.hasOwnProperty.call(parsed, k))) {
    throw new Error("Invalid Kotoki backup: missing expected state keys.");
  }
  if (parsed.customCards !== undefined && !Array.isArray(parsed.customCards)) {
    throw new Error("Invalid Kotoki backup: customCards must be an array.");
  }
  for (const objKey of ["settings", "stats", "lessons", "srs", "lessonNotes", "profile"]) {
    if (parsed[objKey] !== undefined && !isPlainObject(parsed[objKey])) {
      throw new Error(`Invalid Kotoki backup: ${objKey} must be an object.`);
    }
  }

  state = normalizeState(parsed);
  persistAndNotify();
  return getState();
}

export function resetProgress({ keepCustomCards = true, keepSettings = true } = {}) {
  const defaults = createDefaultState();
  state = normalizeState({
    settings: keepSettings ? cloneData(state.settings) : defaults.settings,
    stats: defaults.stats,
    lessons: {},
    srs: {},
    customCards: keepCustomCards ? cloneData(state.customCards) : [],
    lessonNotes: {},
    profile: cloneData(state.profile),
  });
  persistAndNotify();
  return getState();
}
