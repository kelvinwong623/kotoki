import { speakJapanese, formatJapanese, stripFurigana, escapeHtml } from "../audio.js";
import { addXP, markLessonProgress, getDueCards } from "../state.js";

let selectedTrack = 1;
let activeSubTab = "grammar"; // "grammar" | "vocab" | "quiz"
let currentLessonId = null;
let vocabQuery = "";
let quizState = null;
let renderGeneration = 0;

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getLessonTrack(lesson) {
  if (lesson?.track === 1 || lesson?.track === 2) return lesson.track;
  return Number(lesson?.id) >= 13 ? 2 : 1;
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

function createQuizSession(lesson) {
  const questions = (lesson?.quiz || []).map((q) => {
    if (q.type === "build") {
      return {
        question: q,
        shuffledTiles: shuffleArray(q.tiles || []),
        pickedIndices: [],
        graded: false,
        isCorrect: false,
      };
    }
    return {
      question: q,
      selectedOption: null,
      graded: false,
      isCorrect: false,
    };
  });

  return {
    lessonId: lesson.id,
    activeIndex: 0,
    questions,
    completed: false,
    xpAwarded: 0,
    correctCount: 0,
    pct: 0,
  };
}

function ensureLessonSession(lesson) {
  if (currentLessonId !== lesson.id) {
    currentLessonId = lesson.id;
    activeSubTab = "grammar";
    vocabQuery = "";
    quizState = createQuizSession(lesson);
    selectedTrack = getLessonTrack(lesson);
  } else if (!quizState || quizState.lessonId !== lesson.id) {
    quizState = createQuizSession(lesson);
  }
}

function cloneCtxWithStatePatch(ctx, { lessonId, lessonPatch, statsPatch } = {}) {
  const baseState = ctx?.state || {};
  return {
    ...ctx,
    state: {
      ...baseState,
      stats: statsPatch ? { ...(baseState.stats || {}), ...statsPatch } : baseState.stats,
      lessons: lessonId && lessonPatch
        ? { ...(baseState.lessons || {}), [lessonId]: lessonPatch }
        : baseState.lessons,
    },
  };
}

function renderDashboard(container, ctx) {
  const state = ctx?.state || {};
  const settings = state.settings || {};
  const showFurigana = settings.showFurigana !== false;
  const lessons = Array.isArray(ctx?.allLessons) ? ctx.allLessons : [];
  const lessonProgressMap = state.lessons || {};

  const totalLessons = lessons.length || 23;
  const completedLessons = lessons.filter((l) => Boolean(lessonProgressMap[l.id]?.completed)).length;
  const progressPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const totalXP = Number(state.stats?.xp || 0);

  const duePool = [
    ...getAllVocabList(ctx),
    ...(Array.isArray(state.customCards) ? state.customCards : []),
  ];
  const dueCount = getDueCards(duePool).length;

  const trackLessons = lessons.filter((l) => getLessonTrack(l) === selectedTrack);

  container.innerHTML = `
    <div class="stack-lg" data-kotopad-view="roadmap" data-kotopad-lesson-id="">
      <section class="card">
        <div class="row-between" style="align-items: flex-start;">
          <div class="stack-sm" style="flex: 1 1 320px;">
            <div class="row-wrap">
              <span class="badge badge-primary">KotoPad Curriculum</span>
              <span class="badge">${completedLessons} / ${totalLessons} Lessons Complete (${progressPct}%)</span>
            </div>
            <h2 class="card-title" style="font-size: clamp(1.25rem, 2.2vw, 1.55rem);">
              Japanese Learning Roadmap
            </h2>
            <p class="card-subtitle" style="margin-top: 0;">
              Follow the 23-lesson progression from N5 basics to N4 conversation, or jump straight into spaced-repetition reviews.
            </p>
            <div class="progress-bar" aria-label="Overall curriculum completion ${progressPct}%">
              <div class="progress-fill" style="width: ${progressPct}%;"></div>
            </div>
          </div>

          <div class="stack-sm" style="min-width: 220px; align-items: stretch;">
            <div class="row-wrap" style="justify-content: flex-end;">
              <span class="stat-pill stat-pill--xp">★ ${totalXP.toLocaleString()} XP</span>
              <span class="stat-pill">🗂 ${dueCount} Due</span>
            </div>
            <button type="button" id="roadmap-study-due-btn" class="btn btn-accent">
              Study Due Cards (${dueCount})
            </button>
          </div>
        </div>
      </section>

      <div class="row-between">
        <div class="seg-tabs" role="tablist" aria-label="Curriculum Tracks">
          <button
            type="button"
            role="tab"
            class="seg-tab ${selectedTrack === 1 ? "active" : ""}"
            aria-selected="${selectedTrack === 1 ? "true" : "false"}"
            data-track-tab="1"
          >
            Track I (Lessons 1–12 · N5 Foundation)
          </button>
          <button
            type="button"
            role="tab"
            class="seg-tab ${selectedTrack === 2 ? "active" : ""}"
            aria-selected="${selectedTrack === 2 ? "true" : "false"}"
            data-track-tab="2"
          >
            Track II (Lessons 13–23 · N4 Bridge)
          </button>
        </div>

        <span class="text-muted" style="font-size: 0.875rem; font-weight: 600;">
          ${trackLessons.length} Lessons in Track ${selectedTrack === 1 ? "I" : "II"}
        </span>
      </div>

      <section class="lesson-grid" aria-label="Lessons list">
        ${trackLessons
          .map((lesson) => {
            const p = lessonProgressMap[lesson.id] || {};
            const isCompleted = Boolean(p.completed);
            const isGrammarRead = Boolean(p.grammarRead);
            const bestScore = typeof p.quizBestScore === "number" ? p.quizBestScore : null;
            const grammarCount = Array.isArray(lesson.grammar) ? lesson.grammar.length : 0;
            const vocabCount = Array.isArray(lesson.vocab) ? lesson.vocab.length : 0;
            const quizCount = Array.isArray(lesson.quiz) ? lesson.quiz.length : 0;
            const cardPct = isCompleted ? 100 : isGrammarRead ? 50 : 0;

            return `
              <button
                type="button"
                class="lesson-card card--interactive ${isCompleted ? "is-completed" : ""}"
                data-open-lesson="${lesson.id}"
                style="text-align: left; width: 100%;"
              >
                <div class="stack-sm" style="width: 100%;">
                  <div class="row-between" style="align-items: center;">
                    <span class="badge ${isCompleted ? "badge-success" : "badge-primary"}">
                      Lesson ${lesson.id}
                    </span>
                    <div class="row-wrap" style="gap: 6px;">
                      ${isCompleted ? `<span class="badge badge-success">✓ Completed</span>` : ""}
                      ${!isCompleted && isGrammarRead ? `<span class="badge badge-primary">Grammar Studied</span>` : ""}
                      ${bestScore !== null ? `<span class="badge badge-warning">Best ${bestScore}%</span>` : ""}
                    </div>
                  </div>

                  <div>
                    <div class="jp-md" style="color: var(--primary); font-weight: 700;">
                      ${formatJapanese(lesson.japaneseTitle || "", { showFurigana })}
                    </div>
                    <h3 class="card-title" style="margin-top: 2px;">
                      ${escapeHtml(lesson.title || "")}
                    </h3>
                    <p class="card-subtitle">
                      ${escapeHtml(lesson.subtitle || "")}
                    </p>
                  </div>
                </div>

                <div class="stack-sm" style="width: 100%;">
                  <div class="row-wrap text-muted" style="font-size: 0.78rem; font-weight: 600;">
                    <span>${grammarCount} Grammar</span>
                    <span>·</span>
                    <span>${vocabCount} Vocab</span>
                    <span>·</span>
                    <span>${quizCount} Quiz</span>
                  </div>
                  <div class="progress-bar" aria-hidden="true">
                    <div class="progress-fill" style="width: ${cardPct}%;"></div>
                  </div>
                </div>
              </button>
            `;
          })
          .join("")}
      </section>
    </div>
  `;

  container.querySelector("#roadmap-study-due-btn")?.addEventListener("click", () => {
    ctx?.setFlashcardDeck?.("due");
    ctx?.navigate?.("flashcards");
  });

  container.querySelectorAll("[data-track-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextTrack = Number(btn.getAttribute("data-track-tab"));
      if (nextTrack === 1 || nextTrack === 2) {
        selectedTrack = nextTrack;
        renderRoadmap(container, ctx);
      }
    });
  });

  container.querySelectorAll("[data-open-lesson]").forEach((cardBtn) => {
    cardBtn.addEventListener("click", () => {
      const lessonId = Number(cardBtn.getAttribute("data-open-lesson"));
      const beforeGen = renderGeneration;
      ctx?.setActiveLessonId?.(lessonId);
      if (renderGeneration === beforeGen) {
        renderRoadmap(container, { ...ctx, activeLessonId: lessonId });
      }
    });
  });
}

