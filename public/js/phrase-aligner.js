/**
 * Kotoki (コトキ) — Bilingual Phrase Aligner & Interactive Highlight Engine
 *
 * Three-tier segment alignment:
 *  Tier 1: Explicit caller-provided segments
 *  Tier 2: Curated SENSEI_TURN_SEGMENTS lookup
 *  Tier 3: Automatic bilingual JP <-> Romaji <-> EN aligner using curriculum & built-in lexicon
 */

import { SENSEI_TURN_SEGMENTS } from "./data/sensei-segments.js";
import {
  formatJapanese,
  stripFurigana,
  speakJapanese,
  escapeHtml,
} from "./audio.js";
import { TRACK1_LESSONS } from "./data/curriculum-track1.js";
import { TRACK2_LESSONS } from "./data/curriculum-track2.js";
import { GRADED_READINGS } from "./data/readings.js";
import { NATURAL_PHRASE_PACKS } from "./data/natural-japanese.js";
import {
  CONJUGATION_WORDS,
  CONJUGATION_FORMS,
  conjugate,
} from "./conjugator.js";

const FURIGANA_PATTERN =
  /([\u4E00-\u9FFF々ヶヵ〇]+|[ぁ-んァ-ヶーa-zA-Z0-9０-９]+)\[([^\]]+)\]/g;

const PUNCTUATION_CHARS = new Set([
  "。",
  "、",
  "！",
  "？",
  "!",
  "?",
  ".",
  ",",
  "「",
  "」",
  "『",
  "』",
  "（",
  "）",
  "(",
  ")",
  "・",
  "〜",
  "~",
  "…",
  "：",
  ":",
  '"',
  "'",
  "“",
  "”",
  "’",
  "‘",
  "／",
  "/",
]);

const OPEN_QUOTE_CHARS = new Set(["「", "『", "（", "(", '"', "“", "'", "‘"]);

const PARTICLE_STOP_CHARS = new Set([
  "は",
  "が",
  "を",
  "に",
  "で",
  "へ",
  "と",
  "も",
  "の",
  "か",
  "ね",
  "よ",
  "や",
]);

const DIGRAPH_ROMAJI = {
  きゃ: "kya",
  きゅ: "kyu",
  きょ: "kyo",
  しゃ: "sha",
  しゅ: "shu",
  しょ: "sho",
  ちゃ: "cha",
  ちゅ: "chu",
  ちょ: "cho",
  にゃ: "nya",
  にゅ: "nyu",
  にょ: "nyo",
  ひゃ: "hya",
  ひゅ: "hyu",
  ひょ: "hyo",
  みゃ: "mya",
  みゅ: "myu",
  みょ: "myo",
  りゃ: "rya",
  りゅ: "ryu",
  りょ: "ryo",
  ぎゃ: "gya",
  ぎゅ: "gyu",
  ぎょ: "gyo",
  じゃ: "ja",
  じゅ: "ju",
  じょ: "jo",
  ぢゃ: "ja",
  ぢゅ: "ju",
  ぢょ: "jo",
  びゃ: "bya",
  びゅ: "byu",
  びょ: "byo",
  ぴゃ: "pya",
  ぴゅ: "pyu",
  ぴょ: "pyo",
  ふぁ: "fa",
  ふぃ: "fi",
  ふぇ: "fe",
  ふぉ: "fo",
  ふゅ: "fyu",
  てぃ: "ti",
  でぃ: "di",
  とぅ: "tu",
  どぅ: "du",
  しぇ: "she",
  じぇ: "je",
  ちぇ: "che",
  うぃ: "wi",
  うぇ: "we",
  うぉ: "wo",
  つぁ: "tsa",
  つぃ: "tsi",
  つぇ: "tse",
  つぉ: "tso",
  ゔぁ: "va",
  ゔぃ: "vi",
  ゔぇ: "ve",
  ゔぉ: "vo",
  ゔゅ: "vyu",
  くぁ: "kwa",
  ぐぁ: "gwa",
  てゅ: "tyu",
  でゅ: "dyu",
};

const MONOGRAPH_ROMAJI = {
  あ: "a",
  い: "i",
  う: "u",
  え: "e",
  お: "o",
  か: "ka",
  き: "ki",
  く: "ku",
  け: "ke",
  こ: "ko",
  さ: "sa",
  し: "shi",
  す: "su",
  せ: "se",
  そ: "so",
  た: "ta",
  ち: "chi",
  つ: "tsu",
  て: "te",
  と: "to",
  な: "na",
  に: "ni",
  ぬ: "nu",
  ね: "ne",
  の: "no",
  は: "ha",
  ひ: "hi",
  ふ: "fu",
  へ: "he",
  ほ: "ho",
  ま: "ma",
  み: "mi",
  む: "mu",
  め: "me",
  も: "mo",
  や: "ya",
  ゆ: "yu",
  よ: "yo",
  ら: "ra",
  り: "ri",
  る: "ru",
  れ: "re",
  ろ: "ro",
  わ: "wa",
  を: "o",
  ん: "n",
  が: "ga",
  ぎ: "gi",
  ぐ: "gu",
  げ: "ge",
  ご: "go",
  ざ: "za",
  じ: "ji",
  ず: "zu",
  ぜ: "ze",
  ぞ: "zo",
  だ: "da",
  ぢ: "ji",
  づ: "zu",
  で: "de",
  ど: "do",
  ば: "ba",
  び: "bi",
  ぶ: "bu",
  べ: "be",
  ぼ: "bo",
  ぱ: "pa",
  ぴ: "pi",
  ぷ: "pu",
  ぺ: "pe",
  ぽ: "po",
  ぁ: "a",
  ぃ: "i",
  ぅ: "u",
  ぇ: "e",
  ぉ: "o",
  ゃ: "ya",
  ゅ: "yu",
  ょ: "yo",
  ゎ: "wa",
  ゔ: "vu",
};

