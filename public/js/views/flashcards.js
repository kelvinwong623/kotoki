import { speakJapanese, formatJapanese, escapeHtml } from "../audio.js";
import {
  getSRSCard,
  reviewSRSCard,
  previewIntervals,
  getDueCards,
  getCustomCards,
} from "../state.js";
import { HIRAGANA, KATAKANA, STARTER_KANJI } from "../data/kana-kanji.js";

const RATING_OPTIONS = [
  { key: "again", label: "Again", quality: 0, shortcut: "1", cls: "srs-btn--again" },
  { key: "hard", label: "Hard", quality: 3, shortcut: "2", cls: "srs-btn--hard" },
  { key: "good", label: "Good", quality: 4, shortcut: "3", cls: "srs-btn--good" },
  { key: "easy", label: "Easy", quality: 5, shortcut: "4", cls: "srs-btn--easy" },
];

const DIRECTIONS = [
  { id: "jp-en", label: "JP → EN" },
  { id: "en-jp", label: "EN → JP" },
  { id: "audio-en", label: "Audio → EN" },
];

let session = {
  deckKey: null,
  direction: "jp-en",
  cards: [],
  index: 0,
  flipped: false,
  completed: false,
  reviewedCount: 0,
  ratings: { again: 0, hard: 0, good: 0, easy: 0 },
  lastFeedback: "",
};

let renderGeneration = 0;
let activeKeyHandler = null;

function detachKeyHandler() {
  if (activeKeyHandler) {
    document.removeEventListener("keydown", activeKeyHandler);
    activeKeyHandler = null;
  }
}

function getAllVocabList(ctx) {
  if (Array.isArray(ctx?.allVocab) && ctx.allVocab.length > 0) {
    return ctx.allVocab;
  }
  const lessons = Array.isArray(ctx?.allLessons) ? ctx.allLessons : [];
  return lessons.flatMap((lesson) =>
    (lesson.vocab || []).map((v) => ({ ...v, lesson: lesson.id }))
  );
}

function getVocabLesson(v) {
  if (Number.isFinite(Number(v?.lesson))) {
    return Number(v.lesson);
  }
  const match = /^v(\d+)-/.exec(String(v?.id || ""));
  return match ? Number(match[1]) : 0;
}

function mapVocabCard(v) {
  const lessonNum = getVocabLesson(v);
  return {
    id: v.id,
    jp: v.jp || "",
    reading: v.reading || "",
    romaji: v.romaji || "",
    en: v.en || "",
    pos: v.pos || "vocab",
    lessonLabel: lessonNum ? `Lesson ${lessonNum}` : "Vocabulary",
    notes: v.notes || "",
    speakText: v.reading || v.jp || "",
  };
}

function mapCustomCard(c) {
  return {
    id: c.id,
    jp: c.jp || "",
    reading: c.reading || "",
    romaji: c.romaji || "",
    en: c.en || "",
    pos: "Custom",
    lessonLabel: c.lesson || "Custom",
    notes: c.notes || "",
    speakText: c.reading || c.jp || "",
  };
}

function mapHiraganaCard(h) {
  return {
    id: `hira-${h.romaji}`,
    jp: h.char,
    reading: h.romaji,
    romaji: h.romaji,
    en: h.mnemonic,
    pos: "Hiragana",
    lessonLabel: h.group || "Hiragana",
    notes: h.example
      ? `Example: ${h.example.jp} (${h.example.reading}) — ${h.example.en}`
      : h.strokeTip || "",
    speakText: h.char,
  };
}

function mapKatakanaCard(k) {
  return {
    id: `kata-${k.romaji}`,
    jp: k.char,
    reading: k.romaji,
    romaji: k.romaji,
    en: k.mnemonic,
    pos: "Katakana",
    lessonLabel: k.group || "Katakana",
    notes: k.example
      ? `Example: ${k.example.jp} (${k.example.reading}) — ${k.example.en}`
      : k.strokeTip || "",
    speakText: k.char,
  };
}

