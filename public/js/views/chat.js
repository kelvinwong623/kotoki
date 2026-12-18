import { ROLEPLAY_SCENARIOS } from "../data/roleplay.js";
import {
  NATURAL_PHRASE_PACKS,
  LOCAL_CONVERSATION_SCENARIOS,
} from "../data/natural-japanese.js";
import {
  speakJapanese,
  formatJapanese,
  stripFurigana,
  escapeHtml,
} from "../audio.js";
import {
  addXP,
  updateSettings,
  addCustomCard,
  getCustomCards,
} from "../state.js";
import {
  renderAlignedMessageHtml,
  bindAlignedHighlights,
} from "../phrase-aligner.js";

const ALL_SCENARIOS = [...ROLEPLAY_SCENARIOS, ...LOCAL_CONVERSATION_SCENARIOS];
const ALL_LOCAL_PHRASES = NATURAL_PHRASE_PACKS.flatMap((pack) =>
  Array.isArray(pack.phrases) ? pack.phrases : []
);
const TOTAL_LOCAL_PHRASES = ALL_LOCAL_PHRASES.length;

const FURIGANA_READING_PATTERN =
  /([\u4E00-\u9FFF々ヶヵ〇]+|[ぁ-んァ-ヶーa-zA-Z0-9０-９]+)\[([^\]]+)\]/g;

const PROVIDER_DEFAULT_MODELS = {
  gemini: "gemini-2.5-flash",
  openai: "gpt-4o-mini",
};

const chatState = {
  mode: "guided", // 'guided' | 'local_phrasing' | 'ai'
  scenarioFilter: "all", // 'all' | 'textbook' | 'local'
  selectedScenarioId: ALL_SCENARIOS[0]?.id || "rp-01",
  showRomaji: false,
  showTranslation: false,
  autoAdvance: true,
  msgRomajiOverrides: new Map(),
  msgEnOverrides: new Map(),
  pendingPin: null,
  autoAdvanceTargetId: null,
  autoAdvanceSeconds: 0,
  sessions: {}, // { [scenarioId]: { turnIndex, messages, completed, xpAwarded, draft } }
  completedScenarios: new Set(),
  lastAutoSpokenKey: null,
  isListeningGuided: false,

  // Local Phrasing Studio state
  selectedPackId: NATURAL_PHRASE_PACKS[0]?.id || "nat-greetings",
  practicedPhrases: new Set(),

  // Live AI Sensei state
  aiLessonId: 1,
  aiStyle: "polite", // 'polite' | 'natural'
  aiTeachingMode: "teach", // 'teach' | 'free'
  aiMessages: [],
  aiDraft: "",
  aiLoading: false,
  aiError: "",
  aiMessageCounter: 0,
};

let msgCounter = 0;
let activeRecognition = null;
let autoAdvanceInterval = null;
let autoAdvanceTimeout = null;

function nextMsgId() {
  msgCounter += 1;
  return `msg-${msgCounter}`;
}

function isMsgRomajiOpen(id) {
  return chatState.msgRomajiOverrides.has(id)
    ? Boolean(chatState.msgRomajiOverrides.get(id))
    : chatState.showRomaji;
}

function isMsgEnOpen(id) {
  return chatState.msgEnOverrides.has(id)
    ? Boolean(chatState.msgEnOverrides.get(id))
    : chatState.showTranslation;
}

function clearAutoAdvanceTimers() {
  if (autoAdvanceInterval !== null) {
    clearInterval(autoAdvanceInterval);
    autoAdvanceInterval = null;
  }
  if (autoAdvanceTimeout !== null) {
    clearTimeout(autoAdvanceTimeout);
    autoAdvanceTimeout = null;
  }
  chatState.autoAdvanceTargetId = null;
  chatState.autoAdvanceSeconds = 0;
}

function renderRevealBarHtml(msg) {
  if (!msg) return "";
  const msgRomajiOpen = isMsgRomajiOpen(msg.id);
  const msgEnOpen = isMsgEnOpen(msg.id);
  const buttons = [];

  if (msg.romaji) {
    buttons.push(
      `<button type="button" class="sensei-reveal-pill ${
        msgRomajiOpen ? "active" : ""
      }" data-toggle-msg-romaji="${escapeHtml(
        msg.id
      )}" aria-pressed="${msgRomajiOpen}">${
        msgRomajiOpen ? "Hide Aa Romaji" : "Aa Romaji"
      }</button>`
    );
  }

  if (msg.en) {
    buttons.push(
      `<button type="button" class="sensei-reveal-pill ${
        msgEnOpen ? "active" : ""
      }" data-toggle-msg-en="${escapeHtml(
        msg.id
      )}" aria-pressed="${msgEnOpen}">${
        msgEnOpen ? "Hide EN English" : "EN English"
      }</button>`
    );
  }

  return buttons.length > 0
    ? `<div class="sensei-reveal-bar">${buttons.join("")}</div>`
    : "";
}

function stopActiveRecognition() {
  if (activeRecognition) {
    try {
      activeRecognition.onresult = null;
      activeRecognition.onerror = null;
      activeRecognition.onend = null;
      activeRecognition.abort();
    } catch (_) {
      // Ignore abort errors from browser SpeechRecognition
    }
    activeRecognition = null;
  }
  chatState.isListeningGuided = false;
}