// Compact core Japanese dictionary (~180+ entries) for particles, greetings,
// question words, adverbs, demonstratives, verb/adj endings, and time words.
const CORE_BUILTIN_ENTRIES = [
  // Particles
  { jp: "は", reading: "は", romaji: "wa", en: "as for / topic", pos: "particle" },
  { jp: "が", reading: "が", romaji: "ga", en: "subject / but", pos: "particle" },
  { jp: "を", reading: "を", romaji: "o", en: "object marker", pos: "particle" },
  { jp: "に", reading: "に", romaji: "ni", en: "at / in / on / to", pos: "particle" },
  { jp: "で", reading: "で", romaji: "de", en: "at / in / by / with", pos: "particle" },
  { jp: "へ", reading: "へ", romaji: "e", en: "to / toward", pos: "particle" },
  { jp: "と", reading: "と", romaji: "to", en: "and / with / when / quote", pos: "particle" },
  { jp: "も", reading: "も", romaji: "mo", en: "also / too", pos: "particle" },
  { jp: "の", reading: "の", romaji: "no", en: "'s / of / in", pos: "particle" },
  { jp: "から", reading: "から", romaji: "kara", en: "from / because", pos: "particle" },
  { jp: "まで", reading: "まで", romaji: "made", en: "until / to", pos: "particle" },
  { jp: "までに", reading: "までに", romaji: "made ni", en: "by (deadline)", pos: "particle" },
  { jp: "より", reading: "より", romaji: "yori", en: "than", pos: "particle" },
  { jp: "か", reading: "か", romaji: "ka", en: "question / or", pos: "particle" },
  { jp: "ね", reading: "ね", romaji: "ne", en: "right? / isn't it?", pos: "particle" },
  { jp: "よ", reading: "よ", romaji: "yo", en: "you know", pos: "particle" },
  { jp: "よね", reading: "よね", romaji: "yo ne", en: "right?", pos: "particle" },
  { jp: "さ", reading: "さ", romaji: "sa", en: "you know / hey", pos: "particle" },
  { jp: "な", reading: "な", romaji: "na", en: "right? / adjective linker", pos: "particle" },
  { jp: "ので", reading: "ので", romaji: "node", en: "because / since", pos: "particle" },
  { jp: "のに", reading: "のに", romaji: "noni", en: "even though / despite", pos: "particle" },
  { jp: "けど", reading: "けど", romaji: "kedo", en: "but / although", pos: "particle" },
  { jp: "けれど", reading: "けれど", romaji: "keredo", en: "but / however", pos: "particle" },
  { jp: "けれども", reading: "けれども", romaji: "keredomo", en: "but / however", pos: "particle" },
  { jp: "だけ", reading: "だけ", romaji: "dake", en: "only / just", pos: "particle" },
  { jp: "しか", reading: "しか", romaji: "shika", en: "only / nothing but", pos: "particle" },
  { jp: "でも", reading: "でも", romaji: "demo", en: "but / even / or something", pos: "particle" },
  { jp: "など", reading: "など", romaji: "nado", en: "etc. / and so on", pos: "particle" },
  { jp: "や", reading: "や", romaji: "ya", en: "and / or", pos: "particle" },
  { jp: "とか", reading: "とか", romaji: "toka", en: "or something / such as", pos: "particle" },
  { jp: "って", reading: "って", romaji: "tte", en: "said that / quote", pos: "particle" },
  { jp: "たり", reading: "たり", romaji: "tari", en: "things like", pos: "particle" },
  { jp: "なら", reading: "なら", romaji: "nara", en: "if / as for", pos: "particle" },
  { jp: "ながら", reading: "ながら", romaji: "nagara", en: "while doing", pos: "particle" },
  { jp: "について", reading: "について", romaji: "ni tsuite", en: "about / regarding", pos: "particle" },

  // Copulas & verb/adjective endings
  { jp: "です", reading: "です", romaji: "desu", en: "is / am / are", pos: "copula" },
  { jp: "ですか", reading: "ですか", romaji: "desu ka", en: "is it? / are you?", pos: "copula" },
  { jp: "ですね", reading: "ですね", romaji: "desu ne", en: "isn't it?", pos: "copula" },
  { jp: "ですよ", reading: "ですよ", romaji: "desu yo", en: "it is, you know", pos: "copula" },
  { jp: "でした", reading: "でした", romaji: "deshita", en: "was / were", pos: "copula" },
  { jp: "でしたか", reading: "でしたか", romaji: "deshita ka", en: "was it?", pos: "copula" },
  { jp: "だ", reading: "だ", romaji: "da", en: "is / am / are", pos: "copula" },
  { jp: "だった", reading: "だった", romaji: "datta", en: "was / were", pos: "copula" },
  { jp: "だよ", reading: "だよ", romaji: "da yo", en: "it is (casual)", pos: "copula" },
  { jp: "じゃない", reading: "じゃない", romaji: "ja nai", en: "is not", pos: "copula" },
  { jp: "じゃないです", reading: "じゃないです", romaji: "ja nai desu", en: "is not", pos: "copula" },
  { jp: "じゃありません", reading: "じゃありません", romaji: "ja arimasen", en: "is not", pos: "copula" },
  { jp: "ではありません", reading: "ではありません", romaji: "dewa arimasen", en: "is not", pos: "copula" },
  { jp: "でしょう", reading: "でしょう", romaji: "deshou", en: "probably / right?", pos: "copula" },
  { jp: "でしょうか", reading: "でしょうか", romaji: "deshou ka", en: "would it be? / I wonder", pos: "copula" },
  { jp: "ます", reading: "ます", romaji: "masu", en: "polite verb", pos: "auxiliary" },
  { jp: "ません", reading: "ません", romaji: "masen", en: "do not / not", pos: "auxiliary" },
  { jp: "ました", reading: "ました", romaji: "mashita", en: "did (past)", pos: "auxiliary" },
  { jp: "ませんでした", reading: "ませんでした", romaji: "masen deshita", en: "did not", pos: "auxiliary" },
  { jp: "ましょう", reading: "ましょう", romaji: "mashou", en: "let's", pos: "auxiliary" },
  { jp: "ましょうか", reading: "ましょうか", romaji: "mashou ka", en: "shall we?", pos: "auxiliary" },
  { jp: "ませんか", reading: "ませんか", romaji: "masen ka", en: "won't you?", pos: "auxiliary" },
  { jp: "ています", reading: "ています", romaji: "te imasu", en: "is doing / -ing", pos: "auxiliary" },
  { jp: "ていますか", reading: "ていますか", romaji: "te imasu ka", en: "are you doing?", pos: "auxiliary" },
  { jp: "ている", reading: "ている", romaji: "te iru", en: "is doing / -ing", pos: "auxiliary" },
  { jp: "ていました", reading: "ていました", romaji: "te imashita", en: "was doing", pos: "auxiliary" },
  { jp: "ていません", reading: "ていません", romaji: "te imasen", en: "have not / is not", pos: "auxiliary" },
  { jp: "てください", reading: "てください", romaji: "te kudasai", en: "please do", pos: "auxiliary" },
  { jp: "てみます", reading: "てみます", romaji: "te mimasu", en: "try doing", pos: "auxiliary" },
  { jp: "てみたい", reading: "てみたい", romaji: "te mitai", en: "want to try", pos: "auxiliary" },
  { jp: "てみました", reading: "てみました", romaji: "te mimashita", en: "tried doing", pos: "auxiliary" },
  { jp: "ておきます", reading: "ておきます", romaji: "te okimasu", en: "do ahead of time", pos: "auxiliary" },
  { jp: "てしまいます", reading: "てしまいます", romaji: "te shimaimasu", en: "end up doing", pos: "auxiliary" },
  { jp: "てしまいました", reading: "てしまいました", romaji: "te shimaimashita", en: "ended up doing", pos: "auxiliary" },
  { jp: "てしまった", reading: "てしまった", romaji: "te shimatta", en: "accidentally did", pos: "auxiliary" },
  { jp: "てくれます", reading: "てくれます", romaji: "te kuremasu", en: "kindly does for me", pos: "auxiliary" },
  { jp: "てくれました", reading: "てくれました", romaji: "te kuremashita", en: "kindly did for me", pos: "auxiliary" },
  { jp: "てくれましたか", reading: "てくれましたか", romaji: "te kuremashita ka", en: "did someone help?", pos: "auxiliary" },
  { jp: "てもらいます", reading: "てもらいます", romaji: "te moraimasu", en: "have someone do", pos: "auxiliary" },
  { jp: "てもらいました", reading: "てもらいました", romaji: "te moraimashita", en: "had someone do", pos: "auxiliary" },
  { jp: "てほしい", reading: "てほしい", romaji: "te hoshii", en: "want someone to do", pos: "auxiliary" },
  { jp: "てあります", reading: "てあります", romaji: "te arimasu", en: "has been prepared", pos: "auxiliary" },
  { jp: "んです", reading: "んです", romaji: "n desu", en: "the thing is / so", pos: "auxiliary" },
  { jp: "んですか", reading: "んですか", romaji: "n desu ka", en: "is it that...?", pos: "auxiliary" },
  { jp: "んですよね", reading: "んですよね", romaji: "n desu yo ne", en: "you see / right?", pos: "auxiliary" },
  { jp: "んだよね", reading: "んだよね", romaji: "n da yo ne", en: "you know", pos: "auxiliary" },
  { jp: "と思います", reading: "とおもいます", romaji: "to omoimasu", en: "I think", pos: "expression" },
  { jp: "と思いますか", reading: "とおもいますか", romaji: "to omoimasu ka", en: "do you think?", pos: "expression" },
  { jp: "と思っています", reading: "とおもっています", romaji: "to omotte imasu", en: "I am thinking", pos: "expression" },
  { jp: "そうです", reading: "そうです", romaji: "sou desu", en: "looks like / I heard", pos: "auxiliary" },
  { jp: "みたいです", reading: "みたいです", romaji: "mitai desu", en: "seems like", pos: "auxiliary" },
  { jp: "はずです", reading: "はずです", romaji: "hazu desu", en: "should / ought to", pos: "auxiliary" },
  { jp: "つもりです", reading: "つもりです", romaji: "tsumori desu", en: "plan to", pos: "auxiliary" },
  { jp: "ほうがいい", reading: "ほうがいい", romaji: "hou ga ii", en: "better to", pos: "expression" },
  { jp: "かもしれません", reading: "かもしれません", romaji: "kamoshiremasen", en: "might / maybe", pos: "auxiliary" },
  { jp: "かも", reading: "かも", romaji: "kamo", en: "maybe", pos: "auxiliary" },
  { jp: "らしい", reading: "らしい", romaji: "rashii", en: "seems / looks like", pos: "auxiliary" },
  { jp: "たいです", reading: "たいです", romaji: "tai desu", en: "want to", pos: "auxiliary" },
  { jp: "たい", reading: "たい", romaji: "tai", en: "want to", pos: "auxiliary" },
  { jp: "ほしい", reading: "ほしい", romaji: "hoshii", en: "want", pos: "i-adj" },
  { jp: "あります", reading: "あります", romaji: "arimasu", en: "there is / have", pos: "verb" },
  { jp: "ありません", reading: "ありません", romaji: "arimasen", en: "there is not / do not have", pos: "verb" },
  { jp: "います", reading: "います", romaji: "imasu", en: "there is / exist", pos: "verb" },
  { jp: "いません", reading: "いません", romaji: "imasen", en: "there is not", pos: "verb" },
  { jp: "します", reading: "します", romaji: "shimasu", en: "do / make", pos: "verb" },
  { jp: "しましょう", reading: "しましょう", romaji: "shimashou", en: "let's do", pos: "verb" },
  { jp: "しましょうか", reading: "しましょうか", romaji: "shimashou ka", en: "shall we do?", pos: "verb" },
  { jp: "しました", reading: "しました", romaji: "shimashita", en: "did", pos: "verb" },
  { jp: "しています", reading: "しています", romaji: "shite imasu", en: "am doing / doing", pos: "verb" },
  { jp: "していますか", reading: "していますか", romaji: "shite imasu ka", en: "are you doing?", pos: "verb" },
  { jp: "しましたか", reading: "しましたか", romaji: "shimashita ka", en: "did you?", pos: "verb" },
  { jp: "できます", reading: "できます", romaji: "dekimasu", en: "can do", pos: "verb" },
  { jp: "できますか", reading: "できますか", romaji: "dekimasu ka", en: "can you do?", pos: "verb" },
  { jp: "ください", reading: "ください", romaji: "kudasai", en: "please", pos: "verb" },
  { jp: "お願いします", reading: "おねがいします", romaji: "onegaishimasu", en: "please", pos: "expression" },
  { jp: "おねがいします", reading: "おねがいします", romaji: "onegaishimasu", en: "please", pos: "expression" },

  // Greetings & conversational expressions
  { jp: "おはようございます", reading: "おはようございます", romaji: "ohayou gozaimasu", en: "good morning", pos: "expression" },
  { jp: "おはよう", reading: "おはよう", romaji: "ohayou", en: "good morning", pos: "expression" },
  { jp: "こんにちは", reading: "こんにちは", romaji: "konnichiwa", en: "hello", pos: "expression" },
  { jp: "こんばんは", reading: "こんばんは", romaji: "konbanwa", en: "good evening", pos: "expression" },
  { jp: "おやすみなさい", reading: "おやすみなさい", romaji: "oyasuminasai", en: "good night", pos: "expression" },
  { jp: "おやすみ", reading: "おやすみ", romaji: "oyasumi", en: "good night", pos: "expression" },
  { jp: "はじめまして", reading: "はじめまして", romaji: "hajimemashite", en: "nice to meet you", pos: "expression" },
  { jp: "よろしくお願いします", reading: "よろしくおねがいします", romaji: "yoroshiku onegaishimasu", en: "pleased to meet you", pos: "expression" },
  { jp: "すみません", reading: "すみません", romaji: "sumimasen", en: "excuse me / sorry", pos: "expression" },
  { jp: "ありがとうございます", reading: "ありがとうございます", romaji: "arigatou gozaimasu", en: "thank you very much", pos: "expression" },
  { jp: "ありがとう", reading: "ありがとう", romaji: "arigatou", en: "thank you / thanks", pos: "expression" },
  { jp: "おつかれさまです", reading: "おつかれさまです", romaji: "otsukaresama desu", en: "hey / good work", pos: "expression" },
  { jp: "おつかれさまでした", reading: "おつかれさまでした", romaji: "otsukaresama deshita", en: "great job / thanks for your work", pos: "expression" },
  { jp: "おつかれさま", reading: "おつかれさま", romaji: "otsukaresama", en: "nice work / hey", pos: "expression" },
  { jp: "おつかれ", reading: "おつかれ", romaji: "otsukare", en: "hey / good work", pos: "expression" },
  { jp: "お疲れさまです", reading: "おつかれさまです", romaji: "otsukaresama desu", en: "good work", pos: "expression" },
  { jp: "いらっしゃいませ", reading: "いらっしゃいませ", romaji: "irasshaimase", en: "welcome", pos: "expression" },
  { jp: "かしこまりました", reading: "かしこまりました", romaji: "kashikomarimashita", en: "certainly / got it", pos: "expression" },
  { jp: "ごちそうさまでした", reading: "ごちそうさまでした", romaji: "gochisousama deshita", en: "thanks for the meal", pos: "expression" },
  { jp: "失礼します", reading: "しつれいします", romaji: "shitsurei shimasu", en: "excuse me", pos: "expression" },
  { jp: "はい", reading: "はい", romaji: "hai", en: "yes", pos: "expression" },
  { jp: "いいえ", reading: "いいえ", romaji: "iie", en: "no", pos: "expression" },
  { jp: "いえ", reading: "いえ", romaji: "ie", en: "no", pos: "expression" },
  { jp: "うん", reading: "うん", romaji: "un", en: "yeah", pos: "expression" },
  { jp: "ええ", reading: "ええ", romaji: "ee", en: "yes", pos: "expression" },
  { jp: "大丈夫", reading: "だいじょうぶ", romaji: "daijoubu", en: "okay / fine / all good", pos: "na-adj" },
  { jp: "なるほど", reading: "なるほど", romaji: "naruhodo", en: "I see", pos: "expression" },
  { jp: "たしかに", reading: "たしかに", romaji: "tashika ni", en: "definitely / true", pos: "adverb" },
  { jp: "本当", reading: "ほんとう", romaji: "hontou", en: "really / truly", pos: "noun" },
  { jp: "ほんと", reading: "ほんと", romaji: "honto", en: "really", pos: "noun" },
  { jp: "了解", reading: "りょうかい", romaji: "ryoukai", en: "got it / understood", pos: "noun" },
  { jp: "わかりました", reading: "わかりました", romaji: "wakarimashita", en: "understood / got it", pos: "verb" },
  { jp: "分かりました", reading: "わかりました", romaji: "wakarimashita", en: "understood / got it", pos: "verb" },

  // Pronouns, demonstratives & question words
  { jp: "私", reading: "わたし", romaji: "watashi", en: "I / me", pos: "pronoun" },
  { jp: "わたし", reading: "わたし", romaji: "watashi", en: "I / me", pos: "pronoun" },
  { jp: "僕", reading: "ぼく", romaji: "boku", en: "I / me", pos: "pronoun" },
  { jp: "ぼく", reading: "ぼく", romaji: "boku", en: "I / me", pos: "pronoun" },
  { jp: "あなた", reading: "あなた", romaji: "anata", en: "you", pos: "pronoun" },
  { jp: "みんな", reading: "みんな", romaji: "minna", en: "everyone / all", pos: "pronoun" },
  { jp: "誰か", reading: "だれか", romaji: "dareka", en: "someone / anyone", pos: "question" },
  { jp: "だれか", reading: "だれか", romaji: "dareka", en: "someone / anyone", pos: "question" },
  { jp: "誰", reading: "だれ", romaji: "dare", en: "who?", pos: "question" },
  { jp: "だれ", reading: "だれ", romaji: "dare", en: "who?", pos: "question" },
  { jp: "何か", reading: "なにか", romaji: "nanika", en: "something / anything", pos: "question" },
  { jp: "なにか", reading: "なにか", romaji: "nanika", en: "something / anything", pos: "question" },
  { jp: "何", reading: "なに", romaji: "nani", en: "what?", pos: "question" },
  { jp: "なに", reading: "なに", romaji: "nani", en: "what?", pos: "question" },
  { jp: "なん", reading: "なん", romaji: "nan", en: "what?", pos: "question" },
  { jp: "これ", reading: "これ", romaji: "kore", en: "this", pos: "pronoun" },
  { jp: "それ", reading: "それ", romaji: "sore", en: "that", pos: "pronoun" },
  { jp: "あれ", reading: "あれ", romaji: "are", en: "that over there", pos: "pronoun" },
  { jp: "どれ", reading: "どれ", romaji: "dore", en: "which one?", pos: "question" },
  { jp: "この", reading: "この", romaji: "kono", en: "this", pos: "pronoun" },
  { jp: "その", reading: "その", romaji: "sono", en: "that", pos: "pronoun" },
  { jp: "あの", reading: "あの", romaji: "ano", en: "that", pos: "pronoun" },
  { jp: "どの", reading: "どの", romaji: "dono", en: "which?", pos: "question" },
  { jp: "ここ", reading: "ここ", romaji: "koko", en: "here", pos: "pronoun" },
  { jp: "そこ", reading: "そこ", romaji: "soko", en: "there", pos: "pronoun" },
  { jp: "あそこ", reading: "あそこ", romaji: "asoko", en: "over there", pos: "pronoun" },
  { jp: "どこか", reading: "どこか", romaji: "dokoka", en: "somewhere / anywhere", pos: "question" },
  { jp: "どこも", reading: "どこも", romaji: "doko mo", en: "nowhere / anywhere", pos: "question" },
  { jp: "どこ", reading: "どこ", romaji: "doko", en: "where?", pos: "question" },
  { jp: "いつ", reading: "いつ", romaji: "itsu", en: "when?", pos: "question" },
  { jp: "どう", reading: "どう", romaji: "dou", en: "how?", pos: "question" },
  { jp: "どうして", reading: "どうして", romaji: "doushite", en: "why?", pos: "question" },
  { jp: "なぜ", reading: "なぜ", romaji: "naze", en: "why?", pos: "question" },
  { jp: "いくら", reading: "いくら", romaji: "ikura", en: "how much?", pos: "question" },
  { jp: "いくつ", reading: "いくつ", romaji: "ikutsu", en: "how many / how old?", pos: "question" },
  { jp: "どんな", reading: "どんな", romaji: "donna", en: "what kind of?", pos: "question" },
  { jp: "どちら", reading: "どちら", romaji: "dochira", en: "which / where?", pos: "question" },
  { jp: "どっち", reading: "どっち", romaji: "docchi", en: "which?", pos: "question" },

  // Adverbs, conjunctions & time words
  { jp: "今", reading: "いま", romaji: "ima", en: "now / right now", pos: "noun" },
  { jp: "いま", reading: "いま", romaji: "ima", en: "now / right now", pos: "noun" },
  { jp: "今日", reading: "きょう", romaji: "kyou", en: "today", pos: "noun" },
  { jp: "きょう", reading: "きょう", romaji: "kyou", en: "today", pos: "noun" },
  { jp: "昨日", reading: "きのう", romaji: "kinou", en: "yesterday / last", pos: "noun" },
  { jp: "きのう", reading: "きのう", romaji: "kinou", en: "yesterday / last", pos: "noun" },
  { jp: "明日", reading: "あした", romaji: "ashita", en: "tomorrow", pos: "noun" },
  { jp: "あした", reading: "あした", romaji: "ashita", en: "tomorrow", pos: "noun" },
  { jp: "今朝", reading: "けさ", romaji: "kesa", en: "this morning", pos: "noun" },
  { jp: "けさ", reading: "けさ", romaji: "kesa", en: "this morning", pos: "noun" },
  { jp: "今週末", reading: "こんしゅうまつ", romaji: "konshuumatsu", en: "this weekend", pos: "noun" },
  { jp: "週末", reading: "しゅうまつ", romaji: "shuumatsu", en: "weekend", pos: "noun" },
  { jp: "今週", reading: "こんしゅう", romaji: "konshuu", en: "this week", pos: "noun" },
  { jp: "来週", reading: "らいしゅう", romaji: "raishuu", en: "next week", pos: "noun" },
  { jp: "先週", reading: "せんしゅう", romaji: "senshuu", en: "last week", pos: "noun" },
  { jp: "毎日", reading: "まいにち", romaji: "mainichi", en: "every day", pos: "noun" },
  { jp: "最近", reading: "さいきん", romaji: "saikin", en: "recently / lately", pos: "noun" },
  { jp: "これから", reading: "これから", romaji: "korekara", en: "from now on", pos: "adverb" },
  { jp: "まず", reading: "まず", romaji: "mazu", en: "first / first off", pos: "adverb" },
  { jp: "最初", reading: "さいしょ", romaji: "saisho", en: "first", pos: "noun" },
  { jp: "最後", reading: "さいご", romaji: "saigo", en: "finally / last", pos: "noun" },
  { jp: "すぐ", reading: "すぐ", romaji: "sugu", en: "soon / next / right away", pos: "adverb" },
  { jp: "もうすぐ", reading: "もうすぐ", romaji: "mou sugu", en: "soon", pos: "adverb" },
  { jp: "もう", reading: "もう", romaji: "mou", en: "already / more", pos: "adverb" },
  { jp: "まだ", reading: "まだ", romaji: "mada", en: "still / yet", pos: "adverb" },
  { jp: "いつも", reading: "いつも", romaji: "itsumo", en: "always", pos: "adverb" },
  { jp: "よく", reading: "よく", romaji: "yoku", en: "often / well", pos: "adverb" },
  { jp: "ちょっと", reading: "ちょっと", romaji: "chotto", en: "a little / bit", pos: "adverb" },
  { jp: "とても", reading: "とても", romaji: "totemo", en: "very", pos: "adverb" },
  { jp: "すごく", reading: "すごく", romaji: "sugoku", en: "super / really", pos: "adverb" },
  { jp: "めっちゃ", reading: "めっちゃ", romaji: "meccha", en: "super / really", pos: "adverb" },
  { jp: "いちばん", reading: "いちばん", romaji: "ichiban", en: "most / best", pos: "adverb" },
  { jp: "一番", reading: "いちばん", romaji: "ichiban", en: "most / best", pos: "adverb" },
  { jp: "もっと", reading: "もっと", romaji: "motto", en: "more / even", pos: "adverb" },
  { jp: "たくさん", reading: "たくさん", romaji: "takusan", en: "a lot / many / much", pos: "adverb" },
  { jp: "少し", reading: "すこし", romaji: "sukoshi", en: "a little / a bit", pos: "adverb" },
  { jp: "あまり", reading: "あまり", romaji: "amari", en: "not very", pos: "adverb" },
  { jp: "全然", reading: "ぜんぜん", romaji: "zenzen", en: "not at all", pos: "adverb" },
  { jp: "たぶん", reading: "たぶん", romaji: "tabun", en: "probably / maybe", pos: "adverb" },
  { jp: "もし", reading: "もし", romaji: "moshi", en: "if", pos: "adverb" },
  { jp: "ところで", reading: "ところで", romaji: "tokorode", en: "by the way", pos: "conjunction" },
  { jp: "それから", reading: "それから", romaji: "sorekara", en: "and then / after that", pos: "conjunction" },
  { jp: "そして", reading: "そして", romaji: "soshite", en: "and then", pos: "conjunction" },
  { jp: "しかし", reading: "しかし", romaji: "shikashi", en: "however", pos: "conjunction" },
  { jp: "それでは", reading: "それでは", romaji: "sore de wa", en: "well then", pos: "conjunction" },
  { jp: "では", reading: "では", romaji: "de wa", en: "well then", pos: "conjunction" },
  { jp: "じゃあ", reading: "じゃあ", romaji: "jaa", en: "well / then", pos: "conjunction" },
  { jp: "それとも", reading: "それとも", romaji: "soretomo", en: "or", pos: "conjunction" },
  { jp: "反対", reading: "はんたい", romaji: "hantai", en: "on the flip side / opposite", pos: "noun" },
  { jp: "一緒", reading: "いっしょ", romaji: "issho", en: "together", pos: "noun" },
  { jp: "一緒に", reading: "いっしょに", romaji: "issho ni", en: "together", pos: "adverb" },
  { jp: "いっしょに", reading: "いっしょに", romaji: "issho ni", en: "together", pos: "adverb" },
  { jp: "ゆっくり", reading: "ゆっくり", romaji: "yukkuri", en: "slowly / calmly", pos: "adverb" },
  { jp: "わざわざ", reading: "わざわざ", romaji: "wazawaza", en: "expressly / go out of one's way", pos: "adverb" },
  { jp: "うっかり", reading: "うっかり", romaji: "ukkari", en: "accidentally / carelessly", pos: "adverb" },
  { jp: "前もって", reading: "まえもって", romaji: "maemotte", en: "in advance", pos: "adverb" },
  { jp: "ペラペラ", reading: "ペラペラ", romaji: "perapera", en: "fluent", pos: "adverb" },
  { jp: "一生懸命", reading: "いっしょうけんめい", romaji: "isshoukenmei", en: "hard / with all one's effort", pos: "adverb" },
  { jp: "具体的に", reading: "ぐたいてきに", romaji: "gutaiteki ni", en: "specifically", pos: "adverb" },
  { jp: "ために", reading: "ために", romaji: "tame ni", en: "for / for the sake of", pos: "expression" },
  { jp: "ため", reading: "ため", romaji: "tame", en: "for / sake", pos: "noun" },

  // Core nouns, adjectives & verbs frequent in tutor turns
  { jp: "こと", reading: "こと", romaji: "koto", en: "thing / matter", pos: "noun" },
  { jp: "もの", reading: "もの", romaji: "mono", en: "thing / stuff", pos: "noun" },
  { jp: "物", reading: "もの", romaji: "mono", en: "thing", pos: "noun" },
  { jp: "ところ", reading: "ところ", romaji: "tokoro", en: "place / point", pos: "noun" },
  { jp: "場所", reading: "ばしょ", romaji: "basho", en: "place / spot", pos: "noun" },
  { jp: "時", reading: "とき", romaji: "toki", en: "when / time", pos: "noun" },
  { jp: "とき", reading: "とき", romaji: "toki", en: "when / time", pos: "noun" },
  { jp: "前", reading: "まえ", romaji: "mae", en: "before / in front", pos: "noun" },
  { jp: "後", reading: "あと", romaji: "ato", en: "after / later", pos: "noun" },
  { jp: "中", reading: "なか", romaji: "naka", en: "inside / among", pos: "noun" },
  { jp: "方", reading: "かた", romaji: "kata", en: "way of doing", pos: "noun" },
  { jp: "ほう", reading: "ほう", romaji: "hou", en: "side / way / rather", pos: "noun" },
  { jp: "気", reading: "き", romaji: "ki", en: "mind / care / spirit", pos: "noun" },
  { jp: "気をつけて", reading: "きをつけて", romaji: "ki o tsukete", en: "be careful / take care", pos: "expression" },
  { jp: "お気に入り", reading: "おきにいり", romaji: "okiniiri", en: "favorite", pos: "noun" },
  { jp: "気分", reading: "きぶん", romaji: "kibun", en: "mood / feeling", pos: "noun" },
  { jp: "調子", reading: "ちょうし", romaji: "choushi", en: "condition / how things go", pos: "noun" },
  { jp: "コトキ先生", reading: "コトキせんせい", romaji: "Kotoki-sensei", en: "Kotoki Sensei", pos: "noun" },
  { jp: "コトキ", reading: "コトキ", romaji: "Kotoki", en: "Kotoki", pos: "noun" },
  { jp: "先生", reading: "せんせい", romaji: "sensei", en: "teacher / Sensei", pos: "noun" },
  { jp: "上司", reading: "じょうし", romaji: "joushi", en: "manager / boss", pos: "noun" },
  { jp: "お名前", reading: "おなまえ", romaji: "onamae", en: "name", pos: "noun" },
  { jp: "会話", reading: "かいわ", romaji: "kaiwa", en: "conversation", pos: "noun" },
  { jp: "練習", reading: "れんしゅう", romaji: "renshuu", en: "practice", pos: "noun" },
  { jp: "宿題", reading: "しゅくだい", romaji: "shukudai", en: "homework", pos: "noun" },
  { jp: "勉強", reading: "べんきょう", romaji: "benkyou", en: "study / studies", pos: "noun" },
  { jp: "仕事", reading: "しごと", romaji: "shigoto", en: "work / job", pos: "noun" },
  { jp: "会社", reading: "かいしゃ", romaji: "kaisha", en: "company", pos: "noun" },
  { jp: "訪問", reading: "ほうもん", romaji: "houmon", en: "visit", pos: "noun" },
  { jp: "謙譲語", reading: "けんじょうご", romaji: "kenjougo", en: "humble language", pos: "noun" },
  { jp: "日本語", reading: "にほんご", romaji: "nihongo", en: "Japanese", pos: "noun" },
  { jp: "日本", reading: "にほん", romaji: "nihon", en: "Japan", pos: "noun" },
  { jp: "東京", reading: "とうきょう", romaji: "toukyou", en: "Tokyo", pos: "noun" },
  { jp: "京都", reading: "きょうと", romaji: "kyouto", en: "Kyoto", pos: "noun" },
  { jp: "町", reading: "まち", romaji: "machi", en: "town / neighborhood", pos: "noun" },
  { jp: "お店", reading: "おみせ", romaji: "omise", en: "shop / store", pos: "noun" },
  { jp: "店", reading: "みせ", romaji: "mise", en: "shop / store", pos: "noun" },
  { jp: "駅", reading: "えき", romaji: "eki", en: "station", pos: "noun" },
  { jp: "角", reading: "かど", romaji: "kado", en: "corner", pos: "noun" },
  { jp: "右", reading: "みぎ", romaji: "migi", en: "right", pos: "noun" },
  { jp: "左", reading: "ひだり", romaji: "hidari", en: "left", pos: "noun" },
  { jp: "道案内", reading: "みちあんない", romaji: "michi annai", en: "directions", pos: "noun" },
  { jp: "満員電車", reading: "まんいんでんしゃ", romaji: "man'in densha", en: "crowded train", pos: "noun" },
  { jp: "電車", reading: "でんしゃ", romaji: "densha", en: "train", pos: "noun" },
  { jp: "夜", reading: "よる", romaji: "yoru", en: "night", pos: "noun" },
  { jp: "朝", reading: "あさ", romaji: "asa", en: "morning", pos: "noun" },
  { jp: "季節", reading: "きせつ", romaji: "kisetsu", en: "season / seasons", pos: "noun" },
  { jp: "旅行", reading: "りょこう", romaji: "ryokou", en: "travel / trip", pos: "noun" },
  { jp: "天気", reading: "てんき", romaji: "tenki", en: "weather", pos: "noun" },
  { jp: "天気予報", reading: "てんきよほう", romaji: "tenki yohou", en: "weather forecast", pos: "noun" },
  { jp: "予定", reading: "よてい", romaji: "yotei", en: "plans / schedule", pos: "noun" },
  { jp: "映画", reading: "えいが", romaji: "eiga", en: "movie", pos: "noun" },
  { jp: "本", reading: "ほん", romaji: "hon", en: "book", pos: "noun" },
  { jp: "写真", reading: "しゃしん", romaji: "shashin", en: "photo", pos: "noun" },
  { jp: "楽器", reading: "がっき", romaji: "gakki", en: "musical instrument", pos: "noun" },
  { jp: "健康", reading: "けんこう", romaji: "kenkou", en: "health", pos: "noun" },
  { jp: "習慣", reading: "しゅうかん", romaji: "shuukan", en: "habit", pos: "noun" },
  { jp: "荷物", reading: "にもつ", romaji: "nimotsu", en: "package / luggage", pos: "noun" },
  { jp: "相手", reading: "あいて", romaji: "aite", en: "recipient / other person", pos: "noun" },
  { jp: "会議", reading: "かいぎ", romaji: "kaigi", en: "meeting", pos: "noun" },
  { jp: "予想", reading: "よそう", romaji: "yosou", en: "expectation", pos: "noun" },
  { jp: "結果", reading: "けっか", romaji: "kekka", en: "result / outcome", pos: "noun" },
  { jp: "子供", reading: "こども", romaji: "kodomo", en: "child / kid", pos: "noun" },
  { jp: "頃", reading: "ころ", romaji: "koro", en: "time / when", pos: "noun" },
  { jp: "親", reading: "おや", romaji: "oya", en: "parents", pos: "noun" },
  { jp: "思い出", reading: "おもいで", romaji: "omoide", en: "memory", pos: "noun" },
  { jp: "冷蔵庫", reading: "れいぞうこ", romaji: "reizouko", en: "fridge / refrigerator", pos: "noun" },
  { jp: "状態", reading: "じょうたい", romaji: "joutai", en: "state / condition", pos: "noun" },
  { jp: "お客さん", reading: "おきゃくさん", romaji: "okyakusan", en: "guest / customer", pos: "noun" },
  { jp: "徹夜", reading: "てつや", romaji: "tetsuya", en: "stay up all night", pos: "noun" },
  { jp: "必要", reading: "ひつよう", romaji: "hitsuyou", en: "need / necessary", pos: "noun" },
  { jp: "抹茶", reading: "まっちゃ", romaji: "matcha", en: "matcha", pos: "noun" },
  { jp: "漢字", reading: "かんじ", romaji: "kanji", en: "kanji", pos: "noun" },
  { jp: "使い方", reading: "つかいかた", romaji: "tsukaikata", en: "how to use", pos: "noun" },
  { jp: "仕方", reading: "しかた", romaji: "shikata", en: "way / method", pos: "noun" },
  { jp: "くれた", reading: "くれた", romaji: "kureta", en: "gave / did for me", pos: "verb" },
  { jp: "くれました", reading: "くれました", romaji: "kuremashita", en: "kindly did for me", pos: "verb" },
  { jp: "くれましたか", reading: "くれましたか", romaji: "kuremashita ka", en: "did someone do for you?", pos: "verb" },
  { jp: "くれます", reading: "くれます", romaji: "kuremasu", en: "kindly does for me", pos: "verb" },
  { jp: "もらいました", reading: "もらいました", romaji: "moraimashita", en: "received / had done", pos: "verb" },
  { jp: "もらえますか", reading: "もらえますか", romaji: "moraemasu ka", en: "could you?", pos: "verb" },
  { jp: "いただけませんか", reading: "いただけませんか", romaji: "itadakemasen ka", en: "could you please?", pos: "verb" },
  { jp: "見えます", reading: "みえます", romaji: "miemasu", en: "can see / look", pos: "verb" },
  { jp: "見えますか", reading: "みえますか", romaji: "miemasu ka", en: "do you see? / does it look?", pos: "verb" },
  { jp: "楽しい", reading: "たのしい", romaji: "tanoshii", en: "fun", pos: "i-adj" },
  { jp: "面白い", reading: "おもしろい", romaji: "omoshiroi", en: "interesting", pos: "i-adj" },
  { jp: "おいしい", reading: "おいしい", romaji: "oishii", en: "delicious", pos: "i-adj" },
  { jp: "難しい", reading: "むずかしい", romaji: "muzukashii", en: "difficult / tricky", pos: "i-adj" },
  { jp: "忙しい", reading: "いそがしい", romaji: "isogashii", en: "busy", pos: "i-adj" },
  { jp: "新しい", reading: "あたらしい", romaji: "atarashii", en: "new", pos: "i-adj" },
  { jp: "いい", reading: "いい", romaji: "ii", en: "good / best / fine", pos: "i-adj" },
  { jp: "よい", reading: "よい", romaji: "yoi", en: "good", pos: "i-adj" },
  { jp: "よかった", reading: "よかった", romaji: "yokatta", en: "glad / had done", pos: "i-adj" },
  { jp: "ない", reading: "ない", romaji: "nai", en: "not / no", pos: "i-adj" },
  { jp: "なさそう", reading: "なさそう", romaji: "nasasou", en: "look lacking / down", pos: "na-adj" },
  { jp: "素敵", reading: "すてき", romaji: "suteki", en: "lovely / nice", pos: "na-adj" },
  { jp: "すてき", reading: "すてき", romaji: "suteki", en: "lovely / nice", pos: "na-adj" },
  { jp: "大変", reading: "たいへん", romaji: "taihen", en: "rough / hard / tough", pos: "na-adj" },
  { jp: "元気", reading: "げんき", romaji: "genki", en: "energetic / well", pos: "na-adj" },
  { jp: "自然", reading: "しぜん", romaji: "shizen", en: "natural", pos: "na-adj" },
  { jp: "丁寧", reading: "ていねい", romaji: "teinei", en: "polite", pos: "na-adj" },
  { jp: "嫌", reading: "いや", romaji: "iya", en: "unpleasant / disliked", pos: "na-adj" },
  { jp: "上手", reading: "じょうず", romaji: "jouzu", en: "good at / skilled", pos: "na-adj" },
  { jp: "使いやすい", reading: "つかいやすい", romaji: "tsukaiyasui", en: "easy to use", pos: "i-adj" },
  { jp: "使いにくい", reading: "つかいにくい", romaji: "tsukainikui", en: "hard to use", pos: "i-adj" },
  { jp: "ステップごと", reading: "ステップごと", romaji: "suteppu goto", en: "step-by-step", pos: "noun" },
  { jp: "ステップ", reading: "ステップ", romaji: "suteppu", en: "step", pos: "noun" },
];

