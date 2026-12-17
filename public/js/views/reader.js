import { GRADED_READINGS } from "../data/readings.js";
import { STARTER_KANJI } from "../data/kana-kanji.js";
import {
  CONJUGATION_WORDS,
  CONJUGATION_FORMS,
  conjugate,
} from "../conjugator.js";
import { speakJapanese, formatJapanese, escapeHtml } from "../audio.js";
import { addXP, addCustomCard, getCustomCards } from "../state.js";

const EXAMPLE_SENTENCES = [
  "私は毎日図書館で日本語を勉強します。",
  "週末に友達と京都へ行きました。",
  "すみません、これはいくらですか。",
];

const UNKNOWN_TOKEN_TIP =
  "Tip: Check reading or add this word to My Deck to customize its meaning.";

const PUNCTUATION_ROMAJI = {
  "。": ".",
  "、": ",",
  "！": "!",
  "？": "?",
  "!": "!",
  "?": "?",
  ".": ".",
  ",": ",",
  "「": '"',
  "」": '"',
  "『": '"',
  "』": '"',
  "（": "(",
  "）": ")",
  "(": "(",
  ")": ")",
  "・": " ",
  "〜": "~",
  "…": "...",
  "：": ":",
  ":": ":",
};

const PUNCTUATION_CHARS = new Set(Object.keys(PUNCTUATION_ROMAJI));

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