function mapKanjiCard(k) {
  const examplesText = Array.isArray(k.examples) && k.examples.length > 0
    ? k.examples.map((ex) => `${ex.jp} (${ex.reading}) — ${ex.en}`).join(" · ")
    : "";
  return {
    id: `kanji-${k.char}`,
    jp: k.char,
    reading: [k.kunyomi, k.onyomi].filter(Boolean).join(" / "),
    romaji: k.strokeTip || "",
    en: k.meaning || "",
    pos: "Kanji",
    lessonLabel: k.lesson ? `Lesson ${k.lesson} · ${k.strokes} strokes` : `${k.strokes} strokes`,
    notes: examplesText,
    speakText: k.char,
  };
}

function buildDeckCards(deckKey, ctx) {
  const vocabList = getAllVocabList(ctx);
  const customCards = getCustomCards();

  if (deckKey === "due") {
    const pool = [...vocabList.map(mapVocabCard), ...customCards.map(mapCustomCard)];
    return getDueCards(pool);
  }
  if (deckKey === "track1") {
    return vocabList
      .filter((v) => {
        const n = getVocabLesson(v);
        return n >= 1 && n <= 12;
      })
      .map(mapVocabCard);
  }
  if (deckKey === "track2") {
    return vocabList
      .filter((v) => getVocabLesson(v) >= 13)
      .map(mapVocabCard);
  }
  if (typeof deckKey === "string" && deckKey.startsWith("lesson:")) {
    const lessonId = Number(deckKey.slice("lesson:".length));
    return vocabList
      .filter((v) => getVocabLesson(v) === lessonId)
      .map(mapVocabCard);
  }
  if (deckKey === "hiragana") {
    return HIRAGANA.map(mapHiraganaCard);
  }
  if (deckKey === "katakana") {
    return KATAKANA.map(mapKatakanaCard);
  }
  if (deckKey === "kanji") {
    return STARTER_KANJI.map(mapKanjiCard);
  }
  if (deckKey === "custom") {
    return customCards.map(mapCustomCard);
  }
  return [];
}

function resetSession(deckKey, ctx) {
  session = {
    deckKey,
    direction: session.direction || "jp-en",
    cards: buildDeckCards(deckKey, ctx),
    index: 0,
    flipped: false,
    completed: false,
    reviewedCount: 0,
    ratings: { again: 0, hard: 0, good: 0, easy: 0 },
    lastFeedback: "",
  };
}

function formatCardJapanese(card, showFurigana) {
  if (!card?.jp) return "";
  if (card.jp.includes("[")) {
    return formatJapanese(card.jp, { showFurigana });
  }
  const isKanaOrKanji =
    card.pos === "Hiragana" || card.pos === "Katakana" || card.pos === "Kanji";
  if (showFurigana && !isKanaOrKanji && card.reading && card.reading !== card.jp) {
    return `<ruby>${escapeHtml(card.jp)}<rt>${escapeHtml(card.reading)}</rt></ruby>`;
  }
  return escapeHtml(card.jp);
}

function renderCardFrontHtml(card, direction, showFurigana, srsStatus) {
  const badges = `
    <div class="row-wrap" style="justify-content: center;">
      <span class="badge badge-primary">${escapeHtml(card.pos)}</span>
      ${card.lessonLabel ? `<span class="badge">${escapeHtml(card.lessonLabel)}</span>` : ""}
      <span class="badge">${escapeHtml(srsStatus)}</span>
    </div>
  `;

  if (direction === "en-jp") {
    return `
      ${badges}
      <div style="font-size: clamp(1.35rem, 2.8vw, 1.9rem); font-weight: 700; line-height: 1.35; max-width: 92%;">
        ${escapeHtml(card.en)}
      </div>
      <div class="row-wrap" style="justify-content: center;">
        <button
          type="button"
          class="btn btn-sm btn-secondary"
          data-fc-speak="1.0"
          aria-label="Audio hint at normal 1.0x speed"
        >
          🔊 Hint 1.0x
        </button>
        <button
          type="button"
          class="btn btn-sm"
          data-fc-speak="0.7"
          aria-label="Audio hint at slow 0.7x speed"
        >
          🐢 0.7x
        </button>
      </div>
      <div class="flashcard-hint">Recall the Japanese · Tap card or press Space to flip</div>
    `;
  }

  if (direction === "audio-en") {
    return `
      ${badges}
      <div style="font-size: 2.2rem; line-height: 1;">🔊</div>
      <div style="font-size: 1.15rem; font-weight: 700;">Listen &amp; Recall Meaning</div>
      <div class="row-wrap" style="justify-content: center;">
        <button
          type="button"
          class="btn btn-primary"
          data-fc-speak="1.0"
          aria-label="Play card audio at 1.0x speed"
        >
          🔊 Play 1.0x
        </button>
        <button
          type="button"
          class="btn"
          data-fc-speak="0.7"
          aria-label="Play card audio at 0.7x slow speed"
        >
          🐢 0.7x
        </button>
      </div>
      <div class="flashcard-hint">Tap card or press Space to check answer</div>
    `;
  }

  return `
    ${badges}
    <div class="jp-xl">${formatCardJapanese(card, showFurigana)}</div>
    <div class="row-wrap" style="justify-content: center;">
      <button
        type="button"
        class="btn btn-sm btn-secondary"
        data-fc-speak="1.0"
        aria-label="Speak Japanese at 1.0x speed"
      >
        🔊 1.0x
      </button>
      <button
        type="button"
        class="btn btn-sm"
        data-fc-speak="0.7"
        aria-label="Speak Japanese at 0.7x slow speed"
      >
        🐢 0.7x
      </button>
    </div>
    <div class="flashcard-hint">Tap card or press Space to flip</div>
  `;
}