function renderGrammarTab(panel, lesson, ctx, progress, handleMarkGrammar) {
  const settings = ctx?.state?.settings || {};
  const showFurigana = settings.showFurigana !== false;
  const showRomaji = Boolean(settings.showRomaji);
  const grammarList = Array.isArray(lesson.grammar) ? lesson.grammar : [];
  const grammarRead = Boolean(progress?.grammarRead);

  panel.innerHTML = `
    <div class="stack">
      ${grammarList
        .map(
          (g, idx) => `
          <article class="card stack-sm">
            <div class="row-between" style="align-items: flex-start;">
              <div>
                <span class="badge" style="margin-bottom: 6px;">Point ${idx + 1}</span>
                <h3 class="card-title">${escapeHtml(g.title || "")}</h3>
              </div>
              <span class="grammar-pattern">${escapeHtml(g.pattern || "")}</span>
            </div>

            ${g.summary ? `<p style="margin: 0; font-weight: 600;">${escapeHtml(g.summary)}</p>` : ""}

            <p style="margin: 0; color: var(--text);">${escapeHtml(g.explanation || "")}</p>

            ${
              g.tip
                ? `<div class="card-muted" style="border-left: 3px solid var(--warning);">
                     <strong style="color: var(--warning);">Study Tip:</strong>
                     <span>${escapeHtml(g.tip)}</span>
                   </div>`
                : ""
            }

            ${
              Array.isArray(g.examples) && g.examples.length > 0
                ? `<div class="stack-sm" style="margin-top: 4px;">
                     <div class="text-muted" style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;">
                       Examples
                     </div>
                     ${g.examples
                       .map(
                         (ex, exIdx) => `
                         <div class="dialogue-line">
                           <div class="row-between" style="align-items: flex-start;">
                             <div class="stack-sm" style="gap: 3px; flex: 1 1 260px;">
                               <div class="jp-md">
                                 ${formatJapanese(ex.jp || "", { showFurigana })}
                               </div>
                               ${
                                 showRomaji && ex.romaji
                                   ? `<div class="romaji">${escapeHtml(ex.romaji)}</div>`
                                   : ""
                               }
                               <div style="font-size: 0.94rem;">${escapeHtml(ex.en || "")}</div>
                             </div>
                             <div class="row" style="gap: 6px; flex-shrink: 0;">
                               <button
                                 type="button"
                                 class="btn btn-sm btn-secondary"
                                 data-speak-grammar="${idx}:${exIdx}"
                                 data-rate="1.0"
                                 aria-label="Play example at 1.0x speed: ${escapeHtml(stripFurigana(ex.jp || ""))}"
                               >
                                 🔊 1.0x
                               </button>
                               <button
                                 type="button"
                                 class="btn btn-sm"
                                 data-speak-grammar="${idx}:${exIdx}"
                                 data-rate="0.7"
                                 aria-label="Play example at 0.7x slow speed: ${escapeHtml(stripFurigana(ex.jp || ""))}"
                               >
                                 🐢 0.7x
                               </button>
                             </div>
                           </div>
                         </div>
                       `
                       )
                       .join("")}
                   </div>`
                : ""
            }
          </article>
        `
        )
        .join("")}

      <div class="card row-between">
        <div>
          <h4 style="margin: 0;">Finished reading this lesson's grammar?</h4>
          <p class="card-subtitle" style="margin: 2px 0 0;">
            Record your progress and earn +15 XP toward your daily goal.
          </p>
        </div>
        <button
          type="button"
          id="grammar-mark-studied-btn"
          class="btn ${grammarRead ? "btn-success" : "btn-primary"}"
          ${grammarRead ? "disabled" : ""}
        >
          ${grammarRead ? "✓ Grammar Studied" : "Mark Grammar Studied (+15 XP)"}
        </button>
      </div>
    </div>
  `;

  panel.querySelectorAll("[data-speak-grammar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [gIdxStr, exIdxStr] = (btn.getAttribute("data-speak-grammar") || "").split(":");
      const rate = Number(btn.getAttribute("data-rate") || 1.0);
      const ex = grammarList[Number(gIdxStr)]?.examples?.[Number(exIdxStr)];
      if (ex?.jp) {
        const spoke = speakJapanese(ex.jp, { rate });
        if (!spoke) {
          ctx?.showToast?.("Speech synthesis is unavailable on this device.", "warning");
        }
      }
    });
  });

  panel.querySelector("#grammar-mark-studied-btn")?.addEventListener("click", handleMarkGrammar);
}

