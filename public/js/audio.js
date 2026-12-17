const FURIGANA_PATTERN =
  /([\u4E00-\u9FFF々ヶヵ〇]+|[ぁ-んァ-ヶーa-zA-Z0-9０-９]+)\[([^\]]+)\]/g;

export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function stripFurigana(text) {
  if (text === null || text === undefined) return "";
  return String(text).replace(FURIGANA_PATTERN, "$1");
}

export function formatJapanese(text, { showFurigana = true } = {}) {
  if (text === null || text === undefined) return "";
  const safe = escapeHtml(text);
  return safe.replace(FURIGANA_PATTERN, (_, token, reading) => {
    if (!showFurigana) {
      return token;
    }
    return `<ruby>${token}<rt>${reading}</rt></ruby>`;
  });
}

function pickJapaneseVoice(synth) {
  if (!synth || typeof synth.getVoices !== "function") return null;
  const voices = synth.getVoices() || [];
  const jaVoices = voices.filter(
    (v) => typeof v?.lang === "string" && v.lang.toLowerCase().startsWith("ja")
  );
  if (jaVoices.length === 0) return null;

  return (
    jaVoices.find((v) => /kyoko|otoya|o-ren|hattori|siri|google/i.test(v.name || "")) ||
    jaVoices.find((v) => v.lang.toLowerCase() === "ja-jp") ||
    jaVoices[0]
  );
}

export function speakJapanese(text, { rate = 1.0 } = {}) {
  try {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) {
      return false;
    }

    const clean = stripFurigana(text).trim();
    if (!clean) return false;

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = "ja-JP";
    const parsedRate = Number(rate);
    utterance.rate = Number.isFinite(parsedRate)
      ? Math.min(2.0, Math.max(0.5, parsedRate))
      : 1.0;

    const voice = pickJapaneseVoice(synth);
    if (voice) {
      utterance.voice = voice;
    }

    synth.speak(utterance);
    return true;
  } catch (_) {
    return false;
  }
}
