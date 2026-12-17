import { ROLEPLAY_SCENARIOS } from "../data/roleplay.js";
import {
  speakJapanese,
  formatJapanese,
  stripFurigana,
  escapeHtml,
} from "../audio.js";
import { addXP, updateSettings } from "../state.js";

const PROVIDER_DEFAULT_MODELS = {
  gemini: "gemini-2.5-flash",
  openai: "gpt-4o-mini",
};

const chatState = {
  mode: "guided", // 'guided' | 'ai'
  selectedScenarioId: ROLEPLAY_SCENARIOS[0]?.id || "rp-01",
  showTranslation: true,
  sessions: {}, // { [scenarioId]: { turnIndex, messages, completed, xpAwarded, draft } }
  completedScenarios: new Set(),
  lastAutoSpokenKey: null,

  // Live AI Sensei state
  aiLessonId: 1,
  aiMessages: [],
  aiDraft: "",
  aiLoading: false,
  aiError: "",
  aiMessageCounter: 0,
};

let msgCounter = 0;
function nextMsgId() {
  msgCounter += 1;
  return `msg-${msgCounter}`;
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

function getScenarioById(id) {
  return (
    ROLEPLAY_SCENARIOS.find((s) => s.id === id) || ROLEPLAY_SCENARIOS[0] || null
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

function resetScenarioSession(scenario) {
  if (!scenario) return;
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

function parseAiReplyPayload(rawText) {
  const text = String(rawText || "").trim();
  if (!text) {
    return {
      jp: "すみません、もう一度[いちど]言[い]ってください。",
      romaji: "Sumimasen, mou ichido itte kudasai.",
      en: "Sorry, could you please say that once more?",
      feedback: "Empty response received.",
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
  };
}

async function callLiveAiProvider({
  provider,
  apiKey,
  model,
  lessonId,
  allLessons,
  history,
}) {
  const lessonContext = buildLessonContextPrompt(lessonId, allLessons);
  const systemPrompt = [
    "You are KotoPad Sensei, a warm, encouraging Japanese tutor.",
    lessonContext,
    "Reply naturally in Japanese appropriate for this lesson level.",
    "Annotate kanji words using inline furigana brackets like 漢字[かんじ] (for example: 私[わたし]は学生[がくせい]です).",
    "Return ONLY valid JSON with these exact keys:",
    '{ "jp": "<Japanese reply with 漢字[かんじ] furigana>", "romaji": "<natural romaji>", "en": "<natural English translation>", "feedback": "<1-2 concise sentences of friendly English coaching on the learner\'s Japanese>" }',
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
        parts: [{ text: `Start a Japanese practice conversation at Lesson ${lessonId} level.` }],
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

export function renderChat(container, ctx) {
  const settings = ctx?.state?.settings || {};
  const showFurigana = settings.showFurigana !== false;
  const showRomaji = Boolean(settings.showRomaji);
  const autoSpeak = Boolean(settings.autoSpeak);
  const apiProvider = settings.apiProvider === "openai" ? "openai" : "gemini";
  const apiModel =
    (settings.apiModel || "").trim() || PROVIDER_DEFAULT_MODELS[apiProvider];
  const apiKey = (settings.apiKey || "").trim();

  const renderGuidedMode = () => {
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

    const currentScenarioIndex = ROLEPLAY_SCENARIOS.findIndex(
      (s) => s.id === scenario.id
    );
    const nextScenario =
      ROLEPLAY_SCENARIOS[(currentScenarioIndex + 1) % ROLEPLAY_SCENARIOS.length];

    const scenarioCardsHtml = ROLEPLAY_SCENARIOS.map((sc) => {
      const isSelected = sc.id === scenario.id;
      const isDone = chatState.completedScenarios.has(sc.id);
      return `
        <button
          type="button"
          class="card card--interactive stack-sm"
          data-scenario-id="${escapeHtml(sc.id)}"
          style="text-align: left; padding: 14px; ${
            isSelected
              ? "border-color: var(--primary); background: var(--primary-soft);"
              : ""
          }"
        >
          <div class="row-between" style="gap: 6px;">
            <span class="badge badge-primary">Lesson ${escapeHtml(sc.lesson)}</span>
            <div class="row" style="gap: 6px;">
              <span class="badge">${escapeHtml(sc.level)}</span>
              ${isDone ? `<span class="badge badge-success">Done ✓</span>` : ""}
            </div>
          </div>
          <div class="card-title" style="font-size: 0.98rem;">${escapeHtml(sc.title)}</div>
          <div class="text-muted" style="font-size: 0.82rem;"><strong>${escapeHtml(sc.persona)}</strong></div>
          <div class="text-muted" style="font-size: 0.8rem;">${escapeHtml(sc.setting)}</div>
        </button>
      `;
    }).join("");

    const messagesHtml = session.messages
      .map((msg) => {
        if (msg.role === "bot") {
          return `
            <div class="msg-row msg-row--bot">
              <div class="msg-bubble msg-bubble--bot stack-sm" style="gap: 6px;">
                <div class="row-between" style="gap: 8px;">
                  <span class="dialogue-speaker">${escapeHtml(msg.speaker)}</span>
                  <div class="row" style="gap: 6px;">
                    <button type="button" class="btn btn-secondary btn-sm" data-speak-id="${escapeHtml(msg.id)}" data-rate="1.0" style="min-height: 36px; padding: 4px 10px;">
                      🔊 1.0x
                    </button>
                    <button type="button" class="btn btn-sm" data-speak-id="${escapeHtml(msg.id)}" data-rate="0.7" style="min-height: 36px; padding: 4px 10px;">
                      🐢 0.7x
                    </button>
                  </div>
                </div>
                <div class="jp-md">${formatJapanese(msg.jp, { showFurigana })}</div>
                ${
                  msg.romaji
                    ? `<div class="romaji">${escapeHtml(msg.romaji)}</div>`
                    : ""
                }
                ${
                  chatState.showTranslation && msg.en
                    ? `<div class="text-muted" style="font-size: 0.88rem; border-top: 1px solid var(--border); padding-top: 6px;">${escapeHtml(msg.en)}</div>`
                    : ""
                }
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
                  msg.romaji
                    ? `<div class="romaji" style="color: rgba(255,255,255,0.85);">${escapeHtml(msg.romaji)}</div>`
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
                  title="${escapeHtml(qr.en)}"
                  style="height: auto; padding: 8px 14px; text-align: left; flex-direction: column; align-items: flex-start; gap: 2px;"
                >
                  <span class="jp" style="font-size: 0.92rem;">${escapeHtml(qr.jp)}</span>
                  ${
                    showRomaji && qr.romaji
                      ? `<span class="romaji" style="font-size: 0.74rem;">${escapeHtml(qr.romaji)}</span>`
                      : ""
                  }
                  <span class="text-muted" style="font-size: 0.74rem; font-weight: 500;">${escapeHtml(qr.en)}</span>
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
              <h2 class="card-title">Choose a Roleplay Scenario (8 Offline Scenarios)</h2>
              <p class="card-subtitle">Practice realistic conversations matched to KotoPad lessons with instant coaching.</p>
            </div>
            <span class="badge badge-success">${chatState.completedScenarios.size} / ${ROLEPLAY_SCENARIOS.length} Completed</span>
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
                <span class="badge">${escapeHtml(scenario.level)}</span>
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
              <button type="button" class="pill-btn ${chatState.showTranslation ? "active" : ""}" id="btn-toggle-en" aria-pressed="${chatState.showTranslation}">
                ${chatState.showTranslation ? "Hide English" : "Show English"}
              </button>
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
                  <div class="row-wrap">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-replay-scenario">Replay Scenario</button>
                    ${
                      nextScenario && nextScenario.id !== scenario.id
                        ? `<button type="button" class="btn btn-primary btn-sm" id="btn-next-scenario" data-next-id="${escapeHtml(nextScenario.id)}">Try Next Scenario: ${escapeHtml(nextScenario.title)} →</button>`
                        : ""
                    }
                  </div>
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

              <form id="guided-chat-form" class="chat-input-bar">
                <label class="sr-only" for="guided-chat-input">Type your Japanese or romaji reply</label>
                <input
                  id="guided-chat-input"
                  type="text"
                  class="form-input"
                  placeholder="Type your reply in Japanese or romaji..."
                  value="${escapeHtml(session.draft || "")}"
                />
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
            <span class="badge">Offline Guided Mode Always Free</span>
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
                You can practice all 8 multi-turn roleplay scenarios in <strong>Guided Scenario Coach</strong> without any internet connection or API key.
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
            Pick a target lesson level above and say hello in Japanese or romaji (e.g., <code>こんにちは！日本語を勉強しています。</code>) or tap <strong>Start Conversation</strong>.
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
              return `
                <div class="msg-row msg-row--bot">
                  <div class="msg-bubble msg-bubble--bot stack-sm" style="gap: 6px;">
                    <div class="row-between" style="gap: 8px;">
                      <span class="dialogue-speaker">AI Sensei (Lesson ${escapeHtml(m.lessonId || chatState.aiLessonId)})</span>
                      <div class="row" style="gap: 6px;">
                        <button type="button" class="btn btn-secondary btn-sm" data-ai-speak="${escapeHtml(m.id)}" data-rate="1.0" style="min-height: 36px; padding: 4px 10px;">
                          🔊 1.0x
                        </button>
                        <button type="button" class="btn btn-sm" data-ai-speak="${escapeHtml(m.id)}" data-rate="0.7" style="min-height: 36px; padding: 4px 10px;">
                          🐢 0.7x
                        </button>
                      </div>
                    </div>
                    <div class="jp-md">${formatJapanese(m.jp, { showFurigana })}</div>
                    ${m.romaji ? `<div class="romaji">${escapeHtml(m.romaji)}</div>` : ""}
                    ${
                      chatState.showTranslation && m.en
                        ? `<div class="text-muted" style="font-size: 0.88rem; border-top: 1px solid var(--border); padding-top: 6px;">${escapeHtml(m.en)}</div>`
                        : ""
                    }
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
            </div>
            <h2 class="card-title">Live AI Sensei Chat</h2>
          </div>

          <div class="row-wrap">
            <button type="button" class="pill-btn ${chatState.showTranslation ? "active" : ""}" id="btn-ai-toggle-en" aria-pressed="${chatState.showTranslation}">
              ${chatState.showTranslation ? "Hide English" : "Show English"}
            </button>
            <button type="button" class="btn btn-sm" id="btn-ai-clear">Clear Chat</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-ai-settings">API Settings</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ai-lesson-select">Target Lesson Level (1–23)</label>
          <select id="ai-lesson-select" class="form-select">
            ${lessonOptions}
          </select>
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
              placeholder="Write in Japanese or romaji..."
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

  container.innerHTML = `
    <div class="stack">
      <div class="row-between">
        <div>
          <h2 class="card-title" style="font-size: 1.25rem;">Sensei Bot Conversation Studio</h2>
          <p class="card-subtitle">Practice speaking &amp; typing in realistic scenes offline or with your own AI key.</p>
        </div>

        <div class="seg-tabs" role="tablist" aria-label="Sensei Bot Mode">
          <button type="button" class="seg-tab ${chatState.mode === "guided" ? "active" : ""}" data-chat-mode="guided">
            Guided Scenario Coach (Offline)
          </button>
          <button type="button" class="seg-tab ${chatState.mode === "ai" ? "active" : ""}" data-chat-mode="ai">
            Live AI Sensei (BYOK)
          </button>
        </div>
      </div>

      ${chatState.mode === "guided" ? renderGuidedMode() : renderLiveAiMode()}
    </div>
  `;

  // Auto-scroll active chat message feed to bottom
  const activeFeed = container.querySelector(
    chatState.mode === "guided" ? "#guided-chat-messages" : "#ai-chat-messages"
  );
  if (activeFeed) {
    activeFeed.scrollTop = activeFeed.scrollHeight;
  }

  // Mode switcher
  container.querySelectorAll("[data-chat-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextMode = btn.dataset.chatMode === "ai" ? "ai" : "guided";
      chatState.mode = nextMode;
      renderChat(container, ctx);
    });
  });

  if (chatState.mode === "guided") {
    const scenario = getScenarioById(chatState.selectedScenarioId);
    const session = ensureScenarioSession(scenario);

    container.querySelectorAll("[data-scenario-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        chatState.selectedScenarioId = btn.dataset.scenarioId;
        renderChat(container, ctx);
      });
    });

    container.querySelector("#btn-toggle-en")?.addEventListener("click", () => {
      chatState.showTranslation = !chatState.showTranslation;
      renderChat(container, ctx);
    });

    container.querySelector("#btn-restart-scenario")?.addEventListener("click", () => {
      resetScenarioSession(scenario);
      renderChat(container, ctx);
    });

    container.querySelector("#btn-replay-scenario")?.addEventListener("click", () => {
      resetScenarioSession(scenario);
      renderChat(container, ctx);
    });

    container.querySelector("#btn-next-scenario")?.addEventListener("click", (e) => {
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
      }

      renderChat(container, ctx);
    };

    container.querySelectorAll("[data-quick-reply]").forEach((btn) => {
      btn.addEventListener("click", () => {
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

    container.querySelector("#guided-chat-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = guidedInput?.value.trim() || "";
      if (!val) {
        ctx?.showToast?.("Type a reply or tap a quick-reply chip.", "warning");
        guidedInput?.focus();
        return;
      }
      submitUserTurn(val);
    });
  } else {
    // Live AI Mode handlers
    container.querySelector("#btn-switch-guided")?.addEventListener("click", () => {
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

    container.querySelector("#btn-ai-toggle-en")?.addEventListener("click", () => {
      chatState.showTranslation = !chatState.showTranslation;
      renderChat(container, ctx);
    });

    container.querySelector("#btn-ai-clear")?.addEventListener("click", () => {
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
        const reply = await callLiveAiProvider({
          provider: apiProvider,
          apiKey,
          model: apiModel,
          lessonId: chatState.aiLessonId,
          allLessons: ctx?.allLessons,
          history: chatState.aiMessages,
        });

        const msgId = nextMsgId();
        chatState.aiMessages.push({
          id: msgId,
          role: "bot",
          lessonId: chatState.aiLessonId,
          raw: reply.raw,
          jp: reply.jp,
          romaji: reply.romaji,
          en: reply.en,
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
      sendAiTurn("こんにちは！よろしくお願いします。");
    });

    container.querySelector("#ai-chat-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = aiInput?.value.trim() || "";
      if (!val) return;
      sendAiTurn(val);
    });
  }
}
