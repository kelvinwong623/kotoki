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
} from "../state.js";
import { speakJapanese, escapeHtml } from "../audio.js";

const PROVIDER_DEFAULT_MODELS = {
  gemini: "gemini-2.5-flash",
  openai: "gpt-4o-mini",
};

let activeSubTab = "all"; // 'all' | 'deck' | 'notes' | 'install' | 'settings'
let editingCardId = null;
let selectedNoteLessonId = null;
let resetConfirmOpen = false;
let showApiKeyPlain = false;

function formatLocalDateStamp() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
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

export function renderCustom(container, ctx) {
  const lessons = getLessonsList(ctx);
  const state = ctx?.state || {};
  const settings = state.settings || {};

  if (selectedNoteLessonId === null) {
    selectedNoteLessonId = String(ctx?.activeLessonId || lessons[0]?.id || 1);
  }

  const cards = getCustomCards();
  const editingCard = editingCardId ? cards.find((c) => c.id === editingCardId) || null : null;
  if (editingCardId && !editingCard) {
    editingCardId = null;
  }

  const showSection = (name) => activeSubTab === "all" || activeSubTab === name;

  const lessonOptionsHtml = (selectedValue, includeCustomOption = false) => {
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
  };

  const renderCardsListHtml = () => {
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
  };

  const currentProvider = settings.apiProvider === "openai" ? "openai" : "gemini";
  const currentModel = settings.apiModel || PROVIDER_DEFAULT_MODELS[currentProvider];
  const currentNoteText = getLessonNote(String(selectedNoteLessonId));

  container.innerHTML = `
    <div class="stack-lg">
      <div class="sub-tabs" role="tablist" aria-label="My Deck & App sections">
        <button type="button" class="sub-tab ${activeSubTab === "all" ? "active" : ""}" data-subtab="all">All Sections</button>
        <button type="button" class="sub-tab ${activeSubTab === "deck" ? "active" : ""}" data-subtab="deck">My Custom Deck (${cards.length})</button>
        <button type="button" class="sub-tab ${activeSubTab === "notes" ? "active" : ""}" data-subtab="notes">Lesson Notes</button>
        <button type="button" class="sub-tab ${activeSubTab === "install" ? "active" : ""}" data-subtab="install">iPad Install &amp; Hosting</button>
        <button type="button" class="sub-tab ${activeSubTab === "settings" ? "active" : ""}" data-subtab="settings">Settings, Backup &amp; AI</button>
      </div>

      ${
        showSection("deck")
          ? `
        <section class="card stack" id="section-custom-deck">
          <div class="row-between">
            <div>
              <h2 class="card-title">1. My Custom Study Deck</h2>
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
                    ${lessonOptionsHtml(editingCard?.lesson || "Custom", true)}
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
                ${renderCardsListHtml()}
              </div>
            </div>
          </div>
        </section>
      `
          : ""
      }

      ${
        showSection("notes")
          ? `
        <section class="card stack" id="section-lesson-notes">
          <div class="row-between">
            <div>
              <h2 class="card-title">2. Personal Lesson Notes</h2>
              <p class="card-subtitle">Keep personal grammar reminders, vocabulary mnemonics, or questions per lesson.</p>
            </div>
            <span id="note-saved-badge" class="badge badge-success" style="display: none;">Saved</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="notes-lesson-select">Select Lesson (1–23)</label>
            <select id="notes-lesson-select" class="form-select">
              ${lessonOptionsHtml(selectedNoteLessonId, false)}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="notes-textarea">Study Notes for Lesson ${escapeHtml(selectedNoteLessonId)}</label>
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
      `
          : ""
      }

      ${
        showSection("install")
          ? `
        <section class="card stack" id="section-install-guide">
          <div>
            <h2 class="card-title">3. iPad Home Screen Install &amp; Free Hosting Guide</h2>
            <p class="card-subtitle">Use KotoPad full-screen on iPad over local Wi-Fi or publish for free over HTTPS.</p>
          </div>

          <div class="grid-2">
            <div class="card-muted stack-sm">
              <div class="row-between">
                <h3 class="card-title" style="font-size: 1rem;">Local Wi-Fi Install (iPad Safari)</h3>
                <span class="badge badge-accent">No Cloud Needed</span>
              </div>
              <ol style="padding-left: 20px; margin: 0;" class="stack-sm">
                <li>Run <code>python server.py</code> inside the <code>kotopad</code> folder on your PC/Mac.</li>
                <li>Connect your iPad to the same Wi-Fi network and open <code>http://&lt;PC-IP&gt;:8765</code> in <strong>Safari</strong> (using the LAN IP printed in your terminal).</li>
                <li>Tap the <strong>Share</strong> icon in Safari's toolbar.</li>
                <li>Choose <strong>Add to Home Screen</strong> → <strong>Add</strong>.</li>
                <li>Launch <strong>KotoPad</strong> from your Home Screen for a full-screen studio window.</li>
              </ol>
            </div>

            <div class="card-muted stack-sm">
              <div class="row-between">
                <h3 class="card-title" style="font-size: 1rem;">Free Permanent HTTPS Hosting</h3>
                <span class="badge badge-success">Offline SW Cache</span>
              </div>
              <p class="text-muted" style="margin: 0; font-size: 0.9rem;">
                Deploy the <code>public/</code> folder over HTTPS for full Safari service-worker offline caching anywhere:
              </p>
              <ul style="padding-left: 20px; margin: 0;" class="stack-sm">
                <li><strong>Firebase Hosting (Spark Free Plan):</strong> Run <code>firebase init hosting</code> (set public dir to <code>public</code>) and <code>firebase deploy --only hosting</code>.</li>
                <li><strong>Cloudflare Pages:</strong> Connect your repo or upload <code>public/</code> with no build command and output directory <code>public</code>.</li>
                <li><strong>GitHub Pages:</strong> Serve <code>public/</code> from a root/custom domain so <code>/js/...</code> and <code>/sw.js</code> resolve cleanly.</li>
              </ul>
            </div>
          </div>
        </section>
      `
          : ""
      }

      ${
        showSection("settings")
          ? `
        <section class="card stack" id="section-settings-backup">
          <div>
            <h2 class="card-title">4. Settings, Backup &amp; Optional AI Key</h2>
            <p class="card-subtitle">Customize your studio preferences, back up progress, or configure optional BYOK AI chat.</p>
          </div>

          <div class="grid-2">
            <!-- Display & Audio Preferences -->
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

            <!-- Backup & Restore -->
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

          <!-- Optional BYOK AI Key -->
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

          <!-- Reset Study Progress -->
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
      `
          : ""
      }
    </div>
  `;

  // Sub-tab navigation
  container.querySelectorAll("[data-subtab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSubTab = btn.dataset.subtab || "all";
      renderCustom(container, ctx);
    });
  });

  // Section 1: Custom Deck handlers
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
      renderCustom(container, ctx);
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
      renderCustom(container, ctx);
    });
  });

  // Section 2: Lesson Notes handlers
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

  // Section 4: Settings, Backup, AI & Reset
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
      updateSettings({ apiProvider, apiModel, apiKey });
      ctx?.showToast?.(
        apiKey ? "AI Sensei config saved locally." : "AI settings saved (no key set).",
        "success"
      );
      renderCustom(container, ctx);
    });
  }

  if (clearKeyBtn) {
    clearKeyBtn.addEventListener("click", () => {
      updateSettings({ apiKey: "" });
      ctx?.showToast?.("API key removed from local storage.", "success");
      renderCustom(container, ctx);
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
      ctx?.refresh?.();
    });
  }
}