// Curated Katakana-to-English cognates where direct phonetic matching isn't trivial
const KATAKANA_COGNATES = {
  アルバイト: ["part-time", "job", "work"],
  バイト: ["part-time", "job"],
  スーパー: ["supermarket", "grocery"],
  ノート: ["notebook", "notes"],
  スマホ: ["smartphone", "phone"],
  パソコン: ["laptop", "computer", "pc"],
  コンビニ: ["convenience", "store"],
  パン: ["bread", "bakery"],
  ケーキ: ["cake"],
  コーヒー: ["coffee"],
  カフェ: ["cafe", "coffee"],
  クラス: ["class"],
  クイズ: ["quiz"],
  ステップ: ["step", "step-by-step"],
  アプリ: ["app"],
  テスト: ["test"],
  ドラマ: ["drama", "dramas"],
  アニメ: ["anime"],
  ニュース: ["news"],
  メール: ["email", "mail"],
  スポーツ: ["sports", "sport"],
  バス: ["bus"],
  タクシー: ["taxi"],
  ホテル: ["hotel"],
  レストラン: ["restaurant"],
  テーブル: ["table"],
  テレビ: ["tv", "television"],
  カメラ: ["camera"],
  ペン: ["pen"],
  プレゼント: ["gift", "present"],
  アドバイス: ["advice"],
  イベント: ["event"],
  パーティー: ["party"],
  プロジェクト: ["project"],
  クライアント: ["client", "clients"],
  イメージ: ["image"],
  エアコン: ["air", "ac"],
  カード: ["card"],
  サイズ: ["size"],
  メニュー: ["menu"],
  サラダ: ["salad"],
  ビール: ["beer"],
  ジュース: ["juice"],
  サンドイッチ: ["sandwich"],
  アイスクリーム: ["ice", "cream"],
  メッセージ: ["message"],
  スケジュール: ["schedule"],
  チケット: ["ticket"],
  レッスン: ["lesson"],
};

const EN_STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "am",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "to",
  "of",
  "in",
  "on",
  "at",
  "for",
  "with",
  "by",
  "from",
  "it",
  "its",
  "this",
  "that",
  "these",
  "those",
  "do",
  "does",
  "did",
  "will",
  "would",
  "can",
  "could",
  "have",
  "has",
  "had",
  "and",
  "or",
  "but",
  "so",
  "as",
  "if",
  "there",
  "here",
  "you",
  "your",
  "i",
  "me",
  "my",
  "we",
  "our",
  "they",
  "their",
  "he",
  "she",
  "him",
  "her",
  "not",
  "no",
  "yes",
  "very",
  "just",
  "about",
  "into",
  "out",
  "up",
  "any",
  "some",
  "ever",
]);

const FALLBACK_SKIP_WORDS = new Set([
  "through",
  "around",
  "across",
  "during",
  "between",
  "along",
  "toward",
  "towards",
  "into",
  "onto",
  "upon",
  "over",
  "under",
  "like",
  "such",
  "actually",
  "well",
  "then",
  "also",
  "too",
  "even",
]);

const JP_NUMERAL_SYNONYMS = {
  一: ["1", "one", "1st", "first"],
  二: ["2", "two", "2nd", "second"],
  三: ["3", "three", "3rd", "third"],
  四: ["4", "four"],
  五: ["5", "five"],
  六: ["6", "six"],
  七: ["7", "seven"],
  八: ["8", "eight"],
  九: ["9", "nine"],
  十: ["10", "ten"],
  十一: ["11", "eleven"],
  十二: ["12", "twelve"],
  半: ["30", "half"],
  時: ["o'clock", "am", "pm", ":00", ":30"],
  分: ["min", "minute", "minutes"],
  円: ["yen"],
  歳: ["years", "old"],
  冊: ["notebook", "notebooks", "book", "books"],
};

const SEMANTIC_SYNONYMS = {
  私: ["i", "me", "my", "mine"],
  わたし: ["i", "me", "my"],
  僕: ["i", "me", "my"],
  あなた: ["you", "your"],
  今: ["now", "right", "these", "days", "currently"],
  いま: ["now", "right", "these", "days"],
  毎日: ["every", "day", "daily", "these", "days"],
  昨日: ["yesterday", "last"],
  きのう: ["yesterday", "last"],
  今日: ["today", "this"],
  きょう: ["today", "this"],
  明日: ["tomorrow"],
  あした: ["tomorrow"],
  最近: ["recently", "lately", "these", "days"],
  元気: ["well", "fine", "healthy", "energetic", "tired", "down"],
  なさそう: ["look", "looks", "down", "tired", "seem"],
  大変: ["rough", "tough", "hard", "sounds"],
  おつかれさま: ["nice", "work", "good", "job", "hey"],
  おつかれさまでした: ["great", "job", "nice", "work"],
  すてき: ["lovely", "nice", "wonderful", "great"],
  素敵: ["lovely", "nice", "wonderful", "great"],
  お気に入り: ["favorite"],
  いい: ["good", "nice", "fine", "best", "better", "great"],
  よい: ["good", "great", "nice", "well"],
  よかった: ["glad", "good", "wish", "had"],
  いちばん: ["best", "most", "first", "favorite"],
  一番: ["best", "most", "first", "favorite"],
  たくさん: ["lot", "lots", "many", "much", "plenty"],
  少し: ["little", "bit", "slightly"],
  ちょっと: ["little", "bit", "pretty", "moment"],
  とても: ["very", "really"],
  すごく: ["really", "super", "very"],
  めっちゃ: ["super", "really", "very"],
  もう: ["already", "more", "now", "soon"],
  まだ: ["still", "yet"],
  よく: ["often", "well"],
  もし: ["if"],
  誰か: ["someone", "anyone"],
  何か: ["something", "anything"],
  どこか: ["somewhere", "anywhere"],
  どこも: ["nowhere", "anywhere"],
  どう: ["how", "what"],
  どちら: ["which", "where"],
  どんな: ["what", "kind", "like"],
  何: ["what"],
  なに: ["what"],
  なん: ["what"],
  いつ: ["when"],
  どこ: ["where"],
  誰: ["who"],
  だれ: ["who"],
  どうして: ["why"],
  なぜ: ["why"],
  いくら: ["much"],
  ため: ["for", "order", "sake"],
  ために: ["for", "to"],
  ほう: ["better", "more", "rather", "easier"],
  より: ["than"],
  と: ["and", "with", "when", "if"],
  や: ["and", "or"],
  も: ["also", "too", "both"],
  で: ["at", "in", "on", "by", "with", "using"],
  に: ["at", "in", "on", "to", "for", "by"],
  へ: ["to", "toward"],
  から: ["from", "because", "since"],
  まで: ["until", "till", "to"],
  までに: ["by"],
  ので: ["because", "since"],
  のに: ["even", "though", "although", "despite"],
  けど: ["but", "though", "although"],
  なら: ["if"],
  ながら: ["while"],
  友達: ["friend", "friends"],
  友だち: ["friend", "friends"],
  手伝: ["help", "helping"],
  手伝って: ["help", "helping"],
  褒め: ["praised", "praise"],
  踏ま: ["stepped", "step"],
  届い: ["arrived", "arrive"],
  届き: ["arrive", "arrived"],
  覚え: ["memorize", "remember"],
  忘れ: ["forget", "forgot", "forgotten"],
  困っ: ["troubled", "inconvenienced", "trouble"],
  曲がる: ["turn", "turning"],
  出て: ["exit", "leave", "leaving", "out"],
  見える: ["see"],
  見えます: ["see"],
  見え: ["see"],
  見: ["see", "watch", "look", "watched"],
  見て: ["look", "looking", "see", "watch"],
  見た: ["watched", "saw", "watch", "see"],
  言: ["say", "saying", "tell"],
  言って: ["say", "saying"],
  言い: ["say"],
  教え: ["teach", "tell", "telling"],
  教えて: ["tell", "teach"],
  行: ["go", "going", "went"],
  行き: ["go", "going"],
  行く: ["go", "going"],
  行った: ["visited", "went"],
  来: ["come", "coming", "came"],
  来る: ["come", "arrive"],
  来ます: ["come", "will"],
  食べ: ["eat", "eating", "ate"],
  飲: ["drink", "drinking"],
  読: ["read", "reading"],
  書: ["write", "writing"],
  買: ["buy", "buying", "bought"],
  買った: ["bought"],
  撮った: ["took"],
  作: ["make", "cook", "made"],
  使: ["use", "using"],
  使い: ["use", "using"],
  住んで: ["live", "living"],
  働いて: ["work", "working"],
  会い: ["meet"],
  会: ["meet"],
  思い: ["think"],
  思っ: ["think", "thinking"],
  思う: ["think"],
  終わ: ["finish", "finished"],
  終わり: ["finish", "finished"],
  休: ["rest", "break", "vacation"],
  休み: ["vacation", "break", "rest"],
  寝: ["sleep"],
  起: ["wake"],
  話: ["speak", "spoke", "talk"],
  話せ: ["speak", "spoke", "able"],
  でき: ["can", "do", "able"],
  できる: ["can", "able"],
  できます: ["can"],
  気をつけて: ["careful", "care"],
  気をつけ: ["careful"],
  お気に入り: ["favorite"],
  満員電車: ["crowded", "train"],
  お客さん: ["guest", "guests", "customer"],
  徹夜: ["all", "night", "stay"],
  必要: ["need", "necessary"],
};