function renderCardBackHtml(card, showFurigana, showRomaji) {
  const isKanji = card.pos === "Kanji";
  const showReadingLine =
    Boolean(card.reading) &&
    (isKanji || (card.reading !== card.jp && card.reading !== card.romaji));

  return `
    <div class="row-wrap" style="justify-content: center;">
      <span class="badge badge-accent">${escapeHtml(card.pos)}</span>
      ${card.lessonLabel ? `<span class="badge">${escapeHtml(card.lessonLabel)}</span>` : ""}
    </div>

    <div class="jp-lg" style="font-weight: 700;">
      ${formatCardJapanese(card, showFurigana)}
    </div>

    ${
      showReadingLine
        ? `<div class="jp-md" style="color: var(--primary); font-weight: 600;">
             ${escapeHtml(card.reading)}
           </div>`
        : ""
    }

    ${
      isKanji && card.romaji
        ? `<div class="text-muted" style="font-size: 0.85rem; max-width: 520px;">
             <strong>Stroke tip:</strong> ${escapeHtml(card.romaji)}
           </div>`
        : showRomaji && card.romaji
        ? `<div class="romaji">${escapeHtml(card.romaji)}</div>`
        : ""
    }

    <div style="font-size: 1.15rem; font-weight: 700; color: var(--text);">
      ${escapeHtml(card.en)}
    </div>

    ${
      card.notes
        ? `<div class="text-muted" style="font-size: 0.84rem; max-width: 520px;">
             ${escapeHtml(card.notes)}
           </div>`
        : ""
    }

    <div class="row-wrap" style="justify-content: center;">
      <button
        type="button"
        class="btn btn-sm btn-secondary"
        data-fc-speak="1.0"
        aria-label="Speak Japanese answer at 1.0x speed"
      >
        🔊 1.0x
      </button>
      <button
        type="button"
        class="btn btn-sm"
        data-fc-speak="0.7"
        aria-label="Speak Japanese answer at 0.7x slow speed"
      >
        🐢 0.7x
      </button>
    </div>
  `;
}