function renderVocabRowsMarkup(vocabItems, showRomaji) {
  if (vocabItems.length === 0) {
    return `
      <div class="card-muted" style="text-align: center; padding: 24px;">
        <p class="text-muted" style="margin: 0;">No vocabulary words match your search.</p>
      </div>
    `;
  }

  return vocabItems
    .map(
      (v) => `
      <div class="vocab-row">
        <div class="stack-sm" style="gap: 2px; flex: 1 1 240px;">
          <div class="row-wrap" style="gap: 8px; align-items: baseline;">
            <span class="jp-md" style="font-weight: 700;">${escapeHtml(v.jp || "")}</span>
            ${
              v.reading && v.reading !== v.jp
                ? `<span class="jp text-muted" style="font-size: 0.95rem;">(${escapeHtml(v.reading)})</span>`
                : ""
            }
            ${v.pos ? `<span class="badge">${escapeHtml(v.pos)}</span>` : ""}
          </div>
          ${showRomaji && v.romaji ? `<div class="romaji">${escapeHtml(v.romaji)}</div>` : ""}
          <div style="font-weight: 500;">${escapeHtml(v.en || "")}</div>
        </div>
        <button
          type="button"
          class="btn btn-sm btn-secondary"
          data-speak-vocab-id="${escapeHtml(v.id || "")}"
          aria-label="Listen to ${escapeHtml(v.reading || v.jp || "")}"
        >
          🔊 Listen
        </button>
      </div>
    `
    )
    .join("");
}

