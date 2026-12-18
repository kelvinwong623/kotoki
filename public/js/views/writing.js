import {
  HIRAGANA,
  KATAKANA,
  DAKUTEN_KANA,
  STARTER_KANJI,
} from "../data/kana-kanji.js";
import { speakJapanese, escapeHtml } from "../audio.js";
import { addXP } from "../state.js";

const INK_SWATCHES = [
  { id: "sumi", label: "Sumi Black", color: "#1D2430" },
  { id: "vermilion", label: "Vermilion", color: "#C84B31" },
  { id: "indigo", label: "Indigo", color: "#2B4C7E" },
];

const KANJI_GROUPS = [
  { key: "all", label: "All (60)" },
  { key: "l1_4", label: "L1–4", min: 1, max: 4 },
  { key: "l5_8", label: "L5–8", min: 5, max: 8 },
  { key: "l9_12", label: "L9–12", min: 9, max: 12 },
];

const viewState = {
  activeTab: "hiragana",
  selectedIndex: {
    hiragana: 0,
    katakana: 0,
    kanji: 0,
  },
  kanjiGroup: "all",
  showGrid: true,
  showGuide: true,
  showDakuten: false,
  inkColor: INK_SWATCHES[0].color,
  inputMode: "auto", // "auto" | "pencil" | "finger"
  padSize: "auto", // "auto" | "expanded"
  pencilDetected: false,
  lastPointerType: null,
  practicedKeys: new Set(),
  quiz: {
    script: "hiragana", // "hiragana" | "katakana" | "both"
    promptMode: "mixed", // "mixed" | "char" | "audio"
    correct: 0,
    total: 0,
    streak: 0,
    question: null,
    selectedChoiceId: null,
  },
};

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

function getDatasetForTab(tab) {
  if (tab === "hiragana") return HIRAGANA;
  if (tab === "katakana") return KATAKANA;
  return STARTER_KANJI;
}

function getFilteredKanjiItems() {
  const group = KANJI_GROUPS.find((g) => g.key === viewState.kanjiGroup);
  if (!group || group.key === "all") {
    return STARTER_KANJI.map((item, idx) => ({ item, idx }));
  }
  return STARTER_KANJI
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.lesson >= group.min && item.lesson <= group.max);
}

function shortMeaningLabel(meaning) {
  const first = String(meaning || "").split("/")[0].trim();
  return first.length > 7 ? `${first.slice(0, 6)}…` : first;
}

function buildQuizPool(script) {
  if (script === "hiragana") {
    return HIRAGANA.map((item) => ({ ...item, script: "Hiragana" }));
  }
  if (script === "katakana") {
    return KATAKANA.map((item) => ({ ...item, script: "Katakana" }));
  }
  return [
    ...HIRAGANA.map((item) => ({ ...item, script: "Hiragana" })),
    ...KATAKANA.map((item) => ({ ...item, script: "Katakana" })),
  ];
}

function createKanaQuizQuestion() {
  const pool = buildQuizPool(viewState.quiz.script);
  const target = pool[Math.floor(Math.random() * pool.length)];

  let direction = viewState.quiz.promptMode;
  if (direction === "mixed") {
    direction = Math.random() < 0.5 ? "char" : "audio";
  }

  // Ensure all 4 choices are distinct in both displayed text and romaji sound
  const seenRomaji = new Set([target.romaji]);
  const distractors = [];
  for (const candidate of shuffleArray(pool)) {
    if (distractors.length >= 3) break;
    if (seenRomaji.has(candidate.romaji)) continue;
    seenRomaji.add(candidate.romaji);
    distractors.push(candidate);
  }

  const rawOptions = shuffleArray([target, ...distractors]);
  const options = rawOptions.map((item, i) => ({
    id: `opt-${i}-${item.char}`,
    label: direction === "char" ? item.romaji : item.char,
    subLabel: direction === "char" ? item.script : item.romaji,
    char: item.char,
    romaji: item.romaji,
    isCorrect: item.char === target.char && item.romaji === target.romaji,
  }));

  return {
    target,
    direction,
    options,
  };
}

function computeStrokeWidth(
  e,
  logicalWidth = 420,
  inputMode = viewState.inputMode,
  velocity = 0
) {
  const scale = Math.max(0.75, Math.min(1.5, (logicalWidth || 420) / 420));
  const pointerType = e?.pointerType || "mouse";
  const rawPressure =
    typeof e?.pressure === "number" && Number.isFinite(e.pressure) ? e.pressure : 0;
  const hasMeaningfulPressure = rawPressure > 0 && rawPressure !== 0.5;
  const speed = Math.max(0, Math.min(3.5, Number.isFinite(velocity) ? velocity : 0));

  if (
    pointerType === "pen" ||
    (inputMode === "pencil" && rawPressure > 0 && pointerType !== "mouse")
  ) {
    if (pointerType === "pen") {
      viewState.pencilDetected = true;
    }
    const pressure = rawPressure > 0 ? rawPressure : 0.45;
    const tiltMag = Math.min(1, Math.hypot(e?.tiltX || 0, e?.tiltY || 0) / 90);
    const tiltFactor = 1 + tiltMag * 0.16;
    const base = 2.6 + Math.pow(pressure, 0.85) * 11.5;
    return Math.max(2.2 * scale, Math.min(18 * scale, base * tiltFactor * scale));
  }

  if (pointerType === "touch" || inputMode === "finger") {
    const taper = 1 - Math.min(1, speed / 2.2) * 0.75;
    let base = 5.5 + taper * 6.5;
    if (hasMeaningfulPressure) {
      base = 5.5 + Math.pow(rawPressure, 0.85) * 6.5;
    }
    return Math.max(5.5, Math.min(12.5, base)) * scale;
  }

  const mouseTaper = 1 - Math.min(1, speed / 2.2) * 0.8;
  const mouseBase = 4.5 + mouseTaper * 6.2;
  return Math.max(4.5, Math.min(11.0, mouseBase)) * scale;
}

