import {
  CONJUGATION_WORDS,
  CONJUGATION_FORMS,
  conjugate,
  generateDrillQuestion,
} from "../conjugator.js";
import { PARTICLE_DRILLS } from "../data/roleplay.js";
import { speakJapanese, formatJapanese, escapeHtml } from "../audio.js";
import { addXP, getState, recordSpeedScore } from "../state.js";

const CATEGORY_FILTERS = [
  { key: "all", label: "All" },
  { key: "ichidan", label: "Ru-Verbs" },
  { key: "godan", label: "U-Verbs" },
  { key: "irregular", label: "Irregular" },
  { key: "i-adj", label: "い-Adj" },
  { key: "na-adj", label: "な-Adj" },
];

const CATEGORY_LABELS = {
  ichidan: "Ru-Verb (Ichidan)",
  godan: "U-Verb (Godan)",
  irregular: "Irregular Verb",
  "i-adj": "い-Adjective",
  "na-adj": "な-Adjective",
};

const ADJ_UNSUPPORTED_FORMS = new Set(["potential", "volitional", "tai"]);

const TRACK_FILTERS = [
  { key: "all", label: "All Lessons" },
  { key: "track1", label: "Track I (L1–12)" },
  { key: "track2", label: "Track II (L13–23)" },
];

const CHEAT_SHEET_SAMPLE_IDS = [
  "taberu",
  "kaku",
  "nomu",
  "matsu",
  "suru",
  "kuru",
  "takai",
  "ii",
  "shizuka",
];

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getToastFn(ctx) {
  if (ctx && typeof ctx.showToast === "function") {
    return ctx.showToast;
  }
  return (message, type = "info") => {
    const toastRoot = document.getElementById("toast-root");
    if (!toastRoot) return;
    const toast = document.createElement("div");
    toast.className = `toast${type ? ` toast--${type}` : ""}`;
    toast.textContent = message;
    toastRoot.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2400);
  };
}

function getDisplaySettings(ctx) {
  const state = getState();
  const settings = state?.settings || ctx?.state?.settings || {};
  return {
    showFurigana: settings.showFurigana !== false,
    showRomaji: settings.showRomaji !== false,
  };
}

function getFilteredParticles(track) {
  if (track === "track1") {
    return PARTICLE_DRILLS.filter((p) => p.lesson <= 12);
  }
  if (track === "track2") {
    return PARTICLE_DRILLS.filter((p) => p.lesson >= 13);
  }
  return PARTICLE_DRILLS;
}

function buildParticleQueue(track) {
  return shuffleArray(getFilteredParticles(track));
}

const viewState = {
  activeTab: "conjugation", // "conjugation" | "particles"
  conj: {
    mode: "guided", // "guided" | "speed"
    category: "all",
    selectedForms: [], // empty => All Forms
    question: null,
    selectedOptionIdx: null,
    guidedCorrect: 0,
    guidedTotal: 0,
    guidedStreak: 0,
    speedTimeLeft: 60,
    speedScore: 0,
    speedCorrect: 0,
    speedTotal: 0,
    speedStreak: 0,
    speedBestStreak: 0,
    speedFinished: false,
    cheatSheetOpen: false,
  },
  particles: {
    track: "all", // "all" | "track1" | "track2"
    queue: [],
    index: 0,
    shuffledOptions: [],
    selectedOption: null,
    correctCount: 0,
    totalCount: 0,
    streak: 0,
  },
};

let activeTimerId = null;
let activeAutoAdvanceId = null;

function clearActiveTimers() {
  if (activeTimerId !== null) {
    clearInterval(activeTimerId);
    activeTimerId = null;
  }
  if (activeAutoAdvanceId !== null) {
    clearTimeout(activeAutoAdvanceId);
    activeAutoAdvanceId = null;
  }
}

function nextConjugationQuestionState() {
  const formsArg =
    viewState.conj.selectedForms.length > 0
      ? viewState.conj.selectedForms
      : null;
  viewState.conj.question = generateDrillQuestion({
    category: viewState.conj.category,
    forms: formsArg,
  });
  viewState.conj.selectedOptionIdx = null;
}

function ensureParticleQuestionState(resetQueue = false) {
  const p = viewState.particles;
  if (resetQueue || p.queue.length === 0) {
    p.queue = buildParticleQueue(p.track);
    p.index = 0;
  }
  if (p.index >= p.queue.length) {
    p.queue = buildParticleQueue(p.track);
    p.index = 0;
  }
  const current = p.queue[p.index];
  if (current) {
    p.shuffledOptions = shuffleArray(current.options);
  } else {
    p.shuffledOptions = [];
  }
  p.selectedOption = null;
}