const BUILTIN_ENTRIES = [
  // Essential particles
  { jp: "は", reading: "は", romaji: "wa", en: "topic marker ('as for...')", pos: "particle", grammarNote: "Written は, pronounced 'wa' when marking the sentence topic." },
  { jp: "が", reading: "が", romaji: "ga", en: "subject marker / 'but'", pos: "particle", grammarNote: "Marks the grammatical subject (especially with new info, existence, ability, or desire)." },
  { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks the noun receiving the action of a transitive verb; pronounced 'o'." },
  { jp: "に", reading: "に", romaji: "ni", en: "at / on / in / to (time, target, location of existence)", pos: "particle", grammarNote: "Marks specific times, destinations, indirect objects, and where something exists." },
  { jp: "で", reading: "で", romaji: "de", en: "at / in (action location) / by means of", pos: "particle", grammarNote: "Marks where an action takes place or the tool/transport/language used." },
  { jp: "へ", reading: "へ", romaji: "e", en: "toward / to (direction)", pos: "particle", grammarNote: "Written へ, pronounced 'e' when marking direction of movement." },
  { jp: "と", reading: "と", romaji: "to", en: "and (complete list) / with (companion) / quote", pos: "particle", grammarNote: "Connects nouns exhaustively, marks who you do something with, or marks quotes." },
  { jp: "も", reading: "も", romaji: "mo", en: "also / too / neither", pos: "particle", grammarNote: "Replaces は, が, or を to add 'also / too'." },
  { jp: "の", reading: "の", romaji: "no", en: "'s / of (possessive or noun modifier)", pos: "particle", grammarNote: "Links two nouns so the first owns, describes, or specifies the second." },
  { jp: "から", reading: "から", romaji: "kara", en: "from / because", pos: "particle", grammarNote: "Marks a starting point in time/place, or gives a reason ('because...')." },
  { jp: "まで", reading: "まで", romaji: "made", en: "until / up to / as far as", pos: "particle", grammarNote: "Marks an ending point in time or space." },
  { jp: "より", reading: "より", romaji: "yori", en: "than (comparison)", pos: "particle", grammarNote: "Used in comparisons: A は B より... ('A is more ... than B')." },
  { jp: "か", reading: "か", romaji: "ka", en: "question marker / 'or'", pos: "particle", grammarNote: "Added at the end of a sentence to make a question, or between nouns for 'or'." },
  { jp: "ね", reading: "ね", romaji: "ne", en: "isn't it? / right? (seeking agreement)", pos: "particle", grammarNote: "Softens a statement at the end of a sentence to invite shared agreement." },
  { jp: "よ", reading: "よ", romaji: "yo", en: "you know / I tell you (new info or emphasis)", pos: "particle", grammarNote: "Adds gentle emphasis when sharing new information with the listener." },
  { jp: "よね", reading: "よね", romaji: "yo ne", en: "right? / isn't that true?", pos: "particle", grammarNote: "Combines よ and ね to confirm shared understanding gently." },
  { jp: "ので", reading: "ので", romaji: "node", en: "because / since (soft reason)", pos: "particle", grammarNote: "Explains a cause or reason objectively and politely." },
  { jp: "けど", reading: "けど", romaji: "kedo", en: "but / although (conversational)", pos: "particle", grammarNote: "Connects contrasting clauses or softens a statement in conversation." },
  { jp: "けれど", reading: "けれど", romaji: "keredo", en: "but / however", pos: "particle", grammarNote: "Slightly more formal variant of けど ('but / although')." },
  { jp: "けれども", reading: "けれども", romaji: "keredomo", en: "but / however (polite)", pos: "particle", grammarNote: "Polite conjunction meaning 'but' or 'however'." },
  { jp: "たり", reading: "たり", romaji: "tari", en: "doing things like ~ and ~", pos: "particle", grammarNote: "Used with verb た-stems (〜たり〜たりする) to list representative actions." },
  { jp: "など", reading: "など", romaji: "nado", en: "and so on / etc.", pos: "particle", grammarNote: "Follows examples to show the list is not exhaustive." },
  { jp: "や", reading: "や", romaji: "ya", en: "and (among other things)", pos: "particle", grammarNote: "Lists example nouns while implying there may be others." },
  { jp: "だけ", reading: "だけ", romaji: "dake", en: "only / just", pos: "particle", grammarNote: "Limits an amount or item to 'only / just'." },
  { jp: "でも", reading: "でも", romaji: "demo", en: "but / however / or something", pos: "particle", grammarNote: "At sentence start means 'but'; after a noun suggests an example ('or something')." },
  { jp: "しか", reading: "しか", romaji: "shika", en: "nothing but / only (with negative verb)", pos: "particle", grammarNote: "Always pairs with a negative verb to emphasize 'only / nothing more than'." },
  { jp: "って", reading: "って", romaji: "tte", en: "casual topic/quote marker", pos: "particle", grammarNote: "Casual spoken equivalent of と or は." },
  { jp: "のに", reading: "のに", romaji: "noni", en: "even though / despite", pos: "particle", grammarNote: "Expresses an unexpected result or mild surprise ('even though')." },

  // Copulas & auxiliaries
  { jp: "です", reading: "です", romaji: "desu", en: "is / am / are (polite copula)", pos: "copula", grammarNote: "Polite sentence-ending copula attached to nouns and adjectives." },
  { jp: "でした", reading: "でした", romaji: "deshita", en: "was / were (polite past copula)", pos: "copula", grammarNote: "Polite past form of です." },
  { jp: "じゃないです", reading: "じゃないです", romaji: "ja nai desu", en: "is not / am not (polite)", pos: "copula", grammarNote: "Conversational polite negative of です." },
  { jp: "じゃありません", reading: "じゃありません", romaji: "ja arimasen", en: "is not / am not (formal polite)", pos: "copula", grammarNote: "Slightly more formal polite negative of です." },
  { jp: "ではありません", reading: "ではありません", romaji: "dewa arimasen", en: "is not (formal)", pos: "copula", grammarNote: "Formal written/spoken negative of です." },
  { jp: "じゃない", reading: "じゃない", romaji: "ja nai", en: "is not (casual)", pos: "copula", grammarNote: "Casual negative of だ / です." },
  { jp: "だ", reading: "だ", romaji: "da", en: "is / am / are (plain copula)", pos: "copula", grammarNote: "Plain/casual equivalent of です after nouns and na-adjectives." },
  { jp: "だった", reading: "だった", romaji: "datta", en: "was / were (plain past)", pos: "copula", grammarNote: "Plain past form of だ." },
  { jp: "でしょう", reading: "でしょう", romaji: "deshou", en: "probably / right? (polite)", pos: "copula", grammarNote: "Polite tentative form of です ('probably' or seeking confirmation)." },
  { jp: "だろう", reading: "だろう", romaji: "darou", en: "probably (plain)", pos: "copula", grammarNote: "Plain tentative form of だ." },
  { jp: "ます", reading: "ます", romaji: "masu", en: "polite verb ending (present/future)", pos: "auxiliary", grammarNote: "Attaches to a verb's i-stem for polite non-past statements." },
  { jp: "ません", reading: "ません", romaji: "masen", en: "polite negative verb ending", pos: "auxiliary", grammarNote: "Attaches to a verb's i-stem for polite negative ('do not / will not')." },
  { jp: "ました", reading: "ました", romaji: "mashita", en: "polite past verb ending", pos: "auxiliary", grammarNote: "Attaches to a verb's i-stem for polite past ('did')." },
  { jp: "ませんでした", reading: "ませんでした", romaji: "masen deshita", en: "polite past negative verb ending", pos: "auxiliary", grammarNote: "Polite past negative verb ending ('did not')." },
  { jp: "ましょう", reading: "ましょう", romaji: "mashou", en: "let's ~ / shall we ~", pos: "auxiliary", grammarNote: "Polite volitional ending suggesting a shared action." },
  { jp: "ましょうか", reading: "ましょうか", romaji: "mashou ka", en: "shall I / shall we ~?", pos: "auxiliary", grammarNote: "Offers help or suggests doing something together." },
  { jp: "ませんか", reading: "ませんか", romaji: "masen ka", en: "won't you ~? (polite invitation)", pos: "auxiliary", grammarNote: "Polite way to invite someone to do something." },
  { jp: "たいです", reading: "たいです", romaji: "tai desu", en: "want to ~ (polite)", pos: "auxiliary", grammarNote: "Attaches to a verb's stem to express personal desire." },
  { jp: "たい", reading: "たい", romaji: "tai", en: "want to ~ (plain)", pos: "auxiliary", grammarNote: "Desire auxiliary attached to a verb's i-stem." },
  { jp: "ている", reading: "ている", romaji: "te iru", en: "is doing / resulting state (plain)", pos: "auxiliary", grammarNote: "Follows て-form to show ongoing action or current state." },
  { jp: "ています", reading: "ています", romaji: "te imasu", en: "is doing / habitual state (polite)", pos: "auxiliary", grammarNote: "Follows て-form for ongoing action, habit, or resulting state." },
  { jp: "ていました", reading: "ていました", romaji: "te imashita", en: "was doing (polite past progressive)", pos: "auxiliary", grammarNote: "Past progressive / past ongoing state." },
  { jp: "ていますか", reading: "ていますか", romaji: "te imasu ka", en: "are you doing ~? (polite)", pos: "auxiliary", grammarNote: "Polite question asking about an ongoing action or state." },
  { jp: "てください", reading: "てください", romaji: "te kudasai", en: "please do ~", pos: "auxiliary", grammarNote: "Polite request attached after a verb's て-form." },
  { jp: "ください", reading: "ください", romaji: "kudasai", en: "please give / please do", pos: "verb", grammarNote: "Polite request used after noun + を or verb て-form." },
  { jp: "あります", reading: "あります", romaji: "arimasu", en: "there is / have (non-living)", pos: "verb", grammarNote: "Polite form of ある for inanimate existence or possession." },
  { jp: "ありません", reading: "ありません", romaji: "arimasen", en: "there is not / do not have", pos: "verb", grammarNote: "Polite negative of ある." },
  { jp: "います", reading: "います", romaji: "imasu", en: "there is / exist (living)", pos: "verb", grammarNote: "Polite form of いる for people and animals." },
  { jp: "いません", reading: "いません", romaji: "imasen", en: "there is not (living)", pos: "verb", grammarNote: "Polite negative of いる." },
  { jp: "します", reading: "します", romaji: "shimasu", en: "to do (polite)", pos: "verb", grammarNote: "Polite non-past form of the irregular verb する." },
  { jp: "しました", reading: "しました", romaji: "shimashita", en: "did (polite past)", pos: "verb", grammarNote: "Polite past form of the irregular verb する." },
  { jp: "しません", reading: "しません", romaji: "shimasen", en: "do not do (polite)", pos: "verb", grammarNote: "Polite negative form of する." },

  // Pronouns, demonstratives & question words
  { jp: "私", reading: "わたし", romaji: "watashi", en: "I / me", pos: "pronoun", grammarNote: "Standard polite first-person pronoun." },
  { jp: "わたし", reading: "わたし", romaji: "watashi", en: "I / me", pos: "pronoun" },
  { jp: "僕", reading: "ぼく", romaji: "boku", en: "I / me (casual masculine)", pos: "pronoun" },
  { jp: "ぼく", reading: "ぼく", romaji: "boku", en: "I / me (casual masculine)", pos: "pronoun" },
  { jp: "あなた", reading: "あなた", romaji: "anata", en: "you", pos: "pronoun", grammarNote: "Often omitted or replaced with the person's name + さん." },
  { jp: "みんな", reading: "みんな", romaji: "minna", en: "everyone / all", pos: "pronoun" },
  { jp: "これ", reading: "これ", romaji: "kore", en: "this one (near speaker)", pos: "pronoun", grammarNote: "Standalone demonstrative pronoun for items close to the speaker." },
  { jp: "それ", reading: "それ", romaji: "sore", en: "that one (near listener)", pos: "pronoun", grammarNote: "Standalone demonstrative pronoun for items near the listener." },
  { jp: "あれ", reading: "あれ", romaji: "are", en: "that one over there", pos: "pronoun", grammarNote: "Standalone demonstrative pronoun for items far from both speakers." },
  { jp: "どれ", reading: "どれ", romaji: "dore", en: "which one?", pos: "question", grammarNote: "Asks 'which one?' out of three or more choices." },
  { jp: "この", reading: "この", romaji: "kono", en: "this (+ noun)", pos: "pronoun", grammarNote: "Always precedes a noun directly ('this ~')." },
  { jp: "その", reading: "その", romaji: "sono", en: "that (+ noun)", pos: "pronoun", grammarNote: "Always precedes a noun directly ('that ~' near listener)." },
  { jp: "あの", reading: "あの", romaji: "ano", en: "that (+ noun over there)", pos: "pronoun", grammarNote: "Always precedes a noun directly ('that ~ over there')." },
  { jp: "どの", reading: "どの", romaji: "dono", en: "which (+ noun)?", pos: "question", grammarNote: "Always precedes a noun directly ('which ~?')." },
  { jp: "ここ", reading: "ここ", romaji: "koko", en: "here", pos: "pronoun" },
  { jp: "そこ", reading: "そこ", romaji: "soko", en: "there (near listener)", pos: "pronoun" },
  { jp: "あそこ", reading: "あそこ", romaji: "asoko", en: "over there", pos: "pronoun" },
  { jp: "だれ", reading: "だれ", romaji: "dare", en: "who?", pos: "question" },
  { jp: "誰", reading: "だれ", romaji: "dare", en: "who?", pos: "question" },
  { jp: "なに", reading: "なに", romaji: "nani", en: "what?", pos: "question" },
  { jp: "なん", reading: "なん", romaji: "nan", en: "what? (before です/counters)", pos: "question" },
  { jp: "何", reading: "なに", romaji: "nani", en: "what?", pos: "question" },
  { jp: "どこ", reading: "どこ", romaji: "doko", en: "where?", pos: "question" },
  { jp: "いつ", reading: "いつ", romaji: "itsu", en: "when?", pos: "question" },
  { jp: "どう", reading: "どう", romaji: "dou", en: "how?", pos: "question" },
  { jp: "どうして", reading: "どうして", romaji: "doushite", en: "why?", pos: "question" },
  { jp: "なぜ", reading: "なぜ", romaji: "naze", en: "why?", pos: "question" },
  { jp: "いくら", reading: "いくら", romaji: "ikura", en: "how much (price)?", pos: "question" },
  { jp: "いくつ", reading: "いくつ", romaji: "ikutsu", en: "how many / how old?", pos: "question" },
  { jp: "どんな", reading: "どんな", romaji: "donna", en: "what kind of?", pos: "question" },
  { jp: "どちら", reading: "どちら", romaji: "dochira", en: "which way / which (of two)?", pos: "question" },

  // Common beginner expressions, honorifics & core nouns/adverbs
  { jp: "すみません", reading: "すみません", romaji: "sumimasen", en: "excuse me / I'm sorry", pos: "expression" },
  { jp: "ありがとうございます", reading: "ありがとうございます", romaji: "arigatou gozaimasu", en: "thank you very much", pos: "expression" },
  { jp: "ありがとう", reading: "ありがとう", romaji: "arigatou", en: "thank you", pos: "expression" },
  { jp: "おはようございます", reading: "おはようございます", romaji: "ohayou gozaimasu", en: "good morning (polite)", pos: "expression" },
  { jp: "こんにちは", reading: "こんにちは", romaji: "konnichiwa", en: "hello / good afternoon", pos: "expression" },
  { jp: "こんばんは", reading: "こんばんは", romaji: "konbanwa", en: "good evening", pos: "expression" },
  { jp: "お願いします", reading: "おねがいします", romaji: "onegaishimasu", en: "please", pos: "expression" },
  { jp: "おねがいします", reading: "おねがいします", romaji: "onegaishimasu", en: "please", pos: "expression" },
  { jp: "はい", reading: "はい", romaji: "hai", en: "yes", pos: "expression" },
  { jp: "いいえ", reading: "いいえ", romaji: "iie", en: "no", pos: "expression" },
  { jp: "そう", reading: "そう", romaji: "sou", en: "so / like that", pos: "adverb" },
  { jp: "とても", reading: "とても", romaji: "totemo", en: "very", pos: "adverb" },
  { jp: "よく", reading: "よく", romaji: "yoku", en: "often / well", pos: "adverb" },
  { jp: "いつも", reading: "いつも", romaji: "itsumo", en: "always", pos: "adverb" },
  { jp: "ちょっと", reading: "ちょっと", romaji: "chotto", en: "a little / for a moment", pos: "adverb" },
  { jp: "もう", reading: "もう", romaji: "mou", en: "already / more", pos: "adverb" },
  { jp: "まだ", reading: "まだ", romaji: "mada", en: "still / not yet", pos: "adverb" },
  { jp: "いっしょに", reading: "いっしょに", romaji: "issho ni", en: "together", pos: "adverb" },
  { jp: "一緒に", reading: "いっしょに", romaji: "issho ni", en: "together", pos: "adverb" },
  { jp: "毎日", reading: "まいにち", romaji: "mainichi", en: "every day", pos: "noun" },
  { jp: "週末", reading: "しゅうまつ", romaji: "shuumatsu", en: "weekend", pos: "noun" },
  { jp: "今日", reading: "きょう", romaji: "kyou", en: "today", pos: "noun" },
  { jp: "明日", reading: "あした", romaji: "ashita", en: "tomorrow", pos: "noun" },
  { jp: "昨日", reading: "きのう", romaji: "kinou", en: "yesterday", pos: "noun" },
  { jp: "今週", reading: "こんしゅう", romaji: "konshuu", en: "this week", pos: "noun" },
  { jp: "来週", reading: "らいしゅう", romaji: "raishuu", en: "next week", pos: "noun" },
  { jp: "先週", reading: "せんしゅう", romaji: "senshuu", en: "last week", pos: "noun" },
  { jp: "図書館", reading: "としょかん", romaji: "toshokan", en: "library", pos: "noun" },
  { jp: "京都", reading: "きょうと", romaji: "kyouto", en: "Kyoto", pos: "noun" },
  { jp: "東京", reading: "とうきょう", romaji: "toukyou", en: "Tokyo", pos: "noun" },
  { jp: "大阪", reading: "おおさか", romaji: "oosaka", en: "Osaka", pos: "noun" },
  { jp: "日本", reading: "にほん", romaji: "nihon", en: "Japan", pos: "noun" },
  { jp: "日本語", reading: "にほんご", romaji: "nihongo", en: "Japanese language", pos: "noun" },
  { jp: "英語", reading: "えいご", romaji: "eigo", en: "English language", pos: "noun" },
  { jp: "友達", reading: "ともだち", romaji: "tomodachi", en: "friend", pos: "noun" },
  { jp: "友だち", reading: "ともだち", romaji: "tomodachi", en: "friend", pos: "noun" },
  { jp: "さん", reading: "さん", romaji: "san", en: "Mr. / Ms. (polite honorific)", pos: "suffix" },
  { jp: "くん", reading: "くん", romaji: "kun", en: "casual honorific (mostly boys/juniors)", pos: "suffix" },
  { jp: "ちゃん", reading: "ちゃん", romaji: "chan", en: "affectionate suffix", pos: "suffix" },
  { jp: "先生", reading: "せんせい", romaji: "sensei", en: "teacher / instructor", pos: "noun" },
  { jp: "学生", reading: "がくせい", romaji: "gakusei", en: "student", pos: "noun" },
  { jp: "学校", reading: "がっこう", romaji: "gakkou", en: "school", pos: "noun" },
  { jp: "大学", reading: "だいがく", romaji: "daigaku", en: "university", pos: "noun" },
  { jp: "会社", reading: "かいしゃ", romaji: "kaisha", en: "company / workplace", pos: "noun" },
  { jp: "家", reading: "いえ", romaji: "ie", en: "house / home", pos: "noun" },
  { jp: "うち", reading: "うち", romaji: "uchi", en: "home / my place", pos: "noun" },
  { jp: "部屋", reading: "へや", romaji: "heya", en: "room", pos: "noun" },
  { jp: "駅", reading: "えき", romaji: "eki", en: "train station", pos: "noun" },
  { jp: "電車", reading: "でんしゃ", romaji: "densha", en: "train", pos: "noun" },
  { jp: "本", reading: "ほん", romaji: "hon", en: "book", pos: "noun" },
  { jp: "水", reading: "みず", romaji: "mizu", en: "water", pos: "noun" },
  { jp: "お茶", reading: "おちゃ", romaji: "ocha", en: "green tea", pos: "noun" },
  { jp: "コーヒー", reading: "こーひー", romaji: "koohii", en: "coffee", pos: "noun" },
  { jp: "朝ごはん", reading: "あさごはん", romaji: "asagohan", en: "breakfast", pos: "noun" },
  { jp: "昼ごはん", reading: "ひるごはん", romaji: "hirugohan", en: "lunch", pos: "noun" },
  { jp: "晩ごはん", reading: "ばんごはん", romaji: "bangohan", en: "dinner", pos: "noun" },
  { jp: "時間", reading: "じかん", romaji: "jikan", en: "time / hour", pos: "noun" },
  { jp: "仕事", reading: "しごと", romaji: "shigoto", en: "work / job", pos: "noun" },
  { jp: "映画", reading: "えいが", romaji: "eiga", en: "movie", pos: "noun" },
  { jp: "音楽", reading: "おんがく", romaji: "ongaku", en: "music", pos: "noun" },
  { jp: "家族", reading: "かぞく", romaji: "kazoku", en: "family", pos: "noun" },
  { jp: "天気", reading: "てんき", romaji: "tenki", en: "weather", pos: "noun" },
  { jp: "美味しい", reading: "おいしい", romaji: "oishii", en: "delicious", pos: "i-adj" },
  { jp: "楽しい", reading: "たのしい", romaji: "tanoshii", en: "fun / enjoyable", pos: "i-adj" },
  { jp: "新しい", reading: "あたらしい", romaji: "atarashii", en: "new", pos: "i-adj" },
  { jp: "大きい", reading: "おおきい", romaji: "ookii", en: "big / large", pos: "i-adj" },
  { jp: "小さい", reading: "ちいさい", romaji: "chiisai", en: "small / little", pos: "i-adj" },
  { jp: "高い", reading: "たかい", romaji: "takai", en: "expensive / tall", pos: "i-adj" },
  { jp: "安い", reading: "やすい", romaji: "yasui", en: "cheap / inexpensive", pos: "i-adj" },
  { jp: "いい", reading: "いい", romaji: "ii", en: "good", pos: "i-adj" },
  { jp: "そして", reading: "そして", romaji: "soshite", en: "and then", pos: "conjunction" },
  { jp: "それから", reading: "それから", romaji: "sorekara", en: "and then / after that", pos: "conjunction" },
  { jp: "しかし", reading: "しかし", romaji: "shikashi", en: "however", pos: "conjunction" },
];

const viewState = {
  activeTab: "stories", // "stories" | "analyzer"
  activeStoryId: null,
  slowMode: false,
  showEnglish: true,
  selectedToken: null,
  selectedTokenKey: null,
  quizAnswers: {}, // { [qIdx]: optIndex }
  awardedQuizStories: new Set(),
  analyzerText: EXAMPLE_SENTENCES[0],
  analyzerTokens: null,
  analyzerSelectedIdx: null,
};

const playbackState = {
  isPlaying: false,
  activeSentenceIdx: -1,
  sessionId: 0,
  pauseTimerId: null,
  watchTimerId: null,
  currentUtterance: null,
  activeRootEl: null,
};

function stripBracketFurigana(text) {
  return String(text || "").replace(
    /([\u4E00-\u9FFF々ヶヵ〇]+|[ぁ-んァ-ヶーa-zA-Z0-9０-９]+)\[([^\]]+)\]/g,
    "$1"
  );
}