const PAST_TENSE_EN_WORDS = new Set([
  "did",
  "was",
  "were",
  "had",
  "went",
  "came",
  "saw",
  "watched",
  "ate",
  "drank",
  "read",
  "wrote",
  "bought",
  "met",
  "made",
  "took",
  "gave",
  "got",
  "heard",
  "spoke",
  "said",
  "told",
  "left",
  "forgot",
  "sent",
  "found",
  "felt",
  "kept",
  "slept",
  "ran",
]);

const NEGATION_EN_WORDS = new Set([
  "not",
  "no",
  "never",
  "without",
  "don't",
  "doesn't",
  "didn't",
  "isn't",
  "aren't",
  "wasn't",
  "weren't",
  "haven't",
  "hasn't",
  "hadn't",
  "won't",
  "wouldn't",
  "can't",
  "cannot",
  "couldn't",
  "shouldn't",
  "nowhere",
  "nothing",
  "none",
]);

const QUESTION_EN_WORDS = new Set([
  "what",
  "where",
  "when",
  "who",
  "whom",
  "whose",
  "which",
  "why",
  "how",
]);

let cachedDictionary = null;
let autoMsgCounter = 0;
const boundRoots = new WeakMap();

function escapeCssSelectorValue(val) {
  const str = String(val ?? "");
  if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
    return CSS.escape(str);
  }
  return str.replace(/([^\w-])/g, "\\$1");
}