function detectDeviceLabel() {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
  const hasTouch =
    typeof navigator !== "undefined" &&
    (navigator.maxTouchPoints > 0 ||
      Boolean(
        typeof window !== "undefined" &&
          window.matchMedia?.("(any-pointer: coarse)")?.matches
      ));
  const isCoarsePrimary =
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);

  if (vw <= 640) return "Phone";
  if (isCoarsePrimary || (hasTouch && vw <= 1366) || viewState.pencilDetected || vw <= 1080) {
    return "iPad / Tablet";
  }
  return "Desktop";
}

function formatPadGaugeText(widthPx, acceptedPointerType = null) {
  const px = Math.max(1, Math.round(widthPx || 360));
  const device = detectDeviceLabel();
  const pointer = acceptedPointerType || viewState.lastPointerType;

  let inputLabel;
  if (viewState.inputMode === "pencil") {
    inputLabel = "✏️ Pencil";
  } else if (viewState.inputMode === "finger") {
    inputLabel = "👆 Finger";
  } else if (pointer === "pen" || (!pointer && viewState.pencilDetected)) {
    inputLabel = "✏️ Pencil";
  } else if (pointer === "touch") {
    inputLabel = "👆 Finger";
  } else if (pointer === "mouse") {
    inputLabel = "🖱 Mouse";
  } else if (device === "Phone") {
    inputLabel = "👆 Finger";
  } else if (device === "iPad / Tablet") {
    inputLabel = "✏️ Pencil";
  } else {
    inputLabel = "🖱 Mouse";
  }

  return `${inputLabel} · ${px}px (${device})`;
}