function renderVocabTab(panel, lesson, ctx) {
  const showRomaji = Boolean(ctx?.state?.settings?.showRomaji);
  const allVocab = Array.isArray(lesson.vocab) ? lesson.vocab : [];

  const filterList = (query) => {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return allVocab;
    return allVocab.filter((v) =>
      [v.jp, v.reading, v.romaji, v.en, v.pos]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(q))
    );
  };

  panel.innerHTML = `
    <div class="card stack">
      <div class="row-between">
        <div style="flex: 1 1 260px;">
          <label for="lesson-vocab-search" class="sr-only">Search lesson vocabulary</label>
          <input
            id="lesson-vocab-search"
            type="search"
            class="form-input"
            placeholder="Search Japanese, reading, romaji, or English..."
            value="${escapeHtml(vocabQuery)}"
          />
        </div>
        <button type="button" id="vocab-practice-flashcards-btn" class="btn btn-primary">
          Practice This Lesson in Flashcards
        </button>
      </div>

      <div id="lesson-vocab-list" class="vocab-list">
        ${renderVocabRowsMarkup(filterList(vocabQuery), showRomaji)}
      </div>
    </div>
  `;

  const listEl = panel.querySelector("#lesson-vocab-list");
  const attachSpeakListeners = () => {
    listEl?.querySelectorAll("[data-speak-vocab-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-speak-vocab-id");
        const entry = allVocab.find((v) => String(v.id) === String(id));
        if (entry) {
          const spoke = speakJapanese(entry.reading || entry.jp || "");
          if (!spoke) {
            ctx?.showToast?.("Speech synthesis is unavailable on this device.", "warning");
          }
        }
      });
    });
  };
  attachSpeakListeners();

  panel.querySelector("#lesson-vocab-search")?.addEventListener("input", (e) => {
    vocabQuery = e.target.value;
    if (listEl) {
      listEl.innerHTML = renderVocabRowsMarkup(filterList(vocabQuery), showRomaji);
      attachSpeakListeners();
    }
  });

  panel.querySelector("#vocab-practice-flashcards-btn")?.addEventListener("click", () => {
    ctx?.setFlashcardDeck?.(`lesson:${lesson.id}`);
    ctx?.navigate?.("flashcards");
  });
}

