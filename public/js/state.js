const STORAGE_KEY = "kotopad_state_v1";
const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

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

function cloneData(value) {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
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

function createDefaultState() {
  return {
    settings: createDefaultSettings(),
    stats: createDefaultStats(),
    lessons: {},
    srs: {},
    customCards: [],
    lessonNotes: {},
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

  const settings = {
    ...defaults.settings,
    ...(isPlainObject(raw.settings) ? raw.settings : {}),
  };
  settings.showFurigana = Boolean(settings.showFurigana);
  settings.showRomaji = Boolean(settings.showRomaji);
  settings.autoSpeak = Boolean(settings.autoSpeak);
  settings.theme = settings.theme === "dark" ? "dark" : "light";
  settings.apiProvider = typeof settings.apiProvider === "string" && settings.apiProvider ? settings.apiProvider : "gemini";
  settings.apiKey = typeof settings.apiKey === "string" ? settings.apiKey : "";
  settings.apiModel = typeof settings.apiModel === "string" && settings.apiModel ? settings.apiModel : "gemini-2.5-flash";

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

  return {
    settings,
    stats,
    lessons,
    srs,
    customCards,
    lessonNotes,
  };
}

function readFromStorage() {
  try {
    if (typeof localStorage === "undefined") {
      return createDefaultState();
    }
    const raw = localStorage.getItem(STORAGE_KEY);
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

function persistAndNotify() {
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
  state = normalizeState({
    ...state,
    settings: {
      ...state.settings,
      ...patch,
    },
  });
  persistAndNotify();
  return cloneData(state.settings);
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
    throw new Error("Invalid KotoPad backup: root value must be an object.");
  }
  const knownKeys = ["settings", "stats", "lessons", "srs", "customCards", "lessonNotes"];
  if (!knownKeys.some((k) => Object.prototype.hasOwnProperty.call(parsed, k))) {
    throw new Error("Invalid KotoPad backup: missing expected state keys.");
  }
  if (parsed.customCards !== undefined && !Array.isArray(parsed.customCards)) {
    throw new Error("Invalid KotoPad backup: customCards must be an array.");
  }
  for (const objKey of ["settings", "stats", "lessons", "srs", "lessonNotes"]) {
    if (parsed[objKey] !== undefined && !isPlainObject(parsed[objKey])) {
      throw new Error(`Invalid KotoPad backup: ${objKey} must be an object.`);
    }
  }

  state = normalizeState(parsed);
  persistAndNotify();
  return getState();
}

export function resetProgress({ keepCustomCards = true, keepSettings = true } = {}) {
  const defaults = createDefaultState();
  state = {
    settings: keepSettings ? cloneData(state.settings) : defaults.settings,
    stats: defaults.stats,
    lessons: {},
    srs: {},
    customCards: keepCustomCards ? cloneData(state.customCards) : [],
    lessonNotes: {},
  };
  persistAndNotify();
  return getState();
}