function katakanaToHiragana(str) {
  return String(str || "").replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function isKanaChar(ch) {
  return /[\u3041-\u3096\u30A1-\u30F6ー]/.test(ch || "");
}

function hasKanjiChar(str) {
  return /[\u4E00-\u9FFF々ヶ]/.test(str || "");
}

function isParticlePos(pos) {
  const p = String(pos || "").trim().toLowerCase();
  return p === "particle" || /\bparticle\b/.test(p);
}

function isVerbPos(pos) {
  const p = String(pos || "").trim().toLowerCase();
  return (
    p === "verb" ||
    p === "ru-verb" ||
    p === "u-verb" ||
    p === "ichidan" ||
    p === "godan" ||
    p === "irregular-verb" ||
    /(?:^|[\s\-_/])verb(?:$|[\s\-_/])/.test(p)
  );
}

export function kanaToRomaji(input, { isParticle = false } = {}) {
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

    // Katakana long vowel mark ー repeats the previous vowel
    if (ch === "ー") {
      const lastVowelMatch = /[aeiou]$/.exec(out);
      if (lastVowelMatch) {
        out += lastVowelMatch[0];
      }
      i += 1;
      continue;
    }

    // Small tsu (っ) doubles the following consonant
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

    // 2-char digraphs (yoon & extended katakana combinations)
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

function buildTokenDictionary(ctx) {
  const dict = new Map();
  let maxKeyLen = 1;

  const setEntry = (rawKey, entry, { overwrite = false } = {}) => {
    const key = stripBracketFurigana(rawKey).trim();
    if (!key) return;
    if (!overwrite && dict.has(key)) return;
    const pos = String(entry.pos || "word").trim();
    const reading = String(entry.reading ?? "").trim();
    const computedRomaji =
      String(entry.romaji || "").trim() ||
      (reading ? kanaToRomaji(reading, { isParticle: isParticlePos(pos) }) : "") ||
      (isKanaChar(key[0]) && !hasKanjiChar(key)
        ? kanaToRomaji(key, { isParticle: isParticlePos(pos) })
        : "");

    dict.set(key, {
      jp: key,
      reading: reading || (!hasKanjiChar(key) ? key : ""),
      romaji: computedRomaji,
      en: String(entry.en || "").trim(),
      pos,
      grammarNote: entry.grammarNote ? String(entry.grammarNote).trim() : "",
    });
    if (key.length > maxKeyLen) {
      maxKeyLen = key.length;
    }
  };

  // 1) Built-in particles, copulas, auxiliaries, pronouns, question words & core vocabulary
  for (const item of BUILTIN_ENTRIES) {
    setEntry(item.jp, item, { overwrite: true });
    if (item.reading && item.reading.length >= 2 && item.reading !== item.jp) {
      setEntry(
        item.reading,
        { ...item, jp: item.reading, reading: item.reading },
        { overwrite: false }
      );
    }
  }

  // 2) Graded readings tokens (all 12 stories)
  const stories = Array.isArray(GRADED_READINGS) ? GRADED_READINGS : [];
  for (const story of stories) {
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

  // 3) Conjugator words + generated polite / te / past / ongoing forms
  for (const word of CONJUGATION_WORDS) {
    const pos =
      word.category === "i-adj"
        ? "i-adj"
        : word.category === "na-adj"
        ? "na-adj"
        : "verb";

    setEntry(
      word.dict,
      {
        reading: word.reading,
        romaji: word.romaji,
        en: word.en,
        pos,
        grammarNote: `Dictionary form (${word.category}).`,
      },
      { overwrite: false }
    );

    if (word.reading && word.reading.length >= 2 && word.reading !== word.dict) {
      setEntry(
        word.reading,
        {
          reading: word.reading,
          romaji: word.romaji,
          en: word.en,
          pos,
          grammarNote: `Dictionary form (${word.category}): ${word.dict}.`,
        },
        { overwrite: false }
      );
    }

    for (const formMeta of CONJUGATION_FORMS) {
      const conj = conjugate(word, formMeta.key);
      if (!conj) continue;

      const entry = {
        reading: conj.reading,
        romaji: conj.romaji,
        en: `${word.en} (${formMeta.shortLabel})`,
        pos,
        grammarNote: `${conj.rule} Dictionary form: ${word.dict} (${word.reading}).`,
      };
      setEntry(conj.jp, entry, { overwrite: false });
      if (conj.reading && conj.reading.length >= 2 && conj.reading !== conj.jp) {
        setEntry(conj.reading, entry, { overwrite: false });
      }

      // Extended common polite & progressive endings for verbs
      if (pos === "verb" && formMeta.key === "polite_pres" && conj.jp.endsWith("ます")) {
        const stemJp = conj.jp.slice(0, -2);
        const stemRd = conj.reading.slice(0, -2);
        const stemRom = conj.romaji.endsWith("masu")
          ? conj.romaji.slice(0, -4)
          : conj.romaji;

        const extras = [
          ["ませんでした", "masen deshita", "polite past negative", "Polite past negative form."],
          ["ましょう", "mashou", "let's ~", "Polite volitional ('let's')."],
          ["たいです", "tai desu", "want to ~", "Polite desire form ('want to')."],
          ["たくないです", "takunai desu", "do not want to ~", "Polite negative desire form."],
        ];
        for (const [suf, romSuf, enTag, note] of extras) {
          const exEntry = {
            reading: `${stemRd}${suf}`,
            romaji: `${stemRom}${romSuf}`,
            en: `${word.en} (${enTag})`,
            pos,
            grammarNote: `${note} Dictionary form: ${word.dict} (${word.reading}).`,
          };
          setEntry(`${stemJp}${suf}`, exEntry, { overwrite: false });
          if (stemRd !== stemJp) {
            setEntry(`${stemRd}${suf}`, exEntry, { overwrite: false });
          }
        }
      }

      if (pos === "verb" && formMeta.key === "te") {
        const teExtras = [
          ["います", " imasu", "is doing / habitual", "Ongoing or habitual state (~ています)."],
          ["いる", " iru", "is doing (plain)", "Plain ongoing or habitual state (~ている)."],
          ["いました", " imashita", "was doing", "Past progressive state (~ていました)."],
          ["ください", " kudasai", "please ~", "Polite request (~てください)."],
          ["みます", " mimasu", "try doing ~", "Trying something out (~てみる)."],
          ["みました", " mimashita", "tried doing ~", "Tried doing something (~てみました)."],
        ];
        for (const [suf, romSuf, enTag, note] of teExtras) {
          const teEntry = {
            reading: `${conj.reading}${suf}`,
            romaji: `${conj.romaji}${romSuf}`,
            en: `${word.en} (${enTag})`,
            pos,
            grammarNote: `${note} Dictionary form: ${word.dict} (${word.reading}).`,
          };
          setEntry(`${conj.jp}${suf}`, teEntry, { overwrite: false });
          if (conj.reading !== conj.jp) {
            setEntry(`${conj.reading}${suf}`, teEntry, { overwrite: false });
          }
        }
      }
    }
  }

  // 4) Curriculum vocabulary (ctx.allVocab)
  const vocabList = Array.isArray(ctx?.allVocab) ? ctx.allVocab : [];
  for (const v of vocabList) {
    if (!v || !v.jp) continue;
    const cleanJp = stripBracketFurigana(v.jp);
    setEntry(
      cleanJp,
      {
        reading: v.reading,
        romaji: v.romaji,
        en: v.en,
        pos: v.pos || "word",
        grammarNote: v.lesson ? `From Lesson ${v.lesson} vocabulary.` : "",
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
          grammarNote: `Reading for ${cleanJp} (Lesson ${v.lesson || "core"}).`,
        },
        { overwrite: false }
      );
    }
  }

  // 5) User's saved custom flashcards (prioritize user notes/meanings for custom entries, keep built-in particles intact)
  const customCards = getCustomCards();
  for (const card of customCards) {
    if (!card || !card.jp) continue;
    const existing = dict.get(card.jp);
    const keepParticle = existing && isParticlePos(existing.pos);
    setEntry(
      card.jp,
      {
        reading: card.reading,
        romaji: card.romaji,
        en: card.en || existing?.en || "Custom deck card",
        pos: existing?.pos || "word",
        grammarNote: card.notes || existing?.grammarNote || "Saved in My Deck.",
      },
      { overwrite: !keepParticle }
    );
  }

  // 6) Starter Kanji examples & single-kanji fallback entries
  for (const k of STARTER_KANJI) {
    for (const ex of k.examples || []) {
      if (!ex?.jp) continue;
      setEntry(
        ex.jp,
        {
          reading: ex.reading,
          romaji: kanaToRomaji(ex.reading),
          en: ex.en,
          pos: "word",
          grammarNote: `Kanji example featuring ${k.char} (${k.meaning}).`,
        },
        { overwrite: false }
      );
    }

    const primaryKun = String(k.kunyomi || "")
      .split("・")[0]
      .trim();
    const primaryOn = katakanaToHiragana(
      String(k.onyomi || "")
        .split("・")[0]
        .trim()
    );
    const fallbackReading = primaryKun || primaryOn;

    setEntry(
      k.char,
      {
        reading: fallbackReading,
        romaji: fallbackReading ? kanaToRomaji(fallbackReading) : "",
        en: k.meaning,
        pos: "kanji",
        grammarNote: `Kanji (${k.strokes} strokes) · On: ${k.onyomi || "—"} · Kun: ${k.kunyomi || "—"}`,
      },
      { overwrite: false }
    );
  }

  return { dict, maxKeyLen };
}

function tokenizeSegmentDP(segment, dict, maxKeyLen) {
  const n = segment.length;
  const dp = new Array(n + 1);
  dp[n] = { cost: 0, token: null, next: n };

  const hasDictMatchAt = (pos, minLen = 2) => {
    const upper = Math.min(maxKeyLen, n - pos);
    for (let len = upper; len >= minLen; len -= 1) {
      if (dict.has(segment.slice(pos, pos + len))) return true;
    }
    return false;
  };

  for (let i = n - 1; i >= 0; i -= 1) {
    let best = null;
    const ch = segment[i];
    const script = getCharScript(ch);

    // 1) Try all dictionary matches starting at i
    const upper = Math.min(maxKeyLen, n - i);
    for (let len = upper; len >= 1; len -= 1) {
      const slice = segment.slice(i, i + len);
      const entry = dict.get(slice);
      if (!entry) continue;

      const baseCost =
        entry.pos === "kanji"
          ? 14
          : isParticlePos(entry.pos)
          ? 9.8
          : 10;
      const totalCost = baseCost + len + dp[i + len].cost;
      if (!best || totalCost < best.cost) {
        best = { cost: totalCost, token: { ...entry }, next: i + len };
      }
    }

    // 2) Try contiguous digit or Latin run
    if (script === "digit" || script === "latin") {
      let j = i + 1;
      while (j < n && getCharScript(segment[j]) === script) {
        j += 1;
      }
      const span = segment.slice(i, j);
      const tok =
        script === "digit"
          ? {
              jp: span,
              reading: span,
              romaji: span,
              en: `number (${span})`,
              pos: "number",
            }
          : {
              jp: span,
              reading: span,
              romaji: span,
              en: span,
              pos: "word",
            };
      const totalCost = 10 + span.length + dp[j].cost;
      if (!best || totalCost < best.cost) {
        best = { cost: totalCost, token: tok, next: j };
      }
    }

    // 3) Fallback unknown span (keeps same-script words together without swallowing particles or multi-char matches)
    let j = i + 1;
    while (j < n) {
      const nextCh = segment[j];
      if (hasDictMatchAt(j, 2)) break;

      const nextScript = getCharScript(nextCh);
      if (script === "katakana") {
        if (nextScript !== "katakana") break;
      } else if (script === "hiragana") {
        if (nextScript !== "hiragana") break;
      } else if (script === "kanji") {
        if (
          nextScript !== "kanji" &&
          (nextScript !== "hiragana" || PARTICLE_STOP_CHARS.has(nextCh) || nextCh === "だ")
        ) {
          break;
        }
        if (nextScript === "kanji" && dict.has(nextCh)) {
          break;
        }
      } else {
        break;
      }
      j += 1;
    }

    const unknownJp = segment.slice(i, j);
    const containsKanji = hasKanjiChar(unknownJp);
    const isKatakanaSpan = script === "katakana";
    const autoReading = containsKanji
      ? ""
      : isKatakanaSpan
      ? katakanaToHiragana(unknownJp)
      : unknownJp;
    const autoRomaji = containsKanji ? "" : kanaToRomaji(unknownJp);
    const unknownCost = 30 + unknownJp.length * 15 + dp[j].cost;

    if (!best || unknownCost < best.cost) {
      best = {
        cost: unknownCost,
        token: {
          jp: unknownJp,
          reading: autoReading,
          romaji: autoRomaji,
          en: containsKanji
            ? "Unlisted kanji word"
            : isKatakanaSpan
            ? "Katakana loanword / unlisted term"
            : "Unlisted Japanese word",
          pos: "word",
          grammarNote: UNKNOWN_TOKEN_TIP,
        },
        next: j,
      };
    }

    dp[i] = best;
  }

  const out = [];
  let cur = 0;
  while (cur < n) {
    const node = dp[cur];
    if (!node || !node.token || node.next <= cur) break;
    out.push(node.token);
    cur = node.next;
  }
  return out;
}

function tokenizeJapaneseSentence(text, ctx) {
  const input = String(text || "");
  if (!input.trim()) return [];

  const { dict, maxKeyLen } = buildTokenDictionary(ctx);
  const tokens = [];
  let segStart = -1;

  const flushSegment = (endIdx) => {
    if (segStart === -1 || endIdx <= segStart) return;
    const segment = input.slice(segStart, endIdx);
    tokens.push(...tokenizeSegmentDP(segment, dict, maxKeyLen));
    segStart = -1;
  };

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      flushSegment(i);
      continue;
    }
    if (PUNCTUATION_CHARS.has(ch)) {
      flushSegment(i);
      tokens.push({
        jp: ch,
        reading: ch,
        romaji: PUNCTUATION_ROMAJI[ch] || "",
        en: "punctuation",
        pos: "punct",
      });
      continue;
    }
    if (segStart === -1) {
      segStart = i;
    }
  }
  flushSegment(input.length);

  return tokens;
}

