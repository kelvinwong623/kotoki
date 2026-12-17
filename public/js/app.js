import { TRACK1_LESSONS } from "./data/curriculum-track1.js";
import { TRACK2_LESSONS } from "./data/curriculum-track2.js";
import { SCRIPT_COURSES } from "./data/script-courses.js";
import { getState, subscribe, updateSettings } from "./state.js";
import { startAutoSync } from "./cloud-sync.js";
import { renderRoadmap } from "./views/roadmap.js";
import { renderReader } from "./views/reader.js";
import { renderFlashcards } from "./views/flashcards.js";
import { renderDrills } from "./views/drills.js";
import { renderWriting } from "./views/writing.js";
import { renderChat } from "./views/chat.js";
import { renderCustom } from "./views/custom.js";

const ROUTE_CONFIG = {
  roadmap: { title: "Lessons", render: renderRoadmap },
  reader: { title: "Reader", render: renderReader },
  flashcards: { title: "Flashcards", render: renderFlashcards },
  drills: { title: "Drills", render: renderDrills },
  writing: { title: "Writing Pad", render: renderWriting },
  chat: { title: "Sensei Bot", render: renderChat },
  custom: { title: "Profile & Deck", render: renderCustom },
};

const VALID_ROUTES = Object.keys(ROUTE_CONFIG);

const allLessons = [...TRACK1_LESSONS, ...TRACK2_LESSONS];
const allVocab = allLessons.flatMap((lesson) =>
  (Array.isArray(lesson.vocab) ? lesson.vocab : []).map((v) => ({
    ...v,
    lesson: lesson.id,
    track: lesson.track,
    lessonTitle: lesson.title,
  }))
);

let currentState = getState();
let currentRoute = "roadmap";
let activeLessonId = null;
let flashcardDeck = "due";
let prevRenderSettings = {
  showFurigana: currentState.settings?.showFurigana !== false,
  showRomaji: Boolean(currentState.settings?.showRomaji),
  theme: currentState.settings?.theme === "dark" ? "dark" : "light",
};
let activeCtx = null;

