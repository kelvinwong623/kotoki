import { SCRIPT_COURSES } from "../data/script-courses.js";
import {
  getCustomCards,
  addCustomCard,
  updateCustomCard,
  deleteCustomCard,
  getLessonNote,
  saveLessonNote,
  exportAllData,
  importAllData,
  updateSettings,
  resetProgress,
  addXP,
  updateProfile,
  getProfileSummary,
} from "../state.js";
import {
  isFirebaseConfigured,
  getSyncRuntimeStatus,
  signInWithGoogle,
  signOutGoogle,
  syncCloudNow,
  connectLanProfile,
  disconnectLanProfile,
  syncLanNow,
  checkLanApiAvailable,
} from "../cloud-sync.js";
import { speakJapanese, escapeHtml } from "../audio.js";

const PROVIDER_DEFAULT_MODELS = {
  gemini: "gemini-2.5-flash",
  openai: "gpt-4o-mini",
};

const SUB_TABS = [
  { id: "all", label: "All Sections" },
  { id: "profile", label: "Profile & Sync" },
  { id: "deck", label: "My Custom Deck" },
  { id: "notes", label: "Lesson Notes" },
  { id: "install", label: "Install Everywhere" },
  { id: "settings", label: "Settings & AI" },
];

const LAN_PROBE_TTL_MS = 15000;

let activeSubTab = "all";
let editingCardId = null;
let selectedNoteLessonId = null;
let resetConfirmOpen = false;
let showApiKeyPlain = false;
let firebaseDetailsOpen = false;
let googleBusy = false;
let lanBusy = false;
let lastLanProbeAt = 0;
let lanProbeInFlight = false;
let currentRenderToken = 0;

function formatLocalDateStamp() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatSyncTime(ts) {
  const num = Number(ts);
  if (!Number.isFinite(num) || num <= 0) return "Not synced yet";
  try {
    return new Date(num).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (_) {
    return new Date(num).toISOString();
  }
}

function getInitials(name, email) {
  const cleanName = String(name ?? "").trim();
  if (cleanName) {
    const parts = cleanName.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return cleanName.slice(0, 2).toUpperCase();
  }
  const cleanEmail = String(email ?? "").trim();
  if (cleanEmail) {
    const localPart = cleanEmail.split("@")[0] || cleanEmail;
    return localPart.slice(0, 2).toUpperCase();
  }
  return "KP";
}

function sanitizeAvatarUrl(rawUrl) {
  const url = String(rawUrl ?? "").trim();
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  return "";
}

function parseFirebaseConfigSnippet(raw) {
  const text = String(raw ?? "").trim();
  if (!text) return null;

  try {
    const parsed = JSON.parse(text);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const extracted = {
        apiKey: String(parsed.apiKey || "").trim(),
        authDomain: String(parsed.authDomain || "").trim(),
        projectId: String(parsed.projectId || "").trim(),
        appId: String(parsed.appId || "").trim(),
      };
      if (Object.values(extracted).some(Boolean)) {
        return extracted;
      }
    }
  } catch (_) {
    // Fall through to JS snippet extraction
  }

  const extracted = { apiKey: "", authDomain: "", projectId: "", appId: "" };
  for (const key of Object.keys(extracted)) {
    const pattern = new RegExp(`(?:["']?${key}["']?)\\s*:\\s*(?:"([^"\\r\\n]+)"|'([^'\\r\\n]+)')`);
    const match = pattern.exec(text);
    if (match) {
      extracted[key] = (match[1] || match[2] || "").trim();
    }
  }
  return Object.values(extracted).some(Boolean) ? extracted : null;
}

function getLessonsList(ctx) {
  return Array.isArray(ctx?.allLessons) ? ctx.allLessons : [];
}

function formatLessonBadge(lessonValue) {
  const str = String(lessonValue ?? "").trim();
  if (!str || str.toLowerCase() === "custom") return "Custom";
  if (/^\d+$/.test(str)) return `Lesson ${str}`;
  return str;
}

function computeProgressPercent(done, total) {
  const safeTotal = Number(total) || 0;
  const safeDone = Number(done) || 0;
  if (safeTotal <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((safeDone / safeTotal) * 100)));
}

function rerender(container, ctx, statePatch = null) {
  if (typeof ctx?.refresh === "function") {
    ctx.refresh();
    return;
  }
  if (ctx && typeof ctx === "object" && statePatch) {
    ctx.state = { ...(ctx.state || {}), ...statePatch };
  }
  renderCustom(container, ctx);
}

function lessonOptionsHtml(lessons, selectedValue, includeCustomOption = false) {
  const parts = [];
  if (includeCustomOption) {
    parts.push(
      `<option value="Custom"${selectedValue === "Custom" ? " selected" : ""}>Custom (General)</option>`
    );
  }
  for (const lesson of lessons) {
    const idStr = String(lesson.id);
    const selected = String(selectedValue) === idStr ? " selected" : "";
    parts.push(
      `<option value="${escapeHtml(idStr)}"${selected}>L${escapeHtml(idStr)}: ${escapeHtml(lesson.title)}</option>`
    );
  }
  if (lessons.length === 0) {
    for (let i = 1; i <= 23; i += 1) {
      const idStr = String(i);
      const selected = String(selectedValue) === idStr ? " selected" : "";
      parts.push(`<option value="${idStr}"${selected}>Lesson ${i}</option>`);
    }
  }
  return parts.join("");
}

function getSyncPillMeta(syncStatus, profile) {
  const mode =
    syncStatus?.mode && syncStatus.mode !== "local"
      ? syncStatus.mode
      : profile?.syncMode || "local";
  if (mode === "firebase" && (syncStatus?.connected || profile?.uid || syncStatus?.uid)) {
    return {
      label: "Cloud Synced (Google)",
      cls: "badge-success",
    };
  }
  if (mode === "lan" && (syncStatus?.connected || profile?.email || syncStatus?.email)) {
    return {
      label: "Home Wi-Fi Synced",
      cls: "badge-primary",
    };
  }
  return {
    label: "Local Device Only",
    cls: "",
  };
}

function renderAvatarHtml(photoUrl, name, email, sizePx = 64) {
  const safePhoto = sanitizeAvatarUrl(photoUrl);
  const initials = getInitials(name, email);
  const fontSize = sizePx <= 44 ? "0.95rem" : "1.35rem";
  const baseStyle = `width: ${sizePx}px; height: ${sizePx}px; border-radius: 50%; overflow: hidden; display: inline-grid; place-items: center; flex-shrink: 0; background: var(--primary-soft); color: var(--primary); border: 2px solid var(--primary); font-weight: 700; font-size: ${fontSize};`;

  if (safePhoto) {
    return `
      <div class="profile-avatar" style="${baseStyle}" data-initials="${escapeHtml(initials)}">
        <img
          src="${escapeHtml(safePhoto)}"
          alt="${escapeHtml(name || email || "Learner avatar")}"
          referrerpolicy="no-referrer"
          data-avatar-img="true"
          style="width: 100%; height: 100%; object-fit: cover; display: block;"
        />
      </div>
    `;
  }

  return `
    <div class="profile-avatar" style="${baseStyle}" aria-hidden="true">
      ${escapeHtml(initials)}
    </div>
  `;
}

function renderProgressRowHtml(label, done, total) {
  const safeDone = Math.max(0, Number(done) || 0);
  const safeTotal = Math.max(0, Number(total) || 0);
  const pct = computeProgressPercent(safeDone, safeTotal);
  const isComplete = safeTotal > 0 && safeDone >= safeTotal;

  return `
    <div class="stack-sm ${isComplete ? "is-complete" : ""}" style="gap: 6px;">
      <div class="row-between" style="font-size: 0.9rem;">
        <strong>${escapeHtml(label)}</strong>
        <span class="text-muted">${safeDone} / ${safeTotal} (${pct}%)</span>
      </div>
      <div
        class="progress-bar"
        role="progressbar"
        aria-label="${escapeHtml(label)} progress"
        aria-valuemin="0"
        aria-valuemax="${safeTotal}"
        aria-valuenow="${safeDone}"
      >
        <div class="progress-fill" style="width: ${pct}%;"></div>
      </div>
    </div>
  `;
}