function getSpeechRecognitionCtor() {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function extractKanaReading(text) {
  if (text === null || text === undefined) return "";
  return String(text).replace(FURIGANA_READING_PATTERN, "$2").trim();
}

function isPhraseSavedInDeck(phrase, customCards) {
  const targetJp = stripFurigana(phrase?.naturalJp || "").trim();
  if (!targetJp) return false;
  return (Array.isArray(customCards) ? customCards : []).some(
    (card) => stripFurigana(card?.jp || "").trim() === targetJp
  );
}

function findLocalPhraseById(phraseId) {
  return ALL_LOCAL_PHRASES.find((p) => p.id === phraseId) || null;
}

function katakanaToHiragana(str) {
  return String(str || "").replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function matchesExpectedKeywords(userText, expectedKeywords = []) {
  if (!Array.isArray(expectedKeywords) || expectedKeywords.length === 0) {
    return true;
  }
  const raw = String(userText || "").trim();
  if (!raw) return false;

  const lower = raw.toLowerCase();
  const stripped = stripFurigana(raw).toLowerCase();
  const hira = katakanaToHiragana(stripped);
  const compact = hira.replace(/[\s。、！？.,!?'"「」『』()（）]/g, "");

  return expectedKeywords.some((kw) => {
    const k = String(kw || "").trim().toLowerCase();
    if (!k) return false;
    const kHira = katakanaToHiragana(k);
    const kCompact = kHira.replace(/\s+/g, "");
    return (
      lower.includes(k) ||
      stripped.includes(k) ||
      hira.includes(kHira) ||
      (kCompact.length > 0 && compact.includes(kCompact))
    );
  });
}

function getFilteredScenarios(filter = chatState.scenarioFilter) {
  if (filter === "textbook") {
    return ALL_SCENARIOS.filter((s) => s.style !== "local");
  }
  if (filter === "local") {
    return ALL_SCENARIOS.filter((s) => s.style === "local");
  }
  return ALL_SCENARIOS;
}

function getScenarioById(id) {
  return (
    ALL_SCENARIOS.find((s) => s.id === id) || ALL_SCENARIOS[0] || null
  );
}

function getPackById(id) {
  return (
    NATURAL_PHRASE_PACKS.find((p) => p.id === id) ||
    NATURAL_PHRASE_PACKS[0] ||
    null
  );
}

function ensureScenarioSession(scenario) {
  if (!scenario) return null;
  let session = chatState.sessions[scenario.id];
  if (!session) {
    const firstTurn = scenario.turns?.[0];
    session = {
      turnIndex: 0,
      completed: !firstTurn,
      xpAwarded: false,
      draft: "",
      messages: firstTurn
        ? [
            {
              id: nextMsgId(),
              role: "bot",
              speaker: scenario.persona,
              jp: firstTurn.botJp,
              romaji: firstTurn.botRomaji,
              en: firstTurn.botEn,
            },
          ]
        : [],
    };
    chatState.sessions[scenario.id] = session;
  }
  return session;
}

function getNextScenarioFor(scenario, filter = chatState.scenarioFilter) {
  if (!scenario) return null;
  const filteredScenarios = getFilteredScenarios(filter);
  const cycleList =
    filteredScenarios.length > 1 ? filteredScenarios : ALL_SCENARIOS;
  const currentScenarioIndex = cycleList.findIndex(
    (s) => s.id === scenario.id
  );
  return (
    cycleList[
      ((currentScenarioIndex === -1 ? 0 : currentScenarioIndex) + 1) %
        cycleList.length
    ] || null
  );
}

function resetScenarioSession(scenario) {
  if (!scenario) return;
  const existing = chatState.sessions[scenario.id];
  if (existing && Array.isArray(existing.messages)) {
    for (const m of existing.messages) {
      if (m?.id) {
        chatState.msgRomajiOverrides.delete(m.id);
        chatState.msgEnOverrides.delete(m.id);
        if (chatState.pendingPin?.msgId === m.id) {
          chatState.pendingPin = null;
        }
      }
    }
  }
  delete chatState.sessions[scenario.id];
  ensureScenarioSession(scenario);
}

function buildLessonContextPrompt(lessonId, allLessons) {
  const lesson = Array.isArray(allLessons)
    ? allLessons.find((l) => Number(l.id) === Number(lessonId))
    : null;
  if (!lesson) {
    return `Lesson ${lessonId} beginner-to-elementary Japanese level.`;
  }
  const grammarTitles = (lesson.grammar || [])
    .map((g) => `${g.title} (${g.pattern})`)
    .slice(0, 4)
    .join("; ");
  const sampleVocab = (lesson.vocab || [])
    .map((v) => `${v.jp}[${v.reading}] (${v.en})`)
    .slice(0, 8)
    .join(", ");
  return [
    `Target Level: Lesson ${lesson.id} — "${lesson.title}" (${lesson.subtitle || ""}).`,
    grammarTitles ? `Grammar Focus: ${grammarTitles}.` : "",
    sampleVocab ? `Sample Vocabulary: ${sampleVocab}.` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function normalizeAiSegments(rawSegments) {
  if (!Array.isArray(rawSegments) || rawSegments.length === 0) {
    return null;
  }
  const normalized = [];
  for (const seg of rawSegments) {
    if (!seg || typeof seg !== "object") {
      return null;
    }
    const jp = typeof seg.jp === "string" ? seg.jp.trim() : "";
    if (!jp) {
      return null;
    }
    normalized.push({
      jp,
      romaji:
        typeof seg.romaji === "string"
          ? seg.romaji.trim()
          : String(seg.romaji ?? "").trim(),
      en:
        typeof seg.en === "string"
          ? seg.en.trim()
          : String(seg.en ?? "").trim(),
    });
  }
  return normalized.length > 0 ? normalized : null;
}

function parseAiReplyPayload(rawText) {
  const text = String(rawText || "").trim();
  if (!text) {
    return {
      jp: "すみません、もう一度[いちど]言[い]ってください。",
      romaji: "Sumimasen, mou ichido itte kudasai.",
      en: "Sorry, could you please say that once more?",
      feedback: "Empty response received.",
      segments: null,
    };
  }

  const fenceMatch = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  const candidate = fenceMatch ? fenceMatch[1].trim() : text;

  try {
    const startIdx = candidate.indexOf("{");
    const endIdx = candidate.lastIndexOf("}");
    if (startIdx !== -1 && endIdx > startIdx) {
      const parsed = JSON.parse(candidate.slice(startIdx, endIdx + 1));
      if (parsed && typeof parsed === "object" && (parsed.jp || parsed.japanese)) {
        return {
          jp: String(parsed.jp || parsed.japanese || "").trim(),
          romaji: String(parsed.romaji || "").trim(),
          en: String(parsed.en || parsed.english || "").trim(),
          feedback: String(parsed.feedback || "").trim(),
          segments: normalizeAiSegments(parsed.segments),
        };
      }
    }
  } catch (_) {
    // Fall back to plain-text display below
  }

  return {
    jp: text,
    romaji: "",
    en: "",
    feedback: "",
    segments: null,
  };
}

async function callLiveAiProvider({
  provider,
  apiKey,
  model,
  lessonId,
  aiStyle,
  aiTeachingMode = "teach",
  allLessons,
  history,
}) {
  const lessonContext = buildLessonContextPrompt(lessonId, allLessons);
  const isNaturalLocal = aiStyle === "natural";
  const isTeachStepByStep = aiTeachingMode !== "free";
  const styleInstructions = isNaturalLocal
    ? [
        "Conversational Style: Natural Local Tokyo Japanese.",
        "Respond like an authentic everyday Tokyo speaker rather than a stiff textbook.",
        "Weave in natural aizuchi reactions (へえ〜、たしかに、なるほど、めっちゃ), everyday spoken contractions (〜てる, 〜ちゃう, 〜なきゃ, 〜とく, 〜って), and friendly softeners (〜んですよね, 〜かなと思って, ちょっと…), matching the selected lesson vocabulary when helpful.",
        "In your English feedback, compliment natural phrasing or suggest one realistic local contraction/expression the learner can try next.",
      ].join(" ")
    : [
        "Conversational Style: Polite Textbook (Desu/Masu).",
        "Reply in clear, well-structured polite Japanese (です・ます form) suited for this lesson level.",
        "In your English feedback, gently coach grammar particles and polite verb/adjective endings.",
      ].join(" ");

  const teachingInstructions = isTeachStepByStep
    ? [
        "Teaching Mode: Teach Step-by-Step through Dialogue.",
        "Actively teach one useful grammar point, particle, or phrasing tip from the target lesson per turn in `feedback` while gently correcting any learner mistakes.",
        "End your Japanese reply (`jp`) with a clear, encouraging follow-up question that invites the learner to practice that pattern.",
      ].join(" ")
    : [
        "Teaching Mode: Free Conversation.",
        "Keep the conversation flowing naturally at the target lesson level and offer brief, encouraging coaching in `feedback`.",
      ].join(" ");

  const systemPrompt = [
    "You are Kotoki Sensei, a warm, encouraging Japanese tutor.",
    lessonContext,
    styleInstructions,
    teachingInstructions,
    "Annotate kanji words using inline furigana brackets like 漢字[かんじ] (for example: 私[わたし]は学生[がくせい]です).",
    "Return ONLY valid JSON with these keys (`segments` is optional, splitting `jp` in order into short phrase/word chunks for word-level alignment):",
    '{ "jp": "<Japanese reply with 漢字[かんじ] furigana>", "romaji": "<natural romaji>", "en": "<natural English translation>", "feedback": "<1-2 concise sentences of friendly English coaching on the learner\'s Japanese>", "segments": [{ "jp": "<Japanese chunk with furigana>", "romaji": "<romaji chunk>", "en": "<English gloss for this chunk>" }] }',
  ].join("\n\n");

  if (provider === "openai") {
    const url = "https://api.openai.com/v1/chat/completions";
    const messages = [
      { role: "system", content: systemPrompt },
      ...history.map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.role === "user" ? m.text : m.raw || m.jp,
      })),
    ];

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
      }),
    });

    if (!res.ok) {
      let detail = res.statusText;
      try {
        const errJson = await res.json();
        detail = errJson?.error?.message || detail;
      } catch (_) {}
      throw new Error(`OpenAI API error (${res.status}): ${detail}`);
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content || "";
    return { raw: content, ...parseAiReplyPayload(content) };
  }

  // Default: Google Gemini
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  // Ensure Gemini contents begin with a user turn and map roles cleanly
  const contents = [];
  for (const m of history) {
    const role = m.role === "user" ? "user" : "model";
    const text = m.role === "user" ? m.text : m.raw || m.jp;
    if (!text) continue;
    if (contents.length === 0 && role !== "user") {
      contents.push({
        role: "user",
        parts: [
          {
            text: `Start a Japanese practice conversation at Lesson ${lessonId} level in ${
              isNaturalLocal ? "natural local Tokyo style" : "polite textbook style"
            }.`,
          },
        ],
      });
    }
    contents.push({ role, parts: [{ text }] });
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: { temperature: 0.7 },
    }),
  });

  if (!res.ok) {
    let detail = res.statusText;
    try {
      const errJson = await res.json();
      detail = errJson?.error?.message || detail;
    } catch (_) {}
    throw new Error(`Gemini API error (${res.status}): ${detail}`);
  }

  const data = await res.json();
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim() || "";
  return { raw: text, ...parseAiReplyPayload(text) };
}

function scheduleAutoAdvance(nextScenario, container, ctx) {
  clearAutoAdvanceTimers();
  if (!nextScenario) return;
  const finishedScenarioId = chatState.selectedScenarioId;
  chatState.autoAdvanceTargetId = nextScenario.id;
  chatState.autoAdvanceSeconds = 3;

  autoAdvanceInterval = setInterval(() => {
    if (
      !container.isConnected ||
      !container.querySelector("#guided-chat-messages") ||
      chatState.mode !== "guided" ||
      chatState.selectedScenarioId !== finishedScenarioId ||
      !chatState.autoAdvance
    ) {
      clearAutoAdvanceTimers();
      return;
    }

    chatState.autoAdvanceSeconds = Math.max(
      0,
      chatState.autoAdvanceSeconds - 1
    );
    const countdownEl = container.querySelector("#auto-advance-countdown");
    if (countdownEl) {
      countdownEl.textContent = String(chatState.autoAdvanceSeconds);
    }
    const fillEl = container.querySelector("#auto-advance-fill");
    if (fillEl) {
      const pct = Math.max(
        0,
        Math.min(100, (chatState.autoAdvanceSeconds / 3) * 100)
      );
      fillEl.style.width = `${pct}%`;
    }
  }, 1000);

  autoAdvanceTimeout = setTimeout(() => {
    if (
      !container.isConnected ||
      !container.querySelector("#guided-chat-messages") ||
      chatState.mode !== "guided" ||
      chatState.selectedScenarioId !== finishedScenarioId ||
      !chatState.autoAdvance
    ) {
      clearAutoAdvanceTimers();
      return;
    }
    clearAutoAdvanceTimers();
    stopActiveRecognition();
    chatState.pendingPin = null;
    chatState.selectedScenarioId = nextScenario.id;
    renderChat(container, ctx);
    ctx?.showToast?.(`Starting next scenario: ${nextScenario.title}`, "info");
  }, 3000);
}