export function renderFlashcards(container, ctx) {
  if (!container) return;
  renderGeneration += 1;
  detachKeyHandler();

  const state = ctx?.state || {};
  const settings = state.settings || {};
  const showFurigana = settings.showFurigana !== false;
  const showRomaji = Boolean(settings.showRomaji);

  const requestedDeck = ctx?.flashcardDeck || "due";
  if (session.deckKey !== requestedDeck) {
    resetSession(requestedDeck, ctx);
  } else if (session.cards.length === 0 && !session.completed) {
    // Re-check empty dynamic decks (e.g., due/custom after adding new cards)
    session.cards = buildDeckCards(requestedDeck, ctx);
  }

  const vocabPool = getAllVocabList(ctx);
  const customCards = getCustomCards();
  const totalDueAll = getDueCards([
    ...vocabPool.map(mapVocabCard),
    ...customCards.map(mapCustomCard),
  ]).length;
  const deckDueCount = getDueCards(session.cards).length;
  const lessons = Array.isArray(ctx?.allLessons) ? ctx.allLessons : [];

  const switchDeck = (nextDeck) => {
    ctx?.setFlashcardDeck?.(nextDeck);
    resetSession(nextDeck, ctx);
    renderFlashcards(container, { ...ctx, flashcardDeck: nextDeck });
  };

  container.innerHTML = `
    <div class="stack-lg" data-kotopad-view="flashcards">
      <section class="card stack-sm">
        <div class="row-between">
          <div style="flex: 1 1 250px;">
            <label for="fc-deck-select" class="form-label" style="display: block; margin-bottom: 6px;">
              Study Deck
            </label>
            <select id="fc-deck-select" class="form-select">
              <option value="due" ${requestedDeck === "due" ? "selected" : ""}>
                Due SRS Reviews (${totalDueAll} due)
              </option>
              <option value="track1" ${requestedDeck === "track1" ? "selected" : ""}>
                Track I Vocabulary (Lessons 1–12)
              </option>
              <option value="track2" ${requestedDeck === "track2" ? "selected" : ""}>
                Track II Vocabulary (Lessons 13–23)
              </option>
              <option value="hiragana" ${requestedDeck === "hiragana" ? "selected" : ""}>
                Hiragana (${HIRAGANA.length} cards)
              </option>
              <option value="katakana" ${requestedDeck === "katakana" ? "selected" : ""}>
                Katakana (${KATAKANA.length} cards)
              </option>
              <option value="kanji" ${requestedDeck === "kanji" ? "selected" : ""}>
                Starter Kanji (${STARTER_KANJI.length} cards)
              </option>
              <option value="custom" ${requestedDeck === "custom" ? "selected" : ""}>
                My Custom Cards (${customCards.length})
              </option>
              ${
                lessons.length > 0
                  ? `<optgroup label="By Lesson">
                       ${lessons
                         .map((l) => {
                           const val = `lesson:${l.id}`;
                           return `<option value="${val}" ${requestedDeck === val ? "selected" : ""}>
                             Lesson ${l.id}: ${escapeHtml(l.title || "")}
                           </option>`;
                         })
                         .join("")}
                     </optgroup>`
                  : ""
              }
            </select>
          </div>

          <div class="stack-sm" style="gap: 6px;">
            <span class="form-label">Study Direction</span>
            <div class="seg-tabs" role="group" aria-label="Study direction">
              ${DIRECTIONS.map(
                (dir) => `
                <button
                  type="button"
                  class="seg-tab ${session.direction === dir.id ? "active" : ""}"
                  aria-pressed="${session.direction === dir.id ? "true" : "false"}"
                  data-fc-direction="${dir.id}"
                >
                  ${dir.label}
                </button>
              `
              ).join("")}
            </div>
          </div>
        </div>

        <div class="row-between" style="padding-top: 6px; border-top: 1px solid var(--border);">
          <div class="row-wrap">
            <span class="badge badge-primary">
              ${
                session.cards.length > 0 && !session.completed
                  ? `Card ${session.index + 1} / ${session.cards.length}`
                  : `0 / ${session.cards.length}`
              }
            </span>
            <span class="badge">Deck: ${session.cards.length} cards</span>
            <span class="badge badge-warning">Due in deck: ${deckDueCount}</span>
          </div>
          ${
            session.lastFeedback
              ? `<span class="badge badge-success">${escapeHtml(session.lastFeedback)}</span>`
              : `<span class="text-muted" style="font-size: 0.82rem;">Shortcuts: Space = Flip · 1–4 = Rate</span>`
          }
        </div>
      </section>

      <div id="fc-stage"></div>
    </div>
  `;

  container.querySelector("#fc-deck-select")?.addEventListener("change", (e) => {
    switchDeck(e.target.value);
  });

  container.querySelectorAll("[data-fc-direction]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextDir = btn.getAttribute("data-fc-direction");
      if (nextDir && nextDir !== session.direction) {
        session.direction = nextDir;
        session.flipped = false;
        renderFlashcards(container, ctx);
      }
    });
  });

  const stage = container.querySelector("#fc-stage");
  if (!stage) return;

  // Empty state
  if (session.cards.length === 0) {
    const isDue = requestedDeck === "due";
    const isCustom = requestedDeck === "custom";
    stage.innerHTML = `
      <div class="card stack" style="max-width: 620px; margin: 0 auto; text-align: center; padding: 32px 24px;">
        <div style="font-size: 2.2rem;">${isDue ? "🎉" : "🗂️"}</div>
        <h2 class="card-title" style="font-size: 1.35rem;">
          ${
            isDue
              ? "All caught up on due reviews!"
              : isCustom
              ? "No custom flashcards yet"
              : "No cards found in this deck"
          }
        </h2>
        <p class="card-subtitle" style="margin: 0 auto; max-width: 440px;">
          ${
            isDue
              ? "Every scheduled vocabulary and custom card is up to date. Jump into Track I vocabulary or kana decks anytime to keep practicing."
              : isCustom
              ? "Create your own custom Japanese flashcards in My Deck & App, or practice Track I vocabulary right now."
              : "Select another deck above or jump into Track I vocabulary."
          }
        </p>
        <div class="row-wrap" style="justify-content: center; margin-top: 8px;">
          <button type="button" id="fc-fallback-track1" class="btn btn-primary">
            Practice All Track I
          </button>
          ${
            isCustom
              ? `<button type="button" id="fc-go-custom" class="btn btn-secondary">
                   Open My Deck &amp; App
                 </button>`
              : `<button type="button" id="fc-go-lessons" class="btn btn-secondary">
                   Back to Lessons
                 </button>`
          }
        </div>
      </div>
    `;

    stage.querySelector("#fc-fallback-track1")?.addEventListener("click", () => {
      switchDeck("track1");
    });
    stage.querySelector("#fc-go-custom")?.addEventListener("click", () => {
      ctx?.navigate?.("custom");
    });
    stage.querySelector("#fc-go-lessons")?.addEventListener("click", () => {
      ctx?.navigate?.("roadmap");
    });
    return;
  }

  // Session complete state
  if (session.completed || session.index >= session.cards.length) {
    stage.innerHTML = `
      <div class="card stack" style="max-width: 620px; margin: 0 auto; text-align: center; padding: 32px 24px;">
        <div style="font-size: 2.3rem;">✨</div>
        <h2 class="card-title" style="font-size: 1.4rem;">Session Complete!</h2>
        <p class="card-subtitle" style="margin: 0 auto;">
          You reviewed ${session.reviewedCount} card${session.reviewedCount === 1 ? "" : "s"} in this deck.
        </p>
        <div class="row-wrap" style="justify-content: center;">
          <span class="badge">Again: ${session.ratings.again}</span>
          <span class="badge badge-warning">Hard: ${session.ratings.hard}</span>
          <span class="badge badge-primary">Good: ${session.ratings.good}</span>
          <span class="badge badge-success">Easy: ${session.ratings.easy}</span>
        </div>
        <div class="row-wrap" style="justify-content: center; margin-top: 8px;">
          <button type="button" id="fc-study-again-btn" class="btn btn-primary">
            Study Again
          </button>
          <button type="button" id="fc-back-lessons-btn" class="btn btn-secondary">
            Back to Lessons
          </button>
        </div>
      </div>
    `;

    stage.querySelector("#fc-study-again-btn")?.addEventListener("click", () => {
      resetSession(requestedDeck, ctx);
      renderFlashcards(container, ctx);
    });

    stage.querySelector("#fc-back-lessons-btn")?.addEventListener("click", () => {
      ctx?.navigate?.("roadmap");
    });
    return;
  }

  // Active card state
  const card = session.cards[session.index];
  const srs = getSRSCard(card.id);
  const intervals = previewIntervals(card.id);
  const srsStatus =
    srs.reps === 0 && srs.lastReviewed === 0
      ? "New"
      : `Reps ${srs.reps} · ${srs.interval >= 1 ? `${Math.round(srs.interval)}d` : "<1d"}`;

  stage.innerHTML = `
    <div class="stack">
      <div class="flashcard-scene">
        <div
          id="fc-card"
          class="flashcard-card ${session.flipped ? "is-flipped" : ""}"
          role="button"
          tabindex="0"
          aria-pressed="${session.flipped ? "true" : "false"}"
          aria-label="Flashcard. Press Space or click to flip."
          style="min-height: 350px;"
        >
          <div class="flashcard-face flashcard-face--front">
            ${renderCardFrontHtml(card, session.direction, showFurigana, srsStatus)}
          </div>
          <div class="flashcard-face flashcard-face--back" style="overflow-y: auto;">
            ${renderCardBackHtml(card, showFurigana, showRomaji)}
          </div>
        </div>
      </div>

      <div
        id="fc-srs-bar"
        class="srs-buttons"
        aria-label="Spaced repetition rating"
        style="${session.flipped ? "" : "opacity: 0.72;"}"
      >
        ${RATING_OPTIONS.map(
          (opt) => `
          <button
            type="button"
            class="srs-btn ${opt.cls}"
            data-rating="${opt.key}"
            data-quality="${opt.quality}"
          >
            <span>${opt.label} <small style="opacity: 0.7;">(${opt.shortcut})</small></span>
            <span class="srs-interval">${escapeHtml(intervals[opt.key] || "")}</span>
          </button>
        `
        ).join("")}
      </div>

      <p id="fc-srs-hint" class="text-muted" style="text-align: center; font-size: 0.85rem; margin: 0;">
        ${
          session.flipped
            ? "Rate your recall (or press 1, 2, 3, or 4) to schedule the next SM-2 review."
            : "Flip the card (tap or press Space) to reveal the answer, then rate your recall."
        }
      </p>
    </div>
  `;

  const sceneEl = stage.querySelector(".flashcard-scene");
  const cardEl = stage.querySelector("#fc-card");
  const srsBar = stage.querySelector("#fc-srs-bar");
  const srsHint = stage.querySelector("#fc-srs-hint");

  const toggleFlip = () => {
    session.flipped = !session.flipped;
    if (cardEl) {
      cardEl.classList.toggle("is-flipped", session.flipped);
      cardEl.setAttribute("aria-pressed", String(session.flipped));
    }
    if (srsBar) {
      srsBar.style.opacity = session.flipped ? "1" : "0.72";
    }
    if (srsHint) {
      srsHint.textContent = session.flipped
        ? "Rate your recall (or press 1, 2, 3, or 4) to schedule the next SM-2 review."
        : "Flip the card (tap or press Space) to reveal the answer, then rate your recall.";
    }
    if (session.flipped && settings.autoSpeak && card.speakText) {
      speakJapanese(card.speakText, { rate: 1.0 });
    }
  };

  const handleRate = (quality) => {
    const opt = RATING_OPTIONS.find((o) => o.quality === Number(quality)) || RATING_OPTIONS[2];
    const nextInterval = intervals[opt.key] || "";
    const xpGain = opt.quality < 3 ? 2 : opt.quality === 3 ? 5 : opt.quality === 5 ? 12 : 10;

    session.ratings[opt.key] += 1;
    session.reviewedCount += 1;
    session.flipped = false;
    session.lastFeedback = `${opt.label}${nextInterval ? ` (${nextInterval})` : ""} · +${xpGain} XP`;

    if (session.index + 1 >= session.cards.length) {
      session.completed = true;
    } else {
      session.index += 1;
    }

    const beforeGen = renderGeneration;
    reviewSRSCard(card.id, opt.quality);

    if (renderGeneration === beforeGen) {
      renderFlashcards(container, ctx);
    }
  };

  cardEl?.querySelectorAll("[data-fc-speak]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rate = Number(btn.getAttribute("data-fc-speak") || 1.0);
      const spoke = speakJapanese(card.speakText, { rate });
      if (!spoke) {
        ctx?.showToast?.("Speech synthesis is unavailable on this device.", "warning");
      }
    });
  });

  cardEl?.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    toggleFlip();
  });

  stage.querySelectorAll("[data-quality]").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleRate(Number(btn.getAttribute("data-quality")));
    });
  });

  activeKeyHandler = (e) => {
    if (!sceneEl || !document.body.contains(sceneEl)) {
      detachKeyHandler();
      return;
    }
    const tag = e.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === "Enter" && e.target === cardEl) {
      e.preventDefault();
      toggleFlip();
      return;
    }

    if (e.code === "Space" || e.key === " ") {
      if (tag === "BUTTON" && !e.target.closest(".flashcard-scene")) return;
      e.preventDefault();
      toggleFlip();
      return;
    }

    if (session.flipped) {
      const match = RATING_OPTIONS.find((opt) => opt.shortcut === e.key);
      if (match) {
        e.preventDefault();
        handleRate(match.quality);
      }
    }
  };
  document.addEventListener("keydown", activeKeyHandler);
}