function renderProfileHeroSection({ summary, syncStatus, profile }) {
  const displayName = String(syncStatus?.displayName || profile?.displayName || "").trim();
  const email = String(syncStatus?.email || profile?.email || "").trim();
  const photoUrl = String(syncStatus?.photoURL || profile?.photoURL || "").trim();
  const syncPill = getSyncPillMeta(syncStatus, profile);
  const lastSynced = syncStatus?.lastSyncedAt ?? profile?.lastSyncedAt ?? null;

  const coreStats = [
    { label: "XP", value: `★ ${summary.xp}` },
    { label: "Streak", value: `🔥 ${summary.streak}d` },
    { label: "Quizzes", value: String(summary.quizzesCompleted) },
    { label: "SRS Reviews", value: String(summary.reviewsCompleted) },
    { label: "Custom Cards", value: String(summary.customCardsCount) },
  ];

  return `
    <section class="card profile-hero stack" id="section-profile-hero">
      <div class="row-between" style="align-items: flex-start;">
        <div class="row" style="gap: 14px; align-items: center; flex-wrap: wrap; flex: 1; min-width: 240px;">
          ${renderAvatarHtml(photoUrl, displayName, email, 64)}
          <div class="stack-sm" style="gap: 6px; flex: 1; min-width: 200px;">
            <form id="profile-name-form" class="row-wrap" style="gap: 8px;" novalidate>
              <label for="profile-display-name" class="sr-only">Display Name</label>
              <input
                id="profile-display-name"
                name="displayName"
                type="text"
                class="form-input"
                maxlength="64"
                placeholder="Your Learner Name"
                value="${escapeHtml(displayName)}"
                style="max-width: 240px;"
              />
              <button type="submit" class="btn btn-primary btn-sm" id="btn-save-display-name">
                Save Name
              </button>
            </form>
            <div class="row-wrap" style="gap: 8px;">
              <span class="badge badge-primary" id="profile-rank-badge">
                🏅 ${escapeHtml(summary.rank)}
              </span>
              <span class="badge" id="profile-email-badge">
                ${email ? escapeHtml(email) : "No Gmail / email linked"}
              </span>
            </div>
          </div>
        </div>

        <div class="stack-sm" style="align-items: flex-end; gap: 6px;">
          <span class="badge ${syncPill.cls}" id="profile-sync-pill">
            ${syncStatus?.syncing ? "⏳ Syncing · " : ""}${escapeHtml(syncPill.label)}
          </span>
          <small class="text-muted">
            Last sync: ${escapeHtml(formatSyncTime(lastSynced))}
          </small>
        </div>
      </div>

      <div
        class="row-wrap"
        style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px;"
        aria-label="Learner statistics"
      >
        ${coreStats
          .map(
            (stat) => `
          <div class="card-muted" style="padding: 12px 14px; text-align: center;">
            <div style="font-size: 1.2rem; font-weight: 700;">${escapeHtml(stat.value)}</div>
            <div class="text-muted" style="font-size: 0.8rem; font-weight: 600;">${escapeHtml(stat.label)}</div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="stack-sm" style="gap: 12px;">
        <h3 class="card-title" style="font-size: 1rem;">Mastery Progress Across All Courses</h3>
        <div class="grid-2" style="gap: 12px 20px;">
          ${renderProgressRowHtml(
            "Hiragana",
            summary.scripts?.hiragana?.done,
            summary.scripts?.hiragana?.total
          )}
          ${renderProgressRowHtml(
            "Katakana",
            summary.scripts?.katakana?.done,
            summary.scripts?.katakana?.total
          )}
          ${renderProgressRowHtml(
            "Kanji",
            summary.scripts?.kanji?.done,
            summary.scripts?.kanji?.total
          )}
          ${renderProgressRowHtml(
            "Grammar Track I (L1–12)",
            summary.track1Completed,
            summary.track1Total
          )}
          ${renderProgressRowHtml(
            "Grammar Track II (L13–23)",
            summary.track2Completed,
            summary.track2Total
          )}
        </div>
      </div>
    </section>
  `;
}

function renderFirebaseSetupBlock(fbConfig, fbConfigured) {
  const summaryLabel = fbConfigured
    ? "Firebase Project Config (Connected — Edit)"
    : "Connect Your Free Firebase Project";

  return `
    <details id="firebase-config-details" class="card stack-sm" style="padding: 14px;"${
      firebaseDetailsOpen ? " open" : ""
    }>
      <summary style="cursor: pointer; font-weight: 700; font-size: 0.92rem; color: var(--primary);">
        ${escapeHtml(summaryLabel)}
      </summary>

      <div class="stack-sm" style="padding-top: 10px;">
        <div class="form-group">
          <label class="form-label" for="fb-paste-snippet">Paste Firebase Config JSON / Snippet (Optional)</label>
          <textarea
            id="fb-paste-snippet"
            class="form-textarea"
            style="min-height: 82px; font-family: var(--font-mono); font-size: 0.84rem;"
            placeholder='{"apiKey": "...", "authDomain": "...", "projectId": "...", "appId": "..."}'
          ></textarea>
          <div class="row-wrap">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-parse-firebase-json">
              Parse Config
            </button>
          </div>
        </div>

        <form id="firebase-config-form" class="stack-sm" novalidate>
          <div class="grid-2" style="gap: 10px;">
            <div class="form-group">
              <label class="form-label" for="fb-api-key">apiKey *</label>
              <input
                id="fb-api-key"
                name="apiKey"
                type="text"
                class="form-input"
                autocomplete="off"
                placeholder="AIzaSy..."
                value="${escapeHtml(fbConfig?.apiKey || "")}"
              />
            </div>
            <div class="form-group">
              <label class="form-label" for="fb-auth-domain">authDomain *</label>
              <input
                id="fb-auth-domain"
                name="authDomain"
                type="text"
                class="form-input"
                autocomplete="off"
                placeholder="your-app.firebaseapp.com"
                value="${escapeHtml(fbConfig?.authDomain || "")}"
              />
            </div>
            <div class="form-group">
              <label class="form-label" for="fb-project-id">projectId *</label>
              <input
                id="fb-project-id"
                name="projectId"
                type="text"
                class="form-input"
                autocomplete="off"
                placeholder="your-app-id"
                value="${escapeHtml(fbConfig?.projectId || "")}"
              />
            </div>
            <div class="form-group">
              <label class="form-label" for="fb-app-id">appId *</label>
              <input
                id="fb-app-id"
                name="appId"
                type="text"
                class="form-input"
                autocomplete="off"
                placeholder="1:123456789:web:abcdef"
                value="${escapeHtml(fbConfig?.appId || "")}"
              />
            </div>
          </div>

          <div class="row-wrap">
            <button type="submit" class="btn btn-primary btn-sm" id="btn-save-firebase-config">
              Save Firebase Config
            </button>
            ${
              fbConfigured
                ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-clear-firebase-config">Clear Config</button>`
                : ""
            }
          </div>
        </form>

        <div class="stack-sm" style="padding-top: 8px; border-top: 1px solid var(--border); font-size: 0.85rem;">
          <strong>3-Step Free Firebase Spark Setup</strong>
          <ol style="padding-left: 20px; margin: 0;" class="stack-sm">
            <li>Create a free Firebase Spark project and enable <strong>Google</strong> in <em>Authentication → Sign-in method</em>.</li>
            <li>Create a <strong>Cloud Firestore</strong> database and apply KotoPad's owner-only <code>firestore.rules</code>.</li>
            <li>Under <em>Authentication → Settings → Authorized domains</em>, add your hosted domain and <code>localhost</code>, then save your Web App config above.</li>
          </ol>
        </div>
      </div>
    </details>
  `;
}

function renderGoogleSyncCard({ fbConfig, fbConfigured, isGoogleSignedIn, syncStatus, profile }) {
  const connectedEmail = String(syncStatus?.email || profile?.email || "").trim();
  const connectedName = String(syncStatus?.displayName || profile?.displayName || "Google Account").trim();
  const connectedPhoto = String(syncStatus?.photoURL || profile?.photoURL || "").trim();
  const lastSynced = syncStatus?.lastSyncedAt || profile?.lastSyncedAt || null;

  let bodyHtml = "";
  if (fbConfigured && isGoogleSignedIn) {
    bodyHtml = `
      <div class="row" style="gap: 12px; align-items: center;">
        ${renderAvatarHtml(connectedPhoto, connectedName, connectedEmail, 44)}
        <div class="stack-sm" style="gap: 2px; min-width: 0;">
          <strong style="overflow-wrap: anywhere;">${escapeHtml(connectedName)}</strong>
          <span class="text-muted" style="font-size: 0.86rem; overflow-wrap: anywhere;">
            ${escapeHtml(connectedEmail || "Signed in via Google")}
          </span>
          <small class="text-muted">Last cloud sync: ${escapeHtml(formatSyncTime(lastSynced))}</small>
        </div>
      </div>

      <div class="row-wrap">
        <button
          type="button"
          class="btn btn-primary btn-sm"
          id="btn-cloud-sync-now"
          ${googleBusy || syncStatus?.syncing ? "disabled" : ""}
        >
          ${googleBusy || syncStatus?.syncing ? "Syncing..." : "Sync Now"}
        </button>
        <button
          type="button"
          class="btn btn-ghost btn-sm"
          id="btn-cloud-sign-out"
          ${googleBusy ? "disabled" : ""}
        >
          Sign Out
        </button>
      </div>
    `;
  } else if (fbConfigured) {
    bodyHtml = `
      <p class="text-muted" style="margin: 0; font-size: 0.88rem;">
        Sign in with your Gmail / Google account to sync XP, SRS intervals, custom cards, and notes across Web, iPad/iOS, and Android.
      </p>
      <div class="row-wrap">
        <button
          type="button"
          class="btn btn-primary"
          id="btn-google-signin"
          ${googleBusy || syncStatus?.syncing ? "disabled" : ""}
        >
          ${googleBusy || syncStatus?.syncing ? "Connecting Google..." : "Sign in with Google (Gmail)"}
        </button>
      </div>
    `;
  } else {
    bodyHtml = `
      <p class="text-muted" style="margin: 0; font-size: 0.88rem;">
        Connect a free Firebase Spark project below to unlock one-tap Gmail cloud sync across Web, iPad/iOS, and Android.
      </p>
      <div class="row-wrap">
        <button
          type="button"
          class="btn btn-primary"
          id="btn-google-signin-disabled"
          disabled
          aria-describedby="google-setup-hint"
        >
          Sign in with Google (Gmail)
        </button>
      </div>
      <small id="google-setup-hint" class="text-muted">
        Add your Firebase <code>apiKey</code>, <code>authDomain</code>, <code>projectId</code>, and <code>appId</code> below to enable Google Sign-In.
      </small>
    `;
  }

  return `
    <div class="card-muted sync-card stack-sm" id="sync-card-google">
      <div class="row-between">
        <div>
          <h3 class="card-title" style="font-size: 1rem;">Google / Gmail Cloud Sync</h3>
          <p class="card-subtitle">Works Everywhere: Web · iPad/iOS · Android</p>
        </div>
        <span class="badge ${isGoogleSignedIn ? "badge-success" : fbConfigured ? "badge-primary" : ""}">
          ${isGoogleSignedIn ? "Connected" : fbConfigured ? "Ready" : "Setup Required"}
        </span>
      </div>

      ${bodyHtml}

      ${
        syncStatus?.mode === "firebase" && syncStatus?.error
          ? `<p style="margin: 0; font-size: 0.85rem; color: var(--danger);" role="status">${escapeHtml(syncStatus.error)}</p>`
          : ""
      }

      ${renderFirebaseSetupBlock(fbConfig, fbConfigured)}
    </div>
  `;
}

function renderLanSyncCard({ syncStatus, profile }) {
  const isLanConnected =
    syncStatus?.mode === "lan" ||
    (profile?.syncMode === "lan" && Boolean(String(profile?.email || "").trim()));
  const activeEmail = String(syncStatus?.email || profile?.email || "").trim();
  const activeName = String(syncStatus?.displayName || profile?.displayName || "").trim();
  const lastSynced = syncStatus?.lastSyncedAt ?? profile?.lastSyncedAt ?? null;
  const serverOnline = Boolean(syncStatus?.lanAvailable);

  return `
    <div class="card-muted sync-card stack-sm" id="sync-card-lan">
      <div class="row-between">
        <div>
          <h3 class="card-title" style="font-size: 1rem;">Instant Home Wi-Fi Sync</h3>
          <p class="card-subtitle">PC + iPad + Android on Same Network</p>
        </div>
        <span class="badge ${serverOnline ? "badge-success" : "badge-warning"}" id="lan-server-badge">
          ${serverOnline ? "Server Online (/api/profile)" : "Server Not Detected"}
        </span>
      </div>

      <div class="row-between" style="gap: 8px;">
        <small class="text-muted" id="lan-server-note">
          ${
            serverOnline
              ? "Local Python server /api/profile endpoint is reachable on this network."
              : "Run python server.py on your host computer and open http://<LAN-IP>:8765 on your devices."
          }
        </small>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-recheck-lan">
          Re-check
        </button>
      </div>

      ${
        isLanConnected
          ? `
        <div class="card stack-sm" style="padding: 12px 14px;">
          <div class="row-between">
            <strong>Active Wi-Fi Profile</strong>
            <span class="badge badge-primary">Home Wi-Fi Synced</span>
          </div>
          <div style="font-size: 0.92rem; overflow-wrap: anywhere;">
            <div><strong>Gmail / Email:</strong> ${escapeHtml(activeEmail)}</div>
            ${activeName ? `<div><strong>Name:</strong> ${escapeHtml(activeName)}</div>` : ""}
          </div>
          <small class="text-muted">Last Wi-Fi sync: ${escapeHtml(formatSyncTime(lastSynced))}</small>
        </div>

        <div class="row-wrap">
          <button
            type="button"
            class="btn btn-primary btn-sm"
            id="btn-lan-sync-now"
            ${lanBusy || syncStatus?.syncing ? "disabled" : ""}
          >
            ${lanBusy || syncStatus?.syncing ? "Syncing..." : "Sync Now"}
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            id="btn-lan-disconnect"
            ${lanBusy ? "disabled" : ""}
          >
            Disconnect
          </button>
        </div>
      `
          : `
        <form id="lan-sync-form" class="stack-sm" novalidate>
          <div class="form-group">
            <label class="form-label" for="lan-sync-email">Gmail / Email *</label>
            <input
              id="lan-sync-email"
              name="email"
              type="email"
              class="form-input"
              placeholder="you@gmail.com"
              value="${escapeHtml(activeEmail)}"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="lan-sync-name">Display Name</label>
            <input
              id="lan-sync-name"
              name="displayName"
              type="text"
              class="form-input"
              placeholder="Your Name (optional)"
              value="${escapeHtml(activeName)}"
            />
          </div>
          <div class="row-wrap">
            <button
              type="submit"
              class="btn btn-primary"
              id="btn-connect-lan"
              ${lanBusy ? "disabled" : ""}
            >
              ${lanBusy ? "Connecting..." : "Connect Local Wi-Fi Profile"}
            </button>
          </div>
        </form>
      `
      }

      ${
        syncStatus?.mode === "lan" && syncStatus?.error
          ? `<p style="margin: 0; font-size: 0.85rem; color: var(--danger);" role="status">${escapeHtml(syncStatus.error)}</p>`
          : ""
      }
    </div>
  `;
}

function renderSyncSection({ settings, syncStatus, profile }) {
  const fbConfig = settings?.firebaseConfig || {};
  const fbConfigured = isFirebaseConfigured(fbConfig);
  const isGoogleSignedIn =
    (profile?.syncMode === "firebase" && Boolean(profile?.uid)) ||
    (syncStatus?.mode === "firebase" && Boolean(syncStatus?.connected));

  return `
    <section class="card stack" id="section-account-sync">
      <div>
        <h2 class="card-title">Cross-Platform Account Sync (Web · iOS · Android)</h2>
        <p class="card-subtitle">
          Keep your XP, streaks, SRS schedule, custom flashcards, and lesson notes unified across all your devices.
        </p>
      </div>

      <div class="platform-grid grid-2">
        ${renderGoogleSyncCard({
          fbConfig,
          fbConfigured,
          isGoogleSignedIn,
          syncStatus,
          profile,
        })}
        ${renderLanSyncCard({ syncStatus, profile })}
      </div>
    </section>
  `;
}

function renderInstallSection() {
  return `
    <section class="card stack" id="section-install-guide">
      <div>
        <h2 class="card-title">Install Everywhere (All 3 Connected in One)</h2>
        <p class="card-subtitle">
          Run KotoPad as an offline-ready studio app on desktop, iPad/iPhone, and Android with shared account sync.
        </p>
      </div>

      <div class="platform-grid grid-3">
        <div class="card-muted stack-sm">
          <div class="row-between">
            <h3 class="card-title" style="font-size: 1rem;">1. Web Browser (PC / Mac)</h3>
            <span class="badge badge-primary">Desktop PWA</span>
          </div>
          <p class="text-muted" style="margin: 0; font-size: 0.9rem;">
            Bookmark KotoPad or click the Chrome / Edge <strong>Install KotoPad</strong> icon in the address bar; the same Google account syncs instantly.
          </p>
        </div>

        <div class="card-muted stack-sm">
          <div class="row-between">
            <h3 class="card-title" style="font-size: 1rem;">2. iPad &amp; iPhone (iOS Safari)</h3>
            <span class="badge badge-accent">iPadOS / iOS</span>
          </div>
          <p class="text-muted" style="margin: 0; font-size: 0.9rem;">
            Open your live URL (<code>http://&lt;LAN-IP&gt;:8765</code> on Wi-Fi or deployed <code>https://...web.app</code>) in <strong>Safari</strong> → tap <strong>Share → Add to Home Screen</strong>.
          </p>
        </div>

        <div class="card-muted stack-sm">
          <div class="row-between">
            <h3 class="card-title" style="font-size: 1rem;">3. Android (Chrome)</h3>
            <span class="badge badge-success">Android PWA</span>
          </div>
          <p class="text-muted" style="margin: 0; font-size: 0.9rem;">
            Open your URL in <strong>Chrome</strong> → tap <strong>Menu (⋮) → Install App / Add to Home Screen</strong>.
          </p>
        </div>
      </div>

      <div class="card-muted stack-sm">
        <div class="row-between">
          <h3 class="card-title" style="font-size: 1rem;">Free Permanent HTTPS Hosting Options</h3>
          <span class="badge badge-success">Offline SW Cache</span>
        </div>
        <ul style="padding-left: 20px; margin: 0; font-size: 0.9rem;" class="stack-sm">
          <li><strong>Firebase Hosting (Spark Free Plan):</strong> Run <code>firebase init hosting</code> (set public dir to <code>public</code>) and <code>firebase deploy --only hosting,firestore:rules</code>.</li>
          <li><strong>Cloudflare Pages:</strong> Connect your repo or upload <code>public/</code> with no build command and output directory <code>public</code>.</li>
          <li><strong>GitHub Pages:</strong> Serve <code>public/</code> from a root/custom domain so <code>/js/...</code> and <code>/sw.js</code> resolve cleanly.</li>
        </ul>
      </div>
    </section>
  `;
}

function renderCardsListHtml(cards) {
  if (cards.length === 0) {
    return `
      <div class="card-muted">
        <p class="card-title">No custom cards yet</p>
        <p class="card-subtitle">Add your own vocabulary, kanji compounds, or phrases from daily life using the form.</p>
      </div>
    `;
  }

  return `
    <div class="vocab-list">
      ${cards
        .map((card) => {
          const isEditing = editingCardId === card.id;
          return `
            <div class="vocab-row" data-card-id="${escapeHtml(card.id)}"${isEditing ? ' style="border-color: var(--primary);"' : ""}>
              <div class="stack-sm" style="flex: 1; min-width: 180px; gap: 4px;">
                <div class="row-wrap" style="gap: 8px;">
                  <span class="jp-md">${escapeHtml(card.jp)}</span>
                  ${card.reading ? `<span class="text-muted jp">(${escapeHtml(card.reading)})</span>` : ""}
                  <span class="badge badge-primary">${escapeHtml(formatLessonBadge(card.lesson))}</span>
                </div>
                ${card.romaji ? `<div class="romaji">${escapeHtml(card.romaji)}</div>` : ""}
                <div><strong>${escapeHtml(card.en)}</strong></div>
                ${card.notes ? `<div class="text-muted" style="font-size: 0.85rem;">${escapeHtml(card.notes)}</div>` : ""}
              </div>
              <div class="row-wrap" style="gap: 6px;">
                <button type="button" class="btn btn-secondary btn-sm" data-action="listen-card" data-id="${escapeHtml(card.id)}" aria-label="Listen to ${escapeHtml(card.jp)}">
                  🔊 Listen
                </button>
                <button type="button" class="btn btn-sm" data-action="edit-card" data-id="${escapeHtml(card.id)}">
                  Edit
                </button>
                <button type="button" class="btn btn-danger btn-sm" data-action="delete-card" data-id="${escapeHtml(card.id)}">
                  Delete
                </button>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderCustomDeckSection({ cards, editingCard, lessons }) {
  return `
    <section class="card stack" id="section-custom-deck">
      <div class="row-between">
        <div>
          <h2 class="card-title">My Custom Study Deck</h2>
          <p class="card-subtitle">Create personal flashcards and study them in the SRS Flashcards studio.</p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-study-custom-deck">
          Study My Deck in Flashcards (${cards.length})
        </button>
      </div>

      <div class="grid-2" style="align-items: start;">
        <form id="custom-card-form" class="card-muted stack-sm" novalidate>
          <div class="row-between">
            <h3 class="card-title" style="font-size: 1rem;">
              ${editingCard ? "Edit Flashcard" : "Add New Flashcard"}
            </h3>
            ${
              editingCard
                ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-cancel-edit">Cancel Edit</button>`
                : ""
            }
          </div>

          <div class="form-group">
            <label class="form-label" for="custom-jp">Japanese *</label>
            <input
              id="custom-jp"
              name="jp"
              type="text"
              class="form-input jp"
              required
              placeholder="例: 図書館 or おつかれさま"
              value="${escapeHtml(editingCard?.jp || "")}"
            />
          </div>

          <div class="grid-2" style="gap: 10px;">
            <div class="form-group">
              <label class="form-label" for="custom-reading">Reading (Kana)</label>
              <input
                id="custom-reading"
                name="reading"
                type="text"
                class="form-input jp"
                placeholder="例: としょかん"
                value="${escapeHtml(editingCard?.reading || "")}"
              />
            </div>
            <div class="form-group">
              <label class="form-label" for="custom-romaji">Romaji</label>
              <input
                id="custom-romaji"
                name="romaji"
                type="text"
                class="form-input"
                placeholder="e.g. toshokan"
                value="${escapeHtml(editingCard?.romaji || "")}"
              />
            </div>
          </div>

          <div class="grid-2" style="gap: 10px;">
            <div class="form-group">
              <label class="form-label" for="custom-en">English Meaning *</label>
              <input
                id="custom-en"
                name="en"
                type="text"
                class="form-input"
                required
                placeholder="e.g. library"
                value="${escapeHtml(editingCard?.en || "")}"
              />
            </div>
            <div class="form-group">
              <label class="form-label" for="custom-lesson">Lesson Tag (1–23)</label>
              <select id="custom-lesson" name="lesson" class="form-select">
                ${lessonOptionsHtml(lessons, editingCard?.lesson || "Custom", true)}
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="custom-notes">Notes / Context</label>
            <textarea
              id="custom-notes"
              name="notes"
              class="form-textarea"
              style="min-height: 70px;"
              placeholder="Optional example sentence, nuance, or memory cue..."
            >${escapeHtml(editingCard?.notes || "")}</textarea>
          </div>

          <div class="row-wrap">
            <button type="submit" class="btn btn-primary">
              ${editingCard ? "Save Changes" : "Add Card (+5 XP)"}
            </button>
          </div>
        </form>

        <div class="stack-sm">
          <div class="row-between">
            <h3 class="card-title" style="font-size: 1rem;">Saved Cards</h3>
            <span class="badge">${cards.length} card${cards.length === 1 ? "" : "s"}</span>
          </div>
          <div id="custom-cards-list">
            ${renderCardsListHtml(cards)}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderLessonNotesSection({ lessons, selectedNoteId, currentNoteText }) {
  return `
    <section class="card stack" id="section-lesson-notes">
      <div class="row-between">
        <div>
          <h2 class="card-title">Personal Lesson Notes</h2>
          <p class="card-subtitle">Keep personal grammar reminders, vocabulary mnemonics, or questions per lesson.</p>
        </div>
        <span id="note-saved-badge" class="badge badge-success" style="display: none;">Saved</span>
      </div>

      <div class="form-group">
        <label class="form-label" for="notes-lesson-select">Select Lesson (1–23)</label>
        <select id="notes-lesson-select" class="form-select">
          ${lessonOptionsHtml(lessons, selectedNoteId, false)}
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="notes-textarea">Study Notes for Lesson ${escapeHtml(selectedNoteId)}</label>
        <textarea
          id="notes-textarea"
          class="form-textarea"
          style="min-height: 140px;"
          placeholder="Write your notes, example sentences, or tricky points for this lesson..."
        >${escapeHtml(currentNoteText)}</textarea>
      </div>

      <div class="row-between">
        <span class="text-muted" id="notes-char-count" style="font-size: 0.85rem;">${currentNoteText.length} characters</span>
        <button type="button" class="btn btn-primary" id="btn-save-lesson-note">Save Note</button>
      </div>
    </section>
  `;
}

function renderSettingsSection({ settings, cards, currentProvider, currentModel }) {
  return `
    <section class="card stack" id="section-settings-backup">
      <div>
        <h2 class="card-title">Settings, JSON Backup &amp; Optional AI Key</h2>
        <p class="card-subtitle">Customize your studio preferences, back up progress, or configure optional BYOK AI chat.</p>
      </div>

      <div class="grid-2">
        <div class="card-muted stack-sm">
          <h3 class="card-title" style="font-size: 1rem;">Display &amp; Audio</h3>

          <label class="row-between" style="cursor: pointer; padding: 8px 0;">
            <span>
              <strong>Auto-Speak Audio</strong><br />
              <small class="text-muted">Automatically speak new cards &amp; Sensei Bot lines</small>
            </span>
            <input type="checkbox" id="setting-autospeak" ${settings.autoSpeak ? "checked" : ""} style="width: 22px; height: 22px;" />
          </label>

          <div class="form-group">
            <label class="form-label" for="setting-theme">Color Theme</label>
            <select id="setting-theme" class="form-select">
              <option value="light"${settings.theme !== "dark" ? " selected" : ""}>Light (Washi Paper)</option>
              <option value="dark"${settings.theme === "dark" ? " selected" : ""}>Dark (Midnight Ink)</option>
            </select>
          </div>
        </div>

        <div class="card-muted stack-sm">
          <h3 class="card-title" style="font-size: 1rem;">JSON Backup &amp; Restore</h3>
          <p class="text-muted" style="margin: 0; font-size: 0.88rem;">
            Export your XP, lesson completion, SRS intervals, custom cards, and notes into a portable JSON file.
          </p>
          <div class="row-wrap">
            <button type="button" class="btn btn-primary" id="btn-export-json">Export JSON Backup</button>
          </div>
          <div class="form-group">
            <label class="form-label" for="input-import-json">Import JSON Backup</label>
            <input id="input-import-json" type="file" accept=".json,application/json" class="form-input" />
          </div>
        </div>
      </div>

      <form id="ai-settings-form" class="card-muted stack-sm">
        <div class="row-between">
          <div>
            <h3 class="card-title" style="font-size: 1rem;">Optional Live AI Sensei (BYOK)</h3>
            <p class="text-muted" style="margin: 2px 0 0; font-size: 0.86rem;">
              Stored strictly in your browser's <code>localStorage</code> and sent only when chatting in Live AI mode.
            </p>
          </div>
          <span class="badge ${settings.apiKey ? "badge-success" : ""}">
            ${settings.apiKey ? "Key Saved Locally" : "Not Configured"}
          </span>
        </div>

        <div class="grid-3">
          <div class="form-group">
            <label class="form-label" for="ai-provider">Provider</label>
            <select id="ai-provider" class="form-select">
              <option value="gemini"${currentProvider === "gemini" ? " selected" : ""}>Google Gemini</option>
              <option value="openai"${currentProvider === "openai" ? " selected" : ""}>OpenAI</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="ai-model">Model</label>
            <input
              id="ai-model"
              type="text"
              class="form-input"
              placeholder="${escapeHtml(PROVIDER_DEFAULT_MODELS[currentProvider])}"
              value="${escapeHtml(currentModel)}"
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="ai-key">API Key</label>
            <div class="row" style="gap: 6px;">
              <input
                id="ai-key"
                type="${showApiKeyPlain ? "text" : "password"}"
                class="form-input"
                autocomplete="off"
                placeholder="Paste your API key..."
                value="${escapeHtml(settings.apiKey || "")}"
              />
              <button type="button" class="btn btn-sm" id="btn-toggle-key-vis" aria-label="Toggle API key visibility">
                ${showApiKeyPlain ? "Hide" : "Show"}
              </button>
            </div>
          </div>
        </div>

        <div class="row-wrap">
          <button type="submit" class="btn btn-primary btn-sm">Save AI Config</button>
          ${
            settings.apiKey
              ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-clear-ai-key">Clear Key</button>`
              : ""
          }
        </div>
      </form>

      <div class="card-muted stack-sm" style="border-color: rgba(197, 48, 48, 0.25);">
        <div class="row-between">
          <div>
            <h3 class="card-title" style="font-size: 1rem; color: var(--danger);">Danger Zone: Reset Study Progress</h3>
            <p class="text-muted" style="margin: 2px 0 0; font-size: 0.86rem;">
              Clears XP, lesson completion, SRS intervals, and lesson notes.
            </p>
          </div>
          ${
            !resetConfirmOpen
              ? `<button type="button" class="btn btn-danger btn-sm" id="btn-reset-step1">Reset Study Progress</button>`
              : ""
          }
        </div>

        ${
          resetConfirmOpen
            ? `
          <div class="stack-sm" style="padding-top: 8px; border-top: 1px solid var(--border);">
            <p style="margin: 0; font-weight: 600;">Are you sure? This cannot be undone unless you exported a JSON backup.</p>
            <label class="row" style="gap: 8px; cursor: pointer;">
              <input type="checkbox" id="reset-delete-custom" style="width: 18px; height: 18px;" />
              <span>Also delete my custom flashcards (${cards.length})</span>
            </label>
            <div class="row-wrap">
              <button type="button" class="btn btn-danger btn-sm" id="btn-reset-confirm">Yes, Reset Progress</button>
              <button type="button" class="btn btn-ghost btn-sm" id="btn-reset-cancel">Cancel</button>
            </div>
          </div>
        `
            : ""
        }
      </div>
    </section>
  `;
}

function updateLanBadgeInPlace(container, available) {
  const badge = container.querySelector("#lan-server-badge");
  const note = container.querySelector("#lan-server-note");
  if (badge) {
    badge.className = `badge ${available ? "badge-success" : "badge-warning"}`;
    badge.textContent = available ? "Server Online (/api/profile)" : "Server Not Detected";
  }
  if (note) {
    note.textContent = available
      ? "Local Python server /api/profile endpoint is reachable on this network."
      : "Run python server.py on your host computer and open http://<LAN-IP>:8765 on your devices.";
  }
}

function probeLanAvailability(container, rootEl, renderToken) {
  if (lanProbeInFlight || Date.now() - lastLanProbeAt < LAN_PROBE_TTL_MS) {
    return;
  }
  lanProbeInFlight = true;
  checkLanApiAvailable()
    .then((available) => {
      lastLanProbeAt = Date.now();
      if (container.querySelector("#lan-server-badge")) {
        updateLanBadgeInPlace(container, available);
      }
    })
    .catch(() => {
      lastLanProbeAt = Date.now();
    })
    .finally(() => {
      lanProbeInFlight = false;
    });
}

export function renderCustom(container, ctx) {
  const renderToken = ++currentRenderToken;
  const lessons = getLessonsList(ctx);
  const state = ctx?.state || {};
  const settings = state.settings || {};
  const profile = state.profile || {};

  if (selectedNoteLessonId === null) {
    selectedNoteLessonId = String(ctx?.activeLessonId || lessons[0]?.id || 1);
  }

  const cards = getCustomCards();
  const editingCard = editingCardId ? cards.find((c) => c.id === editingCardId) || null : null;
  if (editingCardId && !editingCard) {
    editingCardId = null;
  }

  const summary = getProfileSummary(lessons, SCRIPT_COURSES);
  const syncStatus = getSyncRuntimeStatus();
  const showSection = (name) => activeSubTab === "all" || activeSubTab === name;

  const currentProvider = settings.apiProvider === "openai" ? "openai" : "gemini";
  const currentModel = settings.apiModel || PROVIDER_DEFAULT_MODELS[currentProvider];
  const currentNoteText = getLessonNote(String(selectedNoteLessonId));

  const subTabsHtml = SUB_TABS.map((tab) => {
    const label = tab.id === "deck" ? `${tab.label} (${cards.length})` : tab.label;
    const isActive = activeSubTab === tab.id;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive ? "true" : "false"}"
        class="sub-tab ${isActive ? "active" : ""}"
        data-subtab="${escapeHtml(tab.id)}"
      >
        ${escapeHtml(label)}
      </button>
    `;
  }).join("");

  container.innerHTML = `
    <div class="stack-lg" data-custom-root="true">
      <div class="sub-tabs" role="tablist" aria-label="Profile, Sync &amp; Study Deck sections">
        ${subTabsHtml}
      </div>

      ${showSection("profile") ? renderProfileHeroSection({ summary, syncStatus, profile }) : ""}
      ${showSection("profile") ? renderSyncSection({ settings, syncStatus, profile }) : ""}
      ${showSection("install") ? renderInstallSection() : ""}
      ${showSection("deck") ? renderCustomDeckSection({ cards, editingCard, lessons }) : ""}
      ${
        showSection("notes")
          ? renderLessonNotesSection({
              lessons,
              selectedNoteId: String(selectedNoteLessonId),
              currentNoteText,
            })
          : ""
      }
      ${
        showSection("settings")
          ? renderSettingsSection({ settings, cards, currentProvider, currentModel })
          : ""
      }
    </div>
  `;

  const rootEl = container.querySelector('[data-custom-root="true"]');
  const isViewStillActive = () =>
    renderToken === currentRenderToken && rootEl?.parentNode === container;

  // Avatar image load failure fallback -> clean initials
  container.querySelectorAll('img[data-avatar-img="true"]').forEach((img) => {
    img.addEventListener("error", () => {
      const wrap = img.closest(".profile-avatar");
      if (!wrap) return;
      const initials = wrap.dataset.initials || "KP";
      wrap.textContent = initials;
      wrap.setAttribute("aria-hidden", "true");
    });
  });

  // Sub-tab navigation + keyboard arrow support
  const subTabButtons = Array.from(container.querySelectorAll("[data-subtab]"));
  subTabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activeSubTab = btn.dataset.subtab || "all";
      renderCustom(container, ctx);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const delta = e.key === "ArrowRight" ? 1 : -1;
      const nextBtn = subTabButtons[(idx + delta + subTabButtons.length) % subTabButtons.length];
      if (nextBtn) {
        activeSubTab = nextBtn.dataset.subtab || "all";
        renderCustom(container, ctx);
        container.querySelector(`[data-subtab="${activeSubTab}"]`)?.focus();
      }
    });
  });

  // Section 1: Display Name save handler
  const profileNameForm = container.querySelector("#profile-name-form");
  if (profileNameForm) {
    profileNameForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = profileNameForm.querySelector("#profile-display-name");
      const nextName = input?.value.trim() || "";
      if (!nextName) {
        ctx?.showToast?.("Please enter a display name.", "warning");
        input?.focus();
        return;
      }
      const nextProfile = updateProfile({ displayName: nextName });
      ctx?.showToast?.("Display name saved!", "success");
      rerender(container, ctx, { profile: nextProfile });
    });
  }

  // Section 2: Sync probes & handlers
  if (showSection("profile")) {
    probeLanAvailability(container, rootEl, renderToken);
  }

  const fbDetails = container.querySelector("#firebase-config-details");
  if (fbDetails) {
    fbDetails.addEventListener("toggle", () => {
      firebaseDetailsOpen = fbDetails.open;
    });
  }

  const parseFbBtn = container.querySelector("#btn-parse-firebase-json");
  if (parseFbBtn) {
    parseFbBtn.addEventListener("click", () => {
      const snippetEl = container.querySelector("#fb-paste-snippet");
      const parsed = parseFirebaseConfigSnippet(snippetEl?.value || "");
      if (!parsed) {
        ctx?.showToast?.(
          "Could not find Firebase config fields. Paste JSON or the firebaseConfig snippet.",
          "warning"
        );
        snippetEl?.focus();
        return;
      }
      const apiKeyEl = container.querySelector("#fb-api-key");
      const authDomainEl = container.querySelector("#fb-auth-domain");
      const projectIdEl = container.querySelector("#fb-project-id");
      const appIdEl = container.querySelector("#fb-app-id");
      if (apiKeyEl && parsed.apiKey) apiKeyEl.value = parsed.apiKey;
      if (authDomainEl && parsed.authDomain) authDomainEl.value = parsed.authDomain;
      if (projectIdEl && parsed.projectId) projectIdEl.value = parsed.projectId;
      if (appIdEl && parsed.appId) appIdEl.value = parsed.appId;
      ctx?.showToast?.("Parsed Firebase config fields! Click Save Firebase Config.", "success");
    });
  }

  const fbForm = container.querySelector("#firebase-config-form");
  if (fbForm) {
    fbForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const apiKey = fbForm.querySelector("#fb-api-key")?.value.trim() || "";
      const authDomain = fbForm.querySelector("#fb-auth-domain")?.value.trim() || "";
      const projectId = fbForm.querySelector("#fb-project-id")?.value.trim() || "";
      const appId = fbForm.querySelector("#fb-app-id")?.value.trim() || "";

      if (!apiKey || !authDomain || !projectId || !appId) {
        ctx?.showToast?.(
          "Please fill in all 4 Firebase fields (apiKey, authDomain, projectId, appId).",
          "warning"
        );
        return;
      }

      const nextSettings = updateSettings({
        firebaseConfig: { apiKey, authDomain, projectId, appId },
      });
      firebaseDetailsOpen = false;
      ctx?.showToast?.("Firebase config saved! You can now sign in with Google.", "success");
      rerender(container, ctx, { settings: nextSettings });
    });
  }

  const clearFbBtn = container.querySelector("#btn-clear-firebase-config");
  if (clearFbBtn) {
    clearFbBtn.addEventListener("click", () => {
      const nextSettings = updateSettings({
        firebaseConfig: { apiKey: "", authDomain: "", projectId: "", appId: "" },
      });
      ctx?.showToast?.("Firebase config cleared from this device.", "success");
      rerender(container, ctx, { settings: nextSettings });
    });
  }

  const googleSignInBtn = container.querySelector("#btn-google-signin");
  if (googleSignInBtn) {
    googleSignInBtn.addEventListener("click", async () => {
      if (googleBusy) return;
      googleBusy = true;
      googleSignInBtn.disabled = true;
      googleSignInBtn.textContent = "Connecting Google...";
      try {
        const nextStatus = await signInWithGoogle();
        googleBusy = false;
        ctx?.showToast?.("Signed in with Google & synced!", "success");
        if (isViewStillActive()) {
          rerender(container, ctx, {
            profile: {
              ...profile,
              syncMode: nextStatus.mode,
              uid: nextStatus.uid,
              email: nextStatus.email,
              displayName: nextStatus.displayName,
              photoURL: nextStatus.photoURL,
              lastSyncedAt: nextStatus.lastSyncedAt,
            },
          });
        }
      } catch (err) {
        googleBusy = false;
        ctx?.showToast?.(err?.message || "Google sign-in failed.", "error");
        if (isViewStillActive()) {
          rerender(container, ctx);
        }
      } finally {
        googleBusy = false;
      }
    });
  }

  const cloudSyncNowBtn = container.querySelector("#btn-cloud-sync-now");
  if (cloudSyncNowBtn) {
    cloudSyncNowBtn.addEventListener("click", async () => {
      if (googleBusy) return;
      googleBusy = true;
      cloudSyncNowBtn.disabled = true;
      cloudSyncNowBtn.textContent = "Syncing...";
      try {
        const nextStatus = await syncCloudNow();
        googleBusy = false;
        ctx?.showToast?.("Cloud progress synced!", "success");
        if (isViewStillActive()) {
          rerender(container, ctx, {
            profile: { ...profile, lastSyncedAt: nextStatus.lastSyncedAt },
          });
        }
      } catch (err) {
        googleBusy = false;
        ctx?.showToast?.(err?.message || "Cloud sync failed.", "error");
        if (isViewStillActive()) {
          rerender(container, ctx);
        }
      } finally {
        googleBusy = false;
      }
    });
  }

  const cloudSignOutBtn = container.querySelector("#btn-cloud-sign-out");
  if (cloudSignOutBtn) {
    cloudSignOutBtn.addEventListener("click", async () => {
      if (googleBusy) return;
      googleBusy = true;
      cloudSignOutBtn.disabled = true;
      try {
        await signOutGoogle();
        googleBusy = false;
        ctx?.showToast?.("Signed out of Google Cloud.", "success");
        if (isViewStillActive()) {
          rerender(container, ctx, {
            profile: { ...profile, syncMode: "local", uid: "", photoURL: "" },
          });
        }
      } catch (err) {
        googleBusy = false;
        ctx?.showToast?.(err?.message || "Sign out failed.", "error");
        if (isViewStillActive()) {
          rerender(container, ctx);
        }
      } finally {
        googleBusy = false;
      }
    });
  }

  const recheckLanBtn = container.querySelector("#btn-recheck-lan");
  if (recheckLanBtn) {
    recheckLanBtn.addEventListener("click", async () => {
      recheckLanBtn.disabled = true;
      try {
        const available = await checkLanApiAvailable();
        lastLanProbeAt = Date.now();
        if (isViewStillActive()) {
          updateLanBadgeInPlace(container, available);
        }
        ctx?.showToast?.(
          available
            ? "Home Wi-Fi sync server is online!"
            : "Local Python server (/api/profile) is not reachable.",
          available ? "success" : "warning"
        );
      } finally {
        if (isViewStillActive()) {
          recheckLanBtn.disabled = false;
        }
      }
    });
  }

  const lanForm = container.querySelector("#lan-sync-form");
  if (lanForm) {
    lanForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (lanBusy) return;
      const emailEl = lanForm.querySelector("#lan-sync-email");
      const nameEl = lanForm.querySelector("#lan-sync-name");
      const connectBtn = lanForm.querySelector("#btn-connect-lan");
      const email = emailEl?.value.trim() || "";
      const displayName = nameEl?.value.trim() || "";

      if (!email) {
        ctx?.showToast?.("Please enter your Gmail or email address.", "warning");
        emailEl?.focus();
        return;
      }

      lanBusy = true;
      if (connectBtn) {
        connectBtn.disabled = true;
        connectBtn.textContent = "Connecting...";
      }
      try {
        const nextStatus = await connectLanProfile(email, displayName);
        lanBusy = false;
        lastLanProbeAt = Date.now();
        ctx?.showToast?.("Connected Home Wi-Fi Profile & synced!", "success");
        if (isViewStillActive()) {
          rerender(container, ctx, {
            profile: {
              ...profile,
              syncMode: nextStatus.mode,
              email: nextStatus.email,
              displayName: nextStatus.displayName,
              lastSyncedAt: nextStatus.lastSyncedAt,
            },
          });
        }
      } catch (err) {
        lanBusy = false;
        ctx?.showToast?.(err?.message || "Failed to connect Home Wi-Fi Profile.", "error");
        if (isViewStillActive()) {
          rerender(container, ctx);
        }
      } finally {
        lanBusy = false;
      }
    });
  }

  const lanSyncNowBtn = container.querySelector("#btn-lan-sync-now");
  if (lanSyncNowBtn) {
    lanSyncNowBtn.addEventListener("click", async () => {
      if (lanBusy) return;
      lanBusy = true;
      lanSyncNowBtn.disabled = true;
      lanSyncNowBtn.textContent = "Syncing...";
      try {
        const nextStatus = await syncLanNow();
        lanBusy = false;
        lastLanProbeAt = Date.now();
        ctx?.showToast?.("Home Wi-Fi sync complete!", "success");
        if (isViewStillActive()) {
          rerender(container, ctx, {
            profile: { ...profile, lastSyncedAt: nextStatus.lastSyncedAt },
          });
        }
      } catch (err) {
        lanBusy = false;
        ctx?.showToast?.(err?.message || "Home Wi-Fi sync failed.", "error");
        if (isViewStillActive()) {
          rerender(container, ctx);
        }
      } finally {
        lanBusy = false;
      }
    });
  }

  const lanDisconnectBtn = container.querySelector("#btn-lan-disconnect");
  if (lanDisconnectBtn) {
    lanDisconnectBtn.addEventListener("click", () => {
      disconnectLanProfile();
      ctx?.showToast?.("Disconnected Home Wi-Fi sync.", "success");
      rerender(container, ctx, {
        profile: { ...profile, syncMode: "local" },
      });
    });
  }

  // Section 4: Custom Deck handlers
  const studyCustomBtn = container.querySelector("#btn-study-custom-deck");
  if (studyCustomBtn) {
    studyCustomBtn.addEventListener("click", () => {
      if (getCustomCards().length === 0) {
        ctx?.showToast?.("Add at least one custom card first to study your deck!", "warning");
        container.querySelector("#custom-jp")?.focus();
        return;
      }
      ctx?.setFlashcardDeck?.("custom");
      ctx?.navigate?.("flashcards");
    });
  }

  const cardForm = container.querySelector("#custom-card-form");
  if (cardForm) {
    cardForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const jp = cardForm.querySelector("#custom-jp")?.value.trim() || "";
      const reading = cardForm.querySelector("#custom-reading")?.value.trim() || "";
      const romaji = cardForm.querySelector("#custom-romaji")?.value.trim() || "";
      const en = cardForm.querySelector("#custom-en")?.value.trim() || "";
      const lesson = cardForm.querySelector("#custom-lesson")?.value || "Custom";
      const notes = cardForm.querySelector("#custom-notes")?.value.trim() || "";

      if (!jp) {
        ctx?.showToast?.("Please enter the Japanese term or phrase.", "warning");
        cardForm.querySelector("#custom-jp")?.focus();
        return;
      }
      if (!en) {
        ctx?.showToast?.("Please enter the English meaning.", "warning");
        cardForm.querySelector("#custom-en")?.focus();
        return;
      }

      if (editingCardId) {
        updateCustomCard(editingCardId, { jp, reading, romaji, en, lesson, notes });
        editingCardId = null;
        ctx?.showToast?.("Custom card updated!", "success");
      } else {
        addCustomCard({ jp, reading, romaji, en, lesson, notes });
        addXP(5, "custom-card");
        ctx?.showToast?.("Card added to your deck! (+5 XP)", "success");
      }
      rerender(container, ctx);
    });
  }

  const cancelEditBtn = container.querySelector("#btn-cancel-edit");
  if (cancelEditBtn) {
    cancelEditBtn.addEventListener("click", () => {
      editingCardId = null;
      renderCustom(container, ctx);
    });
  }

  container.querySelectorAll('[data-action="listen-card"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = getCustomCards().find((c) => c.id === btn.dataset.id);
      if (card) {
        const spoken = speakJapanese(card.jp || card.reading);
        if (!spoken) {
          ctx?.showToast?.("Speech synthesis is unavailable in this browser.", "warning");
        }
      }
    });
  });

  container.querySelectorAll('[data-action="edit-card"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      editingCardId = btn.dataset.id || null;
      renderCustom(container, ctx);
      container.querySelector("#custom-jp")?.focus();
    });
  });

  container.querySelectorAll('[data-action="delete-card"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (!id) return;
      if (editingCardId === id) editingCardId = null;
      deleteCustomCard(id);
      ctx?.showToast?.("Custom card deleted.", "success");
      rerender(container, ctx);
    });
  });

  // Section 5: Lesson Notes handlers
  const noteSelect = container.querySelector("#notes-lesson-select");
  const noteTextarea = container.querySelector("#notes-textarea");
  const noteCount = container.querySelector("#notes-char-count");
  const noteSavedBadge = container.querySelector("#note-saved-badge");
  const saveNoteBtn = container.querySelector("#btn-save-lesson-note");

  if (noteSelect && noteTextarea) {
    noteSelect.addEventListener("change", () => {
      selectedNoteLessonId = noteSelect.value;
      const loaded = getLessonNote(String(selectedNoteLessonId));
      noteTextarea.value = loaded;
      const label = container.querySelector('label[for="notes-textarea"]');
      if (label) label.textContent = `Study Notes for Lesson ${selectedNoteLessonId}`;
      if (noteCount) noteCount.textContent = `${loaded.length} characters`;
      if (noteSavedBadge) noteSavedBadge.style.display = "none";
    });

    noteTextarea.addEventListener("input", () => {
      if (noteCount) noteCount.textContent = `${noteTextarea.value.length} characters`;
      if (noteSavedBadge) noteSavedBadge.style.display = "none";
    });
  }

  if (saveNoteBtn && noteTextarea) {
    saveNoteBtn.addEventListener("click", () => {
      saveLessonNote(String(selectedNoteLessonId), noteTextarea.value);
      if (noteSavedBadge) noteSavedBadge.style.display = "inline-flex";
      ctx?.showToast?.(`Saved notes for Lesson ${selectedNoteLessonId}!`, "success");
    });
  }

  // Section 6: Settings, Backup, AI & Reset
  const autoSpeakCheckbox = container.querySelector("#setting-autospeak");
  if (autoSpeakCheckbox) {
    autoSpeakCheckbox.addEventListener("change", () => {
      updateSettings({ autoSpeak: autoSpeakCheckbox.checked });
      ctx?.showToast?.(
        autoSpeakCheckbox.checked ? "Auto-Speak enabled." : "Auto-Speak disabled.",
        "success"
      );
    });
  }

  const themeSelect = container.querySelector("#setting-theme");
  if (themeSelect) {
    themeSelect.addEventListener("change", () => {
      updateSettings({ theme: themeSelect.value === "dark" ? "dark" : "light" });
    });
  }

  const exportBtn = container.querySelector("#btn-export-json");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      try {
        const json = exportAllData();
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `kotopad-backup-${formatLocalDateStamp()}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        ctx?.showToast?.("Backup JSON downloaded!", "success");
      } catch (err) {
        ctx?.showToast?.(`Export failed: ${err.message}`, "error");
      }
    });
  }

  const importInput = container.querySelector("#input-import-json");
  if (importInput) {
    importInput.addEventListener("change", async () => {
      const file = importInput.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        importAllData(text);
        ctx?.showToast?.("Backup restored successfully!", "success");
        ctx?.refresh?.();
      } catch (err) {
        ctx?.showToast?.(err?.message || "Invalid backup JSON file.", "error");
      } finally {
        importInput.value = "";
      }
    });
  }

  const aiForm = container.querySelector("#ai-settings-form");
  const aiProviderEl = container.querySelector("#ai-provider");
  const aiModelEl = container.querySelector("#ai-model");
  const aiKeyEl = container.querySelector("#ai-key");
  const toggleKeyVisBtn = container.querySelector("#btn-toggle-key-vis");
  const clearKeyBtn = container.querySelector("#btn-clear-ai-key");

  if (aiProviderEl && aiModelEl) {
    aiProviderEl.addEventListener("change", () => {
      const nextProv = aiProviderEl.value === "openai" ? "openai" : "gemini";
      const val = aiModelEl.value.trim();
      if (
        !val ||
        val === PROVIDER_DEFAULT_MODELS.gemini ||
        val === PROVIDER_DEFAULT_MODELS.openai
      ) {
        aiModelEl.value = PROVIDER_DEFAULT_MODELS[nextProv];
      }
      aiModelEl.placeholder = PROVIDER_DEFAULT_MODELS[nextProv];
    });
  }

  if (toggleKeyVisBtn && aiKeyEl) {
    toggleKeyVisBtn.addEventListener("click", () => {
      showApiKeyPlain = !showApiKeyPlain;
      aiKeyEl.type = showApiKeyPlain ? "text" : "password";
      toggleKeyVisBtn.textContent = showApiKeyPlain ? "Hide" : "Show";
    });
  }

  if (aiForm) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const apiProvider = aiProviderEl?.value === "openai" ? "openai" : "gemini";
      const apiModel = (aiModelEl?.value || "").trim() || PROVIDER_DEFAULT_MODELS[apiProvider];
      const apiKey = (aiKeyEl?.value || "").trim();
      const nextSettings = updateSettings({ apiProvider, apiModel, apiKey });
      ctx?.showToast?.(
        apiKey ? "AI Sensei config saved locally." : "AI settings saved (no key set).",
        "success"
      );
      rerender(container, ctx, { settings: nextSettings });
    });
  }

  if (clearKeyBtn) {
    clearKeyBtn.addEventListener("click", () => {
      const nextSettings = updateSettings({ apiKey: "" });
      ctx?.showToast?.("API key removed from local storage.", "success");
      rerender(container, ctx, { settings: nextSettings });
    });
  }

  // Two-step Reset Progress
  const resetStep1Btn = container.querySelector("#btn-reset-step1");
  const resetConfirmBtn = container.querySelector("#btn-reset-confirm");
  const resetCancelBtn = container.querySelector("#btn-reset-cancel");

  if (resetStep1Btn) {
    resetStep1Btn.addEventListener("click", () => {
      resetConfirmOpen = true;
      renderCustom(container, ctx);
    });
  }

  if (resetCancelBtn) {
    resetCancelBtn.addEventListener("click", () => {
      resetConfirmOpen = false;
      renderCustom(container, ctx);
    });
  }

  if (resetConfirmBtn) {
    resetConfirmBtn.addEventListener("click", () => {
      const deleteCustom = Boolean(container.querySelector("#reset-delete-custom")?.checked);
      resetProgress({ keepCustomCards: !deleteCustom, keepSettings: true });
      resetConfirmOpen = false;
      editingCardId = null;
      ctx?.showToast?.("Study progress has been reset.", "success");
      rerender(container, ctx);
    });
  }
}