function renderTokenInnerHtml(token, showFurigana) {
  const jp = token?.jp || "";
  const reading = token?.reading || "";
  if (
    showFurigana &&
    reading &&
    reading !== jp &&
    hasKanjiChar(jp)
  ) {
    return `<ruby>${escapeHtml(jp)}<rt>${escapeHtml(reading)}</rt></ruby>`;
  }
  return escapeHtml(jp);
}

function joinSentenceRomaji(tokens) {
  let out = "";
  for (const t of tokens || []) {
    const rawRom = String(t?.romaji || "").trim();
    const r =
      rawRom ||
      (t?.pos === "punct" ? PUNCTUATION_ROMAJI[t.jp] || "" : "");

    if (!r) {
      if (t?.jp && t.pos !== "punct") {
        out += out ? ` ${t.jp}` : t.jp;
      }
      continue;
    }

    const isOpeningPunct =
      t?.pos === "punct" &&
      (t.jp === "「" || t.jp === "『" || t.jp === "（" || t.jp === "(");
    const isClosingOrStopPunct =
      !isOpeningPunct &&
      (t?.pos === "punct" || /^[.,!?;:)"'」』）~]+$/.test(r));

    if (isOpeningPunct) {
      out += !out || /\s$/.test(out) ? r : ` ${r}`;
    } else if (isClosingOrStopPunct) {
      out += r;
    } else if (!out || /[\s("'「『（]$/.test(out)) {
      out += r;
    } else {
      out += ` ${r}`;
    }
  }
  return out;
}

function getSentenceText(sentence) {
  if (Array.isArray(sentence?.tokens) && sentence.tokens.length > 0) {
    return sentence.tokens.map((t) => t?.jp || "").join("");
  }
  return stripBracketFurigana(sentence?.jp || "");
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

function clearPlaybackTimers() {
  if (playbackState.pauseTimerId !== null) {
    clearTimeout(playbackState.pauseTimerId);
    playbackState.pauseTimerId = null;
  }
  if (playbackState.watchTimerId !== null) {
    clearInterval(playbackState.watchTimerId);
    playbackState.watchTimerId = null;
  }
}

function syncPlaybackUi(rootEl) {
  if (!rootEl || !document.body.contains(rootEl)) return;
  const playBtn = rootEl.querySelector("#reader-play-story");
  if (playBtn) {
    playBtn.textContent = playbackState.isPlaying ? "⏹ Stop" : "▶ Play Full Story";
    playBtn.classList.toggle("btn-accent", playbackState.isPlaying);
    playBtn.classList.toggle("btn-primary", !playbackState.isPlaying);
  }
  rootEl.querySelectorAll(".reader-sentence[data-sentence-idx]").forEach((row) => {
    const idx = Number(row.dataset.sentenceIdx);
    const active = playbackState.isPlaying && idx === playbackState.activeSentenceIdx;
    row.classList.toggle("is-speaking", active);
  });
}

function stopStoryPlayback({ cancelSpeech = true } = {}) {
  playbackState.sessionId += 1;
  clearPlaybackTimers();
  playbackState.isPlaying = false;
  playbackState.activeSentenceIdx = -1;
  playbackState.currentUtterance = null;

  if (cancelSpeech) {
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } catch (_) {
      // Ignore speech synthesis errors on cleanup
    }
  }

  if (playbackState.activeRootEl) {
    syncPlaybackUi(playbackState.activeRootEl);
  }
}

function startStoryPlayback(story, rootEl, showToast, startIdx = 0) {
  const sentences = Array.isArray(story?.sentences) ? story.sentences : [];
  if (sentences.length === 0) return;

  if (
    typeof window === "undefined" ||
    !("speechSynthesis" in window) ||
    typeof SpeechSynthesisUtterance === "undefined"
  ) {
    showToast("Speech synthesis is unavailable in this browser.", "warning");
    return;
  }

  stopStoryPlayback({ cancelSpeech: true });

  const sessionId = ++playbackState.sessionId;
  playbackState.isPlaying = true;
  playbackState.activeRootEl = rootEl;

  // Guard against route navigation removing rootEl while a long sentence plays
  playbackState.watchTimerId = setInterval(() => {
    if (sessionId !== playbackState.sessionId) return;
    if (!document.body.contains(rootEl)) {
      stopStoryPlayback({ cancelSpeech: true });
    }
  }, 350);

  const speakSentenceAt = (idx) => {
    if (sessionId !== playbackState.sessionId || !document.body.contains(rootEl)) {
      if (sessionId === playbackState.sessionId) {
        stopStoryPlayback({ cancelSpeech: true });
      }
      return;
    }

    if (idx >= sentences.length) {
      stopStoryPlayback({ cancelSpeech: false });
      return;
    }

    playbackState.activeSentenceIdx = idx;
    syncPlaybackUi(rootEl);

    const activeRow = rootEl.querySelector(`.reader-sentence[data-sentence-idx="${idx}"]`);
    try {
      activeRow?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    } catch (_) {
      // Ignore scrollIntoView unsupported options
    }

    const sentenceText = getSentenceText(sentences[idx]).trim();
    if (!sentenceText) {
      speakSentenceAt(idx + 1);
      return;
    }

    try {
      const synth = window.speechSynthesis;
      const utterance = new SpeechSynthesisUtterance(sentenceText);
      utterance.lang = "ja-JP";
      utterance.rate = viewState.slowMode ? 0.7 : 1.0;

      const voice = pickJapaneseVoice(synth);
      if (voice) {
        utterance.voice = voice;
      }

      playbackState.currentUtterance = utterance;

      const advance = () => {
        if (sessionId !== playbackState.sessionId) return;
        if (!document.body.contains(rootEl)) {
          stopStoryPlayback({ cancelSpeech: true });
          return;
        }
        playbackState.pauseTimerId = setTimeout(() => {
          speakSentenceAt(idx + 1);
        }, 260);
      };

      utterance.onend = advance;
      utterance.onerror = () => {
        if (sessionId !== playbackState.sessionId) return;
        stopStoryPlayback({ cancelSpeech: false });
      };

      synth.speak(utterance);
    } catch (_) {
      stopStoryPlayback({ cancelSpeech: false });
      showToast("Could not play story audio.", "warning");
    }
  };

  speakSentenceAt(Math.max(0, startIdx));
}

function getToastFn(ctx) {
  if (ctx && typeof ctx.showToast === "function") {
    return ctx.showToast;
  }
  return (message, type = "info") => {
    const toastRoot = document.getElementById("toast-root");
    if (!toastRoot || !message) return;
    const toast = document.createElement("div");
    toast.className = `toast${type ? ` toast--${type}` : ""}`;
    toast.textContent = String(message);
    toastRoot.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2600);
  };
}

function getPosBadgeClass(pos) {
  if (isParticlePos(pos)) return "badge-accent";
  if (isVerbPos(pos)) return "badge-primary";
  if (/adj/i.test(pos || "")) return "badge-success";
  return "";
}

function isCardSavedInDeck(jp) {
  const target = String(jp || "").trim();
  if (!target) return false;
  return getCustomCards().some((c) => String(c.jp || "").trim() === target);
}

function renderWordInspector(inspectorEl, token, { lesson, sourceTitle, showFurigana, showToast, emptyPrompt }) {
  if (!inspectorEl) return;

  if (!token) {
    inspectorEl.innerHTML = `
      <div class="stack-sm">
        <div class="row-between">
          <h3 class="card-title">Word Inspector</h3>
          <span class="badge">Tap to Inspect</span>
        </div>
        <div class="card-muted">
          <p style="margin: 0;" class="text-muted">${escapeHtml(
            emptyPrompt ||
              "Tap any word or particle in the story to inspect its reading, meaning, and grammar role"
          )}</p>
        </div>
      </div>
    `;
    return;
  }

  const saved = isCardSavedInDeck(token.jp);
  const posLabel = token.pos || "word";
  const badgeClass = getPosBadgeClass(posLabel);
  const speakTarget = token.jp || token.reading || "";
  const readingDiffers = Boolean(token.reading && token.reading !== token.jp);

  inspectorEl.innerHTML = `
    <div class="stack">
      <div class="row-between">
        <h3 class="card-title">Word Inspector</h3>
        <span class="badge ${badgeClass}">${escapeHtml(posLabel)}</span>
      </div>

      <div class="stack-sm">
        <div class="jp-xl" style="line-height: 1.3;">
          ${renderTokenInnerHtml(token, showFurigana)}
        </div>
        ${
          token.reading && (readingDiffers || !hasKanjiChar(token.jp))
            ? `<div class="jp-md text-muted">${escapeHtml(token.reading)}</div>`
            : ""
        }
        ${token.romaji ? `<div class="text-muted" style="font-size: 0.95rem; letter-spacing: 0.01em;">${escapeHtml(token.romaji)}</div>` : ""}
      </div>

      <div class="card-muted stack-sm">
        <div class="text-muted" style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;">
          Meaning
        </div>
        <div style="font-size: 1.05rem; font-weight: 700;">
          ${escapeHtml(token.en || "—")}
        </div>
        ${
          token.grammarNote
            ? `<div style="padding-top: 8px; border-top: 1px solid var(--border); font-size: 0.9rem;">
                 <strong>Grammar Note:</strong> ${formatJapanese(token.grammarNote, { showFurigana })}
               </div>`
            : ""
        }
      </div>

      <div class="row-wrap">
        <button type="button" class="btn btn-secondary btn-sm" id="inspector-listen-normal" aria-label="Listen at normal speed">
          🔊 1.0x
        </button>
        <button type="button" class="btn btn-sm" id="inspector-listen-slow" aria-label="Listen slowly">
          🐢 0.7x
        </button>
      </div>

      <button
        type="button"
        id="inspector-save-btn"
        class="btn ${saved ? "btn-success" : "btn-primary"}"
        ${saved ? "disabled" : ""}
      >
        ${saved ? "✓ Saved in My Deck" : "+ Save to My Deck"}
      </button>
    </div>
  `;

  inspectorEl.querySelector("#inspector-listen-normal")?.addEventListener("click", () => {
    stopStoryPlayback({ cancelSpeech: true });
    speakJapanese(speakTarget, { rate: 1.0 });
  });

  inspectorEl.querySelector("#inspector-listen-slow")?.addEventListener("click", () => {
    stopStoryPlayback({ cancelSpeech: true });
    speakJapanese(speakTarget, { rate: 0.7 });
  });

  const saveBtn = inspectorEl.querySelector("#inspector-save-btn");
  saveBtn?.addEventListener("click", () => {
    if (isCardSavedInDeck(token.jp)) {
      saveBtn.textContent = "✓ Saved in My Deck";
      saveBtn.className = "btn btn-success";
      saveBtn.disabled = true;
      return;
    }

    addCustomCard({
      jp: token.jp,
      reading: token.reading || "",
      romaji: token.romaji || "",
      en: token.en || "",
      lesson: lesson ?? "Reader",
      notes: token.grammarNote || `From Reader: ${sourceTitle || "Story"}`,
    });
    addXP(5, "reader_save");
    showToast(`Saved "${token.jp}" to My Deck (+5 XP)`, "success");

    saveBtn.textContent = "✓ Saved in My Deck";
    saveBtn.className = "btn btn-success";
    saveBtn.disabled = true;
  });
}

function isOptionCorrect(question, opt, optIdx) {
  if (!question) return false;
  if (typeof question.answer === "number") {
    return optIdx === question.answer;
  }
  if (String(opt) === String(question.answer)) {
    return true;
  }
  const options = Array.isArray(question.options) ? question.options : [];
  const hasStringMatch = options.some((o) => String(o) === String(question.answer));
  if (!hasStringMatch && Number.isInteger(Number(question.answer))) {
    return optIdx === Number(question.answer);
  }
  return false;
}

export function renderReader(container, ctx = {}) {
  if (!container) return;

  stopStoryPlayback({ cancelSpeech: true });

  const showToast = getToastFn(ctx);
  const settings = ctx?.state?.settings || {};
  const showFurigana = settings.showFurigana !== false;
  const showRomaji = Boolean(settings.showRomaji);

  const stories = Array.isArray(GRADED_READINGS) ? GRADED_READINGS : [];
  if (!viewState.activeStoryId && stories.length > 0) {
    viewState.activeStoryId = stories[0].id;
  }

  function renderRoot() {
    stopStoryPlayback({ cancelSpeech: true });
    container.innerHTML = "";

    const rootEl = document.createElement("div");
    rootEl.className = "stack-lg reader-view";
    playbackState.activeRootEl = rootEl;

    // Top Segmented Sub-Tabs
    const topBar = document.createElement("div");
    topBar.className = "row-between";

    const segTabs = document.createElement("div");
    segTabs.className = "seg-tabs";
    segTabs.setAttribute("role", "tablist");
    segTabs.setAttribute("aria-label", "Reader Studio modes");

    const tabs = [
      { key: "stories", label: `Graded Stories (${stories.length})` },
      { key: "analyzer", label: "Sentence Breakdown Helper" },
    ];

    for (const tab of tabs) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `seg-tab${viewState.activeTab === tab.key ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(viewState.activeTab === tab.key));
      btn.textContent = tab.label;
      btn.addEventListener("click", () => {
        if (viewState.activeTab === tab.key) return;
        stopStoryPlayback({ cancelSpeech: true });
        viewState.activeTab = tab.key;
        renderRoot();
      });
      segTabs.appendChild(btn);
    }

    topBar.appendChild(segTabs);

    const modeBadge = document.createElement("span");
    modeBadge.className = "badge badge-primary";
    modeBadge.textContent =
      viewState.activeTab === "stories"
        ? "Interactive Graded Reader"
        : "Client-Side Tokenizer";
    topBar.appendChild(modeBadge);

    rootEl.appendChild(topBar);

    if (viewState.activeTab === "stories") {
      renderStoriesTab(rootEl);
    } else {
      renderAnalyzerTab(rootEl);
    }

    container.appendChild(rootEl);
  }

  function renderStoriesTab(rootEl) {
    if (stories.length === 0) {
      const empty = document.createElement("div");
      empty.className = "card";
      empty.innerHTML = `<p class="card-title">No graded stories loaded yet</p><p class="card-subtitle">Stories will appear here once reading data is available.</p>`;
      rootEl.appendChild(empty);
      return;
    }

    const activeStory =
      stories.find((s) => s.id === viewState.activeStoryId) || stories[0];
    viewState.activeStoryId = activeStory.id;

    // 1) Story Selector Strip / List
    const selectorCard = document.createElement("section");
    selectorCard.className = "card stack-sm";
    selectorCard.setAttribute("aria-label", "Story selector");

    const selectorHeader = document.createElement("div");
    selectorHeader.className = "row-between";
    selectorHeader.innerHTML = `
      <div>
        <h2 class="card-title">Graded Stories</h2>
        <p class="card-subtitle">Choose a beginner-friendly story matched to your lesson progress.</p>
      </div>
      <span class="badge">${stories.length} Stories</span>
    `;
    selectorCard.appendChild(selectorHeader);

    const storyListEl = document.createElement("div");
    storyListEl.className = "reader-story-list";

    for (const story of stories) {
      const isActive = story.id === activeStory.id;
      const isDone = viewState.awardedQuizStories.has(story.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `reader-story-item${isActive ? " active" : ""}`;
      btn.setAttribute("aria-pressed", String(isActive));
      btn.innerHTML = `
        <div class="row-between" style="width: 100%; gap: 6px;">
          <span class="badge ${isActive ? "badge-primary" : ""}">L${escapeHtml(story.lesson)}</span>
          <span class="badge ${isDone ? "badge-success" : ""}">${isDone ? "✓ " : ""}${escapeHtml(story.level)}</span>
        </div>
        <div style="font-weight: 700; text-align: left;">${escapeHtml(story.title)}</div>
        <div class="jp text-muted" style="font-size: 0.85rem; text-align: left;">${escapeHtml(story.japaneseTitle)}</div>
      `;
      btn.addEventListener("click", () => {
        stopStoryPlayback({ cancelSpeech: true });
        viewState.activeStoryId = story.id;
        viewState.selectedToken = null;
        viewState.selectedTokenKey = null;
        viewState.quizAnswers = {};
        renderRoot();
      });
      storyListEl.appendChild(btn);
    }

    selectorCard.appendChild(storyListEl);
    rootEl.appendChild(selectorCard);

    // 2) Story Header + Toolbar
    const storyHeaderCard = document.createElement("section");
    storyHeaderCard.className = "card stack";

    storyHeaderCard.innerHTML = `
      <div class="row-between" style="align-items: flex-start;">
        <div class="stack-sm" style="flex: 1 1 280px; gap: 6px;">
          <div class="row-wrap">
            <span class="badge badge-primary">Lesson ${escapeHtml(activeStory.lesson)}</span>
            <span class="badge">${escapeHtml(activeStory.level)}</span>
          </div>
          <h2 class="card-title" style="font-size: clamp(1.25rem, 2.3vw, 1.55rem);">
            ${escapeHtml(activeStory.title)}
          </h2>
          <div class="jp-lg" style="color: var(--primary);">
            ${formatJapanese(activeStory.japaneseTitle, { showFurigana })}
          </div>
          ${
            activeStory.summary
              ? `<p class="card-subtitle" style="margin-top: 2px;">${escapeHtml(activeStory.summary)}</p>`
              : ""
          }
        </div>
      </div>
    `;

    const toolbar = document.createElement("div");
    toolbar.className = "row-wrap";
    toolbar.setAttribute("role", "toolbar");
    toolbar.setAttribute("aria-label", "Story reading controls");

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.id = "reader-play-story";
    playBtn.className = "btn btn-primary";
    playBtn.textContent = "▶ Play Full Story";
    playBtn.addEventListener("click", () => {
      if (playbackState.isPlaying) {
        stopStoryPlayback({ cancelSpeech: true });
      } else {
        startStoryPlayback(activeStory, rootEl, showToast, 0);
      }
    });

    const slowBtn = document.createElement("button");
    slowBtn.type = "button";
    slowBtn.id = "reader-slow-toggle";
    slowBtn.className = `pill-btn${viewState.slowMode ? " active" : ""}`;
    slowBtn.setAttribute("aria-pressed", String(viewState.slowMode));
    slowBtn.textContent = "🐢 Slow 0.7x";
    slowBtn.addEventListener("click", () => {
      viewState.slowMode = !viewState.slowMode;
      slowBtn.classList.toggle("active", viewState.slowMode);
      slowBtn.setAttribute("aria-pressed", String(viewState.slowMode));
      if (playbackState.isPlaying) {
        const resumeIdx = Math.max(0, playbackState.activeSentenceIdx);
        startStoryPlayback(activeStory, rootEl, showToast, resumeIdx);
      }
    });

    const enToggleBtn = document.createElement("button");
    enToggleBtn.type = "button";
    enToggleBtn.id = "reader-english-toggle";
    enToggleBtn.className = `pill-btn${viewState.showEnglish ? " active" : ""}`;
    enToggleBtn.setAttribute("aria-pressed", String(viewState.showEnglish));
    enToggleBtn.textContent = "Show English";
    enToggleBtn.addEventListener("click", () => {
      viewState.showEnglish = !viewState.showEnglish;
      enToggleBtn.classList.toggle("active", viewState.showEnglish);
      enToggleBtn.setAttribute("aria-pressed", String(viewState.showEnglish));
      rootEl.querySelectorAll(".reader-sentence-en").forEach((el) => {
        el.classList.toggle("hidden", !viewState.showEnglish);
      });
    });

    toolbar.appendChild(playBtn);
    toolbar.appendChild(slowBtn);
    toolbar.appendChild(enToggleBtn);
    storyHeaderCard.appendChild(toolbar);
    rootEl.appendChild(storyHeaderCard);

    // 3) Interactive Reading Pane (.reader-layout: story sentences + sticky .word-inspector)
    const readerLayout = document.createElement("div");
    readerLayout.className = "reader-layout";

    const storyColumn = document.createElement("div");
    storyColumn.className = "stack";

    const sentencesCard = document.createElement("section");
    sentencesCard.className = "card stack";
    sentencesCard.setAttribute("aria-label", "Story sentences");

    const inspectorEl = document.createElement("aside");
    inspectorEl.className = "card word-inspector";
    inspectorEl.setAttribute("aria-label", "Word Inspector");
    inspectorEl.setAttribute("aria-live", "polite");

    const sentences = Array.isArray(activeStory.sentences) ? activeStory.sentences : [];

    sentences.forEach((sentence, sIdx) => {
      const sentenceRow = document.createElement("div");
      sentenceRow.className = "reader-sentence";
      sentenceRow.dataset.sentenceIdx = String(sIdx);

      const sentenceTop = document.createElement("div");
      sentenceTop.className = "row-between";
      sentenceTop.style.alignItems = "flex-start";

      const tokensWrap = document.createElement("div");
      tokensWrap.className = "reader-tokens-wrap jp-lg";
      tokensWrap.style.flex = "1 1 260px";

      const numBadge = document.createElement("span");
      numBadge.className = "badge";
      numBadge.style.marginRight = "8px";
      numBadge.textContent = String(sIdx + 1);
      tokensWrap.appendChild(numBadge);

      const tokens = Array.isArray(sentence.tokens) ? sentence.tokens : [];
      tokens.forEach((tok, tIdx) => {
        if (!tok) return;
        if (tok.pos === "punct") {
          const punctSpan = document.createElement("span");
          punctSpan.className = "reader-punct";
          punctSpan.textContent = tok.jp || "";
          tokensWrap.appendChild(punctSpan);
          return;
        }

        const tokenKey = `${activeStory.id}:${sIdx}:${tIdx}`;
        const isSelected = viewState.selectedTokenKey === tokenKey;

        const tokBtn = document.createElement("button");
        tokBtn.type = "button";
        const classes = ["reader-token"];
        if (isParticlePos(tok.pos)) classes.push("reader-token--particle");
        if (isVerbPos(tok.pos)) classes.push("reader-token--verb");
        if (isSelected) classes.push("active");
        tokBtn.className = classes.join(" ");
        tokBtn.dataset.tokenKey = tokenKey;
        tokBtn.setAttribute("aria-pressed", String(isSelected));
        tokBtn.innerHTML = renderTokenInnerHtml(tok, showFurigana);

        tokBtn.addEventListener("click", () => {
          viewState.selectedToken = tok;
          viewState.selectedTokenKey = tokenKey;

          storyColumn.querySelectorAll(".reader-token").forEach((el) => {
            const active = el.dataset.tokenKey === tokenKey;
            el.classList.toggle("active", active);
            el.setAttribute("aria-pressed", String(active));
          });

          renderWordInspector(inspectorEl, tok, {
            lesson: activeStory.lesson,
            sourceTitle: activeStory.title,
            showFurigana,
            showToast,
          });
        });

        tokensWrap.appendChild(tokBtn);
      });

      const sentenceAudioBtns = document.createElement("div");
      sentenceAudioBtns.className = "row-wrap";
      sentenceAudioBtns.style.gap = "6px";

      const sentenceText = getSentenceText(sentence);

      const btnNormal = document.createElement("button");
      btnNormal.type = "button";
      btnNormal.className = "btn btn-secondary btn-sm";
      btnNormal.textContent = "🔊 1.0x";
      btnNormal.setAttribute("aria-label", `Play sentence ${sIdx + 1} at normal speed`);
      btnNormal.addEventListener("click", () => {
        stopStoryPlayback({ cancelSpeech: true });
        speakJapanese(sentenceText, { rate: 1.0 });
      });

      const btnSlow = document.createElement("button");
      btnSlow.type = "button";
      btnSlow.className = "btn btn-sm";
      btnSlow.textContent = "🐢 0.7x";
      btnSlow.setAttribute("aria-label", `Play sentence ${sIdx + 1} slowly`);
      btnSlow.addEventListener("click", () => {
        stopStoryPlayback({ cancelSpeech: true });
        speakJapanese(sentenceText, { rate: 0.7 });
      });

      sentenceAudioBtns.appendChild(btnNormal);
      sentenceAudioBtns.appendChild(btnSlow);

      sentenceTop.appendChild(tokensWrap);
      sentenceTop.appendChild(sentenceAudioBtns);
      sentenceRow.appendChild(sentenceTop);

      if (showRomaji) {
        const romajiLine = document.createElement("div");
        romajiLine.className = "romaji reader-sentence-romaji";
        romajiLine.textContent = joinSentenceRomaji(tokens);
        sentenceRow.appendChild(romajiLine);
      }

      if (sentence.en) {
        const enLine = document.createElement("div");
        enLine.className = `reader-sentence-en text-muted${viewState.showEnglish ? "" : " hidden"}`;
        enLine.textContent = sentence.en;
        sentenceRow.appendChild(enLine);
      }

      sentencesCard.appendChild(sentenceRow);
    });

    storyColumn.appendChild(sentencesCard);

    // 4) Comprehension Check below the story
    const questions = Array.isArray(activeStory.questions) ? activeStory.questions : [];
    if (questions.length > 0) {
      const quizCard = document.createElement("section");
      quizCard.className = "card stack";
      quizCard.setAttribute("aria-label", "Comprehension Check");

      const renderQuizContent = () => {
        const answeredCount = questions.filter(
          (_, idx) => viewState.quizAnswers[idx] !== undefined
        ).length;
        const alreadyClaimed = viewState.awardedQuizStories.has(activeStory.id);

        quizCard.innerHTML = `
          <div class="row-between">
            <div>
              <h3 class="card-title">Comprehension Check</h3>
              <p class="card-subtitle">Answer both questions to earn +20 XP for this story.</p>
            </div>
            <span class="badge ${alreadyClaimed ? "badge-success" : "badge-primary"}">
              ${alreadyClaimed ? "✓ +20 XP Earned" : `${answeredCount} / ${questions.length} Answered`}
            </span>
          </div>
        `;

        questions.forEach((q, qIdx) => {
          const chosenIdx = viewState.quizAnswers[qIdx];
          const isAnswered = chosenIdx !== undefined;
          const options = Array.isArray(q.options) ? q.options : [];
          const chosenIsRight = isAnswered
            ? isOptionCorrect(q, options[chosenIdx], chosenIdx)
            : false;

          const qBox = document.createElement("div");
          qBox.className = "card-muted stack-sm";

          const qPrompt = document.createElement("div");
          qPrompt.style.fontWeight = "700";
          qPrompt.innerHTML = `${qIdx + 1}. ${formatJapanese(q.prompt || "", { showFurigana })}`;
          qBox.appendChild(qPrompt);

          const optsGrid = document.createElement("div");
          optsGrid.className = "quiz-options";

          options.forEach((opt, optIdx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "quiz-option";
            btn.disabled = isAnswered;

            const thisIsRight = isOptionCorrect(q, opt, optIdx);
            if (isAnswered) {
              if (thisIsRight) {
                btn.classList.add("is-correct");
              } else if (optIdx === chosenIdx) {
                btn.classList.add("is-wrong");
              }
            }

            btn.innerHTML = `
              <span class="badge" style="flex-shrink: 0;">${String.fromCharCode(65 + optIdx)}</span>
              <span class="jp">${formatJapanese(String(opt), { showFurigana })}</span>
            `;

            btn.addEventListener("click", () => {
              if (viewState.quizAnswers[qIdx] !== undefined) return;
              viewState.quizAnswers[qIdx] = optIdx;

              const totalAnswered = questions.filter(
                (_, i) => viewState.quizAnswers[i] !== undefined
              ).length;

              if (
                totalAnswered >= questions.length &&
                !viewState.awardedQuizStories.has(activeStory.id)
              ) {
                viewState.awardedQuizStories.add(activeStory.id);
                addXP(20, "reader_quiz");
                showToast("Story comprehension complete! +20 XP", "success");
              }

              renderQuizContent();
            });

            optsGrid.appendChild(btn);
          });

          qBox.appendChild(optsGrid);

          if (isAnswered) {
            const feedback = document.createElement("div");
            feedback.className = "stack-sm";
            feedback.style.paddingTop = "6px";
            feedback.style.borderTop = "1px solid var(--border)";
            feedback.innerHTML = `
              <div class="row-wrap">
                <span class="badge ${chosenIsRight ? "badge-success" : "badge-accent"}">
                  ${chosenIsRight ? "✓ Correct!" : "✗ Not quite"}
                </span>
              </div>
              ${
                q.explanation
                  ? `<p style="margin: 0; font-size: 0.92rem;">${formatJapanese(q.explanation, { showFurigana })}</p>`
                  : ""
              }
            `;
            qBox.appendChild(feedback);
          }

          quizCard.appendChild(qBox);
        });
      };

      renderQuizContent();
      storyColumn.appendChild(quizCard);
    }

    renderWordInspector(inspectorEl, viewState.selectedToken, {
      lesson: activeStory.lesson,
      sourceTitle: activeStory.title,
      showFurigana,
      showToast,
    });

    readerLayout.appendChild(storyColumn);
    readerLayout.appendChild(inspectorEl);
    rootEl.appendChild(readerLayout);
  }

  function renderAnalyzerTab(rootEl) {
    if (viewState.analyzerTokens === null && viewState.analyzerText.trim()) {
      viewState.analyzerTokens = tokenizeJapaneseSentence(viewState.analyzerText, ctx);
    }

    const readerLayout = document.createElement("div");
    readerLayout.className = "reader-layout";

    const leftCol = document.createElement("div");
    leftCol.className = "stack";

    const inspectorEl = document.createElement("aside");
    inspectorEl.className = "card word-inspector";
    inspectorEl.setAttribute("aria-label", "Word Inspector");
    inspectorEl.setAttribute("aria-live", "polite");

    // Input Card (.analyzer-box)
    const inputCard = document.createElement("section");
    inputCard.className = "card analyzer-box stack";
    inputCard.setAttribute("aria-label", "Sentence Breakdown Helper");

    inputCard.innerHTML = `
      <div class="row-between">
        <div>
          <h2 class="card-title">Sentence Breakdown Helper</h2>
          <p class="card-subtitle">Type or paste any Japanese sentence to split particles, verbs, and vocabulary.</p>
        </div>
      </div>
    `;

    const textarea = document.createElement("textarea");
    textarea.className = "form-textarea jp";
    textarea.rows = 3;
    textarea.placeholder = "例: 私は毎日図書館で日本語を勉強します。";
    textarea.setAttribute("aria-label", "Japanese sentence to break down");
    textarea.value = viewState.analyzerText;
    textarea.addEventListener("input", () => {
      viewState.analyzerText = textarea.value;
    });
    inputCard.appendChild(textarea);

    const examplesRow = document.createElement("div");
    examplesRow.className = "stack-sm";
    const exLabel = document.createElement("div");
    exLabel.className = "text-muted";
    exLabel.style.fontSize = "0.82rem";
    exLabel.style.fontWeight = "600";
    exLabel.textContent = "Try a beginner example:";
    examplesRow.appendChild(exLabel);

    const exBtnsWrap = document.createElement("div");
    exBtnsWrap.className = "quick-chips";

    for (const sample of EXAMPLE_SENTENCES) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "quick-chip jp";
      chip.textContent = sample;
      chip.addEventListener("click", () => {
        textarea.value = sample;
        viewState.analyzerText = sample;
        runBreakdown();
      });
      exBtnsWrap.appendChild(chip);
    }
    examplesRow.appendChild(exBtnsWrap);
    inputCard.appendChild(examplesRow);

    const actionsRow = document.createElement("div");
    actionsRow.className = "row-wrap";

    const breakBtn = document.createElement("button");
    breakBtn.type = "button";
    breakBtn.id = "analyzer-run-btn";
    breakBtn.className = "btn btn-primary";
    breakBtn.textContent = "Break Down Sentence";

    const listenNormalBtn = document.createElement("button");
    listenNormalBtn.type = "button";
    listenNormalBtn.id = "analyzer-listen-normal";
    listenNormalBtn.className = "btn btn-secondary";
    listenNormalBtn.textContent = "🔊 Listen (1.0x)";
    listenNormalBtn.addEventListener("click", () => {
      const txt = textarea.value.trim();
      if (!txt) {
        showToast("Enter a Japanese sentence first.", "warning");
        return;
      }
      speakJapanese(txt, { rate: 1.0 });
    });

    const listenSlowBtn = document.createElement("button");
    listenSlowBtn.type = "button";
    listenSlowBtn.id = "analyzer-listen-slow";
    listenSlowBtn.className = "btn";
    listenSlowBtn.textContent = "🐢 Slow (0.7x)";
    listenSlowBtn.addEventListener("click", () => {
      const txt = textarea.value.trim();
      if (!txt) {
        showToast("Enter a Japanese sentence first.", "warning");
        return;
      }
      speakJapanese(txt, { rate: 0.7 });
    });

    actionsRow.appendChild(breakBtn);
    actionsRow.appendChild(listenNormalBtn);
    actionsRow.appendChild(listenSlowBtn);
    inputCard.appendChild(actionsRow);

    leftCol.appendChild(inputCard);

    // Breakdown Tray Card
    const trayCard = document.createElement("section");
    trayCard.className = "card stack";
    trayCard.setAttribute("aria-label", "Analyzed word tokens");

    const renderBreakdownTray = () => {
      const tokens = Array.isArray(viewState.analyzerTokens)
        ? viewState.analyzerTokens
        : [];

      trayCard.innerHTML = "";

      const trayHeader = document.createElement("div");
      trayHeader.className = "row-between";
      const nonPunctCount = tokens.filter((t) => t.pos !== "punct").length;
      trayHeader.innerHTML = `
        <div>
          <h3 class="card-title">Breakdown Tray</h3>
          <p class="card-subtitle">Tap any token chip to view its reading, romaji, and grammar role.</p>
        </div>
        <span class="badge">${nonPunctCount} Tokens</span>
      `;
      trayCard.appendChild(trayHeader);

      if (tokens.length === 0) {
        const emptyMsg = document.createElement("div");
        emptyMsg.className = "card-muted text-muted";
        emptyMsg.textContent = "Type a Japanese sentence above and click Break Down Sentence.";
        trayCard.appendChild(emptyMsg);
        return;
      }

      const chipsWrap = document.createElement("div");
      chipsWrap.className = "reader-tokens-wrap jp-lg";
      chipsWrap.style.display = "flex";
      chipsWrap.style.flexWrap = "wrap";
      chipsWrap.style.alignItems = "center";
      chipsWrap.style.gap = "8px";

      tokens.forEach((tok, idx) => {
        if (tok.pos === "punct") {
          const punctSpan = document.createElement("span");
          punctSpan.className = "reader-punct";
          punctSpan.textContent = tok.jp;
          chipsWrap.appendChild(punctSpan);
          return;
        }

        const isSelected = viewState.analyzerSelectedIdx === idx;
        const classes = ["reader-token"];
        if (isParticlePos(tok.pos)) classes.push("reader-token--particle");
        if (isVerbPos(tok.pos)) classes.push("reader-token--verb");
        if (isSelected) classes.push("active");

        const chipBtn = document.createElement("button");
        chipBtn.type = "button";
        chipBtn.className = classes.join(" ");
        chipBtn.dataset.analyzerIdx = String(idx);
        chipBtn.setAttribute("aria-pressed", String(isSelected));
        chipBtn.innerHTML = renderTokenInnerHtml(tok, showFurigana);

        chipBtn.addEventListener("click", () => {
          viewState.analyzerSelectedIdx = idx;
          chipsWrap.querySelectorAll(".reader-token").forEach((el) => {
            const active = Number(el.dataset.analyzerIdx) === idx;
            el.classList.toggle("active", active);
            el.setAttribute("aria-pressed", String(active));
          });
          renderWordInspector(inspectorEl, tok, {
            lesson: "Reader",
            sourceTitle: "Sentence Breakdown",
            showFurigana,
            showToast,
            emptyPrompt:
              "Tap any word or particle in the breakdown tray to inspect its reading, meaning, and grammar role",
          });
        });

        chipsWrap.appendChild(chipBtn);
      });

      trayCard.appendChild(chipsWrap);

      // Full phonetic romaji readout
      const romajiReadout = joinSentenceRomaji(tokens);
      if (romajiReadout) {
        const readoutBox = document.createElement("div");
        readoutBox.className = "card-muted stack-sm";
        readoutBox.innerHTML = `
          <div class="text-muted" style="font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em;">
            Phonetic Romaji Readout
          </div>
          <div class="reader-phonetic-readout" style="font-size: 1rem; font-weight: 600; color: var(--text); letter-spacing: 0.01em;">
            ${escapeHtml(romajiReadout)}
          </div>
        `;
        trayCard.appendChild(readoutBox);
      }

      const legend = document.createElement("div");
      legend.className = "row-wrap";
      legend.innerHTML = `
        <span class="badge badge-accent">Particle</span>
        <span class="badge badge-primary">Verb</span>
        <span class="badge">Noun / Other</span>
      `;
      trayCard.appendChild(legend);
    };

    const runBreakdown = () => {
      const txt = textarea.value;
      viewState.analyzerText = txt;
      if (!txt.trim()) {
        viewState.analyzerTokens = [];
        viewState.analyzerSelectedIdx = null;
        renderBreakdownTray();
        renderWordInspector(inspectorEl, null, {
          lesson: "Reader",
          sourceTitle: "Sentence Breakdown",
          showFurigana,
          showToast,
          emptyPrompt:
            "Tap any word or particle in the breakdown tray to inspect its reading, meaning, and grammar role",
        });
        showToast("Enter a Japanese sentence to break down.", "warning");
        return;
      }

      viewState.analyzerTokens = tokenizeJapaneseSentence(txt, ctx);
      viewState.analyzerSelectedIdx = null;
      renderBreakdownTray();
      renderWordInspector(inspectorEl, null, {
        lesson: "Reader",
        sourceTitle: "Sentence Breakdown",
        showFurigana,
        showToast,
        emptyPrompt:
          "Tap any word or particle in the breakdown tray to inspect its reading, meaning, and grammar role",
      });
    };

    breakBtn.addEventListener("click", runBreakdown);

    renderBreakdownTray();
    const selectedAnalyzerTok =
      viewState.analyzerSelectedIdx !== null &&
      Array.isArray(viewState.analyzerTokens)
        ? viewState.analyzerTokens[viewState.analyzerSelectedIdx] || null
        : null;

    renderWordInspector(inspectorEl, selectedAnalyzerTok, {
      lesson: "Reader",
      sourceTitle: "Sentence Breakdown",
      showFurigana,
      showToast,
      emptyPrompt:
        "Tap any word or particle in the breakdown tray to inspect its reading, meaning, and grammar role",
    });

    leftCol.appendChild(trayCard);
    readerLayout.appendChild(leftCol);
    readerLayout.appendChild(inspectorEl);
    rootEl.appendChild(readerLayout);
  }

  renderRoot();
}