export function renderChat(container, ctx, options = {}) {
  const preserveScroll = Boolean(options?.preserveScroll);
  const feedSelector =
    chatState.mode === "guided"
      ? "#guided-chat-messages"
      : chatState.mode === "ai"
      ? "#ai-chat-messages"
      : null;
  const prevFeed =
    preserveScroll && feedSelector ? container.querySelector(feedSelector) : null;
  const prevFeedScrollTop = prevFeed ? prevFeed.scrollTop : 0;
  const prevWinScrollY =
    preserveScroll && typeof window !== "undefined" ? window.scrollY : 0;

  const settings = ctx?.state?.settings || {};
  const showFurigana = settings.showFurigana !== false;
  const autoSpeak = Boolean(settings.autoSpeak);
  const apiProvider = settings.apiProvider === "openai" ? "openai" : "gemini";
  const apiModel =
    (settings.apiModel || "").trim() || PROVIDER_DEFAULT_MODELS[apiProvider];
  const apiKey = (settings.apiKey || "").trim();

  const rerenderPreservingScroll = () => {
    renderChat(container, ctx, { preserveScroll: true });
  };

  const toggleGlobalRomaji = () => {
    chatState.showRomaji = !chatState.showRomaji;
    chatState.msgRomajiOverrides.clear();
    rerenderPreservingScroll();
  };

  const toggleGlobalTranslation = () => {
    chatState.showTranslation = !chatState.showTranslation;
    chatState.msgEnOverrides.clear();
    rerenderPreservingScroll();
  };

  const renderGuidedMode = () => {
    const filteredScenarios = getFilteredScenarios(chatState.scenarioFilter);
    if (
      filteredScenarios.length > 0 &&
      !filteredScenarios.some((s) => s.id === chatState.selectedScenarioId)
    ) {
      chatState.selectedScenarioId = filteredScenarios[0].id;
    }

    const scenario = getScenarioById(chatState.selectedScenarioId);
    const session = ensureScenarioSession(scenario);
    if (!scenario || !session) {
      return `<div class="card"><p>No scenarios available.</p></div>`;
    }

    const totalTurns = scenario.turns.length;
    const currentTurn = !session.completed
      ? scenario.turns[session.turnIndex] || null
      : null;

    // Auto-speak newest bot turn once if autoSpeak is enabled
    const lastBotMsg = [...session.messages]
      .reverse()
      .find((m) => m.role === "bot");
    if (autoSpeak && lastBotMsg && chatState.lastAutoSpokenKey !== lastBotMsg.id) {
      chatState.lastAutoSpokenKey = lastBotMsg.id;
      speakJapanese(lastBotMsg.jp, { rate: 1.0 });
    }

    const nextScenario = getNextScenarioFor(scenario, chatState.scenarioFilter);
    const isAutoAdvancing = Boolean(
      session.completed &&
        chatState.autoAdvanceTargetId &&
        nextScenario &&
        chatState.autoAdvanceTargetId === nextScenario.id
    );
    const autoAdvanceWidthPct = Math.max(
      0,
      Math.min(100, (chatState.autoAdvanceSeconds / 3) * 100)
    );

    const scenarioCardsHtml = filteredScenarios
      .map((sc) => {
        const isSelected = sc.id === scenario.id;
        const isDone = chatState.completedScenarios.has(sc.id);
        const isLocal = sc.style === "local";
        return `
        <button
          type="button"
          class="card card--interactive stack-sm"
          data-scenario-id="${escapeHtml(sc.id)}"
          aria-pressed="${isSelected}"
          style="text-align: left; padding: 14px; ${
            isSelected
              ? "border-color: var(--primary); background: var(--primary-soft);"
              : ""
          }"
        >
          <div class="row-between" style="gap: 6px;">
            <span class="badge badge-primary">Lesson ${escapeHtml(sc.lesson)}</span>
            <div class="row-wrap" style="gap: 6px;">
              ${
                isLocal
                  ? `<span class="badge badge-accent">🗣️ Local Talk</span>`
                  : `<span class="badge">${escapeHtml(sc.level)}</span>`
              }
              ${isDone ? `<span class="badge badge-success">Done ✓</span>` : ""}
            </div>
          </div>
          <div class="card-title" style="font-size: 0.98rem;">${escapeHtml(sc.title)}</div>
          <div class="text-muted" style="font-size: 0.82rem;"><strong>${escapeHtml(sc.persona)}</strong></div>
          <div class="text-muted" style="font-size: 0.8rem;">${escapeHtml(sc.setting)}</div>
        </button>
      `;
      })
      .join("");

    const messagesHtml = session.messages
      .map((msg) => {
        if (msg.role === "bot") {
          const msgRomajiOpen = isMsgRomajiOpen(msg.id);
          const msgEnOpen = isMsgEnOpen(msg.id);
          return `
            <div class="msg-row msg-row--bot">
              <div class="msg-bubble msg-bubble--bot stack-sm" style="gap: 6px;">
                <div class="row-between" style="gap: 8px;">
                  <span class="dialogue-speaker">${escapeHtml(msg.speaker)}</span>
                  <div class="row" style="gap: 6px;">
                    <button type="button" class="btn btn-secondary btn-sm" data-speak-id="${escapeHtml(msg.id)}" data-rate="1.0" style="padding: 6px 12px;">
                      🔊 1.0x
                    </button>
                    <button type="button" class="btn btn-sm" data-speak-id="${escapeHtml(msg.id)}" data-rate="0.7" style="padding: 6px 12px;">
                      🐢 0.7x
                    </button>
                  </div>
                </div>
                ${renderAlignedMessageHtml({
                  id: msg.id,
                  jp: msg.jp,
                  romaji: msg.romaji || "",
                  en: msg.en || "",
                  segments: msg.segments || null,
                  showFurigana,
                  showRomaji: msgRomajiOpen,
                  showEn: msgEnOpen,
                  extraJpClass: "jp-md",
                })}
                ${renderRevealBarHtml(msg)}
              </div>
            </div>
          `;
        }

        if (msg.role === "user") {
          return `
            <div class="msg-row msg-row--user">
              <div class="msg-bubble msg-bubble--user stack-sm" style="gap: 4px;">
                <div class="jp-md">${escapeHtml(msg.text)}</div>
                ${
                  chatState.showRomaji && msg.romaji
                    ? `<div class="sensei-romaji">${escapeHtml(msg.romaji)}</div>`
                    : ""
                }
              </div>
            </div>
          `;
        }

        if (msg.role === "feedback") {
          const isGood = msg.good;
          return `
            <div class="card-muted" style="padding: 10px 14px; border-left: 4px solid ${
              isGood ? "var(--success)" : "var(--warning)"
            }; background: ${
              isGood ? "var(--success-soft)" : "var(--warning-soft)"
            };">
              <div style="font-size: 0.86rem; font-weight: 700; color: ${
                isGood ? "var(--success)" : "var(--warning)"
              };">
                ${isGood ? "✓ Great response!" : "💡 Sensei Tip"}
              </div>
              <div style="font-size: 0.88rem; margin-top: 2px;">${escapeHtml(msg.text)}</div>
            </div>
          `;
        }

        return "";
      })
      .join("");

    const quickChipsHtml =
      currentTurn && Array.isArray(currentTurn.quickReplies)
        ? `
          <div class="stack-sm" style="gap: 6px;">
            <span class="text-muted" style="font-size: 0.8rem; font-weight: 600;">Quick-Reply Helpers (tap to send):</span>
            <div class="quick-chips">
              ${currentTurn.quickReplies
                .map(
                  (qr, idx) => `
                <button
                  type="button"
                  class="quick-chip"
                  data-quick-reply="${idx}"
                  ${
                    chatState.showTranslation && qr.en
                      ? `title="${escapeHtml(qr.en)}"`
                      : ""
                  }
                  style="height: auto; padding: 8px 14px; text-align: left; flex-direction: column; align-items: flex-start; gap: 2px;"
                >
                  <span class="jp" style="font-size: 0.92rem;">${escapeHtml(qr.jp)}</span>
                  ${
                    chatState.showRomaji && qr.romaji
                      ? `<span class="sensei-romaji" style="font-size: 0.74rem;">${escapeHtml(qr.romaji)}</span>`
                      : ""
                  }
                  ${
                    chatState.showTranslation && qr.en
                      ? `<span class="text-muted" style="font-size: 0.74rem; font-weight: 500;">${escapeHtml(qr.en)}</span>`
                      : ""
                  }
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        `
        : "";

    return `
      <div class="stack">
        <!-- Scenario Picker -->
        <section class="card stack-sm">
          <div class="row-between">
            <div>
              <h2 class="card-title">Choose a Roleplay Scenario (${ALL_SCENARIOS.length} Offline Scenarios)</h2>
              <p class="card-subtitle">Practice structured textbook scenes and real Tokyo local conversations with instant coaching.</p>
            </div>
            <span class="badge badge-success">${chatState.completedScenarios.size} / ${ALL_SCENARIOS.length} Completed</span>
          </div>

          <div class="row-wrap" role="group" aria-label="Filter roleplay scenarios" style="gap: 8px;">
            <button
              type="button"
              class="pill-btn ${chatState.scenarioFilter === "all" ? "active" : ""}"
              data-scenario-filter="all"
              aria-pressed="${chatState.scenarioFilter === "all"}"
            >
              All (${ALL_SCENARIOS.length})
            </button>
            <button
              type="button"
              class="pill-btn ${chatState.scenarioFilter === "textbook" ? "active" : ""}"
              data-scenario-filter="textbook"
              aria-pressed="${chatState.scenarioFilter === "textbook"}"
            >
              Textbook (${ROLEPLAY_SCENARIOS.length})
            </button>
            <button
              type="button"
              class="pill-btn ${chatState.scenarioFilter === "local" ? "active" : ""}"
              data-scenario-filter="local"
              aria-pressed="${chatState.scenarioFilter === "local"}"
            >
              🗣️ Local Talk (${LOCAL_CONVERSATION_SCENARIOS.length})
            </button>
          </div>

          <div class="lesson-grid" style="grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px;">
            ${scenarioCardsHtml}
          </div>
        </section>

        <!-- Active Conversation Workspace -->
        <section class="card stack-sm">
          <div class="row-between">
            <div>
              <div class="row-wrap" style="gap: 8px; margin-bottom: 4px;">
                <span class="badge badge-primary">Lesson ${escapeHtml(scenario.lesson)}</span>
                ${
                  scenario.style === "local"
                    ? `<span class="badge badge-accent">🗣️ Local Talk</span>`
                    : `<span class="badge">${escapeHtml(scenario.level)}</span>`
                }
                <span class="badge">
                  ${
                    session.completed
                      ? "Scenario Complete"
                      : `Turn ${Math.min(session.turnIndex + 1, totalTurns)} of ${totalTurns}`
                  }
                </span>
              </div>
              <h3 class="card-title">${escapeHtml(scenario.title)}</h3>
              <p class="card-subtitle">${escapeHtml(scenario.persona)} — ${escapeHtml(scenario.setting)}</p>
            </div>

            <div class="row-wrap">
              <button type="button" class="pill-btn ${chatState.showRomaji ? "active" : ""}" id="btn-toggle-romaji" aria-pressed="${chatState.showRomaji}">${chatState.showRomaji ? "Aa Hide Romaji" : "Aa Show Romaji"}</button>
              <button type="button" class="pill-btn ${chatState.showTranslation ? "active" : ""}" id="btn-toggle-en" aria-pressed="${chatState.showTranslation}">${chatState.showTranslation ? "EN Hide English" : "EN Show English"}</button>
              <button type="button" class="pill-btn ${chatState.autoAdvance ? "active" : ""}" id="btn-toggle-autonext" aria-pressed="${chatState.autoAdvance}">${chatState.autoAdvance ? "⏭ Auto-Next: ON" : "⏸ Auto-Next: OFF"}</button>
              <button type="button" class="btn btn-sm" id="btn-restart-scenario">Restart</button>
            </div>
          </div>

          <div class="chat-layout">
            <div class="chat-messages" id="guided-chat-messages">
              ${messagesHtml}
              ${
                session.completed
                  ? `
                <div class="card-muted stack-sm" style="border: 1.5px solid var(--success); background: var(--success-soft);">
                  <div class="row-between">
                    <strong style="color: var(--success); font-size: 1.02rem;">🎉 Scenario Complete! (+25 XP)</strong>
                    <span class="badge badge-success">Otsukaresama!</span>
                  </div>
                  <p style="margin: 0; font-size: 0.92rem;">
                    You completed <strong>${escapeHtml(scenario.title)}</strong> with ${escapeHtml(scenario.persona)}.
                  </p>
                  ${
                    isAutoAdvancing
                      ? `
                    <div class="auto-advance-banner" role="status" aria-live="polite">
                      <div class="auto-advance-header">
                        <span style="font-size: 0.9rem;">
                          Next up in <span id="auto-advance-countdown">${chatState.autoAdvanceSeconds}</span>s: <strong>${escapeHtml(nextScenario.title)}</strong>
                        </span>
                        <div class="auto-advance-actions">
                          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-auto-advance">Stay &amp; Review</button>
                          <button type="button" class="btn btn-primary btn-sm" id="btn-next-scenario" data-next-id="${escapeHtml(nextScenario.id)}">Go Now →</button>
                        </div>
                      </div>
                      <div class="auto-advance-progress">
                        <div id="auto-advance-fill" class="auto-advance-fill" style="width: ${autoAdvanceWidthPct}%;"></div>
                      </div>
                    </div>
                  `
                      : `
                    <div class="row-wrap">
                      <button type="button" class="btn btn-secondary btn-sm" id="btn-replay-scenario">Replay Scenario</button>
                      ${
                        nextScenario && nextScenario.id !== scenario.id
                          ? `<button type="button" class="btn btn-primary btn-sm" id="btn-next-scenario" data-next-id="${escapeHtml(nextScenario.id)}">Try Next Scenario: ${escapeHtml(nextScenario.title)} →</button>`
                          : ""
                      }
                    </div>
                  `
                  }
                </div>
              `
                  : ""
              }
            </div>

            ${
              currentTurn
                ? `
              <div class="grammar-box" style="padding: 10px 14px;">
                <strong style="font-size: 0.85rem; color: var(--primary);">Grammar Tip:</strong>
                <span style="font-size: 0.88rem;">${escapeHtml(currentTurn.grammarTip)}</span>
              </div>

              ${quickChipsHtml}

              <form id="guided-chat-form" class="chat-input-bar" style="flex-wrap: wrap;">
                <label class="sr-only" for="guided-chat-input">Type your Japanese or romaji reply</label>
                <input
                  id="guided-chat-input"
                  type="text"
                  class="form-input"
                  style="flex: 1 1 200px; min-width: 0;"
                  placeholder="Type your reply in Japanese or romaji..."
                  value="${escapeHtml(session.draft || "")}"
                />
                <button
                  type="button"
                  class="btn ${chatState.isListeningGuided ? "btn-accent" : "btn-secondary"}"
                  id="btn-guided-speak"
                  aria-pressed="${chatState.isListeningGuided}"
                  aria-label="Speak Japanese (ja-JP)"
                >
                  ${chatState.isListeningGuided ? "🔴 Listening…" : "🎤 Speak (ja-JP)"}
                </button>
                <button type="submit" class="btn btn-primary">Send</button>
              </form>
            `
                : ""
            }
          </div>
        </section>
      </div>
    `;
  };

  const renderLocalPhrasingMode = () => {
    const showLocalRomaji = Boolean(settings.showRomaji);
    const pack = getPackById(chatState.selectedPackId);
    if (!pack) {
      return `<div class="card"><p>No local phrase packs available.</p></div>`;
    }

    const customCards = getCustomCards();
    const savedTotalCount = ALL_LOCAL_PHRASES.filter((p) =>
      isPhraseSavedInDeck(p, customCards)
    ).length;

    const packButtonsHtml = NATURAL_PHRASE_PACKS.map((pk) => {
      const isSelected = pk.id === pack.id;
      const pkPhrases = Array.isArray(pk.phrases) ? pk.phrases : [];
      const practicedInPack = pkPhrases.filter((p) =>
        chatState.practicedPhrases.has(p.id)
      ).length;

      return `
        <button
          type="button"
          class="card card--interactive stack-sm"
          data-pack-id="${escapeHtml(pk.id)}"
          aria-pressed="${isSelected}"
          style="text-align: left; padding: 14px; ${
            isSelected
              ? "border-color: var(--primary); background: var(--primary-soft);"
              : ""
          }"
        >
          <div class="row-between" style="gap: 6px;">
            <span class="badge badge-accent">${escapeHtml(pk.badge)}</span>
            <div class="row" style="gap: 6px;">
              <span class="badge">${pkPhrases.length} phrases</span>
              ${
                practicedInPack === pkPhrases.length && pkPhrases.length > 0
                  ? `<span class="badge badge-success">Done ✓</span>`
                  : ""
              }
            </div>
          </div>
          <div class="card-title" style="font-size: 0.98rem;">${escapeHtml(pk.title)}</div>
          <div class="text-muted" style="font-size: 0.82rem;">${escapeHtml(pk.subtitle)}</div>
        </button>
      `;
    }).join("");

    const phrases = Array.isArray(pack.phrases) ? pack.phrases : [];
    const phraseCardsHtml = phrases
      .map((p, idx) => {
        const isSaved = isPhraseSavedInDeck(p, customCards);
        const isPracticed = chatState.practicedPhrases.has(p.id);

        return `
          <article class="card phrase-compare stack-sm" data-phrase-id="${escapeHtml(p.id)}">
            <div class="row-between" style="gap: 8px; grid-column: 1 / -1;">
              <div class="row-wrap" style="gap: 8px;">
                <span class="badge badge-primary">#${idx + 1}</span>
                ${
                  p.situation
                    ? `<span class="text-muted" style="font-size: 0.88rem; font-weight: 600;">${escapeHtml(p.situation)}</span>`
                    : ""
                }
              </div>
              ${
                isPracticed
                  ? `<span class="badge badge-success">Practiced ✓</span>`
                  : ""
              }
            </div>

            <div class="grid-2" style="gap: 12px; grid-column: 1 / -1;">
              <div class="card-muted stack-sm phrase-col phrase-col--textbook" style="gap: 8px;">
                <div class="row-between" style="gap: 8px;">
                  <span class="badge">🤖 Textbook / Formal</span>
                  <button
                    type="button"
                    class="btn btn-sm"
                    data-phrase-speak="${escapeHtml(p.id)}"
                    data-variant="textbook"
                    data-rate="1.0"
                    aria-label="Listen to textbook phrase at normal speed"
                  >
                    🔊 1.0x
                  </button>
                </div>
                <div class="jp-md">${formatJapanese(p.textbookJp, { showFurigana })}</div>
                ${
                  showLocalRomaji && p.textbookRomaji
                    ? `<div class="romaji">${escapeHtml(p.textbookRomaji)}</div>`
                    : ""
                }
              </div>

              <div
                class="card-muted stack-sm phrase-col phrase-col--local"
                style="gap: 8px; border-color: var(--accent); background: var(--accent-soft);"
              >
                <div class="row-between" style="gap: 8px;">
                  <div class="row-wrap" style="gap: 6px;">
                    <span class="badge badge-accent">🗣️ How Locals Say It</span>
                    <span class="badge badge-primary">${escapeHtml(p.register)}</span>
                  </div>
                  <div class="row" style="gap: 6px;">
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm"
                      data-phrase-speak="${escapeHtml(p.id)}"
                      data-variant="natural"
                      data-rate="1.0"
                      aria-label="Listen to local phrase at normal speed"
                    >
                      🔊 1.0x
                    </button>
                    <button
                      type="button"
                      class="btn btn-sm"
                      data-phrase-speak="${escapeHtml(p.id)}"
                      data-variant="natural"
                      data-rate="0.7"
                      aria-label="Listen to local phrase slowly"
                    >
                      🐢 0.7x
                    </button>
                  </div>
                </div>
                <div class="jp-md">${formatJapanese(p.naturalJp, { showFurigana })}</div>
                ${
                  showLocalRomaji && p.naturalRomaji
                    ? `<div class="romaji">${escapeHtml(p.naturalRomaji)}</div>`
                    : ""
                }
              </div>
            </div>

            <div class="stack-sm" style="gap: 8px; grid-column: 1 / -1;">
              <div style="font-size: 0.98rem;">
                <strong>English Meaning:</strong> ${escapeHtml(p.en)}
              </div>

              <div class="grammar-box" style="padding: 10px 14px;">
                <strong style="font-size: 0.85rem; color: var(--primary);">Why Locals Say It:</strong>
                <span style="font-size: 0.9rem;">${escapeHtml(p.whyLocalsSayIt)}</span>
              </div>

              <div
                class="card-muted"
                style="padding: 10px 14px; border-left: 4px solid var(--warning); background: var(--warning-soft);"
              >
                <strong style="font-size: 0.85rem; color: var(--warning);">Watch Out:</strong>
                <span style="font-size: 0.9rem;">${escapeHtml(p.watchOut)}</span>
              </div>

              <div class="row-wrap" style="gap: 10px; padding-top: 2px;">
                <button
                  type="button"
                  class="btn btn-sm ${isSaved ? "btn-success" : "btn-secondary"}"
                  data-save-phrase="${escapeHtml(p.id)}"
                  aria-pressed="${isSaved}"
                >
                  ${isSaved ? "✓ Saved in My Deck" : "+ Save to My Deck"}
                </button>
                <button
                  type="button"
                  class="btn btn-sm ${isPracticed ? "btn-success" : "btn-primary"}"
                  data-shadow-phrase="${escapeHtml(p.id)}"
                  aria-pressed="${isPracticed}"
                >
                  ${isPracticed ? "✓ Practiced (+5 XP)" : "🎙 Shadow & Practice"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <div class="stack">
        <section class="card stack-sm">
          <div class="row-between">
            <div>
              <h2 class="card-title">How Locals Actually Talk (${TOTAL_LOCAL_PHRASES} Natural Phrases)</h2>
              <p class="card-subtitle">
                Compare formal textbook phrasing side-by-side with everyday Tokyo speech across ${NATURAL_PHRASE_PACKS.length} practical packs.
              </p>
            </div>
            <div class="row-wrap" style="gap: 6px;">
              <span class="badge badge-success">${chatState.practicedPhrases.size} / ${TOTAL_LOCAL_PHRASES} Practiced</span>
              <span class="badge badge-primary">${savedTotalCount} Saved to Deck</span>
            </div>
          </div>

          <div class="lesson-grid" style="grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px;">
            ${packButtonsHtml}
          </div>
        </section>

        <section class="stack-sm">
          <div class="card-muted row-between" style="padding: 14px 18px;">
            <div>
              <div class="row-wrap" style="gap: 8px; margin-bottom: 4px;">
                <span class="badge badge-accent">${escapeHtml(pack.badge)}</span>
                <span class="badge">${phrases.length} Phrases</span>
              </div>
              <h3 class="card-title">${escapeHtml(pack.title)}</h3>
              <p class="card-subtitle">${escapeHtml(pack.subtitle)}</p>
            </div>
          </div>

          ${phraseCardsHtml}
        </section>
      </div>
    `;
  };

  const renderLiveAiMode = () => {
    if (!apiKey) {
      return `
        <section class="card stack">
          <div class="row-between">
            <div>
              <h2 class="card-title">Live AI Sensei (Optional BYOK)</h2>
              <p class="card-subtitle">
                Bring your own Gemini or OpenAI API key for open-ended Japanese chat. Your key stays strictly in your browser's <code>localStorage</code>.
              </p>
            </div>
            <div class="row-wrap" style="gap: 8px;">
              <a href="/tutor.html" class="btn btn-secondary btn-sm" style="text-decoration: none;">↗ Open Focused AI Tutor</a>
              <span class="badge">Offline Guided Mode Always Free</span>
            </div>
          </div>

          <div class="grid-2">
            <form id="ai-quick-setup-form" class="card-muted stack-sm">
              <h3 class="card-title" style="font-size: 1rem;">Quick Connect API Key</h3>
              <div class="form-group">
                <label class="form-label" for="chat-ai-provider">Provider</label>
                <select id="chat-ai-provider" class="form-select">
                  <option value="gemini"${apiProvider === "gemini" ? " selected" : ""}>Google Gemini</option>
                  <option value="openai"${apiProvider === "openai" ? " selected" : ""}>OpenAI</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="chat-ai-model">Model</label>
                <input id="chat-ai-model" type="text" class="form-input" value="${escapeHtml(apiModel)}" />
              </div>
              <div class="form-group">
                <label class="form-label" for="chat-ai-key">API Key</label>
                <input id="chat-ai-key" type="password" class="form-input" placeholder="Paste Gemini or OpenAI API key..." />
              </div>
              <div class="row-wrap">
                <button type="submit" class="btn btn-primary">Save Key &amp; Start Chat</button>
              </div>
            </form>

            <div class="card-muted stack-sm">
              <h3 class="card-title" style="font-size: 1rem;">Prefer Offline Practice?</h3>
              <p class="text-muted" style="margin: 0; font-size: 0.92rem;">
                You can practice all ${ALL_SCENARIOS.length} multi-turn roleplay scenarios and ${TOTAL_LOCAL_PHRASES} local phrasing comparisons offline without any API key.
              </p>
              <div class="row-wrap">
                <button type="button" class="btn btn-secondary" id="btn-switch-guided">Switch to Offline Guided Coach</button>
                <button type="button" class="btn" id="btn-goto-custom-settings">Open My Deck &amp; App Settings</button>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    const lessons = Array.isArray(ctx?.allLessons) ? ctx.allLessons : [];
    const lessonOptions = (lessons.length > 0
      ? lessons
      : Array.from({ length: 23 }, (_, idx) => ({ id: idx + 1, title: `Lesson ${idx + 1}` }))
    )
      .map(
        (l) =>
          `<option value="${escapeHtml(l.id)}"${
            Number(chatState.aiLessonId) === Number(l.id) ? " selected" : ""
          }>Lesson ${escapeHtml(l.id)}${l.title ? `: ${escapeHtml(l.title)}` : ""}</option>`
      )
      .join("");

    const aiMessagesHtml =
      chatState.aiMessages.length === 0
        ? `
        <div class="card-muted stack-sm">
          <p class="card-title" style="font-size: 1rem;">Ready to chat with AI Sensei!</p>
          <p class="card-subtitle" style="margin: 0;">
            Pick a target lesson level and conversational style above, then say hello in Japanese or romaji (e.g., <code>${
              chatState.aiStyle === "natural"
                ? "おつかれさま！今日、自然な日本語で話そう！"
                : "こんにちは！日本語を勉強しています。"
            }</code>) or tap <strong>Start Conversation</strong>.
          </p>
          <div class="row-wrap">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-ai-starter">👋 Start Conversation for Me</button>
          </div>
        </div>
      `
        : chatState.aiMessages
            .map((m) => {
              if (m.role === "user") {
                return `
                  <div class="msg-row msg-row--user">
                    <div class="msg-bubble msg-bubble--user">
                      <div class="jp-md">${escapeHtml(m.text)}</div>
                    </div>
                  </div>
                `;
              }
              const styleTag =
                m.style === "natural" ? "Local Talk" : "Polite Textbook";
              const msgRomajiOpen = isMsgRomajiOpen(m.id);
              const msgEnOpen = isMsgEnOpen(m.id);
              return `
                <div class="msg-row msg-row--bot">
                  <div class="msg-bubble msg-bubble--bot stack-sm" style="gap: 6px;">
                    <div class="row-between" style="gap: 8px;">
                      <span class="dialogue-speaker">AI Sensei (Lesson ${escapeHtml(m.lessonId || chatState.aiLessonId)} • ${escapeHtml(styleTag)})</span>
                      <div class="row" style="gap: 6px;">
                        <button type="button" class="btn btn-secondary btn-sm" data-ai-speak="${escapeHtml(m.id)}" data-rate="1.0" style="padding: 6px 12px;">
                          🔊 1.0x
                        </button>
                        <button type="button" class="btn btn-sm" data-ai-speak="${escapeHtml(m.id)}" data-rate="0.7" style="padding: 6px 12px;">
                          🐢 0.7x
                        </button>
                      </div>
                    </div>
                    ${renderAlignedMessageHtml({
                      id: m.id,
                      jp: m.jp,
                      romaji: m.romaji || "",
                      en: m.en || "",
                      segments: m.segments || null,
                      showFurigana,
                      showRomaji: msgRomajiOpen,
                      showEn: msgEnOpen,
                      extraJpClass: "jp-md",
                    })}
                    ${renderRevealBarHtml(m)}
                    ${
                      m.feedback
                        ? `<div style="font-size: 0.84rem; color: var(--primary); background: var(--primary-soft); padding: 6px 10px; border-radius: 8px;">💡 ${escapeHtml(m.feedback)}</div>`
                        : ""
                    }
                  </div>
                </div>
              `;
            })
            .join("");

    return `
      <section class="card stack-sm">
        <div class="row-between">
          <div>
            <div class="row-wrap" style="gap: 8px; margin-bottom: 4px;">
              <span class="badge badge-primary">${apiProvider === "openai" ? "OpenAI" : "Google Gemini"}</span>
              <span class="badge">${escapeHtml(apiModel)}</span>
              <span class="badge ${chatState.aiStyle === "natural" ? "badge-accent" : ""}">
                ${chatState.aiStyle === "natural" ? "🗣️ Natural Local Japanese" : "🤖 Polite Textbook"}
              </span>
              <span class="badge ${chatState.aiTeachingMode !== "free" ? "badge-success" : ""}">
                ${chatState.aiTeachingMode !== "free" ? "🎓 Teach Step-by-Step" : "💬 Free Conversation"}
              </span>
            </div>
            <h2 class="card-title">Live AI Sensei Chat</h2>
          </div>

          <div class="row-wrap">
            <a href="/tutor.html" class="btn btn-secondary btn-sm" style="text-decoration: none;">↗ Open Focused AI Tutor</a>
            <button type="button" class="pill-btn ${chatState.showRomaji ? "active" : ""}" id="btn-ai-toggle-romaji" aria-pressed="${chatState.showRomaji}">${chatState.showRomaji ? "Aa Hide Romaji" : "Aa Show Romaji"}</button>
            <button type="button" class="pill-btn ${chatState.showTranslation ? "active" : ""}" id="btn-ai-toggle-en" aria-pressed="${chatState.showTranslation}">${chatState.showTranslation ? "EN Hide English" : "EN Show English"}</button>
            <button type="button" class="btn btn-sm" id="btn-ai-clear">Clear Chat</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-ai-settings">API Settings</button>
          </div>
        </div>

        <div class="grid-2" style="gap: 12px; align-items: end;">
          <div class="form-group">
            <label class="form-label" for="ai-lesson-select">Target Lesson Level (1–23)</label>
            <select id="ai-lesson-select" class="form-select">
              ${lessonOptions}
            </select>
          </div>

          <div class="form-group">
            <span class="form-label" id="ai-style-label">Conversational Style</span>
            <div class="seg-tabs" role="tablist" aria-labelledby="ai-style-label" style="width: 100%;">
              <button
                type="button"
                role="tab"
                class="seg-tab ${chatState.aiStyle === "polite" ? "active" : ""}"
                data-ai-style="polite"
                aria-selected="${chatState.aiStyle === "polite"}"
                style="flex: 1;"
              >
                🤖 Polite Textbook
              </button>
              <button
                type="button"
                role="tab"
                class="seg-tab ${chatState.aiStyle === "natural" ? "active" : ""}"
                data-ai-style="natural"
                aria-selected="${chatState.aiStyle === "natural"}"
                style="flex: 1;"
              >
                🗣️ Natural Local Japanese
              </button>
            </div>
          </div>

          <div class="form-group" style="grid-column: 1 / -1;">
            <span class="form-label" id="ai-teaching-mode-label">Teaching Mode</span>
            <div class="seg-tabs" role="tablist" aria-labelledby="ai-teaching-mode-label" style="width: 100%;">
              <button
                type="button"
                role="tab"
                class="seg-tab ${chatState.aiTeachingMode !== "free" ? "active" : ""}"
                data-ai-teaching-mode="teach"
                aria-selected="${chatState.aiTeachingMode !== "free"}"
                style="flex: 1;"
              >
                🎓 Teach Me Step-by-Step
              </button>
              <button
                type="button"
                role="tab"
                class="seg-tab ${chatState.aiTeachingMode === "free" ? "active" : ""}"
                data-ai-teaching-mode="free"
                aria-selected="${chatState.aiTeachingMode === "free"}"
                style="flex: 1;"
              >
                💬 Free Conversation
              </button>
            </div>
          </div>
        </div>

        <div class="chat-layout">
          <div class="chat-messages" id="ai-chat-messages">
            ${aiMessagesHtml}
            ${
              chatState.aiLoading
                ? `<div class="msg-row msg-row--bot"><div class="msg-bubble msg-bubble--bot">Sensei is thinking…</div></div>`
                : ""
            }
            ${
              chatState.aiError
                ? `<div class="card-muted" style="border-left: 4px solid var(--danger); background: var(--danger-soft); color: var(--danger);">${escapeHtml(chatState.aiError)}</div>`
                : ""
            }
          </div>

          <form id="ai-chat-form" class="chat-input-bar">
            <label class="sr-only" for="ai-chat-input">Message AI Sensei</label>
            <input
              id="ai-chat-input"
              type="text"
              class="form-input"
              placeholder="${
                chatState.aiStyle === "natural"
                  ? "Write in casual/local Japanese or romaji..."
                  : "Write in Japanese or romaji..."
              }"
              value="${escapeHtml(chatState.aiDraft)}"
              ${chatState.aiLoading ? "disabled" : ""}
            />
            <button type="submit" class="btn btn-primary" ${chatState.aiLoading ? "disabled" : ""}>
              ${chatState.aiLoading ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
      </section>
    `;
  };

  let activeBodyHtml = "";
  if (chatState.mode === "local_phrasing") {
    activeBodyHtml = renderLocalPhrasingMode();
  } else if (chatState.mode === "ai") {
    activeBodyHtml = renderLiveAiMode();
  } else {
    activeBodyHtml = renderGuidedMode();
  }

  container.innerHTML = `
    <div class="stack">
      <div class="row-between">
        <div>
          <h2 class="card-title" style="font-size: 1.25rem;">Sensei Bot Conversation Studio</h2>
          <p class="card-subtitle">Practice structured roleplays, compare textbook vs. local Tokyo speech, or chat with your own AI key.</p>
        </div>

        <div class="row-wrap" style="gap: 10px;">
          <a href="/tutor.html" class="btn btn-primary btn-sm" style="text-decoration: none;">↗ Open Focused AI Tutor</a>
          <div class="seg-tabs" role="tablist" aria-label="Sensei Bot Mode">
            <button
              type="button"
              role="tab"
              class="seg-tab ${chatState.mode === "guided" ? "active" : ""}"
              data-chat-mode="guided"
              aria-selected="${chatState.mode === "guided"}"
            >
              Guided Scenarios (${ALL_SCENARIOS.length})
            </button>
            <button
              type="button"
              role="tab"
              class="seg-tab ${chatState.mode === "local_phrasing" ? "active" : ""}"
              data-chat-mode="local_phrasing"
              aria-selected="${chatState.mode === "local_phrasing"}"
            >
              Local Phrasing (${TOTAL_LOCAL_PHRASES})
            </button>
            <button
              type="button"
              role="tab"
              class="seg-tab ${chatState.mode === "ai" ? "active" : ""}"
              data-chat-mode="ai"
              aria-selected="${chatState.mode === "ai"}"
            >
              Live AI Sensei (BYOK)
            </button>
          </div>
        </div>
      </div>

      ${activeBodyHtml}
    </div>
  `;

  // Restore preserved scroll positions or auto-scroll active chat feed to bottom
  if (feedSelector) {
    const activeFeed = container.querySelector(feedSelector);
    if (activeFeed) {
      activeFeed.scrollTop = preserveScroll
        ? prevFeedScrollTop
        : activeFeed.scrollHeight;
    }
  }
  if (preserveScroll && typeof window !== "undefined") {
    window.scrollTo(0, prevWinScrollY);
  }

  const initialPin = chatState.pendingPin;
  chatState.pendingPin = null;
  bindAlignedHighlights(container, {
    initialPin,
    onRequestReveal: (msgId, layer, segId) => {
      if (layer === "romaji") {
        chatState.msgRomajiOverrides.set(msgId, true);
      } else if (layer === "en") {
        chatState.msgEnOverrides.set(msgId, true);
      }
      chatState.pendingPin = { msgId, segId };
      rerenderPreservingScroll();
    },
  });

  // Per-message Romaji & English reveal toggles (Guided Mode & Live AI Mode)
  container.querySelectorAll("[data-toggle-msg-romaji]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msgId = btn.dataset.toggleMsgRomaji;
      if (!msgId) return;
      chatState.msgRomajiOverrides.set(msgId, !isMsgRomajiOpen(msgId));
      rerenderPreservingScroll();
    });
  });

  container.querySelectorAll("[data-toggle-msg-en]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msgId = btn.dataset.toggleMsgEn;
      if (!msgId) return;
      chatState.msgEnOverrides.set(msgId, !isMsgEnOpen(msgId));
      rerenderPreservingScroll();
    });
  });

  // Mode switcher
  container.querySelectorAll("[data-chat-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearAutoAdvanceTimers();
      stopActiveRecognition();
      chatState.pendingPin = null;
      const rawMode = btn.dataset.chatMode;
      const nextMode =
        rawMode === "ai" || rawMode === "local_phrasing" ? rawMode : "guided";
      chatState.mode = nextMode;
      renderChat(container, ctx);
    });
  });

  if (chatState.mode === "guided") {
    const scenario = getScenarioById(chatState.selectedScenarioId);
    const session = ensureScenarioSession(scenario);

    container.querySelectorAll("[data-scenario-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearAutoAdvanceTimers();
        stopActiveRecognition();
        chatState.pendingPin = null;
        const nextFilter = btn.dataset.scenarioFilter;
        chatState.scenarioFilter =
          nextFilter === "textbook" || nextFilter === "local"
            ? nextFilter
            : "all";
        const nextList = getFilteredScenarios(chatState.scenarioFilter);
        if (
          nextList.length > 0 &&
          !nextList.some((s) => s.id === chatState.selectedScenarioId)
        ) {
          chatState.selectedScenarioId = nextList[0].id;
        }
        renderChat(container, ctx);
      });
    });

    container.querySelectorAll("[data-scenario-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearAutoAdvanceTimers();
        stopActiveRecognition();
        chatState.pendingPin = null;
        chatState.selectedScenarioId = btn.dataset.scenarioId;
        renderChat(container, ctx);
      });
    });

    container
      .querySelector("#btn-toggle-romaji")
      ?.addEventListener("click", toggleGlobalRomaji);

    container
      .querySelector("#btn-toggle-en")
      ?.addEventListener("click", toggleGlobalTranslation);

    container
      .querySelector("#btn-toggle-autonext")
      ?.addEventListener("click", () => {
        chatState.autoAdvance = !chatState.autoAdvance;
        if (!chatState.autoAdvance) {
          clearAutoAdvanceTimers();
        }
        rerenderPreservingScroll();
      });

    container
      .querySelector("#btn-cancel-auto-advance")
      ?.addEventListener("click", () => {
        clearAutoAdvanceTimers();
        rerenderPreservingScroll();
      });

    container.querySelector("#btn-restart-scenario")?.addEventListener("click", () => {
      clearAutoAdvanceTimers();
      stopActiveRecognition();
      chatState.pendingPin = null;
      resetScenarioSession(scenario);
      renderChat(container, ctx);
    });

    container.querySelector("#btn-replay-scenario")?.addEventListener("click", () => {
      clearAutoAdvanceTimers();
      stopActiveRecognition();
      chatState.pendingPin = null;
      resetScenarioSession(scenario);
      renderChat(container, ctx);
    });

    container.querySelector("#btn-next-scenario")?.addEventListener("click", (e) => {
      clearAutoAdvanceTimers();
      stopActiveRecognition();
      chatState.pendingPin = null;
      const nextId = e.currentTarget.dataset.nextId;
      if (nextId) {
        chatState.selectedScenarioId = nextId;
        renderChat(container, ctx);
      }
    });

    container.querySelectorAll("[data-speak-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const msg = session.messages.find((m) => m.id === btn.dataset.speakId);
        const rate = Number(btn.dataset.rate) || 1.0;
        if (msg) {
          const ok = speakJapanese(msg.jp, { rate });
          if (!ok) {
            ctx?.showToast?.("Speech synthesis is unavailable in this browser.", "warning");
          }
        }
      });
    });

    const submitUserTurn = (text, romajiHint = "") => {
      const cleaned = String(text || "").trim();
      if (!cleaned || !scenario || !session || session.completed) return;
      const turn = scenario.turns[session.turnIndex];
      if (!turn) return;

      session.draft = "";
      session.messages.push({
        id: nextMsgId(),
        role: "user",
        text: cleaned,
        romaji: romajiHint,
      });

      const isGood = matchesExpectedKeywords(cleaned, turn.expectedKeywords);
      session.messages.push({
        id: nextMsgId(),
        role: "feedback",
        good: isGood,
        text: isGood ? turn.feedbackGood : turn.feedbackCoach,
      });

      session.turnIndex += 1;
      let shouldScheduleAutoAdvance = false;
      const nextScenario = getNextScenarioFor(scenario, chatState.scenarioFilter);
      if (session.turnIndex < scenario.turns.length) {
        const nextTurn = scenario.turns[session.turnIndex];
        session.messages.push({
          id: nextMsgId(),
          role: "bot",
          speaker: scenario.persona,
          jp: nextTurn.botJp,
          romaji: nextTurn.botRomaji,
          en: nextTurn.botEn,
        });
      } else {
        session.completed = true;
        chatState.completedScenarios.add(scenario.id);
        if (!session.xpAwarded) {
          session.xpAwarded = true;
          addXP(25, "roleplay-complete");
          ctx?.showToast?.("Scenario complete! +25 XP earned!", "success");
        }
        if (
          chatState.autoAdvance &&
          nextScenario &&
          nextScenario.id !== scenario.id
        ) {
          shouldScheduleAutoAdvance = true;
        }
      }

      if (shouldScheduleAutoAdvance) {
        scheduleAutoAdvance(nextScenario, container, ctx);
      }

      renderChat(container, ctx);
    };

    container.querySelectorAll("[data-quick-reply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopActiveRecognition();
        const idx = Number(btn.dataset.quickReply);
        const turn = scenario.turns[session.turnIndex];
        const qr = turn?.quickReplies?.[idx];
        if (qr) {
          submitUserTurn(qr.jp, qr.romaji || "");
        }
      });
    });

    const guidedInput = container.querySelector("#guided-chat-input");
    if (guidedInput) {
      guidedInput.addEventListener("input", () => {
        session.draft = guidedInput.value;
      });
    }

    container.querySelector("#btn-guided-speak")?.addEventListener("click", () => {
      if (chatState.isListeningGuided) {
        stopActiveRecognition();
        renderChat(container, ctx);
        return;
      }

      const SpeechRecognitionCtor = getSpeechRecognitionCtor();
      if (!SpeechRecognitionCtor) {
        ctx?.showToast?.(
          "Voice input requires Chrome or Safari Speech Recognition; use typing or chips anytime!",
          "warning"
        );
        return;
      }

      try {
        window.speechSynthesis?.cancel?.();
        stopActiveRecognition();

        const targetScenarioId = scenario.id;
        const recognition = new SpeechRecognitionCtor();
        recognition.lang = "ja-JP";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.continuous = false;

        activeRecognition = recognition;
        chatState.isListeningGuided = true;
        renderChat(container, ctx);

        recognition.onresult = (event) => {
          const transcript = String(
            event?.results?.[0]?.[0]?.transcript || ""
          ).trim();
          activeRecognition = null;
          chatState.isListeningGuided = false;

          if (
            chatState.mode !== "guided" ||
            chatState.selectedScenarioId !== targetScenarioId
          ) {
            return;
          }

          if (!transcript) {
            ctx?.showToast?.(
              "Didn't catch Japanese speech—try again or use typing/chips.",
              "warning"
            );
            renderChat(container, ctx);
            return;
          }

          const inputEl = container.querySelector("#guided-chat-input");
          if (inputEl) {
            inputEl.value = transcript;
          }
          session.draft = transcript;
          submitUserTurn(transcript);
        };

        recognition.onerror = (event) => {
          activeRecognition = null;
          chatState.isListeningGuided = false;
          const code = event?.error || "";
          if (code === "not-allowed" || code === "service-not-allowed") {
            ctx?.showToast?.(
              "Microphone permission denied. Enable mic access or use typing/chips.",
              "warning"
            );
          } else if (code === "no-speech") {
            ctx?.showToast?.(
              "No Japanese speech detected. Tap Speak (ja-JP) and try again!",
              "warning"
            );
          } else if (code !== "aborted") {
            ctx?.showToast?.(
              "Voice input unavailable right now; use typing or chips anytime!",
              "warning"
            );
          }
          renderChat(container, ctx);
        };

        recognition.onend = () => {
          if (activeRecognition === recognition) {
            activeRecognition = null;
            chatState.isListeningGuided = false;
            renderChat(container, ctx);
          }
        };

        recognition.start();
      } catch (_) {
        stopActiveRecognition();
        ctx?.showToast?.(
          "Voice input requires Chrome or Safari Speech Recognition; use typing or chips anytime!",
          "warning"
        );
        renderChat(container, ctx);
      }
    });

    container.querySelector("#guided-chat-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      stopActiveRecognition();
      const val = guidedInput?.value.trim() || "";
      if (!val) {
        ctx?.showToast?.("Type a reply or tap a quick-reply chip.", "warning");
        guidedInput?.focus();
        return;
      }
      submitUserTurn(val);
    });
  } else if (chatState.mode === "local_phrasing") {
    // Local Phrasing Studio handlers
    container.querySelectorAll("[data-pack-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        chatState.selectedPackId = btn.dataset.packId;
        renderChat(container, ctx);
      });
    });

    container.querySelectorAll("[data-phrase-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const phrase = findLocalPhraseById(btn.dataset.phraseSpeak);
        if (!phrase) return;
        const rate = Number(btn.dataset.rate) || 1.0;
        const text =
          btn.dataset.variant === "textbook"
            ? phrase.textbookJp
            : phrase.naturalJp;
        const ok = speakJapanese(text, { rate });
        if (!ok) {
          ctx?.showToast?.("Speech synthesis is unavailable in this browser.", "warning");
        }
      });
    });

    container.querySelectorAll("[data-save-phrase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const phrase = findLocalPhraseById(btn.dataset.savePhrase);
        if (!phrase) return;

        const existingCards = getCustomCards();
        if (isPhraseSavedInDeck(phrase, existingCards)) {
          ctx?.showToast?.("Already saved in My Deck!", "info");
          return;
        }

        const jpClean = stripFurigana(phrase.naturalJp).trim();
        const kanaReading = extractKanaReading(phrase.naturalJp);

        addCustomCard({
          jp: jpClean,
          reading: kanaReading !== jpClean ? kanaReading : "",
          romaji: phrase.naturalRomaji || "",
          en: phrase.en || "",
          lesson: "Local Talk",
          notes: phrase.whyLocalsSayIt || "",
        });
        addXP(5, "local_phrase_save");
        ctx?.showToast?.("Saved to My Deck! +5 XP earned!", "success");

        rerenderPreservingScroll();
      });
    });

    container.querySelectorAll("[data-shadow-phrase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const phrase = findLocalPhraseById(btn.dataset.shadowPhrase);
        if (!phrase) return;

        const spoke = speakJapanese(phrase.naturalJp, { rate: 1.0 });
        const firstPractice = !chatState.practicedPhrases.has(phrase.id);
        if (firstPractice) {
          chatState.practicedPhrases.add(phrase.id);
          addXP(5, "shadow_practice");
        }

        const cleanLocal = stripFurigana(phrase.naturalJp).trim();
        if (firstPractice) {
          ctx?.showToast?.(
            spoke
              ? `🔊 Repeat aloud: ${cleanLocal} (+5 XP)`
              : `Practiced: ${cleanLocal} (+5 XP)`,
            "success"
          );
        } else {
          ctx?.showToast?.(
            spoke
              ? `🔊 Shadow aloud: ${cleanLocal}`
              : `Repeat aloud: ${cleanLocal}`,
            "info"
          );
        }

        rerenderPreservingScroll();
      });
    });
  } else {
    // Live AI Mode handlers
    container.querySelector("#btn-switch-guided")?.addEventListener("click", () => {
      clearAutoAdvanceTimers();
      chatState.pendingPin = null;
      chatState.mode = "guided";
      renderChat(container, ctx);
    });

    container
      .querySelector("#btn-goto-custom-settings")
      ?.addEventListener("click", () => {
        ctx?.navigate?.("custom");
      });

    container.querySelector("#btn-ai-settings")?.addEventListener("click", () => {
      ctx?.navigate?.("custom");
    });

    const quickProviderEl = container.querySelector("#chat-ai-provider");
    const quickModelEl = container.querySelector("#chat-ai-model");
    if (quickProviderEl && quickModelEl) {
      quickProviderEl.addEventListener("change", () => {
        const nextProv = quickProviderEl.value === "openai" ? "openai" : "gemini";
        const val = quickModelEl.value.trim();
        if (
          !val ||
          val === PROVIDER_DEFAULT_MODELS.gemini ||
          val === PROVIDER_DEFAULT_MODELS.openai
        ) {
          quickModelEl.value = PROVIDER_DEFAULT_MODELS[nextProv];
        }
      });
    }

    container
      .querySelector("#ai-quick-setup-form")
      ?.addEventListener("submit", (e) => {
        e.preventDefault();
        const nextProv =
          quickProviderEl?.value === "openai" ? "openai" : "gemini";
        const nextModel =
          quickModelEl?.value.trim() || PROVIDER_DEFAULT_MODELS[nextProv];
        const nextKey =
          container.querySelector("#chat-ai-key")?.value.trim() || "";
        if (!nextKey) {
          ctx?.showToast?.("Please paste an API key first.", "warning");
          return;
        }
        updateSettings({
          apiProvider: nextProv,
          apiModel: nextModel,
          apiKey: nextKey,
        });
        ctx?.showToast?.("API key saved locally! Ready to chat.", "success");
        ctx?.refresh?.();
      });

    container.querySelector("#ai-lesson-select")?.addEventListener("change", (e) => {
      chatState.aiLessonId = Number(e.target.value) || 1;
    });

    container.querySelectorAll("[data-ai-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextStyle =
          btn.dataset.aiStyle === "natural" ? "natural" : "polite";
        if (nextStyle !== chatState.aiStyle) {
          chatState.aiStyle = nextStyle;
          renderChat(container, ctx);
        }
      });
    });

    container.querySelectorAll("[data-ai-teaching-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTeachingMode =
          btn.dataset.aiTeachingMode === "free" ? "free" : "teach";
        if (nextTeachingMode !== chatState.aiTeachingMode) {
          chatState.aiTeachingMode = nextTeachingMode;
          renderChat(container, ctx);
        }
      });
    });

    container
      .querySelector("#btn-ai-toggle-romaji")
      ?.addEventListener("click", toggleGlobalRomaji);

    container
      .querySelector("#btn-ai-toggle-en")
      ?.addEventListener("click", toggleGlobalTranslation);

    container.querySelector("#btn-ai-clear")?.addEventListener("click", () => {
      for (const m of chatState.aiMessages) {
        if (m?.id) {
          chatState.msgRomajiOverrides.delete(m.id);
          chatState.msgEnOverrides.delete(m.id);
        }
      }
      chatState.pendingPin = null;
      chatState.aiMessages = [];
      chatState.aiError = "";
      renderChat(container, ctx);
    });

    container.querySelectorAll("[data-ai-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const msg = chatState.aiMessages.find(
          (m) => m.id === btn.dataset.aiSpeak
        );
        const rate = Number(btn.dataset.rate) || 1.0;
        if (msg) {
          const ok = speakJapanese(msg.jp, { rate });
          if (!ok) {
            ctx?.showToast?.("Speech synthesis is unavailable in this browser.", "warning");
          }
        }
      });
    });

    const aiInput = container.querySelector("#ai-chat-input");
    if (aiInput) {
      aiInput.addEventListener("input", () => {
        chatState.aiDraft = aiInput.value;
      });
    }

    const sendAiTurn = async (userText) => {
      const cleaned = String(userText || "").trim();
      if (!cleaned || chatState.aiLoading) return;

      chatState.aiError = "";
      chatState.aiDraft = "";
      chatState.aiMessages.push({
        id: nextMsgId(),
        role: "user",
        text: cleaned,
      });
      chatState.aiLoading = true;
      renderChat(container, ctx);

      try {
        const activeStyle = chatState.aiStyle;
        const activeTeachingMode = chatState.aiTeachingMode;
        const reply = await callLiveAiProvider({
          provider: apiProvider,
          apiKey,
          model: apiModel,
          lessonId: chatState.aiLessonId,
          aiStyle: activeStyle,
          aiTeachingMode: activeTeachingMode,
          allLessons: ctx?.allLessons,
          history: chatState.aiMessages,
        });

        const msgId = nextMsgId();
        chatState.aiMessages.push({
          id: msgId,
          role: "bot",
          lessonId: chatState.aiLessonId,
          style: activeStyle,
          raw: reply.raw,
          jp: reply.jp,
          romaji: reply.romaji,
          en: reply.en,
          segments: reply.segments || null,
          feedback: reply.feedback,
        });

        if (autoSpeak && reply.jp) {
          speakJapanese(reply.jp, { rate: 1.0 });
        }
      } catch (err) {
        chatState.aiError =
          err?.message ||
          "Could not reach the AI provider. Check your API key, model name, and internet connection.";
        ctx?.showToast?.("Live AI request failed.", "error");
      } finally {
        chatState.aiLoading = false;
        renderChat(container, ctx);
      }
    };

    container.querySelector("#btn-ai-starter")?.addEventListener("click", () => {
      const starterMsg =
        chatState.aiTeachingMode !== "free"
          ? chatState.aiStyle === "natural"
            ? `おつかれさまです！Lesson ${chatState.aiLessonId}の自然な東京の日本語をステップごとに教えてください！`
            : `こんにちは！Lesson ${chatState.aiLessonId}の文法と会話をステップごとに教えてください。`
          : chatState.aiStyle === "natural"
          ? "おつかれさまです！今日、自然な日本語で話しましょう！"
          : "こんにちは！よろしくお願いします。";
      sendAiTurn(starterMsg);
    });

    container.querySelector("#ai-chat-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = aiInput?.value.trim() || "";
      if (!val) return;
      sendAiTurn(val);
    });
  }
}