function parseRouteFromHash() {
  try {
    const raw = (window.location.hash || "")
      .replace(/^#\/?/, "")
      .split(/[?/]/)[0]
      .trim()
      .toLowerCase();
    return VALID_ROUTES.includes(raw) ? raw : "roadmap";
  } catch (_) {
    return "roadmap";
  }
}

function getDomRefs() {
  return {
    headerTitle: document.getElementById("header-title"),
    toggleFurigana: document.getElementById("toggle-furigana"),
    toggleRomaji: document.getElementById("toggle-romaji"),
    toggleTheme: document.getElementById("toggle-theme"),
    statStreak: document.getElementById("stat-streak"),
    statXp: document.getElementById("stat-xp"),
    navButtons: document.querySelectorAll(".nav-btn[data-route]"),
    appMain: document.getElementById("app-main"),
    modalRoot: document.getElementById("modal-root"),
    toastRoot: document.getElementById("toast-root"),
    themeMeta: document.querySelector('meta[name="theme-color"]'),
  };
}

function closeModal() {
  const { modalRoot } = getDomRefs();
  if (!modalRoot) return;
  modalRoot.innerHTML = "";
  modalRoot.classList.add("hidden");
  modalRoot.setAttribute("aria-hidden", "true");
}

function openModal(html) {
  const { modalRoot } = getDomRefs();
  if (!modalRoot) return;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-modal-close="true"></div>
    <div class="modal-dialog" role="dialog" aria-modal="true">
      ${html}
    </div>
  `;
  modalRoot.classList.remove("hidden");
  modalRoot.setAttribute("aria-hidden", "false");

  modalRoot.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", () => closeModal());
  });
}

function showToast(message, type = "info") {
  const { toastRoot } = getDomRefs();
  if (!toastRoot || !message) return;

  while (toastRoot.children.length >= 3) {
    toastRoot.firstElementChild?.remove();
  }

  const toast = document.createElement("div");
  const normalizedType =
    type === "success" || type === "warning" || type === "error" || type === "danger"
      ? type
      : "";
  toast.className = `toast${normalizedType ? ` toast--${normalizedType}` : ""}`;
  toast.textContent = String(message);
  toastRoot.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 2600);
}

function syncHeaderUI(state) {
  const settings = state?.settings || {};
  const stats = state?.stats || {};
  const showFurigana = settings.showFurigana !== false;
  const showRomaji = Boolean(settings.showRomaji);
  const theme = settings.theme === "dark" ? "dark" : "light";

  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.furigana = String(showFurigana);
  document.documentElement.dataset.romaji = String(showRomaji);

  const {
    headerTitle,
    toggleFurigana,
    toggleRomaji,
    toggleTheme,
    statStreak,
    statXp,
    navButtons,
    themeMeta,
  } = getDomRefs();

  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "dark" ? "#13161C" : "#2B4C7E");
  }

  if (headerTitle) {
    headerTitle.textContent = ROUTE_CONFIG[currentRoute]?.title || "Lessons";
  }

  if (toggleFurigana) {
    toggleFurigana.classList.toggle("active", showFurigana);
    toggleFurigana.setAttribute("aria-pressed", String(showFurigana));
  }

  if (toggleRomaji) {
    toggleRomaji.classList.toggle("active", showRomaji);
    toggleRomaji.setAttribute("aria-pressed", String(showRomaji));
  }

  if (toggleTheme) {
    const isDark = theme === "dark";
    toggleTheme.classList.toggle("active", isDark);
    toggleTheme.setAttribute("aria-pressed", String(isDark));
    toggleTheme.textContent = isDark ? "☀ Light" : "🌙 Dark";
  }

  if (statStreak) {
    const streak = Math.max(0, Number(stats.streak) || 0);
    statStreak.textContent = `🔥 ${streak}d`;
  }

  if (statXp) {
    const xp = Math.max(0, Number(stats.xp) || 0);
    statXp.textContent = `★ ${xp} XP`;
  }

  navButtons.forEach((btn) => {
    const isActive = btn.dataset.route === currentRoute;
    btn.classList.toggle("active", isActive);
    if (isActive) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });
}

function buildCtx() {
  activeCtx = {
    state: currentState,
    allLessons,
    allVocab,
    scriptCourses: SCRIPT_COURSES,
    route: currentRoute,
    activeLessonId,
    setActiveLessonId: (id) => {
      activeLessonId = id === null || id === undefined ? null : Number(id);
      if (activeCtx) activeCtx.activeLessonId = activeLessonId;
    },
    flashcardDeck,
    setFlashcardDeck: (deck) => {
      flashcardDeck = deck || "due";
      if (activeCtx) activeCtx.flashcardDeck = flashcardDeck;
    },
    navigate,
    refresh: () => {
      currentState = getState();
      syncHeaderUI(currentState);
      renderActiveView();
    },
    openModal,
    closeModal,
    showToast,
  };
  return activeCtx;
}

function renderActiveView() {
  const { appMain } = getDomRefs();
  if (!appMain) return;
  const routeEntry = ROUTE_CONFIG[currentRoute] || ROUTE_CONFIG.roadmap;
  const ctx = buildCtx();
  routeEntry.render(appMain, ctx);
}

function navigate(routeName, { updateHash = true } = {}) {
  const normalized = VALID_ROUTES.includes(routeName) ? routeName : "roadmap";
  currentRoute = normalized;

  if (updateHash) {
    const targetHash = `#${normalized}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }

  syncHeaderUI(currentState);
  renderActiveView();

  try {
    window.scrollTo({ top: 0, behavior: "auto" });
  } catch (_) {
    window.scrollTo(0, 0);
  }
}

async function registerServiceWorker() {
  try {
    if ("serviceWorker" in navigator) {
      await navigator.serviceWorker.register("/sw.js");
    }
  } catch (_) {
    // Ignore registration errors in local HTTP / dev environments
  }
}

function initApp() {
  currentRoute = parseRouteFromHash();
  syncHeaderUI(currentState);

  const { toggleFurigana, toggleRomaji, toggleTheme, statStreak, statXp, navButtons } = getDomRefs();

  [statStreak, statXp].forEach((badge) => {
    if (!badge) return;
    badge.setAttribute("role", "button");
    badge.setAttribute("tabindex", "0");
    badge.setAttribute("title", "Open Profile & Progress");
    badge.addEventListener("click", () => navigate("custom"));
    badge.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        navigate("custom");
      }
    });
  });

  toggleFurigana?.addEventListener("click", () => {
    const curr = currentState.settings?.showFurigana !== false;
    updateSettings({ showFurigana: !curr });
  });

  toggleRomaji?.addEventListener("click", () => {
    const curr = Boolean(currentState.settings?.showRomaji);
    updateSettings({ showRomaji: !curr });
  });

  toggleTheme?.addEventListener("click", () => {
    const curr = currentState.settings?.theme === "dark" ? "dark" : "light";
    updateSettings({ theme: curr === "dark" ? "light" : "dark" });
  });

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.route;
      if (target) navigate(target);
    });
  });

  window.addEventListener("hashchange", () => {
    const hashRoute = parseRouteFromHash();
    if (hashRoute !== currentRoute) {
      navigate(hashRoute, { updateHash: false });
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const { modalRoot } = getDomRefs();
      if (modalRoot && !modalRoot.classList.contains("hidden")) {
        closeModal();
      }
    }
  });

  subscribe((nextState) => {
    currentState = nextState;
    if (activeCtx) {
      activeCtx.state = nextState;
    }

    const nextSettings = {
      showFurigana: nextState.settings?.showFurigana !== false,
      showRomaji: Boolean(nextState.settings?.showRomaji),
      theme: nextState.settings?.theme === "dark" ? "dark" : "light",
    };

    const visualSettingsChanged =
      nextSettings.showFurigana !== prevRenderSettings.showFurigana ||
      nextSettings.showRomaji !== prevRenderSettings.showRomaji ||
      nextSettings.theme !== prevRenderSettings.theme;

    prevRenderSettings = nextSettings;
    syncHeaderUI(nextState);

    if (visualSettingsChanged) {
      renderActiveView();
    }
  });

  renderActiveView();
  registerServiceWorker();

  let lastSyncKey = "";
  startAutoSync((status) => {
    currentState = getState();
    syncHeaderUI(currentState);
    const nextKey = `${status?.mode || ""}|${status?.connected ? 1 : 0}|${status?.syncing ? 1 : 0}|${status?.lastSyncedAt || ""}|${status?.lanAvailable ? 1 : 0}`;
    const changed = nextKey !== lastSyncKey;
    lastSyncKey = nextKey;
    if (changed && currentRoute === "custom") {
      const activeTag = document.activeElement?.tagName;
      if (activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
        renderActiveView();
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