function katakanaToHiragana(str) {
  return String(str || "").replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function isKanaOnly(str) {
  return /^[\u3040-\u309F\u30A0-\u30FFー]+$/.test(String(str || ""));
}

function hasKanji(str) {
  return /[\u4E00-\u9FFF々ヶヵ〇]/.test(String(str || ""));
}

function isParticlePos(pos) {
  const p = String(pos || "").trim().toLowerCase();
  return p === "particle" || /\bparticle\b/.test(p);
}

function kanaToRomaji(input, { isParticle = false } = {}) {
  const raw = String(input || "").trim();
  if (!raw) return "";

  if (isParticle) {
    if (raw === "は") return "wa";
    if (raw === "を") return "o";
    if (raw === "へ") return "e";
  }

  const hira = katakanaToHiragana(raw);
  let out = "";
  let i = 0;

  while (i < hira.length) {
    const ch = hira[i];

    if (ch === "ー") {
      const m = /[aeiou]$/.exec(out);
      if (m) out += m[0];
      i += 1;
      continue;
    }

    if (ch === "っ") {
      const nextTwo = hira.slice(i + 1, i + 3);
      const nextOne = hira[i + 1] || "";
      const nextRom = DIGRAPH_ROMAJI[nextTwo] || MONOGRAPH_ROMAJI[nextOne] || "";
      if (nextRom) {
        if (nextRom.startsWith("ch")) {
          out += "t";
        } else if (/^[bcdfghjklmnpqrstvwxyz]/.test(nextRom)) {
          out += nextRom[0];
        }
      }
      i += 1;
      continue;
    }

    if (i + 1 < hira.length) {
      const pair = hira.slice(i, i + 2);
      if (DIGRAPH_ROMAJI[pair]) {
        out += DIGRAPH_ROMAJI[pair];
        i += 2;
        continue;
      }
    }

    if (MONOGRAPH_ROMAJI[ch]) {
      out += MONOGRAPH_ROMAJI[ch];
      i += 1;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

function getCharScript(ch) {
  if (!ch) return "other";
  if (/\s/.test(ch)) return "space";
  if (PUNCTUATION_CHARS.has(ch)) return "punct";
  if (/[\u4E00-\u9FFF々ヶヵ〇]/.test(ch)) return "kanji";
  if (/[\u30A0-\u30FFー]/.test(ch)) return "katakana";
  if (/[\u3040-\u309F]/.test(ch)) return "hiragana";
  if (/[0-9０-９]/.test(ch)) return "digit";
  if (/[A-Za-z]/.test(ch)) return "latin";
  return "other";
}

function getDictionary() {
  if (cachedDictionary) return cachedDictionary;

  const dict = new Map();
  let maxKeyLen = 1;

  const setEntry = (rawKey, entry, { overwrite = false } = {}) => {
    const key = stripFurigana(rawKey || "").trim();
    if (!key) return;
    if (!overwrite && dict.has(key)) return;

    const pos = String(entry.pos || "word").trim();
    const reading = String(entry.reading || "").trim();
    const romaji =
      String(entry.romaji || "").trim() ||
      (reading ? kanaToRomaji(reading, { isParticle: isParticlePos(pos) }) : "") ||
      (isKanaOnly(key) ? kanaToRomaji(key, { isParticle: isParticlePos(pos) }) : "");

    dict.set(key, {
      jp: key,
      reading: reading || (!hasKanji(key) ? key : ""),
      romaji,
      en: String(entry.en || "").trim(),
      pos,
    });
    if (key.length > maxKeyLen) {
      maxKeyLen = key.length;
    }
  };

  // 1) Core built-in entries
  for (const item of CORE_BUILTIN_ENTRIES) {
    setEntry(item.jp, item, { overwrite: true });
    if (item.reading && item.reading.length >= 2 && item.reading !== item.jp) {
      setEntry(item.reading, { ...item, jp: item.reading }, { overwrite: false });
    }
  }

  // 2) Graded readings tokens (all 12 stories)
  for (const story of Array.isArray(GRADED_READINGS) ? GRADED_READINGS : []) {
    for (const sentence of story?.sentences || []) {
      for (const tok of sentence?.tokens || []) {
        if (!tok || tok.pos === "punct" || !tok.jp) continue;
        setEntry(tok.jp, tok, { overwrite: false });
        const cleanReading = String(tok.reading || "").trim();
        if (cleanReading.length >= 2 && cleanReading !== tok.jp) {
          setEntry(
            cleanReading,
            { ...tok, jp: cleanReading, reading: cleanReading },
            { overwrite: false }
          );
        }
      }
    }
  }

  // 3) Conjugator words + conjugated forms + common polite/te extensions
  for (const word of Array.isArray(CONJUGATION_WORDS) ? CONJUGATION_WORDS : []) {
    const pos =
      word.category === "i-adj"
        ? "i-adj"
        : word.category === "na-adj"
        ? "na-adj"
        : "verb";

    setEntry(
      word.dict,
      { reading: word.reading, romaji: word.romaji, en: word.en, pos },
      { overwrite: false }
    );
    if (word.reading && word.reading.length >= 2 && word.reading !== word.dict) {
      setEntry(
        word.reading,
        { reading: word.reading, romaji: word.romaji, en: word.en, pos },
        { overwrite: false }
      );
    }

    for (const formMeta of CONJUGATION_FORMS) {
      const conj = conjugate(word, formMeta.key);
      if (!conj) continue;
      const entry = {
        reading: conj.reading,
        romaji: conj.romaji,
        en: word.en,
        pos,
      };
      setEntry(conj.jp, entry, { overwrite: false });
      if (conj.reading && conj.reading.length >= 2 && conj.reading !== conj.jp) {
        setEntry(conj.reading, entry, { overwrite: false });
      }

      if (pos === "verb" && formMeta.key === "polite_pres" && conj.jp.endsWith("ます")) {
        const stemJp = conj.jp.slice(0, -2);
        const stemRd = conj.reading.slice(0, -2);
        const stemRom = conj.romaji.endsWith("masu")
          ? conj.romaji.slice(0, -4)
          : conj.romaji;

        const extras = [
          ["ませんでした", "masen deshita"],
          ["ましょう", "mashou"],
          ["ましょうか", "mashou ka"],
          ["ませんか", "masen ka"],
          ["たいです", "tai desu"],
          ["たい", "tai"],
        ];
        for (const [suf, romSuf] of extras) {
          const ex = {
            reading: `${stemRd}${suf}`,
            romaji: `${stemRom}${romSuf}`,
            en: word.en,
            pos,
          };
          setEntry(`${stemJp}${suf}`, ex, { overwrite: false });
          if (stemRd !== stemJp) {
            setEntry(`${stemRd}${suf}`, ex, { overwrite: false });
          }
        }
      }

      if (pos === "verb" && formMeta.key === "te") {
        const teExtras = [
          ["います", " imasu"],
          ["いますか", " imasu ka"],
          ["いる", " iru"],
          ["いました", " imashita"],
          ["いません", " imasen"],
          ["ください", " kudasai"],
          ["みます", " mimasu"],
          ["みました", " mimashita"],
          ["みたい", " mitai"],
          ["おきます", " okimasu"],
          ["しまいます", " shimaimasu"],
          ["しまいました", " shimaimashita"],
          ["しまった", " shimatta"],
          ["くれます", " kuremasu"],
          ["くれました", " kuremashita"],
        ];
        for (const [suf, romSuf] of teExtras) {
          const teEx = {
            reading: `${conj.reading}${suf}`,
            romaji: `${conj.romaji}${romSuf}`,
            en: word.en,
            pos,
          };
          setEntry(`${conj.jp}${suf}`, teEx, { overwrite: false });
          if (conj.reading !== conj.jp) {
            setEntry(`${conj.reading}${suf}`, teEx, { overwrite: false });
          }
        }
      }
    }
  }

  // 4) Curriculum Track 1 & Track 2 vocab + grammar short patterns
  for (const lesson of [
    ...(Array.isArray(TRACK1_LESSONS) ? TRACK1_LESSONS : []),
    ...(Array.isArray(TRACK2_LESSONS) ? TRACK2_LESSONS : []),
  ]) {
    for (const v of lesson?.vocab || []) {
      if (!v || !v.jp) continue;
      const cleanJp = stripFurigana(v.jp).trim();
      setEntry(
        cleanJp,
        {
          reading: v.reading,
          romaji: v.romaji,
          en: v.en,
          pos: v.pos || "word",
        },
        { overwrite: false }
      );
      if (v.reading && v.reading.length >= 2 && v.reading !== cleanJp) {
        setEntry(
          v.reading,
          {
            reading: v.reading,
            romaji: v.romaji,
            en: v.en,
            pos: v.pos || "word",
          },
          { overwrite: false }
        );
      }
    }
  }

  // 5) Natural phrase packs (short single-clause expressions only)
  for (const pack of Array.isArray(NATURAL_PHRASE_PACKS) ? NATURAL_PHRASE_PACKS : []) {
    for (const p of pack?.phrases || []) {
      if (!p?.naturalJp) continue;
      const clean = stripFurigana(p.naturalJp)
        .replace(/[。！？!?]+$/g, "")
        .trim();
      if (
        clean &&
        clean.length <= 10 &&
        !/[。、！？!?／/\s「」]/.test(clean)
      ) {
        setEntry(
          clean,
          {
            reading: !hasKanji(clean) ? clean : "",
            romaji: String(p.naturalRomaji || "")
              .replace(/[.!?]+$/g, "")
              .trim(),
            en: p.en || "",
            pos: "expression",
          },
          { overwrite: false }
        );
      }
    }
  }

  cachedDictionary = { dict, maxKeyLen };
  return cachedDictionary;
}

// ---------- Helpers for Tier 1 & Tier 2 ----------

function buildRomajiTokensFromSegments(normSegments, rawRomaji = "") {
  const full = String(rawRomaji || "").trim();
  if (full) {
    // Attempt sequential substring matching inside rawRomaji so exact punctuation/spacing is kept
    const tokens = [];
    let cursor = 0;
    let allMatched = true;

    for (const seg of normSegments) {
      const target = String(seg.romaji || "").trim();
      if (!target) continue;

      const lowerFull = full.toLowerCase();
      const lowerTarget = target.toLowerCase();
      let idx = lowerFull.indexOf(lowerTarget, cursor);

      // Try stripping trailing punctuation if segment omitted or included it
      let matchedLen = target.length;
      if (idx === -1) {
        const bareTarget = lowerTarget.replace(/[.!?,;:'"()]+$/g, "").trim();
        if (bareTarget) {
          idx = lowerFull.indexOf(bareTarget, cursor);
          if (idx !== -1) {
            matchedLen = bareTarget.length;
          }
        }
      }

      if (idx === -1) {
        allMatched = false;
        break;
      }

      if (idx > cursor) {
        tokens.push({ text: full.slice(cursor, idx), seg: null });
      }
      let endIdx = idx + matchedLen;
      while (endIdx < full.length && /[.,!?;:'")\]}]/.test(full[endIdx])) {
        endIdx += 1;
      }
      tokens.push({ text: full.slice(idx, endIdx), seg: seg.id });
      cursor = endIdx;
    }

    if (allMatched) {
      if (cursor < full.length) {
        tokens.push({ text: full.slice(cursor), seg: null });
      }
      if (tokens.length > 0) return tokens;
    }
  }

  // Fallback: build directly from segment romaji joined with spaces
  const out = [];
  for (const seg of normSegments) {
    const r = String(seg.romaji || "").trim();
    if (!r) continue;
    const isClosingPunctOnly = /^[.,!?;:'")\]}]+$/.test(r);
    if (out.length > 0 && !isClosingPunctOnly) {
      const prev = out[out.length - 1].text;
      if (!/[\s"'(\[]$/.test(prev)) {
        out.push({ text: " ", seg: null });
      }
    }
    out.push({ text: r, seg: seg.id });
  }
  return out;
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function cleanGlossVariants(gloss) {
  const raw = String(gloss || "").trim();
  if (!raw) return [];
  const noParens = raw.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  const parts = noParens
    .split(/[;/,]/)
    .map((p) => p.trim())
    .filter(Boolean);
  const all = [raw, noParens, ...parts].filter(Boolean);
  return [...new Set(all)].sort((a, b) => b.length - a.length);
}

function alignEnFromExplicitSegments(normSegments, rawEn = "") {
  const en = String(rawEn || "");
  if (!en.trim()) {
    const out = [];
    for (const seg of normSegments) {
      const g = String(seg.en || "").trim();
      if (!g) continue;
      if (out.length > 0) out.push({ text: " ", seg: null });
      out.push({ text: g, seg: seg.id });
    }
    return out;
  }

  const charOwner = new Array(en.length).fill(null);
  const claimedSegs = new Set();

  const isRangeFree = (start, end) => {
    for (let i = start; i < end; i += 1) {
      if (charOwner[i] !== null) return false;
    }
    return true;
  };

  const claimRange = (start, end, segId) => {
    for (let i = start; i < end; i += 1) {
      charOwner[i] = segId;
    }
    claimedSegs.add(segId);
  };

  const totalSegs = Math.max(1, normSegments.length);

  // Pass 1: longest phrase matches first, breaking ties by closest relative sentence position
  const candidates = [];
  normSegments.forEach((seg, idx) => {
    const variants = cleanGlossVariants(seg.en);
    for (const v of variants) {
      if (!v) continue;
      candidates.push({ segId: seg.id, idx, phrase: v });
    }
  });
  candidates.sort((a, b) => b.phrase.length - a.phrase.length || a.idx - b.idx);

  for (const cand of candidates) {
    if (claimedSegs.has(cand.segId)) continue;
    const esc = escapeRegExp(cand.phrase);
    const startsWord = /^[A-Za-z0-9]/.test(cand.phrase);
    const endsWord = /[A-Za-z0-9]$/.test(cand.phrase);
    const regex = new RegExp(
      `${startsWord ? "\\b" : ""}${esc}${endsWord ? "\\b" : ""}`,
      "gi"
    );

    const expectedPos = (cand.idx / totalSegs) * en.length;
    let bestMatch = null;
    let bestDist = Infinity;
    let m;
    while ((m = regex.exec(en)) !== null) {
      const start = m.index;
      const end = start + m[0].length;
      if (!isRangeFree(start, end)) continue;
      const dist = Math.abs(start - expectedPos);
      if (dist < bestDist) {
        bestDist = dist;
        bestMatch = { start, end };
      }
      if (m[0].length === 0) regex.lastIndex += 1;
    }

    if (bestMatch) {
      claimRange(bestMatch.start, bestMatch.end, cand.segId);
    }
  }

  // Pass 2: individual content words for any still-unmatched segment
  normSegments.forEach((seg, idx) => {
    if (claimedSegs.has(seg.id)) return;
    const words = String(seg.en || "")
      .replace(/\([^)]*\)/g, " ")
      .split(/[\s/;,]+/)
      .map((w) => w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ""))
      .filter((w) => w.length >= 2 && !EN_STOP_WORDS.has(w.toLowerCase()));

    const expectedPos = (idx / totalSegs) * en.length;
    for (const w of words) {
      const regex = new RegExp(`\\b${escapeRegExp(w)}\\b`, "gi");
      let bestMatch = null;
      let bestDist = Infinity;
      let m;
      while ((m = regex.exec(en)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        if (!isRangeFree(start, end)) continue;
        const dist = Math.abs(start - expectedPos);
        if (dist < bestDist) {
          bestDist = dist;
          bestMatch = { start, end };
        }
      }
      if (bestMatch) {
        claimRange(bestMatch.start, bestMatch.end, seg.id);
        break;
      }
    }
  });

  // Build enTokens preserving exact English string order
  const out = [];
  let runStart = 0;
  let currentOwner = charOwner[0];
  for (let i = 1; i <= en.length; i += 1) {
    const nextOwner = i < en.length ? charOwner[i] : Symbol("end");
    if (nextOwner !== currentOwner) {
      out.push({
        text: en.slice(runStart, i),
        seg: currentOwner,
      });
      runStart = i;
      currentOwner = nextOwner;
    }
  }
  return out;
}

function reapplyIncomingFurigana(incomingJp, segs) {
  if (!incomingJp || !incomingJp.includes("[")) return segs;
  if (segs.some((s) => s.jp.includes("["))) return segs;

  const incomingUnits = parseRawUnits(incomingJp);
  const incomingStripped = incomingUnits.map((u) => u.surface).join("");
  const segStripped = segs.map((s) => stripFurigana(s.jp)).join("");
  if (incomingStripped.trim() !== segStripped.trim()) return segs;

  const startOffset = incomingStripped.indexOf(segStripped.trim());
  if (startOffset === -1) return segs;

  let cursor = startOffset;
  return segs.map((s) => {
    const plain = stripFurigana(s.jp);
    const end = cursor + plain.length;
    const rawSlice = rebuildRawSlice(incomingUnits, cursor, end);
    cursor = end;
    return rawSlice ? { ...s, jp: rawSlice } : s;
  });
}

// ---------- Tier 3: Sentence Splitting ----------

function splitJpSentences(jpStr) {
  const text = String(jpStr || "");
  if (!text) return [];

  const sentences = [];
  let quoteDepth = 0;
  let parenDepth = 0;
  let start = 0;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "「" || ch === "『") {
      quoteDepth += 1;
    } else if ((ch === "」" || ch === "』") && quoteDepth > 0) {
      quoteDepth -= 1;
    } else if (ch === "（" || ch === "(") {
      parenDepth += 1;
    } else if ((ch === "）" || ch === ")") && parenDepth > 0) {
      parenDepth -= 1;
    }

    if (
      quoteDepth === 0 &&
      parenDepth === 0 &&
      (ch === "。" || ch === "！" || ch === "？" || ch === "!" || ch === "?")
    ) {
      let end = i + 1;
      while (
        end < text.length &&
        /[。！？!?」』）)"'…]/.test(text[end])
      ) {
        end += 1;
      }
      let wsEnd = end;
      while (wsEnd < text.length && /\s/.test(text[wsEnd])) {
        wsEnd += 1;
      }
      sentences.push({
        text: text.slice(start, end),
        sepAfter: text.slice(end, wsEnd),
      });
      start = wsEnd;
      i = wsEnd - 1;
    }
  }

  if (start < text.length) {
    sentences.push({ text: text.slice(start), sepAfter: "" });
  }
  return sentences.filter((s) => s.text.length > 0);
}

function splitLatinSentences(str) {
  const text = String(str || "");
  if (!text.trim()) return [];

  const sentences = [];
  let parenDepth = 0;
  let inDoubleQuote = false;
  let start = 0;

  const isAbbrevBeforeDot = (idx) => {
    const prefix = text.slice(Math.max(0, idx - 5), idx + 1);
    return /\b(?:Mr|Ms|Dr|St|vs|etc|e\.g|i\.e|a\.m|p\.m|U\.S)\.$/.test(prefix);
  };

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "(") parenDepth += 1;
    else if (ch === ")" && parenDepth > 0) parenDepth -= 1;
    else if (ch === '"') inDoubleQuote = !inDoubleQuote;

    if (parenDepth === 0 && !inDoubleQuote && (ch === "." || ch === "!" || ch === "?")) {
      // Ignore decimal numbers like 1.0 or 0.7
      if (ch === "." && /\d/.test(text[i - 1] || "") && /\d/.test(text[i + 1] || "")) {
        continue;
      }
      if (ch === "." && isAbbrevBeforeDot(i)) {
        continue;
      }

      let end = i + 1;
      while (end < text.length && /[.!?"')\]…]/.test(text[end])) {
        end += 1;
      }

      // Check ellipsis followed by lowercase continuation (e.g. "isoidete... sumimasen!")
      const punctSlice = text.slice(i, end);
      let wsEnd = end;
      while (wsEnd < text.length && /\s/.test(text[wsEnd])) {
        wsEnd += 1;
      }
      if (
        punctSlice.includes("..") &&
        wsEnd < text.length &&
        /^[a-z]/.test(text[wsEnd])
      ) {
        i = end - 1;
        continue;
      }

      // Only treat as boundary if at end of string or followed by whitespace/end
      if (wsEnd === text.length || wsEnd > end) {
        sentences.push({
          text: text.slice(start, end),
          sepAfter: text.slice(end, wsEnd),
        });
        start = wsEnd;
        i = wsEnd - 1;
      }
    }
  }

  if (start < text.length) {
    sentences.push({ text: text.slice(start), sepAfter: "" });
  }
  return sentences.filter((s) => s.text.length > 0);
}

// ---------- Tier 3: Furigana Unit Parsing & JP Segmentation ----------

function parseRawUnits(rawJp) {
  const str = String(rawJp || "");
  const units = [];
  const regex = new RegExp(FURIGANA_PATTERN.source, "g");
  let lastIdx = 0;
  let strippedPos = 0;
  let match;

  const pushPlainChars = (chunk) => {
    for (const ch of chunk) {
      units.push({
        raw: ch,
        surface: ch,
        reading: null,
        isFurigana: false,
        start: strippedPos,
        end: strippedPos + ch.length,
      });
      strippedPos += ch.length;
    }
  };

  while ((match = regex.exec(str)) !== null) {
    if (match.index > lastIdx) {
      pushPlainChars(str.slice(lastIdx, match.index));
    }
    const base = match[1];
    const reading = match[2];
    units.push({
      raw: match[0],
      surface: base,
      reading,
      isFurigana: true,
      start: strippedPos,
      end: strippedPos + base.length,
    });
    strippedPos += base.length;
    lastIdx = match.index + match[0].length;
  }

  if (lastIdx < str.length) {
    pushPlainChars(str.slice(lastIdx));
  }

  return units;
}

function rebuildRawSlice(units, startPos, endPos) {
  let out = "";
  for (const u of units) {
    if (u.end <= startPos) continue;
    if (u.start >= endPos) break;
    if (u.start >= startPos && u.end <= endPos) {
      out += u.raw;
    } else {
      const localStart = Math.max(0, startPos - u.start);
      const localEnd = Math.min(u.surface.length, endPos - u.start);
      out += u.surface.slice(localStart, localEnd);
    }
  }
  return out;
}

function extractUnitReading(units, startPos, endPos, dictEntry) {
  const sliceUnits = units.filter((u) => u.end > startPos && u.start < endPos);
  if (sliceUnits.length === 0) return "";

  const hasAnyFurigana = sliceUnits.some((u) => u.isFurigana);
  if (hasAnyFurigana) {
    let reading = "";
    let allResolved = true;
    for (const u of sliceUnits) {
      if (u.isFurigana) {
        reading += u.reading;
      } else if (!hasKanji(u.surface)) {
        reading += u.surface;
      } else {
        allResolved = false;
      }
    }
    if (allResolved && reading) return reading;
  }

  if (dictEntry?.reading) return dictEntry.reading;
  const plain = sliceUnits.map((u) => u.surface).join("");
  if (!hasKanji(plain)) return plain;
  return "";
}

function segmentJpSentence(rawJp, { dict, maxKeyLen }) {
  const units = parseRawUnits(rawJp);
  const stripped = units.map((u) => u.surface).join("");
  const n = stripped.length;
  if (n === 0) return [];

  const unitStartSet = new Set(units.map((u) => u.start));
  const unitEndMap = new Map(units.map((u) => [u.end, u]));

  const hasMultiCharDictAt = (pos) => {
    if (!unitStartSet.has(pos)) return false;
    const upper = Math.min(maxKeyLen, n - pos);
    for (let len = upper; len >= 2; len -= 1) {
      if (unitEndMap.has(pos + len) && dict.has(stripped.slice(pos, pos + len))) {
        return true;
      }
    }
    return false;
  };

  const dp = new Array(n + 1);
  dp[n] = { cost: 0, chunk: null, next: n };

  for (let i = n - 1; i >= 0; i -= 1) {
    if (!unitStartSet.has(i)) {
      dp[i] = dp[i + 1];
      continue;
    }

    let best = null;
    const ch = stripped[i];
    const script = getCharScript(ch);

    // 1) Whitespace
    if (script === "space") {
      let j = i + 1;
      while (j < n && getCharScript(stripped[j]) === "space" && unitEndMap.has(j)) {
        j += 1;
      }
      const nextUnitEnd = unitEndMap.has(j) ? j : i + 1;
      const c = 8 + dp[nextUnitEnd].cost;
      best = {
        cost: c,
        chunk: {
          raw: rebuildRawSlice(units, i, nextUnitEnd),
          plain: stripped.slice(i, nextUnitEnd),
          reading: "",
          romaji: "",
          en: "",
          pos: "space",
          isPunct: false,
          isSpace: true,
        },
        next: nextUnitEnd,
      };
    }

    // 2) Punctuation
    if (script === "punct") {
      const endPos = units.find((u) => u.start === i)?.end || i + 1;
      const c = 9 + dp[endPos].cost;
      if (!best || c < best.cost) {
        best = {
          cost: c,
          chunk: {
            raw: rebuildRawSlice(units, i, endPos),
            plain: stripped.slice(i, endPos),
            reading: "",
            romaji: "",
            en: "",
            pos: "punct",
            isPunct: true,
            isSpace: false,
          },
          next: endPos,
        };
      }
    }

    // 3) Dictionary matches respecting furigana boundaries
    const upper = Math.min(maxKeyLen, n - i);
    for (let len = upper; len >= 1; len -= 1) {
      const endPos = i + len;
      if (!unitEndMap.has(endPos)) continue;
      const slice = stripped.slice(i, endPos);
      const entry = dict.get(slice);
      if (!entry) continue;

      const baseCost =
        len >= 2
          ? 10 - len * 0.45
          : isParticlePos(entry.pos) || entry.pos === "copula"
          ? 9.6
          : 10.6;
      const totalCost = baseCost + dp[endPos].cost;
      if (!best || totalCost < best.cost) {
        const reading = extractUnitReading(units, i, endPos, entry);
        best = {
          cost: totalCost,
          chunk: {
            raw: rebuildRawSlice(units, i, endPos),
            plain: slice,
            reading,
            romaji:
              entry.romaji ||
              (reading
                ? kanaToRomaji(reading, { isParticle: isParticlePos(entry.pos) })
                : ""),
            en: entry.en || "",
            pos: entry.pos || "word",
            isPunct: false,
            isSpace: false,
          },
          next: endPos,
        };
      }
    }

    // 4) Single atomic furigana unit (even if unlisted in dictionary)
    const startUnit = units.find((u) => u.start === i);
    if (startUnit && startUnit.isFurigana) {
      const endPos = startUnit.end;
      const slice = stripped.slice(i, endPos);
      const dictEntry = dict.get(slice);
      const reading = startUnit.reading || dictEntry?.reading || "";
      const c = 11.2 + dp[endPos].cost;
      if (!best || c < best.cost) {
        best = {
          cost: c,
          chunk: {
            raw: rebuildRawSlice(units, i, endPos),
            plain: slice,
            reading,
            romaji: dictEntry?.romaji || (reading ? kanaToRomaji(reading) : ""),
            en: dictEntry?.en || "",
            pos: dictEntry?.pos || "word",
            isPunct: false,
            isSpace: false,
          },
          next: endPos,
        };
      }
    }

    // 5) Contiguous Latin / digit span (keeps phrases like "Lesson 1" or "Introductions & Basics" together)
    if (script === "latin" || script === "digit") {
      let j = startUnit ? startUnit.end : i + 1;
      while (j < n) {
        const u = units.find((item) => item.start === j);
        if (!u) break;
        const s = getCharScript(u.surface[0]);
        if (s === "latin" || s === "digit") {
          j = u.end;
          continue;
        }
        // Allow single ASCII spaces / & / - / ' / : inside a contiguous English title/number
        if (
          (u.surface === " " ||
            u.surface === "&" ||
            u.surface === "-" ||
            u.surface === ":" ||
            u.surface === "'") &&
          j + 1 < n
        ) {
          const nextCh = stripped[j + 1];
          const ns = getCharScript(nextCh);
          if (
            ns === "latin" ||
            ns === "digit" ||
            (u.surface === " " && (nextCh === "&" || nextCh === "-")) ||
            (u.surface === "&" && nextCh === " ")
          ) {
            j = u.end;
            continue;
          }
        }
        break;
      }
      // Trim trailing space
      while (j > i && stripped[j - 1] === " ") {
        j -= 1;
      }
      if (j > i && unitEndMap.has(j)) {
        const slice = stripped.slice(i, j);
        const totalCost = 10.2 + dp[j].cost;
        if (!best || totalCost < best.cost) {
          best = {
            cost: totalCost,
            chunk: {
              raw: rebuildRawSlice(units, i, j),
              plain: slice,
              reading: slice,
              romaji: slice,
              en: slice,
              pos: script === "digit" ? "number" : "latin",
              isPunct: false,
              isSpace: false,
            },
            next: j,
          };
        }
      }
    }

    // 6) Fallback same-script span (katakana loanwords / unknown hiragana / kanji)
    if (script !== "space" && script !== "punct") {
      let j = startUnit ? startUnit.end : i + 1;
      while (j < n) {
        if (hasMultiCharDictAt(j)) break;
        const u = units.find((item) => item.start === j);
        if (!u) break;
        if (u.isFurigana) break;
        const ns = getCharScript(u.surface[0]);
        if (script === "katakana") {
          if (ns !== "katakana") break;
        } else if (script === "hiragana") {
          if (ns !== "hiragana" || PARTICLE_STOP_CHARS.has(u.surface)) break;
        } else if (script === "kanji") {
          if (ns !== "kanji") break;
        } else {
          break;
        }
        j = u.end;
      }

      if (unitEndMap.has(j)) {
        const slice = stripped.slice(i, j);
        const isKata = script === "katakana";
        const reading = extractUnitReading(units, i, j, null);
        const fallbackCost = (isKata ? 10.8 : 20 + slice.length * 1.6) + dp[j].cost;
        if (!best || fallbackCost < best.cost) {
          best = {
            cost: fallbackCost,
            chunk: {
              raw: rebuildRawSlice(units, i, j),
              plain: slice,
              reading,
              romaji: reading ? kanaToRomaji(reading) : "",
              en: "",
              pos: isKata ? "katakana" : "word",
              isPunct: false,
              isSpace: false,
            },
            next: j,
          };
        }
      }
    }

    dp[i] = best;
  }

  const rawChunks = [];
  let cur = 0;
  while (cur < n) {
    const node = dp[cur];
    if (!node || !node.chunk || node.next <= cur) break;
    rawChunks.push(node.chunk);
    cur = node.next;
  }

  return mergeNaturalChunks(rawChunks, dict);
}

function mergeTwoChunks(a, b, { romajiSep = "", enFallback = "" } = {}) {
  const reading =
    a.reading && b.reading ? `${a.reading}${b.reading}` : a.reading || b.reading || "";
  const romA = a.romaji || "";
  const romB = b.romaji || "";
  const romaji =
    romA && romB
      ? `${romA}${romajiSep}${romB}`
      : romA || romB;
  return {
    raw: `${a.raw}${b.raw}`,
    plain: `${a.plain}${b.plain}`,
    reading,
    romaji,
    en: enFallback || a.en || b.en || "",
    pos: a.pos === "punct" ? b.pos : a.pos,
    isPunct: a.isPunct && b.isPunct,
    isSpace: a.isSpace && b.isSpace,
  };
}

const INFLECTION_SUFFIXES = new Set([
  "い",
  "く",
  "かった",
  "くない",
  "くなかった",
  "くないです",
  "くて",
  "ければ",
  "る",
  "ます",
  "ません",
  "ました",
  "ませんでした",
  "ましょう",
  "ましょうか",
  "ませんか",
  "ますか",
  "ますね",
  "ますよ",
  "て",
  "た",
  "だ",
  "って",
  "った",
  "んで",
  "んだ",
  "いて",
  "いた",
  "いで",
  "いだ",
  "して",
  "した",
  "ない",
  "ないです",
  "なかった",
  "ないで",
  "なくて",
  "なくても",
  "なければ",
  "たい",
  "たいです",
  "たく",
  "たかった",
  "よう",
  "おう",
  "える",
  "えます",
  "えますか",
  "えた",
  "られる",
  "られます",
  "られた",
  "せる",
  "させる",
  "させて",
  "され",
  "される",
  "された",
  "されました",
  "ば",
  "れば",
  "たら",
  "だら",
  "がると",
  "がる",
  "そう",
  "そうです",
  "そうですね",
  "すぎ",
  "すぎる",
  "すぎた",
  "やすい",
  "にくい",
  "方",
  "かた",
  "み",
  "さ",
  "せ",
  "て",
]);

const HONORIFIC_SUFFIXES = new Set(["さん", "くん", "ちゃん", "様", "さま", "たち"]);
const FINAL_PARTICLES = new Set(["か", "ね", "よ", "よね", "な", "さ", "かな"]);
const CASE_ATTACH_PARTICLES = new Set(["は", "を"]);
const PRONOUN_PREFIXES = new Set([
  "私",
  "わたし",
  "僕",
  "ぼく",
  "あなた",
  "誰",
  "だれ",
  "これ",
  "それ",
  "あれ",
  "どれ",
]);

function isPredicateEnd(plain) {
  return /(?:です|でした|だ|だった|ます|ません|ました|ませんでした|ましょう|ない|なかった|たい|た|った|んだ|いい|よい|そう|らしい)$/.test(
    String(plain || "")
  );
}

function mergeNaturalChunks(chunks, dict) {
  // Strip pure spaces between Japanese chunks (keep spaces only inside Latin tokens already handled)
  let list = chunks.filter((c) => !c.isSpace);
  if (list.length === 0) return [];

  // Pass 1: Honorific prefixes (お/ご + noun) & suffixes (さん/くん/ちゃん/様/先生)
  const pass1 = [];
  for (let i = 0; i < list.length; i += 1) {
    const cur = list[i];
    const next = list[i + 1];
    if (
      (cur.plain === "お" || cur.plain === "ご") &&
      next &&
      !next.isPunct &&
      next.pos !== "particle" &&
      next.plain.length >= 1
    ) {
      const combinedPlain = `${cur.plain}${next.plain}`;
      const d = dict.get(combinedPlain);
      const merged = mergeTwoChunks(cur, next, {
        enFallback: d?.en || next.en || cur.en,
      });
      merged.pos = d?.pos || next.pos;
      pass1.push(merged);
      i += 1;
      continue;
    }
    pass1.push(cur);
  }

  const pass1b = [];
  for (const cur of pass1) {
    const prev = pass1b[pass1b.length - 1];
    if (
      prev &&
      !prev.isPunct &&
      (HONORIFIC_SUFFIXES.has(cur.plain) ||
        (cur.plain === "先生" && prev.pos === "katakana"))
    ) {
      const merged = mergeTwoChunks(prev, cur, {
        romajiSep: "-",
        enFallback: prev.en || cur.en,
      });
      pass1b[pass1b.length - 1] = merged;
    } else {
      pass1b.push(cur);
    }
  }

  // Pass 2: Merge bare verb/adj stems with inflectional okurigana & progressive auxiliaries
  const pass2 = [];
  for (let i = 0; i < pass1b.length; i += 1) {
    const cur = pass1b[i];
    const prev = pass2[pass2.length - 1];

    if (prev && !prev.isPunct && !cur.isPunct) {
      const prevEndsKanji = hasKanji(prev.plain.slice(-1));
      const curIsInflection =
        (!isParticlePos(cur.pos) ||
          (cur.plain === "って" && prev.pos !== "noun")) &&
        (INFLECTION_SUFFIXES.has(cur.plain) ||
          /^(?:ます|ません|ました|ませんでした|ましょう|てい|ていま|てき|てく|てし|てお|てみ|てあ|てほ|って|った|んで|んだ|ない|かった|くない|くなかった|がると|がります|えます|えますか|えました|られます|られました|させます|させられ|せた|せます|せる|れた|れます|れる|えた|えます|える|めた|めます|める|けた|けます|ける|べた|べます|べる|ねた|ねます|ねる|げた|げます|げる|でた|でます|でる|てた|てます|てる)/.test(
            cur.plain
          ));

      const prevIsTe = /(?:て|で)$/.test(prev.plain);
      const curIsTeAux =
        /^(?:います|いますか|いません|いました|いる|いた|てる|てた|てない|おきます|おきました|しまいます|しまいました|しまった|あります|ありますか)/.test(
          cur.plain
        ) ||
        (prev.plain.length <= 2 &&
          /^(?:ください|みます|みました|みたい|くれます|くれました|くれましたか|もらいます|もらいました)/.test(
            cur.plain
          ));

      // Also merge single-kana verb stem like し + て + いますか -> していますか,
      // or multi-step verb inflection chains like 話[はな] + せ + た -> 話[はな]せた
      const prevIsBareVerbStem =
        prev.plain.length === 1 &&
        /^[しきみいにでね]$/.test(prev.plain) &&
        /^(?:て|ます|ません|ました|ない|たい|た)$/.test(cur.plain);

      const isVerbChainNext =
        Boolean(prev.isVerbChain) &&
        /^(?:ます|ません|ました|ませんでした|ましょう|ましょうか|ませんか|ますか|ますね|ますよ|た|だ|て|ない|ないです|なかった|たい|たいです|られる|られます|られた|られ|せる|させる|され|されます|されました|る)$/.test(
          cur.plain
        );

      const isKotoNaru =
        (prev.plain === "ん" && /^(?:です|だ)/.test(cur.plain)) ||
        (prev.pos === "na-adj" && cur.plain === "な");

      if (
        (prevEndsKanji && curIsInflection) ||
        (prevIsTe && curIsTeAux) ||
        prevIsBareVerbStem ||
        isVerbChainNext ||
        isKotoNaru ||
        (prev.plain.endsWith("なく") && /^(?:ても|て|ていい)/.test(cur.plain))
      ) {
        const merged = mergeTwoChunks(prev, cur, {
          romajiSep: prevIsTe || isKotoNaru ? " " : "",
          enFallback:
            dict.get(`${prev.plain}${cur.plain}`)?.en || prev.en || cur.en,
        });
        merged.isVerbChain =
          (prevEndsKanji && curIsInflection) ||
          prevIsBareVerbStem ||
          isVerbChainNext;
        // Preserve verb/adj POS if inflection joined
        if (
          prev.pos === "verb" ||
          prev.pos === "i-adj" ||
          prev.pos === "na-adj" ||
          merged.isVerbChain
        ) {
          merged.pos = prev.pos === "i-adj" || prev.pos === "na-adj" ? prev.pos : "verb";
        }
        pass2[pass2.length - 1] = merged;
        continue;
      }
    }
    pass2.push(cur);
  }

  // Pass 3: Attach opening quotes to the right, closing quotes/punct to the left,
  // and grammatical case/final particles onto preceding chunks cleanly.
  const pass3 = [];
  for (let i = 0; i < pass2.length; i += 1) {
    const cur = pass2[i];
    const next = pass2[i + 1];

    // Opening quote attaches right
    if (cur.isPunct && OPEN_QUOTE_CHARS.has(cur.plain) && next && !next.isPunct) {
      const merged = mergeTwoChunks(cur, next, { enFallback: next.en });
      merged.pos = next.pos;
      merged.isPunct = false;
      pass3.push(merged);
      i += 1;
      continue;
    }

    const prev = pass3[pass3.length - 1];
    if (prev && cur.isPunct) {
      const merged = mergeTwoChunks(prev, cur, { enFallback: prev.en });
      pass3[pass3.length - 1] = merged;
      continue;
    }

    // Attach grammatical particles は, を, noun-が, pronoun-の, and final particles か/ね/よ
    if (prev && !prev.isPunct) {
      const prevClean = prev.plain.replace(/[。、！？!?」』）)"'…]+$/g, "");
      const attachCase =
        CASE_ATTACH_PARTICLES.has(cur.plain) ||
        (cur.plain === "が" && !isPredicateEnd(prevClean)) ||
        (cur.plain === "の" && PRONOUN_PREFIXES.has(prevClean));
      const attachFinal =
        FINAL_PARTICLES.has(cur.plain) &&
        (isPredicateEnd(prevClean) ||
          prev.pos === "verb" ||
          prev.pos === "copula" ||
          prev.pos === "auxiliary" ||
          prev.pos === "i-adj" ||
          prev.pos === "na-adj" ||
          prev.pos === "expression");

      if (attachCase || attachFinal) {
        const merged = mergeTwoChunks(prev, cur, {
          romajiSep: " ",
          enFallback: prev.en || cur.en,
        });
        pass3[pass3.length - 1] = merged;
        continue;
      }
    }

    pass3.push(cur);
  }

  return pass3;
}

// ---------- Tier 3: Normalized Romaji Alignment ----------

function normalizeRomajiKey(str) {
  let s = String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  // Normalize Japanese macron/variant spellings consistently
  s = s
    .replace(/ou/g, "o")
    .replace(/oo/g, "o")
    .replace(/uu/g, "u")
    .replace(/aa/g, "a")
    .replace(/ii/g, "i")
    .replace(/ee/g, "e")
    .replace(/m([bmp])/g, "n$1")
    .replace(/wo/g, "o")
    .replace(/du/g, "zu")
    .replace(/di/g, "ji")
    .replace(/tu/g, "tsu")
    .replace(/si/g, "shi")
    .replace(/ti/g, "chi")
    .replace(/hu/g, "fu")
    .replace(/sy/g, "sh")
    .replace(/ty/g, "ch")
    .replace(/jy/g, "j")
    .replace(/zy/g, "j")
    .replace(/[^a-z0-9]/g, "");

  return s;
}

function getChunkExpectedRomajiCandidates(chunk, dict) {
  const candidates = new Set();

  const addCandidate = (rom) => {
    const norm = normalizeRomajiKey(rom);
    if (norm) candidates.add(norm);
  };

  if (chunk.romaji) addCandidate(chunk.romaji);
  if (chunk.reading) {
    addCandidate(
      kanaToRomaji(chunk.reading, { isParticle: isParticlePos(chunk.pos) })
    );
  }

  // Also check stripped plain minus trailing punctuation
  const bare = String(chunk.plain || "").replace(
    /[。、！？!?「」『』（）()"'…,・〜~：:]/g,
    ""
  );
  if (bare) {
    const d = dict.get(bare);
    if (d?.romaji) addCandidate(d.romaji);
    if (d?.reading) {
      addCandidate(kanaToRomaji(d.reading, { isParticle: isParticlePos(d.pos) }));
    }
    if (isKanaOnly(bare)) {
      addCandidate(kanaToRomaji(bare, { isParticle: isParticlePos(chunk.pos) }));
    }
    // Handle trailing particle variation (は -> wa/ha, へ -> e/he, を -> o/wo)
    if (chunk.reading && /[はへを]$/.test(chunk.reading)) {
      const baseRead = chunk.reading.slice(0, -1);
      const tail = chunk.reading.slice(-1);
      const tailAlt = tail === "は" ? "wa" : tail === "へ" ? "e" : "o";
      addCandidate(`${kanaToRomaji(baseRead)}${tailAlt}`);
    }
  }

  const list = [...candidates];
  return {
    candidates: list,
    hasReading: list.length > 0,
  };
}

function stringSimilarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;

  // Bounded Levenshtein distance
  const m = a.length;
  const n = b.length;
  let prev = new Array(n + 1);
  for (let j = 0; j <= n; j += 1) prev[j] = j;

  for (let i = 1; i <= m; i += 1) {
    const curr = new Array(n + 1);
    curr[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return Math.max(0, 1 - prev[n] / maxLen);
}

function tokenizeRomajiWords(romajiStr) {
  const str = String(romajiStr || "");
  const words = [];
  const regex = /\S+/g;
  let match;
  while ((match = regex.exec(str)) !== null) {
    const raw = match[0];
    words.push({
      raw,
      norm: normalizeRomajiKey(raw),
      charStart: match.index,
      charEnd: match.index + raw.length,
    });
  }
  return words;
}

function alignChunksToRomaji(chunks, romajiStr, dict) {
  const full = String(romajiStr || "");
  if (!full.trim()) {
    const tokens = [];
    const perSegRomaji = chunks.map((c) => {
      const r =
        c.romaji ||
        (c.reading
          ? kanaToRomaji(c.reading, { isParticle: isParticlePos(c.pos) })
          : "") ||
        c.plain;
      return r.trim();
    });
    perSegRomaji.forEach((r, idx) => {
      if (!r) return;
      if (tokens.length > 0) tokens.push({ text: " ", seg: null });
      tokens.push({ text: r, seg: chunks[idx].id });
    });
    return { perSegRomaji, tokens };
  }

  const words = tokenizeRomajiWords(full);
  const C = chunks.length;
  const W = words.length;

  if (C === 0 || W === 0) {
    return {
      perSegRomaji: chunks.map((c) => c.romaji || ""),
      tokens: full ? [{ text: full, seg: null }] : [],
    };
  }

  const chunkMeta = chunks.map((c) => getChunkExpectedRomajiCandidates(c, dict));

  // DP[c][w] = min cost to align chunks[c..C) to words[w..W)
  const INF = 1e9;
  const dp = Array.from({ length: C + 1 }, () => new Array(W + 1).fill(INF));
  const choice = Array.from({ length: C + 1 }, () => new Array(W + 1).fill(0));
  dp[C][W] = 0;

  for (let c = C - 1; c >= 0; c -= 1) {
    const meta = chunkMeta[c];
    const isPurePunct = chunks[c].isPunct;

    for (let w = 0; w <= W; w += 1) {
      let bestCost = INF;
      let bestNextW = w;

      if (isPurePunct) {
        if (dp[c + 1][w] < bestCost) {
          bestCost = dp[c + 1][w];
          bestNextW = w;
        }
      }

      const maxSpan = Math.min(8, W - w);
      for (let k = 1; k <= maxSpan; k += 1) {
        const nextW = w + k;
        if (dp[c + 1][nextW] >= INF) continue;

        let combinedNorm = "";
        for (let t = w; t < nextW; t += 1) {
          combinedNorm += words[t].norm;
        }

        let localCost = 8 + k * 1.5;
        if (!meta.hasReading) {
          // Unknown kanji reading: gentle penalty favoring 1 word unless bridged
          localCost = 2.5 + Math.abs(k - 1) * 1.8;
        } else if (meta.candidates.includes(combinedNorm)) {
          localCost = 0;
        } else {
          let bestSim = 0;
          for (const cand of meta.candidates) {
            const sim = stringSimilarity(cand, combinedNorm);
            if (sim > bestSim) bestSim = sim;
          }
          if (bestSim >= 0.8) {
            localCost = (1 - bestSim) * 4;
          } else {
            localCost = 9 + (1 - bestSim) * 10 + Math.abs(k - 1) * 1.2;
          }
        }

        const total = localCost + dp[c + 1][nextW];
        if (total < bestCost) {
          bestCost = total;
          bestNextW = nextW;
        }
      }

      // Emergency 0-word fallback only if W < C (more JP chunks than romaji words)
      if (!isPurePunct && dp[c + 1][w] < INF) {
        const skipCost = 14 + dp[c + 1][w];
        if (skipCost < bestCost) {
          bestCost = skipCost;
          bestNextW = w;
        }
      }

      dp[c][w] = bestCost;
      choice[c][w] = bestNextW;
    }
  }

  // Reconstruct partition
  const spans = [];
  let curW = 0;
  for (let c = 0; c < C; c += 1) {
    const nextW = choice[c][curW] ?? curW;
    spans.push([curW, nextW]);
    curW = nextW;
  }

  // If DP missed trailing words due to span limits, attach to last non-punct chunk
  if (curW < W && spans.length > 0) {
    spans[spans.length - 1][1] = W;
  }

  const tokens = [];
  const perSegRomaji = new Array(C).fill("");
  let charCursor = 0;

  for (let c = 0; c < C; c += 1) {
    const [wStart, wEnd] = spans[c];
    if (wStart < wEnd) {
      const startChar = words[wStart].charStart;
      const endChar = words[wEnd - 1].charEnd;
      if (startChar > charCursor) {
        tokens.push({ text: full.slice(charCursor, startChar), seg: null });
      }
      const spanText = full.slice(startChar, endChar);
      tokens.push({ text: spanText, seg: chunks[c].id });
      perSegRomaji[c] = spanText;
      charCursor = endChar;
    } else {
      perSegRomaji[c] =
        chunks[c].romaji ||
        (chunks[c].reading ? kanaToRomaji(chunks[c].reading) : "") ||
        chunks[c].plain;
    }
  }

  if (charCursor < full.length) {
    tokens.push({ text: full.slice(charCursor), seg: null });
  }

  return { perSegRomaji, tokens };
}

// ---------- Tier 3: Smart Bilingual English Alignment ----------

function stemEnglishWord(word) {
  let w = String(word || "").toLowerCase();
  if (w.length <= 3) return w;
  if (w.endsWith("ically") && w.length > 7) return w.slice(0, -4);
  if (w.endsWith("ly") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("ies") && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith("ing") && w.length > 5) return w.slice(0, -3);
  if (w.endsWith("ed") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("es") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3) return w.slice(0, -1);
  return w;
}

function tokenizeEnglishWords(enStr) {
  const str = String(enStr || "");
  const words = [];
  const regex = /\S+/g;
  let match;
  while ((match = regex.exec(str)) !== null) {
    const raw = match[0];
    const clean = raw
      .replace(/^["'“‘(\[]+|["'”’)\],.!?;:]+$/g, "")
      .toLowerCase();
    const stem = stemEnglishWord(clean);
    const hasQuestion = raw.includes("?");
    const hasExclam = raw.includes("!");
    const isAmTime = clean === "am" && /^A\.?M\.?$/.test(raw.replace(/[.,!?]+$/, ""));
    words.push({
      raw,
      clean,
      stem,
      charStart: match.index,
      charEnd: match.index + raw.length,
      isStop: EN_STOP_WORDS.has(clean) && !isAmTime,
      hasQuestion,
      hasExclam,
      owner: null,
    });
  }
  return words;
}

function buildKatakanaSkeleton(katakanaStr) {
  const rom = kanaToRomaji(katakanaStr)
    .toLowerCase()
    .replace(/([a-z])\1+/g, "$1");
  return rom
    .replace(/[aeiou]/g, "")
    .replace(/p/g, "b")
    .replace(/v/g, "b")
    .replace(/f/g, "h")
    .replace(/c/g, "k")
    .replace(/l/g, "r");
}

function buildEnglishSkeleton(enWord) {
  return String(enWord || "")
    .toLowerCase()
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/c/g, "k")
    .replace(/qu/g, "k")
    .replace(/([a-z])\1+/g, "$1")
    .replace(/[aeiouy]/g, "")
    .replace(/p/g, "b")
    .replace(/v/g, "b")
    .replace(/f/g, "h")
    .replace(/l/g, "r");
}

function scoreKatakanaCognate(jpBare, chunkRom, enClean) {
  if (!jpBare || !enClean || enClean.length < 2) return 0;

  // Check curated cognates
  for (const [kata, targets] of Object.entries(KATAKANA_COGNATES)) {
    if (jpBare.includes(kata) && targets.some((t) => enClean.includes(t) || t.includes(enClean))) {
      return 6.5;
    }
  }

  // Extract katakana runs
  const kataRuns = jpBare.match(/[\u30A0-\u30FFー]{2,}/g);
  if (!kataRuns) return 0;

  for (const run of kataRuns) {
    const kRom = kanaToRomaji(run).toLowerCase();
    const enLow = enClean.toLowerCase();
    if (kRom === enLow) return 6.5;
    if (kRom.slice(0, 3) === enLow.slice(0, 3) && enLow.length >= 3) {
      const skK = buildKatakanaSkeleton(run);
      const skE = buildEnglishSkeleton(enLow);
      if (skK && skE && (skK.includes(skE) || skE.includes(skK))) {
        return 5.5;
      }
      return 3.8;
    }
    const skK = buildKatakanaSkeleton(run);
    const skE = buildEnglishSkeleton(enLow);
    if (skK.length >= 2 && skE.length >= 2) {
      const sim = stringSimilarity(skK, skE);
      if (sim >= 0.72) return 4.8 * sim;
    }
  }
  return 0;
}

function collectChunkKeywords(chunk, dict) {
  const bare = String(chunk.plain || "").replace(
    /[。、！？!?「」『』（）()"'…,・〜~：:]/g,
    ""
  );
  const words = new Set();
  const stems = new Set();

  const addPhrase = (phrase) => {
    const tokens = String(phrase || "")
      .replace(/\([^)]*\)/g, " ")
      .toLowerCase()
      .split(/[\s/;,]+/)
      .map((w) => w.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, ""))
      .filter(Boolean);
    for (const w of tokens) {
      words.add(w);
      stems.add(stemEnglishWord(w));
    }
  };

  if (chunk.en) addPhrase(chunk.en);
  const dictEntry = dict.get(bare);
  if (dictEntry?.en) addPhrase(dictEntry.en);

  // Strip trailing particles to inspect base dictionary entry
  const stemBare = bare.replace(/(?:は|が|を|に|で|へ|と|も|の|か|ね|よ)+$/g, "");
  if (stemBare && stemBare !== bare) {
    const d2 = dict.get(stemBare);
    if (d2?.en) addPhrase(d2.en);
  }

  // Add semantic synonyms & numeral synonyms
  for (const [jpKey, syns] of Object.entries(SEMANTIC_SYNONYMS)) {
    if (bare === jpKey || stemBare === jpKey || (jpKey.length >= 2 && bare.startsWith(jpKey))) {
      for (const s of syns) {
        words.add(s);
        stems.add(stemEnglishWord(s));
      }
    }
  }

  for (const [kanjiNum, syns] of Object.entries(JP_NUMERAL_SYNONYMS)) {
    if (bare.includes(kanjiNum)) {
      for (const s of syns) {
        words.add(s);
        stems.add(stemEnglishWord(s));
      }
    }
  }

  // Direct Latin chunk (e.g. "Lesson 1", "Kenjougo")
  if (chunk.pos === "latin" || chunk.pos === "number") {
    addPhrase(bare);
  }

  return { bare, stemBare, words, stems };
}

function alignChunksToEnglish(chunks, enStr, dict) {
  const full = String(enStr || "");
  if (!full.trim()) {
    return {
      perSegEn: chunks.map((c) => c.en || c.romaji || c.plain),
      tokens: [],
    };
  }

  const enWords = tokenizeEnglishWords(full);
  const C = chunks.length;
  const E = enWords.length;

  if (C === 0 || E === 0) {
    return {
      perSegEn: chunks.map((c) => c.en || c.plain),
      tokens: full ? [{ text: full, seg: null }] : [],
    };
  }

  const chunkInfo = chunks.map((c, idx) => {
    const kw = collectChunkKeywords(c, dict);
    const bare = kw.bare;
    const isQuestion =
      /[？?]$/.test(c.plain) ||
      /(?:か|ですか|ますか|ましたか|でしたか|でしょうか)$/.test(bare) ||
      c.pos === "question";
    const isNeg =
      /(?:ません|ませんでした|ない|なかった|じゃあり|じゃない|ではあり)/.test(bare);
    const isPast =
      /(?:ました|でした|った|んだ|かった|た)$/.test(bare) &&
      !/(?:たい|ため|たくさん|たしか)/.test(bare);
    const isProg = /(?:ています|ている|てる|ていま)/.test(bare);
    const isCopula = c.pos === "copula" || /^(?:です|でした|だ|だった)/.test(bare);
    const isPronoun =
      c.pos === "pronoun" ||
      PRONOUN_PREFIXES.has(kw.stemBare) ||
      /^(?:これ|それ|あれ|この|その|あの|ここ|そこ|あそこ|みんな)/.test(bare);
    const isParticleOnly = isParticlePos(c.pos) && bare.length <= 2;

    return {
      idx,
      chunk: c,
      kw,
      isQuestion,
      isNeg,
      isPast,
      isProg,
      isCopula,
      isPronoun,
      isParticleOnly,
    };
  });

  // Score matrix [C][E]
  const pairs = [];
  for (let c = 0; c < C; c += 1) {
    const info = chunkInfo[c];
    const expectedPos = C > 1 ? c / (C - 1) : 0.5;

    for (let e = 0; e < E; e += 1) {
      const ew = enWords[e];
      let score = 0;

      // (a) Dictionary English gloss & synonym overlap
      if (ew.clean && info.kw.words.has(ew.clean)) {
        const isAmPmMismatch =
          info.isCopula && /^am$/i.test(ew.clean) && ew.raw === "AM";
        if (!isAmPmMismatch) {
          score += ew.isStop
            ? info.isPronoun
              ? 4.8
              : info.isParticleOnly || info.isCopula
              ? 2.8
              : 1.4
            : 5.5;
        }
      } else if (ew.stem && ew.stem.length >= 3 && info.kw.stems.has(ew.stem)) {
        score += ew.isStop ? (info.isPronoun ? 4.2 : 1.4) : 4.6;
      } else if (
        info.chunk.pos === "latin" &&
        ew.clean &&
        (ew.clean.length >= 2 || /^\d+$/.test(ew.clean) || ew.clean === "&") &&
        info.kw.bare.toLowerCase().includes(ew.clean)
      ) {
        score += 5.2;
      }

      // Time expression matching (e.g. 九時 <-> "9:00", 二時半 <-> "2:30", 午前 <-> "AM", 午後 <-> "PM")
      if (/^\d{1,2}:\d{2}$/.test(ew.clean)) {
        const [hh, mm] = ew.clean.split(":");
        if (info.kw.words.has(hh) || (mm === "30" && info.kw.bare.includes("半"))) {
          score += 5.8;
        }
      }
      if (
        (info.kw.bare === "午前" && /^A\.?M\.?$/i.test(ew.clean)) ||
        (info.kw.bare === "午後" && /^P\.?M\.?$/i.test(ew.clean))
      ) {
        score += 6.5;
      }

      // (b) Katakana cognate matching
      const cog = scoreKatakanaCognate(
        info.kw.bare,
        info.chunk.romaji,
        ew.clean
      );
      if (cog > 0) score += cog;

      // (c) Grammatical cue matching
      if (info.isQuestion && QUESTION_EN_WORDS.has(ew.clean)) {
        score += info.chunk.pos === "question" ? 5.2 : 1.4;
      }
      if (
        info.isQuestion &&
        ew.hasQuestion &&
        /^(?:is|are|am|do|does|did|was|were|will|would|can|could|have|has)$/i.test(
          ew.clean
        )
      ) {
        score += 2.6;
      }
      if (info.isNeg && NEGATION_EN_WORDS.has(ew.clean)) {
        score += 4.2;
      }
      if (
        info.isPast &&
        (PAST_TENSE_EN_WORDS.has(ew.clean) || /ed$/.test(ew.clean))
      ) {
        score += 2.4;
      }
      if (info.isProg && ew.clean.endsWith("ing") && ew.clean.length >= 5) {
        score += 2.0;
      }
      if (
        info.isCopula &&
        (/^(?:is|are|was|were|'s|'m|'re)$/i.test(ew.clean) || ew.raw === "am")
      ) {
        score += 3.0;
      }

      // Mild relative position tie-breaker (soft enough to allow SOV -> SVO inversion)
      if (score > 0) {
        const enPos = E > 1 ? e / (E - 1) : 0.5;
        score -= Math.abs(expectedPos - enPos) * 0.35;
        pairs.push({ c, e, score });
      }
    }
  }

  pairs.sort((a, b) => b.score - a.score);

  const chunkMatches = Array.from({ length: C }, () => []);
  for (const p of pairs) {
    if (p.score < 1.6) continue;
    if (enWords[p.e].owner !== null) continue;
    // Limit bare particles to 1 English word; content chunks can claim multi-word frames
    if (chunkInfo[p.c].isParticleOnly && chunkMatches[p.c].length >= 1) continue;
    if (chunkMatches[p.c].length >= 3) continue;

    // Avoid claiming multiple unrelated nouns unless they form a multi-word gloss match
    enWords[p.e].owner = p.c;
    chunkMatches[p.c].push(p.e);
  }

  // Expand articles/infinitive markers ('a', 'an', 'the', 'to') immediately preceding a claimed noun/verb
  for (let e = 0; e < E - 1; e += 1) {
    const ew = enWords[e];
    const nextEw = enWords[e + 1];
    if (
      ew.owner === null &&
      nextEw.owner !== null &&
      /^(?:a|an|the|my|your|our|their|mr\.?|ms\.?|dr\.?)$/i.test(ew.clean)
    ) {
      ew.owner = nextEw.owner;
      chunkMatches[nextEw.owner].push(e);
    }
  }

  // (d) Unassigned content-word fallback so unmatched content chunks still map cleanly
  const unmatchedContentChunks = chunkInfo.filter(
    (info) =>
      chunkMatches[info.idx].length === 0 &&
      !info.isParticleOnly &&
      !info.isCopula &&
      !info.chunk.isPunct
  );
  const unassignedEnWords = enWords
    .map((w, idx) => ({ w, idx }))
    .filter(
      ({ w }) =>
        w.owner === null && !w.isStop && !FALLBACK_SKIP_WORDS.has(w.clean)
    );

  if (unmatchedContentChunks.length > 0 && unassignedEnWords.length > 0) {
    let cursor = 0;
    for (const info of unmatchedContentChunks) {
      if (cursor >= unassignedEnWords.length) break;
      const pick = unassignedEnWords[cursor];
      enWords[pick.idx].owner = info.idx;
      chunkMatches[info.idx].push(pick.idx);
      cursor += 1;
    }
  }

  // Build per-segment English labels (prefer content-word matches; fall back to dict gloss, NEVER blank)
  const perSegEn = chunkInfo.map((info) => {
    const idxs = [...new Set(chunkMatches[info.idx])].sort((a, b) => a - b);
    const hasNonStopMatch = idxs.some((idx) => !enWords[idx].isStop);
    if (
      idxs.length > 0 &&
      (hasNonStopMatch || info.isPronoun || info.isParticleOnly || info.isCopula)
    ) {
      const parts = [];
      for (let k = 0; k < idxs.length; k += 1) {
        const w = enWords[idxs[k]].raw.replace(/^["'“‘(\[]+|["'”’)\],.!?;:]+$/g, "");
        if (!w) continue;
        if (k > 0 && idxs[k] > idxs[k - 1] + 1) {
          parts.push("...");
        }
        parts.push(w);
      }
      const joined = parts.join(" ").trim();
      if (joined) return joined;
    }
    if (info.chunk.en) return info.chunk.en;
    const dictFallback =
      dict.get(info.kw.bare)?.en || dict.get(info.kw.stemBare)?.en;
    if (dictFallback) return dictFallback;
    if (info.isQuestion) return "question";
    if (info.isNeg) return "negative";
    if (info.isPast) return "past action";
    return info.chunk.romaji || info.kw.bare || full.trim();
  });

  // Build enTokens preserving exact spacing & punctuation
  const tokens = [];
  let charCursor = 0;
  let i = 0;
  while (i < E) {
    const owner = enWords[i].owner;
    if (enWords[i].charStart > charCursor) {
      tokens.push({
        text: full.slice(charCursor, enWords[i].charStart),
        seg: null,
      });
    }
    if (owner === null) {
      tokens.push({ text: enWords[i].raw, seg: null });
      charCursor = enWords[i].charEnd;
      i += 1;
      continue;
    }
    let j = i + 1;
    while (
      j < E &&
      enWords[j].owner === owner &&
      /^\s+$/.test(full.slice(enWords[j - 1].charEnd, enWords[j].charStart))
    ) {
      j += 1;
    }
    tokens.push({
      text: full.slice(enWords[i].charStart, enWords[j - 1].charEnd),
      seg: chunks[owner].id,
    });
    charCursor = enWords[j - 1].charEnd;
    i = j;
  }

  if (charCursor < full.length) {
    tokens.push({ text: full.slice(charCursor), seg: null });
  }

  return { perSegEn, tokens };
}

function alignAutoTier3(jp, romaji, en) {
  const dictBundle = getDictionary();
  const { dict } = dictBundle;
  const jpSents = splitJpSentences(jp);
  const romSents = splitLatinSentences(romaji);
  const enSents = splitLatinSentences(en);

  const canPairRomaji =
    jpSents.length > 0 && jpSents.length === romSents.length;
  const canPairEn = jpSents.length > 0 && jpSents.length === enSents.length;

  const allSegments = [];
  const jpTokens = [];
  const romajiTokens = [];
  const enTokens = [];

  if (jpSents.length === 0) {
    return { segments: [], jpTokens: [], romajiTokens: [], enTokens: [] };
  }

  // Case A: Per-sentence segmentation & alignment
  const sentenceChunksList = [];
  let nextSegId = 0;

  for (let sIdx = 0; sIdx < jpSents.length; sIdx += 1) {
    const rawSent = jpSents[sIdx].text;
    const rawChunks = segmentJpSentence(rawSent, dictBundle);
    const numbered = rawChunks.map((c) => ({
      ...c,
      id: nextSegId++,
    }));
    sentenceChunksList.push({
      chunks: numbered,
      sepAfter: jpSents[sIdx].sepAfter,
    });
    for (const c of numbered) {
      jpTokens.push({ text: c.raw, seg: c.id });
    }
    if (jpSents[sIdx].sepAfter) {
      jpTokens.push({ text: jpSents[sIdx].sepAfter, seg: null });
    }
  }

  const allChunksFlat = sentenceChunksList.flatMap((s) => s.chunks);

  // Romaji alignment
  let perSegRomaji = new Array(allChunksFlat.length).fill("");
  if (canPairRomaji) {
    let offset = 0;
    for (let sIdx = 0; sIdx < sentenceChunksList.length; sIdx += 1) {
      const sChunks = sentenceChunksList[sIdx].chunks;
      const res = alignChunksToRomaji(sChunks, romSents[sIdx].text, dict);
      for (let k = 0; k < sChunks.length; k += 1) {
        perSegRomaji[offset + k] = res.perSegRomaji[k] || "";
      }
      romajiTokens.push(...res.tokens);
      if (romSents[sIdx].sepAfter) {
        romajiTokens.push({ text: romSents[sIdx].sepAfter, seg: null });
      }
      offset += sChunks.length;
    }
  } else {
    const res = alignChunksToRomaji(allChunksFlat, romaji, dict);
    perSegRomaji = res.perSegRomaji;
    romajiTokens.push(...res.tokens);
  }

  // English alignment
  let perSegEn = new Array(allChunksFlat.length).fill("");
  if (canPairEn) {
    let offset = 0;
    for (let sIdx = 0; sIdx < sentenceChunksList.length; sIdx += 1) {
      const sChunks = sentenceChunksList[sIdx].chunks;
      const res = alignChunksToEnglish(sChunks, enSents[sIdx].text, dict);
      for (let k = 0; k < sChunks.length; k += 1) {
        perSegEn[offset + k] = res.perSegEn[k] || "";
      }
      enTokens.push(...res.tokens);
      if (enSents[sIdx].sepAfter) {
        enTokens.push({ text: enSents[sIdx].sepAfter, seg: null });
      }
      offset += sChunks.length;
    }
  } else {
    const res = alignChunksToEnglish(allChunksFlat, en, dict);
    perSegEn = res.perSegEn;
    enTokens.push(...res.tokens);
  }

  for (let i = 0; i < allChunksFlat.length; i += 1) {
    const c = allChunksFlat[i];
    const segRomaji = String(perSegRomaji[i] || c.romaji || "").trim();
    const segEn =
      String(perSegEn[i] || c.en || "").trim() ||
      segRomaji ||
      stripFurigana(c.raw).trim();
    allSegments.push({
      id: c.id,
      jp: c.raw,
      romaji: segRomaji,
      en: segEn,
    });
  }

  return {
    segments: allSegments,
    jpTokens,
    romajiTokens,
    enTokens,
  };
}

// ---------- Public Export #1: alignMessageSegments ----------

/**
 * Aligns Japanese, Romaji, and English sentences into synchronized word/phrase segments.
 *
 * @param {object} [params]
 * @param {string} [params.jp]
 * @param {string} [params.romaji]
 * @param {string} [params.en]
 * @param {Array<object>|null} [params.segments]
 * @returns {{ segments: Array<{id: number|string, jp: string, romaji: string, en: string}>, jpTokens: Array<{text: string, seg: number|string|null}>, romajiTokens: Array<{text: string, seg: number|string|null}>, enTokens: Array<{text: string, seg: number|string|null}> }}
 */
export function alignMessageSegments({
  jp = "",
  romaji = "",
  en = "",
  segments = null,
} = {}) {
  const safeJp = String(jp || "");
  const safeRomaji = String(romaji || "");
  const safeEn = String(en || "");

  // Tier 1: Explicit segments array
  if (
    Array.isArray(segments) &&
    segments.length > 0 &&
    segments.every(
      (s) =>
        s &&
        typeof s === "object" &&
        typeof s.jp === "string" &&
        s.jp.trim().length > 0
    )
  ) {
    const normSegments = segments.map((s, idx) => ({
      id: idx,
      jp: String(s.jp),
      romaji: String(s.romaji ?? "").trim(),
      en: String(s.en ?? "").trim() || String(s.romaji ?? "").trim() || stripFurigana(s.jp).trim(),
    }));
    const jpTokens = normSegments.map((seg) => ({ text: seg.jp, seg: seg.id }));
    const romajiTokens = buildRomajiTokensFromSegments(normSegments, safeRomaji);
    const enTokens = alignEnFromExplicitSegments(normSegments, safeEn);
    return {
      segments: normSegments,
      jpTokens,
      romajiTokens,
      enTokens,
    };
  }

  // Tier 2: Curated SENSEI_TURN_SEGMENTS lookup
  const strippedKey = stripFurigana(safeJp).trim();
  const rawKey = safeJp.trim();
  const curated =
    (strippedKey && SENSEI_TURN_SEGMENTS?.[strippedKey]) ||
    (rawKey && SENSEI_TURN_SEGMENTS?.[rawKey]) ||
    null;

  if (
    curated &&
    typeof curated === "object" &&
    Array.isArray(curated.segments) &&
    curated.segments.length > 0 &&
    Array.isArray(curated.enOrder)
  ) {
    let normSegments = curated.segments.map((s, idx) => ({
      id: s?.id !== undefined && s?.id !== null ? s.id : idx,
      jp: String(s?.jp ?? ""),
      romaji: String(s?.romaji ?? "").trim(),
      en:
        String(s?.en ?? "").trim() ||
        String(s?.romaji ?? "").trim() ||
        stripFurigana(s?.jp ?? "").trim(),
    }));

    // If incoming jp has furigana while curated did not, preserve incoming furigana;
    // when curated already has furigana, keep curated seg.jp directly.
    normSegments = reapplyIncomingFurigana(safeJp, normSegments);

    const jpTokens = normSegments.map((seg) => ({
      text: seg.jp,
      seg: seg.id,
    }));

    const romajiTokens = [];
    for (const seg of normSegments) {
      if (!seg.romaji) continue;
      const isClosingPunct = /^[.,!?;:'")\]}]+$/.test(seg.romaji);
      if (romajiTokens.length > 0 && !isClosingPunct) {
        const prevText = romajiTokens[romajiTokens.length - 1].text;
        if (!/[\s"'(\[]$/.test(prevText)) {
          romajiTokens.push({ text: " ", seg: null });
        }
      }
      romajiTokens.push({ text: seg.romaji, seg: seg.id });
    }

    const enTokens = curated.enOrder.map((item) => ({
      text: String(item?.text ?? ""),
      seg:
        item?.seg !== undefined && item?.seg !== null
          ? item.seg
          : null,
    }));

    return {
      segments: normSegments,
      jpTokens,
      romajiTokens,
      enTokens,
    };
  }

  // Tier 3: Smart automatic bilingual aligner
  return alignAutoTier3(safeJp, safeRomaji, safeEn);
}

// ---------- Public Export #2: renderAlignedMessageHtml ----------

/**
 * Renders aligned Japanese, Romaji, and English lines plus the hidden inspector bar.
 */
export function renderAlignedMessageHtml({
  id = "",
  jp = "",
  romaji = "",
  en = "",
  segments = null,
  showFurigana = true,
  showRomaji = false,
  showEn = false,
  extraJpClass = "jp-md",
} = {}) {
  const msgId = String(id || `aligned-${++autoMsgCounter}`);
  const aligned = alignMessageSegments({ jp, romaji, en, segments });
  const segById = new Map(aligned.segments.map((s) => [String(s.id), s]));

  const hasRomaji = Boolean(showRomaji && romaji);
  const hasEn = Boolean(showEn && en);
  const hasHelper = Boolean((showRomaji && romaji) || (showEn && en));

  const jpInnerHtml = aligned.jpTokens
    .map((t) => {
      if (t.seg === null || t.seg === undefined) {
        return formatJapanese(t.text, { showFurigana });
      }
      const segObj = segById.get(String(t.seg));
      return `<span class="seg-span" data-seg="${escapeHtml(
        String(t.seg)
      )}" data-jp-raw="${escapeHtml(t.text)}" data-seg-romaji="${escapeHtml(
        segObj?.romaji || ""
      )}" data-seg-en="${escapeHtml(
        segObj?.en || ""
      )}" role="button" tabindex="0">${formatJapanese(t.text, {
        showFurigana,
      })}</span>`;
    })
    .join("");

  const romajiLineHtml = hasRomaji
    ? `<div class="aligned-line aligned-line--romaji sensei-romaji">${aligned.romajiTokens
        .map((t) => {
          if (t.seg === null || t.seg === undefined) {
            return escapeHtml(t.text);
          }
          return `<span class="seg-span" data-seg="${escapeHtml(
            String(t.seg)
          )}" role="button" tabindex="0">${escapeHtml(t.text)}</span>`;
        })
        .join("")}</div>`
    : "";

  const enLineHtml = hasEn
    ? `<div class="aligned-line aligned-line--en sensei-en">${aligned.enTokens
        .map((t) => {
          if (t.seg === null || t.seg === undefined) {
            return escapeHtml(t.text);
          }
          return `<span class="seg-span" data-seg="${escapeHtml(
            String(t.seg)
          )}" role="button" tabindex="0">${escapeHtml(t.text)}</span>`;
        })
        .join("")}</div>`
    : "";

  const jpClassSuffix = extraJpClass ? ` ${escapeHtml(extraJpClass)}` : "";

  return (
    `<div class="aligned-msg${hasHelper ? " has-helper-open" : ""}" data-aligned-msg="${escapeHtml(
      msgId
    )}" data-has-romaji="${hasRomaji}" data-has-en="${hasEn}">` +
    `<div class="aligned-line aligned-line--jp${jpClassSuffix}">${jpInnerHtml}</div>` +
    romajiLineHtml +
    enLineHtml +
    `<div class="seg-inspect-bar hidden" data-seg-inspect></div>` +
    `</div>`
  );
}

// ---------- Public Export #3: bindAlignedHighlights ----------

function clearModeClass(msgEl, modeClass) {
  msgEl.querySelectorAll(`.seg-span.${modeClass}`).forEach((el) => {
    el.classList.remove(modeClass);
  });
}

function getInspectBarHtml(msgEl, segId, { isPinned = false } = {}) {
  const escapedSeg = escapeCssSelectorValue(segId);
  const jpSpan =
    msgEl.querySelector(`.aligned-line--jp .seg-span[data-seg="${escapedSeg}"]`) ||
    msgEl.querySelector(`.seg-span[data-seg="${escapedSeg}"]`);
  if (!jpSpan) return "";

  const jpRaw = jpSpan.dataset.jpRaw || jpSpan.textContent || "";
  const segRomaji = jpSpan.dataset.segRomaji || "";
  const segEn = jpSpan.dataset.segEn || "";
  const hasRomaji = msgEl.dataset.hasRomaji === "true";
  const hasEn = msgEl.dataset.hasEn === "true";
  const hasHelper = hasRomaji || hasEn;

  const jpDisplay = formatJapanese(jpRaw, { showFurigana: true });
  const speakBtn = `<button type="button" class="seg-inspect-btn seg-inspect-btn--speak" data-seg-speak="${escapeHtml(
    jpRaw
  )}" aria-label="Speak Japanese phrase">🔊</button>`;
  const unpinBtn = `<button type="button" class="seg-inspect-btn seg-inspect-btn--unpin" data-seg-unpin aria-label="Close word inspector">×</button>`;

  if (!hasHelper) {
    return (
      `<span class="seg-inspect-jp jp">${jpDisplay}</span>` +
      speakBtn +
      `<button type="button" class="seg-inspect-btn seg-inspect-btn--reveal" data-seg-reveal="romaji" data-seg-id="${escapeHtml(
        String(segId)
      )}">Open Aa Romaji</button>` +
      `<button type="button" class="seg-inspect-btn seg-inspect-btn--reveal" data-seg-reveal="en" data-seg-id="${escapeHtml(
        String(segId)
      )}">Open EN English</button>` +
      unpinBtn
    );
  }

  const romajiPart =
    hasRomaji && segRomaji
      ? `<span class="seg-inspect-romaji">${escapeHtml(segRomaji)}</span>`
      : "";
  const enPart =
    hasEn && segEn
      ? `<span class="seg-inspect-en">${escapeHtml(segEn)}</span>`
      : "";

  return (
    `<span class="seg-inspect-jp jp">${jpDisplay}</span>` +
    romajiPart +
    enPart +
    speakBtn +
    (isPinned ? unpinBtn : "")
  );
}

function applyHighlight(msgEl, segId, modeClass) {
  if (!msgEl || segId === null || segId === undefined || segId === "") return;
  const escapedSeg = escapeCssSelectorValue(segId);
  const matching = msgEl.querySelectorAll(`.seg-span[data-seg="${escapedSeg}"]`);
  if (matching.length === 0) return;

  clearModeClass(msgEl, modeClass);
  matching.forEach((el) => el.classList.add(modeClass));

  const inspectBar = msgEl.querySelector("[data-seg-inspect]");
  if (!inspectBar) return;

  const isPinned =
    modeClass === "is-pinned" ||
    Boolean(msgEl.querySelector(".seg-span.is-pinned"));
  const html = getInspectBarHtml(msgEl, segId, { isPinned });
  if (html) {
    inspectBar.innerHTML = html;
    inspectBar.classList.remove("hidden");
  }
}

function restorePinnedOrHideBar(msgEl) {
  const inspectBar = msgEl.querySelector("[data-seg-inspect]");
  if (!inspectBar) return;

  const pinnedSpan = msgEl.querySelector(".seg-span.is-pinned[data-seg]");
  if (pinnedSpan) {
    const pinnedId = pinnedSpan.dataset.seg;
    const html = getInspectBarHtml(msgEl, pinnedId, { isPinned: true });
    if (html) {
      inspectBar.innerHTML = html;
      inspectBar.classList.remove("hidden");
      return;
    }
  }

  inspectBar.classList.add("hidden");
  inspectBar.innerHTML = "";
}

function unpinMessage(msgEl) {
  clearModeClass(msgEl, "is-pinned");
  clearModeClass(msgEl, "is-hovered");
  const inspectBar = msgEl.querySelector("[data-seg-inspect]");
  if (inspectBar) {
    inspectBar.classList.add("hidden");
    inspectBar.innerHTML = "";
  }
}

function togglePinSegment(msgEl, segId) {
  if (!msgEl || segId === null || segId === undefined || segId === "") return;
  const escapedSeg = escapeCssSelectorValue(segId);
  const targetSpan = msgEl.querySelector(`.seg-span[data-seg="${escapedSeg}"]`);
  if (!targetSpan) return;

  if (targetSpan.classList.contains("is-pinned")) {
    unpinMessage(msgEl);
    return;
  }

  applyHighlight(msgEl, segId, "is-pinned");
}

function attachDelegatedListeners(rootEl, record) {
  rootEl.addEventListener("mouseover", (e) => {
    const span = e.target?.closest?.(".seg-span[data-seg]");
    if (!span || !rootEl.contains(span)) return;
    const msgEl = span.closest("[data-aligned-msg]");
    if (!msgEl || !rootEl.contains(msgEl)) return;

    const hasHelper =
      msgEl.dataset.hasRomaji === "true" || msgEl.dataset.hasEn === "true";
    if (!hasHelper) return;

    const segId = span.dataset.seg;
    if (segId === undefined || segId === "") return;
    applyHighlight(msgEl, segId, "is-hovered");
  });

  rootEl.addEventListener("mouseout", (e) => {
    const span = e.target?.closest?.(".seg-span[data-seg]");
    if (!span || !rootEl.contains(span)) return;
    if (e.relatedTarget && span.contains(e.relatedTarget)) return;

    const msgEl = span.closest("[data-aligned-msg]");
    if (!msgEl || !rootEl.contains(msgEl)) return;

    const hasHelper =
      msgEl.dataset.hasRomaji === "true" || msgEl.dataset.hasEn === "true";
    if (!hasHelper) return;

    clearModeClass(msgEl, "is-hovered");

    const nextSpan = e.relatedTarget?.closest?.(".seg-span[data-seg]");
    if (nextSpan && msgEl.contains(nextSpan)) {
      return;
    }

    restorePinnedOrHideBar(msgEl);
  });

  rootEl.addEventListener("click", (e) => {
    const speakBtn = e.target?.closest?.("[data-seg-speak]");
    if (speakBtn && rootEl.contains(speakBtn)) {
      e.stopPropagation();
      const jpRaw = speakBtn.dataset.segSpeak || "";
      speakJapanese(jpRaw, { rate: 0.9 });
      return;
    }

    const unpinBtn = e.target?.closest?.("[data-seg-unpin]");
    if (unpinBtn && rootEl.contains(unpinBtn)) {
      e.stopPropagation();
      const msgEl = unpinBtn.closest("[data-aligned-msg]");
      if (msgEl) unpinMessage(msgEl);
      return;
    }

    const revealBtn = e.target?.closest?.("[data-seg-reveal]");
    if (revealBtn && rootEl.contains(revealBtn)) {
      e.stopPropagation();
      const msgEl = revealBtn.closest("[data-aligned-msg]");
      const msgId = msgEl?.dataset?.alignedMsg || "";
      const layer = revealBtn.dataset.segReveal || "";
      const segId = revealBtn.dataset.segId ?? "";
      record.onRequestReveal?.(msgId, layer, segId);
      return;
    }

    const span = e.target?.closest?.(".seg-span[data-seg]");
    if (!span || !rootEl.contains(span)) return;
    const msgEl = span.closest("[data-aligned-msg]");
    if (!msgEl || !rootEl.contains(msgEl)) return;

    const segId = span.dataset.seg;
    if (segId === undefined || segId === "") return;
    togglePinSegment(msgEl, segId);
  });

  rootEl.addEventListener("keydown", (e) => {
    const span = e.target?.closest?.(".seg-span[data-seg]");
    if (span && rootEl.contains(span)) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const msgEl = span.closest("[data-aligned-msg]");
        const segId = span.dataset.seg;
        if (msgEl && segId !== undefined && segId !== "") {
          togglePinSegment(msgEl, segId);
        }
        return;
      }
      if (e.key === "Escape") {
        const msgEl = span.closest("[data-aligned-msg]");
        if (msgEl) unpinMessage(msgEl);
        return;
      }
    }

    if (e.key === "Escape") {
      const inspectBar = e.target?.closest?.("[data-seg-inspect]");
      const msgEl = inspectBar?.closest?.("[data-aligned-msg]");
      if (msgEl && rootEl.contains(msgEl)) {
        unpinMessage(msgEl);
      }
    }
  });
}

/**
 * Binds delegated hover, click, keyboard, speak, and reveal behaviors onto a container root.
 */
export function bindAlignedHighlights(
  rootEl,
  { onRequestReveal = null, initialPin = null } = {}
) {
  if (!rootEl || typeof rootEl.addEventListener !== "function") {
    return;
  }

  const existing = boundRoots.get(rootEl);
  if (existing) {
    existing.onRequestReveal =
      typeof onRequestReveal === "function" ? onRequestReveal : null;
  } else {
    const record = {
      onRequestReveal:
        typeof onRequestReveal === "function" ? onRequestReveal : null,
    };
    boundRoots.set(rootEl, record);
    attachDelegatedListeners(rootEl, record);
  }

  if (
    initialPin &&
    initialPin.msgId !== null &&
    initialPin.msgId !== undefined &&
    initialPin.msgId !== "" &&
    initialPin.segId !== null &&
    initialPin.segId !== undefined &&
    initialPin.segId !== ""
  ) {
    const msgEl = rootEl.querySelector(
      `[data-aligned-msg="${escapeCssSelectorValue(initialPin.msgId)}"]`
    );
    if (msgEl) {
      applyHighlight(msgEl, String(initialPin.segId), "is-pinned");
    }
  }
}