export function renderWriting(container, ctx = {}) {
  if (!container) return;

  const showToast = getToastFn(ctx);
  let activeObserver = null;
  let activeResizeCleanup = null;
  let strokes = [];
  let isDrawing = false;
  let activePointerId = null;

  function cleanupObservers() {
    if (activeObserver) {
      activeObserver.disconnect();
      activeObserver = null;
    }
    if (activeResizeCleanup) {
      activeResizeCleanup();
      activeResizeCleanup = null;
    }
  }

  function renderRoot() {
    cleanupObservers();
    strokes = [];
    isDrawing = false;
    activePointerId = null;

    container.innerHTML = "";
    const root = document.createElement("div");
    root.className = "stack-lg writing-view";

    // Top Segmented Switcher
    const tabBarWrap = document.createElement("div");
    tabBarWrap.className = "row-between";

    const segTabs = document.createElement("div");
    segTabs.className = "seg-tabs";
    segTabs.setAttribute("role", "tablist");
    segTabs.setAttribute("aria-label", "Writing Studio modes");

    const tabs = [
      { key: "hiragana", label: `Hiragana (${HIRAGANA.length})` },
      { key: "katakana", label: `Katakana (${KATAKANA.length})` },
      { key: "kanji", label: `Kanji (${STARTER_KANJI.length})` },
      { key: "quiz", label: "Kana Quick Quiz" },
    ];

    for (const t of tabs) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `seg-tab${viewState.activeTab === t.key ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(viewState.activeTab === t.key));
      btn.textContent = t.label;
      btn.addEventListener("click", () => {
        if (viewState.activeTab === t.key) return;
        viewState.activeTab = t.key;
        renderRoot();
      });
      segTabs.appendChild(btn);
    }

    tabBarWrap.appendChild(segTabs);

    const practicedCount = document.createElement("span");
    practicedCount.className = "badge badge-primary";
    practicedCount.textContent = `${viewState.practicedKeys.size} practiced this session`;
    tabBarWrap.appendChild(practicedCount);

    root.appendChild(tabBarWrap);

    let postAppendMount = null;
    if (viewState.activeTab === "quiz") {
      renderQuizMode(root);
    } else {
      postAppendMount = renderPracticeMode(root, practicedCount);
    }

    container.appendChild(root);
    if (typeof postAppendMount === "function") {
      postAppendMount();
    }
  }

  function renderPracticeMode(root, practicedBadgeEl) {
    const tab = viewState.activeTab;
    const dataset = getDatasetForTab(tab);
    let currentIndex = viewState.selectedIndex[tab] || 0;
    if (currentIndex < 0 || currentIndex >= dataset.length) {
      currentIndex = 0;
      viewState.selectedIndex[tab] = 0;
    }
    const item = dataset[currentIndex];
    const isKanji = tab === "kanji";

    const layout = document.createElement("div");
    layout.className = "writing-layout";

    // ---------------- Left / Top Character Picker Panel ----------------
    const pickerCol = document.createElement("section");
    pickerCol.className = "card stack writing-picker-col";
    pickerCol.setAttribute("aria-label", "Character selector");

    const pickerHeader = document.createElement("div");
    pickerHeader.className = "row-between";
    pickerHeader.innerHTML = `
      <div>
        <h2 class="card-title">${isKanji ? "Starter Kanji" : tab === "hiragana" ? "Hiragana Chart" : "Katakana Chart"}</h2>
        <p class="card-subtitle">Tap a tile to load stroke guide &amp; paper</p>
      </div>
      <span class="badge">${currentIndex + 1} / ${dataset.length}</span>
    `;
    pickerCol.appendChild(pickerHeader);

    if (isKanji) {
      const groupRow = document.createElement("div");
      groupRow.className = "row-wrap";
      groupRow.setAttribute("role", "group");
      groupRow.setAttribute("aria-label", "Kanji lesson filter");
      for (const grp of KANJI_GROUPS) {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `pill-btn${viewState.kanjiGroup === grp.key ? " active" : ""}`;
        pill.setAttribute("aria-pressed", String(viewState.kanjiGroup === grp.key));
        pill.textContent = grp.label;
        pill.addEventListener("click", () => {
          viewState.kanjiGroup = grp.key;
          const visible = getFilteredKanjiItems();
          if (visible.length > 0 && !visible.some((v) => v.idx === viewState.selectedIndex.kanji)) {
            viewState.selectedIndex.kanji = visible[0].idx;
          }
          renderRoot();
        });
        groupRow.appendChild(pill);
      }
      pickerCol.appendChild(groupRow);
    }

    const charGrid = document.createElement("div");
    charGrid.className = "char-grid";

    const entries = isKanji
      ? getFilteredKanjiItems()
      : dataset.map((entry, idx) => ({ item: entry, idx }));

    for (const entry of entries) {
      const tileItem = entry.item;
      const idx = entry.idx;
      const isActive = idx === currentIndex;
      const practiceKey = `${tab}:${tileItem.char}`;
      const isPracticed = viewState.practicedKeys.has(practiceKey);

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = `char-tile${isActive ? " active" : ""}`;
      tile.setAttribute("aria-pressed", String(isActive));
      tile.title = isKanji
        ? `${tileItem.char} — ${tileItem.meaning}`
        : `${tileItem.char} (${tileItem.romaji})`;

      const subText = isKanji ? shortMeaningLabel(tileItem.meaning) : tileItem.romaji;
      tile.innerHTML = `
        <span>${escapeHtml(tileItem.char)}</span>
        <small>${escapeHtml(subText)}${isPracticed ? " ✓" : ""}</small>
      `;

      tile.addEventListener("click", () => {
        if (viewState.selectedIndex[tab] === idx) return;
        viewState.selectedIndex[tab] = idx;
        renderRoot();
      });
      charGrid.appendChild(tile);
    }
    pickerCol.appendChild(charGrid);

    // Compact Dakuten & Voiced Reference for Hiragana / Katakana
    if (!isKanji) {
      const dakutenWrap = document.createElement("div");
      dakutenWrap.className = "stack-sm";

      const dakutenBtn = document.createElement("button");
      dakutenBtn.type = "button";
      dakutenBtn.className = `pill-btn${viewState.showDakuten ? " active" : ""}`;
      dakutenBtn.setAttribute("aria-expanded", String(viewState.showDakuten));
      dakutenBtn.textContent = viewState.showDakuten
        ? "▾ Hide Dakuten & Voiced Reference"
        : "▸ Dakuten & Voiced Reference";

      const dakutenPanel = document.createElement("div");
      dakutenPanel.className = `card-muted stack-sm${viewState.showDakuten ? "" : " hidden"}`;

      const dakutenNote = document.createElement("p");
      dakutenNote.className = "card-subtitle";
      dakutenNote.style.margin = "0";
      dakutenNote.textContent =
        "゛(dakuten) voices k/s/t/h → g/z/d/b; ゜(handakuten) shifts h → p. Tap any sound to hear it:";
      dakutenPanel.appendChild(dakutenNote);

      const dakutenGrid = document.createElement("div");
      dakutenGrid.className = "char-grid";
      for (const dk of DAKUTEN_KANA) {
        const displayChar = tab === "katakana" ? dk.katakana : dk.hiragana;
        const altChar = tab === "katakana" ? dk.hiragana : dk.katakana;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "char-tile";
        chip.title = `${dk.hiragana} / ${dk.katakana} (${dk.romaji}) from ${dk.base}`;
        chip.innerHTML = `
          <span>${escapeHtml(displayChar)}</span>
          <small>${escapeHtml(dk.romaji)} · ${escapeHtml(altChar)}</small>
        `;
        chip.addEventListener("click", () => {
          speakJapanese(displayChar);
        });
        dakutenGrid.appendChild(chip);
      }
      dakutenPanel.appendChild(dakutenGrid);

      dakutenBtn.addEventListener("click", () => {
        viewState.showDakuten = !viewState.showDakuten;
        dakutenBtn.classList.toggle("active", viewState.showDakuten);
        dakutenBtn.setAttribute("aria-expanded", String(viewState.showDakuten));
        dakutenBtn.textContent = viewState.showDakuten
          ? "▾ Hide Dakuten & Voiced Reference"
          : "▸ Dakuten & Voiced Reference";
        dakutenPanel.classList.toggle("hidden", !viewState.showDakuten);
      });

      dakutenWrap.appendChild(dakutenBtn);
      dakutenWrap.appendChild(dakutenPanel);
      pickerCol.appendChild(dakutenWrap);
    }

    layout.appendChild(pickerCol);

    // ---------------- Right / Main Studio Panel ----------------
    const mainCol = document.createElement("section");
    mainCol.className = "stack writing-main-col";
    mainCol.setAttribute("aria-label", "Writing canvas studio");

    // 1) Character Header Card
    const headerCard = document.createElement("div");
    headerCard.className = "card stack-sm";

    const topInfoRow = document.createElement("div");
    topInfoRow.className = "row-between";

    const charHero = document.createElement("div");
    charHero.className = "row";
    charHero.style.gap = "16px";
    charHero.style.alignItems = "center";

    const giantChar = document.createElement("div");
    giantChar.className = "jp-xl";
    giantChar.style.fontSize = "clamp(3rem, 6vw, 4.25rem)";
    giantChar.style.lineHeight = "1.1";
    giantChar.style.minWidth = "72px";
    giantChar.style.textAlign = "center";
    giantChar.style.padding = "8px 12px";
    giantChar.style.borderRadius = "var(--radius-md)";
    giantChar.style.background = "var(--surface-muted)";
    giantChar.textContent = item.char;

    const metaStack = document.createElement("div");
    metaStack.className = "stack-sm";
    metaStack.style.gap = "6px";

    const badgesRow = document.createElement("div");
    badgesRow.className = "row-wrap";

    if (isKanji) {
      badgesRow.innerHTML = `
        <span class="badge badge-primary">${escapeHtml(item.strokes)} ${item.strokes === 1 ? "stroke" : "strokes"}</span>
        <span class="badge badge-accent">Lesson ${escapeHtml(item.lesson)}</span>
      `;
    } else {
      badgesRow.innerHTML = `
        <span class="badge badge-primary">${escapeHtml(item.strokes)} ${item.strokes === 1 ? "stroke" : "strokes"}</span>
        <span class="badge">${escapeHtml(item.group)}</span>
      `;
    }

    const readingBlock = document.createElement("div");
    if (isKanji) {
      readingBlock.innerHTML = `
        <div style="font-size:1.15rem;font-weight:700;">${escapeHtml(item.meaning)}</div>
        <div class="text-muted" style="font-size:0.9rem;">
          <strong>On:</strong> <span class="jp">${escapeHtml(item.onyomi)}</span>
          &nbsp;·&nbsp;
          <strong>Kun:</strong> <span class="jp">${escapeHtml(item.kunyomi)}</span>
        </div>
      `;
    } else {
      readingBlock.innerHTML = `
        <div style="font-size:1.25rem;font-weight:700;">/${escapeHtml(item.romaji)}/</div>
        <div class="text-muted" style="font-size:0.92rem;">${escapeHtml(item.mnemonic)}</div>
      `;
    }

    metaStack.appendChild(badgesRow);
    metaStack.appendChild(readingBlock);
    charHero.appendChild(giantChar);
    charHero.appendChild(metaStack);

    const actionCol = document.createElement("div");
    actionCol.className = "row-wrap";

    const listenBtn = document.createElement("button");
    listenBtn.type = "button";
    listenBtn.className = "btn btn-secondary btn-sm";
    listenBtn.innerHTML = "🔊 Listen";
    listenBtn.addEventListener("click", () => {
      speakJapanese(item.char);
    });

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "btn btn-sm";
    prevBtn.textContent = "← Prev";
    prevBtn.setAttribute("aria-label", "Previous character");
    prevBtn.addEventListener("click", () => {
      viewState.selectedIndex[tab] = (currentIndex - 1 + dataset.length) % dataset.length;
      renderRoot();
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "btn btn-sm";
    nextBtn.textContent = "Next →";
    nextBtn.setAttribute("aria-label", "Next character");
    nextBtn.addEventListener("click", () => {
      viewState.selectedIndex[tab] = (currentIndex + 1) % dataset.length;
      renderRoot();
    });

    actionCol.appendChild(listenBtn);
    actionCol.appendChild(prevBtn);
    actionCol.appendChild(nextBtn);

    topInfoRow.appendChild(charHero);
    topInfoRow.appendChild(actionCol);
    headerCard.appendChild(topInfoRow);

    const tipBox = document.createElement("div");
    tipBox.className = "card-muted";
    tipBox.style.padding = "10px 14px";
    tipBox.innerHTML = `<strong>Stroke Tip:</strong> <span class="text-muted">${escapeHtml(item.strokeTip)}</span>`;
    headerCard.appendChild(tipBox);

    mainCol.appendChild(headerCard);

    // 2) Apple Pencil & Touch Drawing Pad Card
    const padCard = document.createElement("div");
    padCard.className = "card stack";

    // Toolbar above canvas
    const toolbar = document.createElement("div");
    toolbar.className = "row-between";

    const guideControls = document.createElement("div");
    guideControls.className = "row-wrap";

    const gridBtn = document.createElement("button");
    gridBtn.type = "button";
    gridBtn.className = `pill-btn${viewState.showGrid ? " active" : ""}`;
    gridBtn.setAttribute("aria-pressed", String(viewState.showGrid));
    gridBtn.textContent = "Grid";

    const guideBtn = document.createElement("button");
    guideBtn.type = "button";
    guideBtn.className = `pill-btn${viewState.showGuide ? " active" : ""}`;
    guideBtn.setAttribute("aria-pressed", String(viewState.showGuide));
    guideBtn.textContent = "Guide";

    guideControls.appendChild(gridBtn);
    guideControls.appendChild(guideBtn);

    // Ink Swatches
    const swatchGroup = document.createElement("div");
    swatchGroup.className = "ink-swatches";
    swatchGroup.setAttribute("role", "group");
    swatchGroup.setAttribute("aria-label", "Ink color");

    const swatchButtons = [];
    for (const sw of INK_SWATCHES) {
      const swBtn = document.createElement("button");
      swBtn.type = "button";
      swBtn.className = `ink-swatch${viewState.inkColor === sw.color ? " active" : ""}`;
      swBtn.style.setProperty("--swatch-color", sw.color);
      swBtn.setAttribute("aria-label", sw.label);
      swBtn.setAttribute("aria-pressed", String(viewState.inkColor === sw.color));
      swBtn.title = sw.label;
      swBtn.addEventListener("click", () => {
        viewState.inkColor = sw.color;
        for (const b of swatchButtons) {
          const matched = b.dataset.color === sw.color;
          b.classList.toggle("active", matched);
          b.setAttribute("aria-pressed", String(matched));
        }
      });
      swBtn.dataset.color = sw.color;
      swatchButtons.push(swBtn);
      swatchGroup.appendChild(swBtn);
    }

    toolbar.appendChild(guideControls);
    toolbar.appendChild(swatchGroup);
    padCard.appendChild(toolbar);

    // Input Mode, Expand Toggle & Live Pad Gauge Row
    const padControlsRow = document.createElement("div");
    padControlsRow.className = "pad-controls-row";

    const inputModeGroup = document.createElement("div");
    inputModeGroup.className = "pad-input-group";
    inputModeGroup.setAttribute("role", "group");
    inputModeGroup.setAttribute("aria-label", "Writing input mode");

    const inputModes = [
      { key: "auto", label: "Auto" },
      { key: "pencil", label: "✏️ Pencil Only" },
      { key: "finger", label: "👆 Finger" },
    ];
    const inputModeButtons = [];
    let palmHintShown = false;

    for (const mode of inputModes) {
      const mBtn = document.createElement("button");
      mBtn.type = "button";
      mBtn.className = `pill-btn${viewState.inputMode === mode.key ? " active" : ""}`;
      mBtn.dataset.inputMode = mode.key;
      mBtn.setAttribute("aria-pressed", String(viewState.inputMode === mode.key));
      mBtn.textContent = mode.label;
      inputModeButtons.push(mBtn);
      inputModeGroup.appendChild(mBtn);
    }

    const padSizeGroup = document.createElement("div");
    padSizeGroup.className = "pad-size-group";

    const expandBtn = document.createElement("button");
    expandBtn.type = "button";
    expandBtn.id = "btn-pad-expand";
    expandBtn.className = `pill-btn${viewState.padSize === "expanded" ? " active" : ""}`;
    expandBtn.setAttribute("aria-pressed", String(viewState.padSize === "expanded"));
    expandBtn.textContent = viewState.padSize === "expanded" ? "Fit" : "⛶ Expand";

    const padGauge = document.createElement("span");
    padGauge.className = "badge badge-primary pad-gauge-pill";
    const initialGuessW =
      typeof window !== "undefined" && window.innerWidth <= 640 ? 340 : 520;
    padGauge.textContent = formatPadGaugeText(initialGuessW);

    padSizeGroup.appendChild(expandBtn);
    padSizeGroup.appendChild(padGauge);

    padControlsRow.appendChild(inputModeGroup);
    padControlsRow.appendChild(padSizeGroup);
    padCard.appendChild(padControlsRow);

    // Canvas Stage
    const stage = document.createElement("div");
    stage.className = `canvas-stage${viewState.padSize === "expanded" ? " canvas-stage--expanded" : ""}`;
    // Keep authentic warm washi sheet contrast in both light & dark themes for Sumi Black / Vermilion / Indigo inks
    stage.style.background = "#FFFDF9";
    stage.style.borderColor = "var(--border)";

    const crosshair = document.createElement("div");
    crosshair.className = `canvas-crosshair${viewState.showGrid ? "" : " hidden"}`;
    crosshair.setAttribute("aria-hidden", "true");

    const watermark = document.createElement("div");
    watermark.className = `canvas-watermark${viewState.showGuide ? "" : " hidden"}`;
    watermark.setAttribute("aria-hidden", "true");
    watermark.style.color = "#1D2430";
    watermark.textContent = item.char;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("style", "touch-action: none");
    canvas.setAttribute("aria-label", `Drawing canvas for ${item.char}`);

    stage.appendChild(crosshair);
    stage.appendChild(watermark);
    stage.appendChild(canvas);
    padCard.appendChild(stage);

    gridBtn.addEventListener("click", () => {
      viewState.showGrid = !viewState.showGrid;
      gridBtn.classList.toggle("active", viewState.showGrid);
      gridBtn.setAttribute("aria-pressed", String(viewState.showGrid));
      crosshair.classList.toggle("hidden", !viewState.showGrid);
    });

    guideBtn.addEventListener("click", () => {
      viewState.showGuide = !viewState.showGuide;
      guideBtn.classList.toggle("active", viewState.showGuide);
      guideBtn.setAttribute("aria-pressed", String(viewState.showGuide));
      watermark.classList.toggle("hidden", !viewState.showGuide);
    });

    // Bottom Canvas Action Bar
    const padActions = document.createElement("div");
    padActions.className = "row-between";

    const editBtns = document.createElement("div");
    editBtns.className = "row-wrap";

    const undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.className = "btn btn-sm";
    undoBtn.textContent = "↩ Undo";
    undoBtn.disabled = true;

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "btn btn-sm";
    clearBtn.textContent = "Clear";
    clearBtn.disabled = true;

    editBtns.appendChild(undoBtn);
    editBtns.appendChild(clearBtn);

    const doneGroup = document.createElement("div");
    doneGroup.className = "row-wrap";

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "btn btn-primary btn-sm";
    doneBtn.textContent = "Practice Done (+5 XP)";

    const doneAndNextBtn = document.createElement("button");
    doneAndNextBtn.type = "button";
    doneAndNextBtn.className = "btn btn-secondary btn-sm";
    doneAndNextBtn.textContent = "Done & Next →";

    doneGroup.appendChild(doneBtn);
    doneGroup.appendChild(doneAndNextBtn);

    padActions.appendChild(editBtns);
    padActions.appendChild(doneGroup);
    padCard.appendChild(padActions);

    const practiceFeedback = document.createElement("div");
    practiceFeedback.className = "hidden";
    padCard.appendChild(practiceFeedback);

    mainCol.appendChild(padCard);

    // 3) Example Words Section Underneath
    const examplesList = isKanji
      ? item.examples || []
      : item.example
        ? [item.example]
        : [];

    if (examplesList.length > 0) {
      const exCard = document.createElement("div");
      exCard.className = "card stack-sm";
      exCard.innerHTML = `<h3 class="card-title">Example Words</h3>`;

      const vocabList = document.createElement("div");
      vocabList.className = "vocab-list";

      for (const ex of examplesList) {
        const row = document.createElement("div");
        row.className = "vocab-row";

        const info = document.createElement("div");
        info.innerHTML = `
          <span class="jp-md">${escapeHtml(ex.jp)}</span>
          <span class="text-muted" style="margin-left:8px;">(${escapeHtml(ex.reading)})</span>
          <span style="margin-left:10px;font-weight:600;">${escapeHtml(ex.en)}</span>
        `;

        const audioBtn = document.createElement("button");
        audioBtn.type = "button";
        audioBtn.className = "btn btn-secondary btn-sm";
        audioBtn.textContent = "🔊 Listen";
        audioBtn.setAttribute("aria-label", `Listen to ${ex.jp}`);
        audioBtn.addEventListener("click", () => {
          speakJapanese(ex.jp);
        });

        row.appendChild(info);
        row.appendChild(audioBtn);
        vocabList.appendChild(row);
      }

      exCard.appendChild(vocabList);
      mainCol.appendChild(exCard);
    }

    layout.appendChild(mainCol);
    root.appendChild(layout);

    // ---------------- Canvas Drawing & DPR Resize Engine ----------------
    const ctx2d = canvas.getContext("2d");
    let logicalWidth = 360;
    let logicalHeight = 360;
    let lastAcceptedPointer = viewState.lastPointerType;
    let lastSample = null;

    function updatePadGauge(widthPx = logicalWidth) {
      padGauge.textContent = formatPadGaugeText(widthPx, lastAcceptedPointer);
    }

    for (const mBtn of inputModeButtons) {
      mBtn.addEventListener("click", () => {
        const nextMode = mBtn.dataset.inputMode;
        if (!nextMode || viewState.inputMode === nextMode) return;
        viewState.inputMode = nextMode;
        palmHintShown = false;
        for (const btn of inputModeButtons) {
          const isMatch = btn.dataset.inputMode === nextMode;
          btn.classList.toggle("active", isMatch);
          btn.setAttribute("aria-pressed", String(isMatch));
        }
        updatePadGauge(logicalWidth);
      });
    }

    function updateStrokeButtons() {
      const empty = strokes.length === 0;
      undoBtn.disabled = empty;
      clearBtn.disabled = empty;
    }

    function drawDot(x, y, width, color) {
      if (!ctx2d) return;
      ctx2d.save();
      ctx2d.fillStyle = color;
      ctx2d.beginPath();
      ctx2d.arc(x, y, Math.max(1.2, width / 2), 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    function drawStrokePath(stroke) {
      if (!ctx2d || !stroke || stroke.points.length === 0) return;
      const pts = stroke.points.map((p) => ({
        x: p.nx * logicalWidth,
        y: p.ny * logicalHeight,
        w: typeof p.nw === "number" ? p.nw * logicalWidth : p.w,
      }));

      if (pts.length === 1) {
        drawDot(pts[0].x, pts[0].y, pts[0].w, stroke.color);
        return;
      }

      ctx2d.save();
      ctx2d.strokeStyle = stroke.color;
      ctx2d.lineCap = "round";
      ctx2d.lineJoin = "round";

      let prevMidX = pts[0].x;
      let prevMidY = pts[0].y;

      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const midX = (prev.x + curr.x) / 2;
        const midY = (prev.y + curr.y) / 2;

        ctx2d.beginPath();
        ctx2d.lineWidth = curr.w;
        ctx2d.moveTo(prevMidX, prevMidY);
        ctx2d.quadraticCurveTo(prev.x, prev.y, midX, midY);
        ctx2d.stroke();

        prevMidX = midX;
        prevMidY = midY;
      }

      const last = pts[pts.length - 1];
      ctx2d.beginPath();
      ctx2d.lineWidth = last.w;
      ctx2d.moveTo(prevMidX, prevMidY);
      ctx2d.lineTo(last.x, last.y);
      ctx2d.stroke();
      ctx2d.restore();
    }

    function redrawAll() {
      if (!ctx2d) return;
      ctx2d.clearRect(0, 0, logicalWidth, logicalHeight);
      for (const stroke of strokes) {
        drawStrokePath(stroke);
      }
    }

    let wasEverConnected = false;

    function resizeCanvas() {
      if (stage.isConnected) {
        wasEverConnected = true;
      } else if (wasEverConnected) {
        cleanupObservers();
        return;
      }
      const rect = stage.getBoundingClientRect();
      const w = Math.max(
        1,
        Math.round(rect.width || stage.clientWidth || canvas.clientWidth || 360)
      );
      const h = Math.max(
        1,
        Math.round(rect.height || stage.clientHeight || canvas.clientHeight || w)
      );
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);

      watermark.style.fontSize = `${Math.round(w * 0.72)}px`;

      if (
        canvas.width !== targetW ||
        canvas.height !== targetH ||
        logicalWidth !== w ||
        logicalHeight !== h
      ) {
        logicalWidth = w;
        logicalHeight = h;
        canvas.width = targetW;
        canvas.height = targetH;
        if (ctx2d) {
          ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        redrawAll();
      }
      updatePadGauge(w);
    }

    expandBtn.addEventListener("click", () => {
      viewState.padSize = viewState.padSize === "expanded" ? "auto" : "expanded";
      const isExpanded = viewState.padSize === "expanded";
      expandBtn.classList.toggle("active", isExpanded);
      expandBtn.setAttribute("aria-pressed", String(isExpanded));
      expandBtn.textContent = isExpanded ? "Fit" : "⛶ Expand";
      stage.classList.toggle("canvas-stage--expanded", isExpanded);
      resizeCanvas();
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => resizeCanvas());
      }
    });

    function initCanvasSizing() {
      resizeCanvas();
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => resizeCanvas());
      }
      if (typeof ResizeObserver !== "undefined") {
        activeObserver = new ResizeObserver(() => resizeCanvas());
        activeObserver.observe(stage);
      }
      if (typeof window !== "undefined") {
        const onWindowResize = () => resizeCanvas();
        window.addEventListener("resize", onWindowResize);
        activeResizeCleanup = () => window.removeEventListener("resize", onWindowResize);
      }
    }

    function getNormalizedPoint(event, velocity = 0, prevWidth = null) {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || logicalWidth || 360;
      const h = rect.height || logicalHeight || 360;
      const x = Math.max(0, Math.min(w, event.clientX - rect.left));
      const y = Math.max(0, Math.min(h, event.clientY - rect.top));
      const rawWidth = computeStrokeWidth(event, w, viewState.inputMode, velocity);
      const widthPx =
        typeof prevWidth === "number" && Number.isFinite(prevWidth)
          ? prevWidth * 0.45 + rawWidth * 0.55
          : rawWidth;
      return {
        nx: x / w,
        ny: y / h,
        w: widthPx,
        nw: widthPx / Math.max(1, w),
      };
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;

      const pointerType = e.pointerType || "mouse";
      viewState.lastPointerType = pointerType;
      if (pointerType === "pen") {
        viewState.pencilDetected = true;
      }

      if (pointerType === "touch" && viewState.inputMode === "pencil") {
        if (!palmHintShown) {
          palmHintShown = true;
          showToast("Pencil Only mode active — palm & finger touches ignored", "info");
        }
        return;
      }

      if (
        pointerType === "touch" &&
        viewState.inputMode === "auto" &&
        viewState.pencilDetected &&
        ((e.width && e.width > 28) || (e.height && e.height > 28))
      ) {
        return;
      }

      if (activePointerId !== null) return;
      e.preventDefault();

      lastAcceptedPointer = pointerType;
      resizeCanvas();
      activePointerId = e.pointerId;
      isDrawing = true;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (_) {
        // Ignore if capture is unsupported in synthetic contexts
      }

      const pt = getNormalizedPoint(e, 0, null);
      const stroke = {
        color: viewState.inkColor,
        points: [pt],
      };
      strokes.push(stroke);
      lastSample = {
        x: pt.nx * logicalWidth,
        y: pt.ny * logicalHeight,
        t:
          typeof e.timeStamp === "number" && e.timeStamp > 0
            ? e.timeStamp
            : performance.now(),
        w: pt.nw * logicalWidth,
      };
      drawDot(lastSample.x, lastSample.y, pt.nw * logicalWidth, stroke.color);
      updateStrokeButtons();
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || e.pointerId !== activePointerId) return;
      e.preventDefault();

      const currentStroke = strokes[strokes.length - 1];
      if (!currentStroke) return;

      const events =
        typeof e.getCoalescedEvents === "function"
          ? e.getCoalescedEvents()
          : [e];
      const batch = events && events.length > 0 ? events : [e];
      const rect = canvas.getBoundingClientRect();
      const cw = rect.width || logicalWidth || 360;
      const ch = rect.height || logicalHeight || 360;

      for (const sample of batch) {
        const sx = Math.max(0, Math.min(cw, sample.clientX - rect.left));
        const sy = Math.max(0, Math.min(ch, sample.clientY - rect.top));
        const st =
          typeof sample.timeStamp === "number" && sample.timeStamp > 0
            ? sample.timeStamp
            : performance.now();

        const pts = currentStroke.points;
        const lastPt = pts[pts.length - 1];
        const dx = sx - lastPt.nx * logicalWidth;
        const dy = sy - lastPt.ny * logicalHeight;
        if (dx * dx + dy * dy < 0.75) continue;

        let velocity = 0;
        if (lastSample) {
          const dt = Math.max(1, st - lastSample.t);
          const dist = Math.hypot(sx - lastSample.x, sy - lastSample.y);
          velocity = dist / dt;
        }

        const pt = getNormalizedPoint(
          sample,
          velocity,
          lastSample ? lastSample.w : null
        );
        pts.push(pt);
        const drawWidth = pt.nw * logicalWidth;
        lastSample = {
          x: pt.nx * logicalWidth,
          y: pt.ny * logicalHeight,
          t: st,
          w: drawWidth,
        };

        if (ctx2d) {
          const prev2 = pts.length >= 3 ? pts[pts.length - 3] : lastPt;
          const prevMidX = ((prev2.nx + lastPt.nx) * 0.5) * logicalWidth;
          const prevMidY = ((prev2.ny + lastPt.ny) * 0.5) * logicalHeight;
          const currMidX = ((lastPt.nx + pt.nx) * 0.5) * logicalWidth;
          const currMidY = ((lastPt.ny + pt.ny) * 0.5) * logicalHeight;

          ctx2d.save();
          ctx2d.strokeStyle = currentStroke.color;
          ctx2d.lineWidth = drawWidth;
          ctx2d.lineCap = "round";
          ctx2d.lineJoin = "round";
          ctx2d.beginPath();
          ctx2d.moveTo(prevMidX, prevMidY);
          ctx2d.quadraticCurveTo(
            lastPt.nx * logicalWidth,
            lastPt.ny * logicalHeight,
            currMidX,
            currMidY
          );
          ctx2d.stroke();
          ctx2d.restore();
        }
      }
    });

    function finishStroke(e) {
      if (!isDrawing || e.pointerId !== activePointerId) return;
      const currentStroke = strokes[strokes.length - 1];
      if (currentStroke && currentStroke.points.length >= 2 && ctx2d) {
        const pts = currentStroke.points;
        const prev = pts[pts.length - 2];
        const last = pts[pts.length - 1];
        const lastWidth = typeof last.nw === "number" ? last.nw * logicalWidth : last.w;
        ctx2d.save();
        ctx2d.strokeStyle = currentStroke.color;
        ctx2d.lineWidth = lastWidth;
        ctx2d.lineCap = "round";
        ctx2d.lineJoin = "round";
        ctx2d.beginPath();
        ctx2d.moveTo(
          ((prev.nx + last.nx) * 0.5) * logicalWidth,
          ((prev.ny + last.ny) * 0.5) * logicalHeight
        );
        ctx2d.lineTo(last.nx * logicalWidth, last.ny * logicalHeight);
        ctx2d.stroke();
        ctx2d.restore();
      }
      isDrawing = false;
      activePointerId = null;
      lastSample = null;
      try {
        if (canvas.hasPointerCapture?.(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch (_) {
        // Ignore capture release errors
      }
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);

    // Prevent iPadOS Safari bounce/scroll on touch gestures inside canvas
    canvas.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
    canvas.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });

    undoBtn.addEventListener("click", () => {
      if (strokes.length === 0) return;
      strokes.pop();
      redrawAll();
      updateStrokeButtons();
    });

    clearBtn.addEventListener("click", () => {
      if (strokes.length === 0) return;
      strokes = [];
      redrawAll();
      updateStrokeButtons();
    });

    function completeCharacterPractice(advance) {
      addXP(5, `writing:${item.char}`);
      viewState.practicedKeys.add(`${tab}:${item.char}`);
      practicedBadgeEl.textContent = `${viewState.practicedKeys.size} practiced this session`;
      showToast(`+5 XP! Practiced 「${item.char}」`, "success");

      if (advance) {
        viewState.selectedIndex[tab] = (currentIndex + 1) % dataset.length;
        renderRoot();
        return;
      }

      practiceFeedback.className = "badge badge-success";
      practiceFeedback.textContent = `✓ Saved +5 XP for 「${item.char}」 — tap Next → or Keep Practicing`;

      const activeTile = charGrid.querySelector(".char-tile.active small");
      if (activeTile && !activeTile.textContent.includes("✓")) {
        activeTile.textContent = `${activeTile.textContent} ✓`;
      }
    }

    doneBtn.addEventListener("click", () => completeCharacterPractice(false));
    doneAndNextBtn.addEventListener("click", () => completeCharacterPractice(true));

    return initCanvasSizing;
  }

  function renderQuizMode(root) {
    if (!viewState.quiz.question) {
      viewState.quiz.question = createKanaQuizQuestion();
      viewState.quiz.selectedChoiceId = null;
    }

    const q = viewState.quiz.question;
    const isAnswered = viewState.quiz.selectedChoiceId !== null;

    const card = document.createElement("section");
    card.className = "card stack";
    card.setAttribute("aria-label", "Kana Quick Quiz");

    // Controls Header: Script selector + Prompt Mode + Score
    const topBar = document.createElement("div");
    topBar.className = "row-between";

    const scriptGroup = document.createElement("div");
    scriptGroup.className = "row-wrap";
    for (const opt of [
      { key: "hiragana", label: "Hiragana" },
      { key: "katakana", label: "Katakana" },
      { key: "both", label: "Both" },
    ]) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `pill-btn${viewState.quiz.script === opt.key ? " active" : ""}`;
      pill.setAttribute("aria-pressed", String(viewState.quiz.script === opt.key));
      pill.textContent = opt.label;
      pill.addEventListener("click", () => {
        if (viewState.quiz.script === opt.key) return;
        viewState.quiz.script = opt.key;
        viewState.quiz.question = createKanaQuizQuestion();
        viewState.quiz.selectedChoiceId = null;
        renderRoot();
      });
      scriptGroup.appendChild(pill);
    }

    const statsGroup = document.createElement("div");
    statsGroup.className = "row-wrap";
    statsGroup.innerHTML = `
      <span class="badge badge-primary">Score: ${viewState.quiz.correct} / ${viewState.quiz.total}</span>
      <span class="badge badge-accent">Streak: ${viewState.quiz.streak}</span>
    `;

    topBar.appendChild(scriptGroup);
    topBar.appendChild(statsGroup);
    card.appendChild(topBar);

    // Prompt Style Toggle
    const modeRow = document.createElement("div");
    modeRow.className = "row-wrap";
    for (const mode of [
      { key: "mixed", label: "Mixed Prompts" },
      { key: "char", label: "Character → Romaji" },
      { key: "audio", label: "Audio → Kana" },
    ]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sub-tab${viewState.quiz.promptMode === mode.key ? " active" : ""}`;
      btn.textContent = mode.label;
      btn.addEventListener("click", () => {
        if (viewState.quiz.promptMode === mode.key) return;
        viewState.quiz.promptMode = mode.key;
        viewState.quiz.question = createKanaQuizQuestion();
        viewState.quiz.selectedChoiceId = null;
        renderRoot();
      });
      modeRow.appendChild(btn);
    }
    card.appendChild(modeRow);

    // Question Prompt Stage
    const promptBox = document.createElement("div");
    promptBox.className = "card-muted stack-sm";
    promptBox.style.textAlign = "center";
    promptBox.style.padding = "24px 16px";
    promptBox.style.alignItems = "center";

    if (q.direction === "char") {
      promptBox.innerHTML = `
        <span class="badge">${escapeHtml(q.target.script)}</span>
        <div class="jp-xl" style="font-size:clamp(3.2rem, 7vw, 4.5rem);line-height:1.15;">${escapeHtml(q.target.char)}</div>
        <div class="text-muted">Choose the matching romaji reading</div>
      `;
    } else {
      promptBox.innerHTML = `
        <span class="badge badge-primary">${escapeHtml(q.target.script)} Audio Prompt</span>
        <div style="font-size:1.35rem;font-weight:700;">Sound: “${escapeHtml(q.target.romaji)}”</div>
        <div class="text-muted">Listen and pick the matching ${escapeHtml(q.target.script)} character</div>
      `;
    }

    const playPromptBtn = document.createElement("button");
    playPromptBtn.type = "button";
    playPromptBtn.className = "btn btn-secondary btn-sm";
    playPromptBtn.textContent = "🔊 Listen to Kana";
    playPromptBtn.addEventListener("click", () => {
      speakJapanese(q.target.char);
    });
    promptBox.appendChild(playPromptBtn);
    card.appendChild(promptBox);

    // 4 Answer Options
    const optionsGrid = document.createElement("div");
    optionsGrid.className = "quiz-options";

    for (const opt of q.options) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.disabled = isAnswered;

      if (isAnswered) {
        if (opt.isCorrect) {
          btn.classList.add("is-correct");
        } else if (opt.id === viewState.quiz.selectedChoiceId) {
          btn.classList.add("is-wrong");
        }
      }

      if (q.direction === "char") {
        btn.innerHTML = `<span style="font-size:1.15rem;font-weight:700;">${escapeHtml(opt.label)}</span>`;
      } else {
        btn.innerHTML = `<span class="jp-lg" style="font-size:1.75rem;">${escapeHtml(opt.label)}</span>`;
      }

      btn.addEventListener("click", () => {
        if (viewState.quiz.selectedChoiceId !== null) return;
        viewState.quiz.selectedChoiceId = opt.id;
        viewState.quiz.total += 1;

        if (opt.isCorrect) {
          viewState.quiz.correct += 1;
          viewState.quiz.streak += 1;
          addXP(8, "kana-quiz");
          showToast("+8 XP! Correct kana!", "success");
        } else {
          viewState.quiz.streak = 0;
        }
        speakJapanese(q.target.char);
        renderRoot();
      });

      optionsGrid.appendChild(btn);
    }

    card.appendChild(optionsGrid);

    // Immediate Feedback & Next Button
    if (isAnswered) {
      const chosen = q.options.find((o) => o.id === viewState.quiz.selectedChoiceId);
      const isRight = Boolean(chosen?.isCorrect);

      const feedback = document.createElement("div");
      feedback.className = "grammar-box stack-sm";
      feedback.style.borderLeftColor = isRight ? "var(--success)" : "var(--danger)";

      feedback.innerHTML = `
        <div class="row-between">
          <strong style="color:${isRight ? "var(--success)" : "var(--danger)"};">
            ${isRight ? "✓ Correct! (+8 XP)" : `✕ Not quite — answer: ${escapeHtml(q.target.char)} (${escapeHtml(q.target.romaji)})`}
          </strong>
          <span class="badge">${escapeHtml(q.target.strokes)} strokes</span>
        </div>
        <div class="text-muted">${escapeHtml(q.target.mnemonic)}</div>
        ${
          q.target.example
            ? `<div style="font-size:0.92rem;"><strong>Example:</strong> <span class="jp">${escapeHtml(q.target.example.jp)}</span> (${escapeHtml(q.target.example.reading)}) — ${escapeHtml(q.target.example.en)}</div>`
            : ""
        }
      `;

      const nextRow = document.createElement("div");
      nextRow.className = "row-between";

      const hearExBtn = document.createElement("button");
      hearExBtn.type = "button";
      hearExBtn.className = "btn btn-secondary btn-sm";
      hearExBtn.textContent = q.target.example ? `🔊 Hear ${q.target.example.jp}` : "🔊 Listen";
      hearExBtn.addEventListener("click", () => {
        speakJapanese(q.target.example ? q.target.example.jp : q.target.char);
      });

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "btn btn-primary";
      nextBtn.textContent = "Next Question →";
      nextBtn.addEventListener("click", () => {
        viewState.quiz.question = createKanaQuizQuestion();
        viewState.quiz.selectedChoiceId = null;
        renderRoot();
      });

      nextRow.appendChild(hearExBtn);
      nextRow.appendChild(nextBtn);
      feedback.appendChild(nextRow);
      card.appendChild(feedback);
    }

    root.appendChild(card);
  }

  renderRoot();
}