export function renderDrills(container, ctx = {}) {
  if (!container) return;

  const showToast = getToastFn(ctx);

  function startSpeedRun() {
    clearActiveTimers();
    viewState.conj.mode = "speed";
    viewState.conj.speedTimeLeft = 60;
    viewState.conj.speedScore = 0;
    viewState.conj.speedCorrect = 0;
    viewState.conj.speedTotal = 0;
    viewState.conj.speedStreak = 0;
    viewState.conj.speedBestStreak = 0;
    viewState.conj.speedFinished = false;
    nextConjugationQuestionState();
    renderRoot();
  }

  function renderRoot() {
    clearActiveTimers();
    container.innerHTML = "";

    const rootEl = document.createElement("div");
    rootEl.className = "stack-lg drills-view";

    // Top Segmented Switcher
    const headerRow = document.createElement("div");
    headerRow.className = "row-between";

    const segTabs = document.createElement("div");
    segTabs.className = "seg-tabs";
    segTabs.setAttribute("role", "tablist");
    segTabs.setAttribute("aria-label", "Drills tabs");

    for (const tab of [
      { key: "conjugation", label: "Conjugation Lab" },
      { key: "particles", label: "Particle Drills" },
    ]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `seg-tab${viewState.activeTab === tab.key ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(viewState.activeTab === tab.key));
      btn.textContent = tab.label;
      btn.addEventListener("click", () => {
        if (viewState.activeTab === tab.key) return;
        clearActiveTimers();
        viewState.activeTab = tab.key;
        renderRoot();
      });
      segTabs.appendChild(btn);
    }

    headerRow.appendChild(segTabs);

    const bestSpeed = getState()?.stats?.bestSpeedScore || 0;
    const summaryBadge = document.createElement("span");
    summaryBadge.className = "badge badge-primary";
    summaryBadge.textContent =
      viewState.activeTab === "conjugation"
        ? `Best 60s Score: ${bestSpeed}`
        : `${PARTICLE_DRILLS.length} Particle Prompts`;
    headerRow.appendChild(summaryBadge);

    rootEl.appendChild(headerRow);

    if (viewState.activeTab === "conjugation") {
      renderConjugationLab(rootEl);
    } else {
      renderParticleDrills(rootEl);
    }

    container.appendChild(rootEl);
  }

  function renderConjugationLab(rootEl) {
    const c = viewState.conj;
    const { showFurigana, showRomaji } = getDisplaySettings(ctx);
    const bestSpeed = getState()?.stats?.bestSpeedScore || 0;

    if (!c.question) {
      nextConjugationQuestionState();
    }

    // 1) Controls Card: Mode Toggle + Category Filters + Form Multi-Select
    const controlsCard = document.createElement("section");
    controlsCard.className = "card stack";
    controlsCard.setAttribute("aria-label", "Conjugation drill filters");

    const modeRow = document.createElement("div");
    modeRow.className = "row-between";

    const modeToggle = document.createElement("div");
    modeToggle.className = "seg-tabs";
    modeToggle.setAttribute("role", "group");
    modeToggle.setAttribute("aria-label", "Drill mode");

    const guidedBtn = document.createElement("button");
    guidedBtn.type = "button";
    guidedBtn.className = `seg-tab${c.mode === "guided" ? " active" : ""}`;
    guidedBtn.textContent = "Guided Mode";
    guidedBtn.addEventListener("click", () => {
      if (c.mode === "guided") return;
      clearActiveTimers();
      c.mode = "guided";
      c.speedFinished = false;
      nextConjugationQuestionState();
      renderRoot();
    });

    const speedBtn = document.createElement("button");
    speedBtn.type = "button";
    speedBtn.className = `seg-tab${c.mode === "speed" ? " active" : ""}`;
    speedBtn.textContent = "⚡ 60s Speed Mode";
    speedBtn.addEventListener("click", () => {
      startSpeedRun();
    });

    modeToggle.appendChild(guidedBtn);
    modeToggle.appendChild(speedBtn);
    modeRow.appendChild(modeToggle);

    // Live HUD (Guided stats vs Speed timer/score/streak/best)
    const hudWrap = document.createElement("div");
    hudWrap.className = "row-wrap";

    let timerBadge = null;
    let scoreBadge = null;
    let streakBadge = null;
    let bestBadge = null;

    if (c.mode === "speed") {
      timerBadge = document.createElement("span");
      timerBadge.className = `badge ${c.speedTimeLeft <= 10 ? "badge-accent" : "badge-primary"}`;
      timerBadge.textContent = `⏱ ${c.speedTimeLeft}s`;

      scoreBadge = document.createElement("span");
      scoreBadge.className = "badge badge-success";
      scoreBadge.textContent = `Score: ${c.speedScore}`;

      streakBadge = document.createElement("span");
      streakBadge.className = "badge badge-warning";
      streakBadge.textContent = `🔥 Streak: ${c.speedStreak}`;

      bestBadge = document.createElement("span");
      bestBadge.className = "badge";
      bestBadge.textContent = `Best: ${Math.max(bestSpeed, c.speedScore)}`;

      const restartBtn = document.createElement("button");
      restartBtn.type = "button";
      restartBtn.className = "btn btn-sm";
      restartBtn.textContent = "↻ Restart";
      restartBtn.addEventListener("click", () => startSpeedRun());

      hudWrap.appendChild(timerBadge);
      hudWrap.appendChild(scoreBadge);
      hudWrap.appendChild(streakBadge);
      hudWrap.appendChild(bestBadge);
      hudWrap.appendChild(restartBtn);
    } else {
      scoreBadge = document.createElement("span");
      scoreBadge.className = "badge badge-primary";
      scoreBadge.textContent = `Correct: ${c.guidedCorrect} / ${c.guidedTotal}`;

      streakBadge = document.createElement("span");
      streakBadge.className = "badge badge-accent";
      streakBadge.textContent = `🔥 Streak: ${c.guidedStreak}`;

      hudWrap.appendChild(scoreBadge);
      hudWrap.appendChild(streakBadge);
    }

    modeRow.appendChild(hudWrap);
    controlsCard.appendChild(modeRow);

    // Category Filter Pills
    const catSection = document.createElement("div");
    catSection.className = "stack-sm";
    catSection.innerHTML = `<div class="form-label">Word Category</div>`;

    const catRow = document.createElement("div");
    catRow.className = "row-wrap";
    catRow.setAttribute("role", "group");
    catRow.setAttribute("aria-label", "Category filter");

    for (const cat of CATEGORY_FILTERS) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `pill-btn${c.category === cat.key ? " active" : ""}`;
      pill.setAttribute("aria-pressed", String(c.category === cat.key));
      pill.textContent = cat.label;
      pill.addEventListener("click", () => {
        if (c.category === cat.key) return;
        c.category = cat.key;
        if (activeAutoAdvanceId !== null) {
          clearTimeout(activeAutoAdvanceId);
          activeAutoAdvanceId = null;
        }
        nextConjugationQuestionState();
        renderRoot();
      });
      catRow.appendChild(pill);
    }
    catSection.appendChild(catRow);
    controlsCard.appendChild(catSection);

    // Target Form Multi-Select Pills (dynamic from CONJUGATION_FORMS)
    const formSection = document.createElement("div");
    formSection.className = "stack-sm";
    formSection.innerHTML = `<div class="form-label">Target Forms <span class="text-muted" style="font-weight:400;">(multi-select)</span></div>`;

    const formRow = document.createElement("div");
    formRow.className = "row-wrap";
    formRow.setAttribute("role", "group");
    formRow.setAttribute("aria-label", "Target form filter");

    const allFormsActive = c.selectedForms.length === 0;
    const allFormsBtn = document.createElement("button");
    allFormsBtn.type = "button";
    allFormsBtn.className = `pill-btn${allFormsActive ? " active" : ""}`;
    allFormsBtn.setAttribute("aria-pressed", String(allFormsActive));
    allFormsBtn.textContent = "All Forms";
    allFormsBtn.addEventListener("click", () => {
      if (c.selectedForms.length === 0) return;
      c.selectedForms = [];
      if (activeAutoAdvanceId !== null) {
        clearTimeout(activeAutoAdvanceId);
        activeAutoAdvanceId = null;
      }
      nextConjugationQuestionState();
      renderRoot();
    });
    formRow.appendChild(allFormsBtn);

    for (const form of CONJUGATION_FORMS) {
      const isSelected = c.selectedForms.includes(form.key);
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `pill-btn${isSelected ? " active" : ""}`;
      pill.setAttribute("aria-pressed", String(isSelected));
      pill.title = form.label;
      pill.textContent = form.shortLabel || form.label;
      pill.addEventListener("click", () => {
        const nextSet = new Set(c.selectedForms);
        if (nextSet.has(form.key)) {
          nextSet.delete(form.key);
        } else {
          nextSet.add(form.key);
        }
        c.selectedForms = Array.from(nextSet);
        if (activeAutoAdvanceId !== null) {
          clearTimeout(activeAutoAdvanceId);
          activeAutoAdvanceId = null;
        }
        nextConjugationQuestionState();
        renderRoot();
      });
      formRow.appendChild(pill);
    }

    formSection.appendChild(formRow);

    if (
      (c.category === "i-adj" || c.category === "na-adj") &&
      c.selectedForms.length > 0 &&
      c.selectedForms.every((k) => ADJ_UNSUPPORTED_FORMS.has(k))
    ) {
      const note = document.createElement("div");
      note.className = "text-muted";
      note.style.fontSize = "0.85rem";
      note.textContent =
        "Note: Potential, Volitional, and 〜たい apply to verbs only — falling back to valid adjective forms.";
      formSection.appendChild(note);
    }

    controlsCard.appendChild(formSection);
    rootEl.appendChild(controlsCard);

    // 2) Speed Mode Timer Loop (only when in speed mode and not finished)
    if (c.mode === "speed" && !c.speedFinished) {
      activeTimerId = setInterval(() => {
        if (!document.body.contains(rootEl)) {
          clearActiveTimers();
          return;
        }
        c.speedTimeLeft = Math.max(0, c.speedTimeLeft - 1);
        if (timerBadge) {
          timerBadge.textContent = `⏱ ${c.speedTimeLeft}s`;
          timerBadge.className = `badge ${c.speedTimeLeft <= 10 ? "badge-accent" : "badge-primary"}`;
        }
        if (c.speedTimeLeft <= 0) {
          clearActiveTimers();
          c.speedFinished = true;
          const savedBest = recordSpeedScore(c.speedScore);
          if (bestBadge) {
            bestBadge.textContent = `Best: ${savedBest}`;
          }
          showToast(`Time's up! Speed score: ${c.speedScore}`, "success");
          renderRoot();
        }
      }, 1000);
    }

    // 3) Speed Mode Complete Summary OR Active Question Card
    if (c.mode === "speed" && c.speedFinished) {
      const savedBest = recordSpeedScore(c.speedScore);
      const summaryCard = document.createElement("section");
      summaryCard.className = "card stack";
      summaryCard.style.textAlign = "center";
      summaryCard.style.padding = "28px 20px";
      summaryCard.innerHTML = `
        <div>
          <span class="badge badge-success">60s Speed Run Complete</span>
          <h2 class="card-title" style="margin-top:10px;font-size:1.65rem;">Score: ${c.speedScore}</h2>
          <p class="card-subtitle">
            ${c.speedCorrect} / ${c.speedTotal} correct &nbsp;·&nbsp;
            Best streak: ${c.speedBestStreak} &nbsp;·&nbsp;
            All-time Best: ${savedBest}
          </p>
        </div>
      `;

      const btnRow = document.createElement("div");
      btnRow.className = "row-wrap";
      btnRow.style.justifyContent = "center";

      const againBtn = document.createElement("button");
      againBtn.type = "button";
      againBtn.className = "btn btn-primary";
      againBtn.textContent = "⚡ Play Again (60s)";
      againBtn.addEventListener("click", () => startSpeedRun());

      const toGuidedBtn = document.createElement("button");
      toGuidedBtn.type = "button";
      toGuidedBtn.className = "btn";
      toGuidedBtn.textContent = "Switch to Guided Mode";
      toGuidedBtn.addEventListener("click", () => {
        c.mode = "guided";
        c.speedFinished = false;
        nextConjugationQuestionState();
        renderRoot();
      });

      btnRow.appendChild(againBtn);
      btnRow.appendChild(toGuidedBtn);
      summaryCard.appendChild(btnRow);
      rootEl.appendChild(summaryCard);
    } else {
      const q = c.question;
      const word = q.word;
      const isAnswered = c.selectedOptionIdx !== null;

      const questionCard = document.createElement("section");
      questionCard.className = "card stack";
      questionCard.setAttribute("aria-label", "Conjugation question");

      // Top Word Info + Target Form Badge
      const qHeader = document.createElement("div");
      qHeader.className = "row-between";

      const targetBadge = document.createElement("span");
      targetBadge.className = "badge badge-accent";
      targetBadge.style.fontSize = "0.88rem";
      targetBadge.textContent = `Target: ${q.formLabel}`;

      const catBadge = document.createElement("span");
      catBadge.className = "badge badge-primary";
      catBadge.textContent = CATEGORY_LABELS[word.category] || word.category;

      qHeader.appendChild(targetBadge);
      qHeader.appendChild(catBadge);
      questionCard.appendChild(qHeader);

      // Word Display Stage
      const wordStage = document.createElement("div");
      wordStage.className = "card-muted stack-sm";
      wordStage.style.padding = "20px 18px";
      wordStage.style.textAlign = "center";
      wordStage.style.alignItems = "center";

      const wordMain = document.createElement("div");
      wordMain.className = "jp-xl";
      wordMain.textContent = word.dict;

      const readingHtml =
        word.reading && word.reading !== word.dict
          ? `<div class="jp-md text-muted">${escapeHtml(word.reading)}</div>`
          : "";
      const romajiHtml =
        showRomaji && word.romaji
          ? `<div class="romaji">${escapeHtml(word.romaji)}</div>`
          : "";

      const metaDiv = document.createElement("div");
      metaDiv.className = "stack-sm";
      metaDiv.style.gap = "4px";
      metaDiv.innerHTML = `
        ${readingHtml}
        ${romajiHtml}
        <div style="font-size:1.05rem;font-weight:700;">${escapeHtml(word.en)}</div>
      `;

      const speakWordBtn = document.createElement("button");
      speakWordBtn.type = "button";
      speakWordBtn.className = "btn btn-secondary btn-sm";
      speakWordBtn.textContent = "🔊 Listen to Base Word";
      speakWordBtn.addEventListener("click", () => {
        speakJapanese(word.reading || word.dict);
      });

      wordStage.appendChild(wordMain);
      wordStage.appendChild(metaDiv);
      wordStage.appendChild(speakWordBtn);
      questionCard.appendChild(wordStage);

      // 4 Options Grid
      const optionsGrid = document.createElement("div");
      optionsGrid.className = "quiz-options";

      const feedbackBox = document.createElement("div");
      feedbackBox.className = isAnswered ? "grammar-box stack-sm" : "hidden";

      function populateFeedback(chosenOpt, xpAwarded) {
        const isRight = Boolean(chosenOpt?.isCorrect);
        feedbackBox.className = "grammar-box stack-sm";
        feedbackBox.style.borderLeftColor = isRight
          ? "var(--success)"
          : "var(--danger)";
        feedbackBox.innerHTML = "";

        const topFeedback = document.createElement("div");
        topFeedback.className = "row-between";
        topFeedback.innerHTML = `
          <strong style="color:${isRight ? "var(--success)" : "var(--danger)"};">
            ${
              isRight
                ? `✓ Correct! (+${xpAwarded} XP)`
                : `✕ Answer: ${escapeHtml(q.expected.jp)}`
            }
          </strong>
          <span class="jp-md">${escapeHtml(q.expected.jp)}${
            q.expected.reading && q.expected.reading !== q.expected.jp
              ? ` <span class="text-muted">(${escapeHtml(q.expected.reading)})</span>`
              : ""
          }</span>
        `;

        const ruleP = document.createElement("p");
        ruleP.className = "text-muted";
        ruleP.style.margin = "0";
        ruleP.textContent = q.rule;

        const actionsRow = document.createElement("div");
        actionsRow.className = "row-between";

        const audioAnsBtn = document.createElement("button");
        audioAnsBtn.type = "button";
        audioAnsBtn.className = "btn btn-secondary btn-sm";
        audioAnsBtn.textContent = `🔊 Hear ${q.expected.jp}`;
        audioAnsBtn.addEventListener("click", () => {
          speakJapanese(q.expected.reading || q.expected.jp);
        });

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "btn btn-primary btn-sm";
        nextBtn.textContent =
          c.mode === "speed" ? "Next Now →" : "Next Question →";
        nextBtn.addEventListener("click", () => {
          if (activeAutoAdvanceId !== null) {
            clearTimeout(activeAutoAdvanceId);
            activeAutoAdvanceId = null;
          }
          nextConjugationQuestionState();
          renderRoot();
        });

        actionsRow.appendChild(audioAnsBtn);
        actionsRow.appendChild(nextBtn);
        feedbackBox.appendChild(topFeedback);
        feedbackBox.appendChild(ruleP);
        feedbackBox.appendChild(actionsRow);
      }

      const optionButtons = [];
      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.disabled = isAnswered;

        if (isAnswered) {
          if (opt.isCorrect) {
            btn.classList.add("is-correct");
          } else if (idx === c.selectedOptionIdx) {
            btn.classList.add("is-wrong");
          }
        }

        const readingSub =
          showFurigana && opt.reading && opt.reading !== opt.jp
            ? `<div class="text-muted" style="font-size:0.84rem;">${escapeHtml(opt.reading)}</div>`
            : "";
        const romajiSub =
          showRomaji && opt.romaji
            ? `<div class="romaji" style="font-size:0.8rem;">${escapeHtml(opt.romaji)}</div>`
            : "";

        btn.innerHTML = `
          <div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;">
            <span class="jp-md">${escapeHtml(opt.jp)}</span>
            ${readingSub}
            ${romajiSub}
          </div>
        `;

        btn.addEventListener("click", () => {
          if (c.selectedOptionIdx !== null) return;
          c.selectedOptionIdx = idx;

          optionButtons.forEach((b, bIdx) => {
            b.disabled = true;
            if (q.options[bIdx].isCorrect) {
              b.classList.add("is-correct");
            } else if (bIdx === idx) {
              b.classList.add("is-wrong");
            }
          });

          let xpAwarded = 0;
          if (c.mode === "speed") {
            c.speedTotal += 1;
            if (opt.isCorrect) {
              c.speedCorrect += 1;
              c.speedStreak += 1;
              c.speedBestStreak = Math.max(c.speedBestStreak, c.speedStreak);
              const pts = 10 + Math.min(c.speedStreak - 1, 5) * 2;
              c.speedScore += pts;
              xpAwarded = c.speedStreak >= 3 ? 15 : 10;
              addXP(xpAwarded, "conjugation-speed");
              const updatedBest = recordSpeedScore(c.speedScore);
              if (bestBadge) bestBadge.textContent = `Best: ${updatedBest}`;
            } else {
              c.speedStreak = 0;
            }
            if (scoreBadge) scoreBadge.textContent = `Score: ${c.speedScore}`;
            if (streakBadge) streakBadge.textContent = `🔥 Streak: ${c.speedStreak}`;

            populateFeedback(opt, xpAwarded);
            speakJapanese(q.expected.reading || q.expected.jp);

            activeAutoAdvanceId = setTimeout(() => {
              activeAutoAdvanceId = null;
              if (
                !document.body.contains(rootEl) ||
                viewState.conj.mode !== "speed" ||
                viewState.conj.speedFinished
              ) {
                return;
              }
              nextConjugationQuestionState();
              renderRoot();
            }, 700);
          } else {
            c.guidedTotal += 1;
            if (opt.isCorrect) {
              c.guidedCorrect += 1;
              c.guidedStreak += 1;
              xpAwarded = c.guidedStreak >= 3 ? 15 : 10;
              addXP(xpAwarded, "conjugation-guided");
              showToast(`+${xpAwarded} XP!`, "success");
            } else {
              c.guidedStreak = 0;
            }
            if (scoreBadge) {
              scoreBadge.textContent = `Correct: ${c.guidedCorrect} / ${c.guidedTotal}`;
            }
            if (streakBadge) {
              streakBadge.textContent = `🔥 Streak: ${c.guidedStreak}`;
            }
            populateFeedback(opt, xpAwarded);
            speakJapanese(q.expected.reading || q.expected.jp);
          }
        });

        optionButtons.push(btn);
        optionsGrid.appendChild(btn);
      });

      if (isAnswered) {
        const chosen = q.options[c.selectedOptionIdx];
        const xp = (c.mode === "speed" ? c.speedStreak : c.guidedStreak) >= 3 ? 15 : 10;
        populateFeedback(chosen, chosen?.isCorrect ? xp : 0);
      }

      questionCard.appendChild(optionsGrid);
      questionCard.appendChild(feedbackBox);
      rootEl.appendChild(questionCard);
    }

    // 4) Collapsible Quick Reference Cheat Sheet using conjugate()
    const cheatCard = document.createElement("section");
    cheatCard.className = "card stack";
    cheatCard.setAttribute("aria-label", "Conjugation quick reference cheat sheet");

    const cheatToggleRow = document.createElement("div");
    cheatToggleRow.className = "row-between";

    const cheatTitleWrap = document.createElement("div");
    cheatTitleWrap.innerHTML = `
      <h2 class="card-title">Quick Reference Cheat Sheet</h2>
      <p class="card-subtitle">Live patterns generated across Ichidan, Godan, Irregular, and Adjective stems</p>
    `;

    const cheatToggleBtn = document.createElement("button");
    cheatToggleBtn.type = "button";
    cheatToggleBtn.className = `pill-btn${c.cheatSheetOpen ? " active" : ""}`;
    cheatToggleBtn.setAttribute("aria-expanded", String(c.cheatSheetOpen));
    cheatToggleBtn.textContent = c.cheatSheetOpen ? "▾ Hide Chart" : "▸ Show Chart";

    const cheatBody = document.createElement("div");
    cheatBody.className = c.cheatSheetOpen ? "" : "hidden";
    cheatBody.style.overflowX = "auto";

    const sampleWords = CHEAT_SHEET_SAMPLE_IDS.map((id) =>
      CONJUGATION_WORDS.find((w) => w.id === id)
    ).filter(Boolean);

    const table = document.createElement("table");
    table.style.width = "100%";
    table.style.borderCollapse = "collapse";
    table.style.fontSize = "0.86rem";
    table.style.minWidth = "720px";

    const thead = document.createElement("thead");
    const headTr = document.createElement("tr");
    headTr.innerHTML = `
      <th style="text-align:left;padding:10px 8px;border-bottom:2px solid var(--border);position:sticky;left:0;background:var(--surface);">Word</th>
      <th style="text-align:left;padding:10px 8px;border-bottom:2px solid var(--border);">Type</th>
      ${CONJUGATION_FORMS.map(
        (f) =>
          `<th style="text-align:left;padding:10px 8px;border-bottom:2px solid var(--border);white-space:nowrap;">${escapeHtml(f.shortLabel || f.label)}</th>`
      ).join("")}
    `;
    thead.appendChild(headTr);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    for (const sw of sampleWords) {
      const tr = document.createElement("tr");

      const wordTd = document.createElement("td");
      wordTd.style.padding = "9px 8px";
      wordTd.style.borderBottom = "1px solid var(--border)";
      wordTd.style.whiteSpace = "nowrap";
      wordTd.innerHTML = `<strong class="jp">${escapeHtml(sw.dict)}</strong> <span class="text-muted" style="font-size:0.78rem;">${escapeHtml(sw.en.split(";")[0])}</span>`;

      const typeTd = document.createElement("td");
      typeTd.style.padding = "9px 8px";
      typeTd.style.borderBottom = "1px solid var(--border)";
      typeTd.style.whiteSpace = "nowrap";
      typeTd.innerHTML = `<span class="badge">${escapeHtml(sw.category)}</span>`;

      tr.appendChild(wordTd);
      tr.appendChild(typeTd);

      for (const f of CONJUGATION_FORMS) {
        const res = conjugate(sw, f.key);
        const td = document.createElement("td");
        td.style.padding = "9px 8px";
        td.style.borderBottom = "1px solid var(--border)";
        td.style.whiteSpace = "nowrap";
        if (res) {
          const cellBtn = document.createElement("button");
          cellBtn.type = "button";
          cellBtn.className = "jp";
          cellBtn.style.padding = "3px 6px";
          cellBtn.style.borderRadius = "6px";
          cellBtn.style.background = "var(--surface-muted)";
          cellBtn.title = `${res.rule} (Tap to listen)`;
          cellBtn.textContent = res.jp;
          cellBtn.addEventListener("click", () => {
            speakJapanese(res.reading || res.jp);
          });
          td.appendChild(cellBtn);
        } else {
          td.innerHTML = `<span class="text-muted">—</span>`;
        }
        tr.appendChild(td);
      }

      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    cheatBody.appendChild(table);

    cheatToggleBtn.addEventListener("click", () => {
      c.cheatSheetOpen = !c.cheatSheetOpen;
      cheatToggleBtn.classList.toggle("active", c.cheatSheetOpen);
      cheatToggleBtn.setAttribute("aria-expanded", String(c.cheatSheetOpen));
      cheatToggleBtn.textContent = c.cheatSheetOpen ? "▾ Hide Chart" : "▸ Show Chart";
      cheatBody.classList.toggle("hidden", !c.cheatSheetOpen);
    });

    cheatToggleRow.appendChild(cheatTitleWrap);
    cheatToggleRow.appendChild(cheatToggleBtn);
    cheatCard.appendChild(cheatToggleRow);
    cheatCard.appendChild(cheatBody);
    rootEl.appendChild(cheatCard);
  }

  function renderParticleDrills(rootEl) {
    const p = viewState.particles;
    const { showFurigana, showRomaji } = getDisplaySettings(ctx);

    if (p.queue.length === 0) {
      ensureParticleQuestionState(true);
    }

    const item = p.queue[p.index];
    const isAnswered = p.selectedOption !== null;
    const isCorrect = isAnswered && p.selectedOption === item.answer;

    // 1) Track Filter Card
    const filterCard = document.createElement("section");
    filterCard.className = "card stack-sm";
    filterCard.setAttribute("aria-label", "Particle drill filters");

    const topRow = document.createElement("div");
    topRow.className = "row-between";

    const filterGroup = document.createElement("div");
    filterGroup.className = "row-wrap";
    filterGroup.setAttribute("role", "group");
    filterGroup.setAttribute("aria-label", "Track filter");

    for (const tf of TRACK_FILTERS) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `pill-btn${p.track === tf.key ? " active" : ""}`;
      pill.setAttribute("aria-pressed", String(p.track === tf.key));
      pill.textContent = tf.label;
      pill.addEventListener("click", () => {
        if (p.track === tf.key) return;
        p.track = tf.key;
        ensureParticleQuestionState(true);
        renderRoot();
      });
      filterGroup.appendChild(pill);
    }

    const statsWrap = document.createElement("div");
    statsWrap.className = "row-wrap";
    statsWrap.innerHTML = `
      <span class="badge badge-primary">Prompt ${p.index + 1} / ${p.queue.length}</span>
      <span class="badge badge-success">Score: ${p.correctCount} / ${p.totalCount}</span>
      <span class="badge badge-accent">Streak: ${p.streak}</span>
    `;

    topRow.appendChild(filterGroup);
    topRow.appendChild(statsWrap);
    filterCard.appendChild(topRow);
    rootEl.appendChild(filterCard);

    // 2) Active Particle Prompt Card
    const drillCard = document.createElement("section");
    drillCard.className = "card stack";
    drillCard.setAttribute("aria-label", "Particle fill-in-the-blank drill");

    const metaRow = document.createElement("div");
    metaRow.className = "row-between";
    metaRow.innerHTML = `
      <span class="badge badge-primary">Lesson ${escapeHtml(item.lesson)} · ${item.lesson <= 12 ? "Track I" : "Track II"}</span>
      <span class="badge">Particle Choice</span>
    `;
    drillCard.appendChild(metaRow);

    // Sentence Box with Blank Badge
    const sentenceBox = document.createElement("div");
    sentenceBox.className = "card-muted stack-sm";
    sentenceBox.style.padding = "22px 18px";

    const beforeHtml = formatJapanese(item.sentenceBefore, { showFurigana });
    const afterHtml = formatJapanese(item.sentenceAfter, { showFurigana });

    let blankBadgeStyle =
      "display:inline-flex;align-items:center;justify-content:center;min-width:54px;padding:2px 12px;margin:0 6px;border-radius:var(--radius-sm);font-weight:700;border:2px dashed var(--primary);background:var(--primary-soft);color:var(--primary);";
    let blankText = "___";

    if (isAnswered) {
      blankText = p.selectedOption;
      if (isCorrect) {
        blankBadgeStyle =
          "display:inline-flex;align-items:center;justify-content:center;min-width:54px;padding:2px 12px;margin:0 6px;border-radius:var(--radius-sm);font-weight:700;border:2px solid var(--success);background:var(--success-soft);color:var(--success);";
      } else {
        blankBadgeStyle =
          "display:inline-flex;align-items:center;justify-content:center;min-width:54px;padding:2px 12px;margin:0 6px;border-radius:var(--radius-sm);font-weight:700;border:2px solid var(--danger);background:var(--danger-soft);color:var(--danger);";
      }
    }

    const jpLine = document.createElement("div");
    jpLine.className = "jp-lg";
    jpLine.style.lineHeight = "2";
    jpLine.innerHTML = `${beforeHtml}<span style="${blankBadgeStyle}">${escapeHtml(blankText)}</span>${afterHtml}`;
    sentenceBox.appendChild(jpLine);

    if (showRomaji && item.romaji) {
      const romajiLine = document.createElement("div");
      romajiLine.className = "romaji";
      romajiLine.textContent = item.romaji;
      sentenceBox.appendChild(romajiLine);
    }

    const enLine = document.createElement("div");
    enLine.style.fontWeight = "600";
    enLine.textContent = item.en;
    sentenceBox.appendChild(enLine);

    drillCard.appendChild(sentenceBox);

    // 4 Particle Options
    const optionsGrid = document.createElement("div");
    optionsGrid.className = "quiz-options";

    for (const opt of p.shuffledOptions) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.disabled = isAnswered;

      if (isAnswered) {
        if (opt === item.answer) {
          btn.classList.add("is-correct");
        } else if (opt === p.selectedOption) {
          btn.classList.add("is-wrong");
        }
      }

      btn.innerHTML = `<span class="jp-lg" style="font-size:1.35rem;">${escapeHtml(opt)}</span>`;

      btn.addEventListener("click", () => {
        if (p.selectedOption !== null) return;
        p.selectedOption = opt;
        p.totalCount += 1;

        if (opt === item.answer) {
          p.correctCount += 1;
          p.streak += 1;
          addXP(10, "particle-drill");
          showToast("+10 XP! Great particle!", "success");
        } else {
          p.streak = 0;
        }

        const fullSentence = `${item.sentenceBefore}${item.answer}${item.sentenceAfter}`;
        speakJapanese(fullSentence);
        renderRoot();
      });

      optionsGrid.appendChild(btn);
    }

    drillCard.appendChild(optionsGrid);

    // Answer Feedback + Explanation + Next Particle Button
    if (isAnswered) {
      const fullSentenceHtml = formatJapanese(
        `${item.sentenceBefore}${item.answer}${item.sentenceAfter}`,
        { showFurigana }
      );

      const feedbackBox = document.createElement("div");
      feedbackBox.className = "grammar-box stack-sm";
      feedbackBox.style.borderLeftColor = isCorrect
        ? "var(--success)"
        : "var(--danger)";

      feedbackBox.innerHTML = `
        <div class="row-between">
          <strong style="color:${isCorrect ? "var(--success)" : "var(--danger)"};">
            ${isCorrect ? "✓ Spot on! (+10 XP)" : `✕ Correct particle: 「${escapeHtml(item.answer)}」`}
          </strong>
          <span class="jp-md">${fullSentenceHtml}</span>
        </div>
        <p class="text-muted" style="margin:0;">${escapeHtml(item.explanation)}</p>
      `;

      const actionRow = document.createElement("div");
      actionRow.className = "row-between";

      const replayBtn = document.createElement("button");
      replayBtn.type = "button";
      replayBtn.className = "btn btn-secondary btn-sm";
      replayBtn.textContent = "🔊 Listen to Full Sentence";
      replayBtn.addEventListener("click", () => {
        speakJapanese(`${item.sentenceBefore}${item.answer}${item.sentenceAfter}`);
      });

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "btn btn-primary";
      nextBtn.textContent = "Next Particle →";
      nextBtn.addEventListener("click", () => {
        p.index += 1;
        ensureParticleQuestionState(false);
        renderRoot();
      });

      actionRow.appendChild(replayBtn);
      actionRow.appendChild(nextBtn);
      feedbackBox.appendChild(actionRow);
      drillCard.appendChild(feedbackBox);
    }

    rootEl.appendChild(drillCard);
  }

  renderRoot();
}