function renderQuizTab(panel, lesson, ctx, onRefreshView) {
  const showFurigana = ctx?.state?.settings?.showFurigana !== false;
  const session = quizState;
  const questions = session?.questions || [];

  if (questions.length === 0) {
    panel.innerHTML = `
      <div class="card">
        <p class="text-muted" style="margin: 0;">No quiz questions are available for this lesson yet.</p>
      </div>
    `;
    return;
  }

  const answeredCount = questions.filter((q) => q.graded).length;
  const correctCount = questions.filter((q) => q.isCorrect).length;
  const totalCount = questions.length;
  const activeIdx = Math.min(Math.max(0, session.activeIndex), totalCount - 1);
  const current = questions[activeIdx];
  const q = current.question;

  const finalizeIfAllAnswered = (activeCtx) => {
    const done = questions.every((item) => item.graded);
    if (!done || session.completed) return activeCtx;

    const correct = questions.filter((item) => item.isCorrect).length;
    const pct = Math.round((correct / totalCount) * 100);
    const earnedXP = correct * 10;

    session.completed = true;
    session.correctCount = correct;
    session.pct = pct;
    session.xpAwarded = earnedXP;

    const beforeGen = renderGeneration;
    const updatedLesson = markLessonProgress(lesson.id, {
      quizBestScore: pct,
      completed: pct >= 60,
    });
    const updatedStats = earnedXP > 0 ? addXP(earnedXP, "quiz") : null;

    ctx?.showToast?.(
      pct >= 60
        ? `Quiz passed (${pct}%)! +${earnedXP} XP`
        : `Quiz finished (${pct}%). +${earnedXP} XP`,
      pct >= 60 ? "success" : "warning"
    );

    if (renderGeneration !== beforeGen) {
      return null; // Host already re-rendered via subscribe
    }

    return cloneCtxWithStatePatch(activeCtx, {
      lessonId: lesson.id,
      lessonPatch: updatedLesson,
      statsPatch: updatedStats,
    });
  };

  panel.innerHTML = `
    <div class="stack">
      ${
        session.completed
          ? `
          <section
            class="card"
            style="border-color: ${session.pct >= 60 ? "var(--success)" : "var(--warning)"}; background: ${
              session.pct >= 60 ? "var(--success-soft)" : "var(--warning-soft)"
            };"
          >
            <div class="row-between">
              <div class="stack-sm" style="gap: 4px;">
                <span class="badge ${session.pct >= 60 ? "badge-success" : "badge-warning"}">
                  ${session.pct >= 60 ? "✓ Lesson Completed" : "Keep Practicing (60%+ to Complete)"}
                </span>
                <h3 class="card-title" style="font-size: 1.25rem;">
                  Score: ${session.correctCount}/${totalCount} (${session.pct}%)
                </h3>
                <p style="margin: 0; font-weight: 600;">
                  Earned +${session.xpAwarded} XP for this quiz attempt.
                </p>
              </div>
              <button type="button" id="quiz-retry-btn" class="btn btn-primary">
                Retry Quiz
              </button>
            </div>
          </section>
        `
          : ""
      }

      <div class="card stack">
        <div class="row-between">
          <div class="row-wrap" role="tablist" aria-label="Quiz questions">
            ${questions
              .map((item, idx) => {
                const isCurrent = idx === activeIdx;
                let stateClass = "";
                if (item.graded) {
                  stateClass = item.isCorrect ? "btn-success" : "btn-danger";
                } else if (isCurrent) {
                  stateClass = "btn-primary";
                }
                return `
                  <button
                    type="button"
                    class="btn btn-sm ${stateClass}"
                    data-quiz-step="${idx}"
                    aria-label="Question ${idx + 1}${item.graded ? (item.isCorrect ? " (correct)" : " (incorrect)") : ""}"
                    style="min-width: 44px;"
                  >
                    ${idx + 1}
                  </button>
                `;
              })
              .join("")}
          </div>
          <span class="badge badge-primary">
            Question ${activeIdx + 1} / ${totalCount} · ${correctCount}/${answeredCount} Correct
          </span>
        </div>

        <div class="stack-sm">
          <span class="badge" style="align-self: flex-start;">
            ${q.type === "build" ? "Sentence Builder" : "Multiple Choice"}
          </span>
          <h3 class="card-title" style="font-size: 1.15rem;">
            ${escapeHtml(q.prompt || "")}
          </h3>
          ${
            q.jpHint
              ? `<div class="card-muted jp-lg" style="padding: 14px 16px;">
                   ${formatJapanese(q.jpHint, { showFurigana })}
                 </div>`
              : ""
          }
        </div>

        ${
          q.type === "mc"
            ? `
            <div class="quiz-options">
              ${(q.options || [])
                .map((opt, optIdx) => {
                  let cls = "";
                  if (current.graded) {
                    if (opt === q.answer) {
                      cls = "is-correct";
                    } else if (opt === current.selectedOption) {
                      cls = "is-wrong";
                    }
                  }
                  return `
                    <button
                      type="button"
                      class="quiz-option ${cls}"
                      data-mc-opt="${optIdx}"
                      ${current.graded ? "disabled" : ""}
                    >
                      <span class="badge" style="flex-shrink: 0;">${String.fromCharCode(65 + optIdx)}</span>
                      <span class="jp">${escapeHtml(opt)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `
            : `
            <div class="stack-sm">
              <div class="text-muted" style="font-size: 0.85rem; font-weight: 600;">
                Your Sentence (tap a placed tile to return it):
              </div>
              <div
                class="tile-answer-zone ${
                  current.graded ? (current.isCorrect ? "is-correct" : "is-wrong") : ""
                }"
                style="${
                  current.graded
                    ? current.isCorrect
                      ? "border-color: var(--success); background: var(--success-soft);"
                      : "border-color: var(--danger); background: var(--danger-soft);"
                    : ""
                }"
              >
                ${
                  current.pickedIndices.length === 0
                    ? `<span class="text-muted" style="font-size: 0.9rem;">Tap word tiles below in the right order...</span>`
                    : current.pickedIndices
                        .map(
                          (tileIdx, pos) => `
                          <button
                            type="button"
                            class="word-tile"
                            data-picked-pos="${pos}"
                            ${current.graded ? "disabled" : ""}
                          >
                            ${escapeHtml(current.shuffledTiles[tileIdx] || "")}
                          </button>
                        `
                        )
                        .join("")
                }
              </div>

              <div class="text-muted" style="font-size: 0.85rem; font-weight: 600; margin-top: 4px;">
                Word Bank:
              </div>
              <div class="tile-bank">
                ${current.shuffledTiles
                  .map((token, tileIdx) => {
                    const isUsed = current.pickedIndices.includes(tileIdx);
                    return `
                      <button
                        type="button"
                        class="word-tile ${isUsed ? "is-used" : ""}"
                        data-bank-idx="${tileIdx}"
                        ${isUsed || current.graded ? "disabled" : ""}
                      >
                        ${escapeHtml(token)}
                      </button>
                    `;
                  })
                  .join("")}
              </div>

              <div class="row-wrap" style="margin-top: 4px;">
                <button
                  type="button"
                  id="quiz-build-check"
                  class="btn btn-primary"
                  ${current.graded || current.pickedIndices.length === 0 ? "disabled" : ""}
                >
                  Check Answer
                </button>
                <button
                  type="button"
                  id="quiz-build-clear"
                  class="btn"
                  ${current.graded || current.pickedIndices.length === 0 ? "disabled" : ""}
                >
                  Clear
                </button>
              </div>
            </div>
          `
        }

        ${
          current.graded
            ? `
            <div
              class="card-muted stack-sm"
              style="border-left: 4px solid ${current.isCorrect ? "var(--success)" : "var(--danger)"};"
            >
              <div class="row-wrap">
                <span class="badge ${current.isCorrect ? "badge-success" : "badge-accent"}">
                  ${current.isCorrect ? "✓ Correct!" : "✗ Not quite"}
                </span>
                ${
                  !current.isCorrect && q.type === "build"
                    ? `<span class="jp" style="font-weight: 700;">
                         Answer: ${escapeHtml((q.answer || []).join(" "))}
                       </span>`
                    : ""
                }
              </div>
              ${q.explanation ? `<p style="margin: 0;">${escapeHtml(q.explanation)}</p>` : ""}
            </div>
          `
            : ""
        }

        <div class="row-between" style="padding-top: 6px; border-top: 1px solid var(--border);">
          <button
            type="button"
            id="quiz-prev-btn"
            class="btn"
            ${activeIdx === 0 ? "disabled" : ""}
          >
            ← Previous
          </button>
          <button
            type="button"
            id="quiz-next-btn"
            class="btn btn-secondary"
            ${activeIdx >= totalCount - 1 ? "disabled" : ""}
          >
            Next Question →
          </button>
        </div>
      </div>
    </div>
  `;

  panel.querySelector("#quiz-retry-btn")?.addEventListener("click", () => {
    quizState = createQuizSession(lesson);
    renderQuizTab(panel, lesson, ctx, onRefreshView);
  });

  panel.querySelectorAll("[data-quiz-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      session.activeIndex = Number(btn.getAttribute("data-quiz-step"));
      renderQuizTab(panel, lesson, ctx, onRefreshView);
    });
  });

  panel.querySelector("#quiz-prev-btn")?.addEventListener("click", () => {
    if (session.activeIndex > 0) {
      session.activeIndex -= 1;
      renderQuizTab(panel, lesson, ctx, onRefreshView);
    }
  });

  panel.querySelector("#quiz-next-btn")?.addEventListener("click", () => {
    if (session.activeIndex < totalCount - 1) {
      session.activeIndex += 1;
      renderQuizTab(panel, lesson, ctx, onRefreshView);
    }
  });

  if (q.type === "mc") {
    panel.querySelectorAll("[data-mc-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (current.graded) return;
        const optIdx = Number(btn.getAttribute("data-mc-opt"));
        const chosen = q.options?.[optIdx];
        current.selectedOption = chosen;
        current.graded = true;
        current.isCorrect = chosen === q.answer;

        const nextCtx = finalizeIfAllAnswered(ctx);
        if (nextCtx === null) return; // Host re-rendered whole studio via subscribe
        if (session.completed && onRefreshView) {
          onRefreshView(nextCtx);
        } else {
          renderQuizTab(panel, lesson, nextCtx, onRefreshView);
        }
      });
    });
  } else {
    panel.querySelectorAll("[data-bank-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (current.graded) return;
        const tileIdx = Number(btn.getAttribute("data-bank-idx"));
        if (!current.pickedIndices.includes(tileIdx)) {
          current.pickedIndices.push(tileIdx);
          renderQuizTab(panel, lesson, ctx, onRefreshView);
        }
      });
    });

    panel.querySelectorAll("[data-picked-pos]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (current.graded) return;
        const pos = Number(btn.getAttribute("data-picked-pos"));
        current.pickedIndices.splice(pos, 1);
        renderQuizTab(panel, lesson, ctx, onRefreshView);
      });
    });

    panel.querySelector("#quiz-build-clear")?.addEventListener("click", () => {
      if (current.graded) return;
      current.pickedIndices = [];
      renderQuizTab(panel, lesson, ctx, onRefreshView);
    });

    panel.querySelector("#quiz-build-check")?.addEventListener("click", () => {
      if (current.graded || current.pickedIndices.length === 0) return;
      const pickedTokens = current.pickedIndices.map((idx) => current.shuffledTiles[idx]);
      const expectedTokens = Array.isArray(q.answer) ? q.answer : [];
      const matches =
        pickedTokens.join("") === expectedTokens.join("") ||
        (pickedTokens.length === expectedTokens.length &&
          pickedTokens.every((tok, i) => tok === expectedTokens[i]));

      current.graded = true;
      current.isCorrect = matches;

      const nextCtx = finalizeIfAllAnswered(ctx);
      if (nextCtx === null) return;
      if (session.completed && onRefreshView) {
        onRefreshView(nextCtx);
      } else {
        renderQuizTab(panel, lesson, nextCtx, onRefreshView);
      }
    });
  }
}

function renderLessonStudio(container, ctx, lesson) {
  ensureLessonSession(lesson);
  const state = ctx?.state || {};
  const showFurigana = state.settings?.showFurigana !== false;
  const progress = state.lessons?.[lesson.id] || {};
  const grammarRead = Boolean(progress.grammarRead);
  const isCompleted = Boolean(progress.completed);
  const bestScore = typeof progress.quizBestScore === "number" ? progress.quizBestScore : null;
  const trackLabel = getLessonTrack(lesson) === 2 ? "Track II" : "Track I";

  const handleMarkGrammarStudied = () => {
    if (progress.grammarRead) {
      ctx?.showToast?.("Grammar already marked as studied.", "info");
      return;
    }
    const beforeGen = renderGeneration;
    const updatedLesson = markLessonProgress(lesson.id, { grammarRead: true });
    const updatedStats = addXP(15, "grammar");
    ctx?.showToast?.("Grammar marked studied! +15 XP", "success");

    if (renderGeneration === beforeGen) {
      const nextCtx = cloneCtxWithStatePatch(ctx, {
        lessonId: lesson.id,
        lessonPatch: updatedLesson,
        statsPatch: updatedStats,
      });
      renderRoadmap(container, nextCtx);
    }
  };

  container.innerHTML = `
    <div class="stack" data-kotopad-view="roadmap" data-kotopad-lesson-id="${lesson.id}">
      <header class="card stack-sm">
        <div class="row-between">
          <button type="button" id="lesson-back-btn" class="btn btn-ghost">
            ← Back to Roadmap
          </button>

          <div class="row-wrap">
            ${isCompleted ? `<span class="badge badge-success">✓ Lesson Completed</span>` : ""}
            ${bestScore !== null ? `<span class="badge badge-warning">Best Quiz: ${bestScore}%</span>` : ""}
            <button
              type="button"
              id="lesson-header-grammar-btn"
              class="btn btn-sm ${grammarRead ? "btn-success" : "btn-secondary"}"
              ${grammarRead ? "disabled" : ""}
            >
              ${grammarRead ? "✓ Grammar Studied" : "Mark Grammar Studied"}
            </button>
          </div>
        </div>

        <div class="stack-sm" style="gap: 6px;">
          <div class="row-wrap">
            <span class="badge badge-primary">Lesson ${lesson.id} · ${trackLabel}</span>
          </div>
          <div class="jp-lg" style="color: var(--primary);">
            ${formatJapanese(lesson.japaneseTitle || "", { showFurigana })}
          </div>
          <h2 class="card-title" style="font-size: clamp(1.3rem, 2.3vw, 1.65rem);">
            ${escapeHtml(lesson.title || "")}
          </h2>
          ${lesson.subtitle ? `<p class="card-subtitle">${escapeHtml(lesson.subtitle)}</p>` : ""}
        </div>

        ${
          Array.isArray(lesson.canDo) && lesson.canDo.length > 0
            ? `<div class="row-wrap" aria-label="Can-Do Objectives" style="padding-top: 4px;">
                 ${lesson.canDo
                   .map((goal) => `<span class="tag">✓ ${escapeHtml(goal)}</span>`)
                   .join("")}
               </div>`
            : ""
        }
      </header>

      <nav class="sub-tabs" role="tablist" aria-label="Lesson sections">
        <button
          type="button"
          role="tab"
          class="sub-tab ${activeSubTab === "grammar" ? "active" : ""}"
          aria-selected="${activeSubTab === "grammar" ? "true" : "false"}"
          data-sub-tab="grammar"
        >
          Grammar (${(lesson.grammar || []).length})
        </button>
        <button
          type="button"
          role="tab"
          class="sub-tab ${activeSubTab === "vocab" ? "active" : ""}"
          aria-selected="${activeSubTab === "vocab" ? "true" : "false"}"
          data-sub-tab="vocab"
        >
          Vocabulary (${(lesson.vocab || []).length})
        </button>
        <button
          type="button"
          role="tab"
          class="sub-tab ${activeSubTab === "quiz" ? "active" : ""}"
          aria-selected="${activeSubTab === "quiz" ? "true" : "false"}"
          data-sub-tab="quiz"
        >
          Quiz (${(lesson.quiz || []).length})
        </button>
      </nav>

      <div id="lesson-studio-panel"></div>
    </div>
  `;

  container.querySelector("#lesson-back-btn")?.addEventListener("click", () => {
    const beforeGen = renderGeneration;
    ctx?.setActiveLessonId?.(null);
    if (renderGeneration === beforeGen) {
      renderRoadmap(container, { ...ctx, activeLessonId: null });
    }
  });

  container.querySelector("#lesson-header-grammar-btn")?.addEventListener("click", handleMarkGrammarStudied);

  container.querySelectorAll("[data-sub-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextTab = btn.getAttribute("data-sub-tab");
      if (nextTab === "grammar" || nextTab === "vocab" || nextTab === "quiz") {
        activeSubTab = nextTab;
        renderLessonStudio(container, ctx, lesson);
      }
    });
  });

  const panel = container.querySelector("#lesson-studio-panel");
  if (!panel) return;

  if (activeSubTab === "grammar") {
    renderGrammarTab(panel, lesson, ctx, progress, handleMarkGrammarStudied);
  } else if (activeSubTab === "vocab") {
    renderVocabTab(panel, lesson, ctx);
  } else {
    renderQuizTab(panel, lesson, ctx, (updatedCtx) => {
      renderRoadmap(container, updatedCtx);
    });
  }
}

export function renderRoadmap(container, ctx) {
  if (!container) return;
  renderGeneration += 1;

  const activeId = ctx?.activeLessonId;
  if (activeId !== null && activeId !== undefined) {
    const lessons = Array.isArray(ctx?.allLessons) ? ctx.allLessons : [];
    const lesson = lessons.find((l) => Number(l.id) === Number(activeId));
    if (lesson) {
      renderLessonStudio(container, ctx, lesson);
      return;
    }
  }

  renderDashboard(container, ctx);
}
