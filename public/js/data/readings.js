/**
 * KotoPad — Graded Readings (Reader Studio)
 * 12 progressive, 100% original beginner Japanese reading passages (Lessons 1–12).
 * Each token carries clean plain Japanese (without furigana bracket markup), reading,
 * romaji, English gloss, part of speech, and a concise grammar note.
 */

export const GRADED_READINGS = [
  {
    id: "r01",
    lesson: 1,
    level: "N5 Starter",
    title: "University Club Welcome",
    japaneseTitle: "はじめまして！",
    summary: "Mina introduces herself at a university culture club orientation and meets a senior student.",
    sentences: [
      {
        id: "r01-s1",
        en: "Nice to meet you. I am Mina, a first-year student at Sakura University.",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "はじめまして", reading: "はじめまして", romaji: "hajimemashite", en: "nice to meet you", pos: "expression", grammarNote: "Standard polite greeting used when meeting someone for the first time." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "私", reading: "わたし", romaji: "watashi", en: "I, me", pos: "noun", grammarNote: "Polite first-person pronoun." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Written は, pronounced 'wa' when marking the sentence topic." },
          { jp: "さくら大学", reading: "さくらだいがく", romaji: "Sakura Daigaku", en: "Sakura University", pos: "noun", grammarNote: "University name; 大学 (だいがく) means university." },
          { jp: "の", reading: "の", romaji: "no", en: "of / belonging to", pos: "particle", grammarNote: "Connects nouns: N1 の N2 shows affiliation ('a first-year student of Sakura University')." },
          { jp: "一年生", reading: "いちねんせい", romaji: "ichinensei", en: "first-year student", pos: "noun", grammarNote: "Combines 一 (いち, one) + 年生 (ねんせい, year student)." },
          { jp: "の", reading: "の", romaji: "no", en: "who is / appositive linker", pos: "particle", grammarNote: "Links a description (first-year student) to a name (Mina)." },
          { jp: "ミナ", reading: "ミナ", romaji: "Mina", en: "Mina", pos: "noun", grammarNote: "Given name written in katakana." },
          { jp: "です", reading: "です", romaji: "desu", en: "am / is (polite)", pos: "verb", grammarNote: "Polite copula ending a noun statement." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r01-s2",
        en: "My major is Japanese. I am from Canada.",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "専門", reading: "せんもん", romaji: "senmon", en: "academic major", pos: "noun", grammarNote: "Topic of the sentence; 'my' is understood from context." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks 専門 (major) as the topic." },
          { jp: "日本語", reading: "にほんご", romaji: "nihongo", en: "Japanese language", pos: "noun", grammarNote: "日本 (Japan) + 語 (language)." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula finishing the A は B です pattern." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "出身", reading: "しゅっしん", romaji: "shusshin", en: "hometown / origin", pos: "noun", grammarNote: "Used to state where someone comes from." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks 出身 (hometown/origin) as the new topic." },
          { jp: "カナダ", reading: "カナダ", romaji: "Kanada", en: "Canada", pos: "noun", grammarNote: "Country name written in katakana." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula ending the statement." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r01-s3",
        en: "Are you also a first-year student, Ren?",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "レン", reading: "レン", romaji: "Ren", en: "Ren", pos: "noun", grammarNote: "First name of the person Mina is speaking to." },
          { jp: "さん", reading: "さん", romaji: "san", en: "Mr. / Ms.", pos: "expression", grammarNote: "Polite name suffix attached to someone else's name (never your own)." },
          { jp: "も", reading: "も", romaji: "mo", en: "also / too", pos: "particle", grammarNote: "Replaces は to mean 'also' or 'too'." },
          { jp: "一年生", reading: "いちねんせい", romaji: "ichinensei", en: "first-year student", pos: "noun", grammarNote: "First-year university student." },
          { jp: "です", reading: "です", romaji: "desu", en: "are / is (polite)", pos: "verb", grammarNote: "Polite copula before the question particle." },
          { jp: "か", reading: "か", romaji: "ka", en: "question marker", pos: "particle", grammarNote: "Turns any polite statement into a yes/no question without changing word order." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r01-s4",
        en: "No, I am a third-year student. Pleased to meet you.",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "いいえ", reading: "いいえ", romaji: "iie", en: "no", pos: "expression", grammarNote: "Polite negative answer to a yes/no question." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "私", reading: "わたし", romaji: "watashi", en: "I", pos: "noun", grammarNote: "Polite first-person pronoun." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks 私 as the topic in contrast to Mina." },
          { jp: "三年生", reading: "さんねんせい", romaji: "sannensei", en: "third-year student", pos: "noun", grammarNote: "三 (さん, three) + 年生 (ねんせい, year student)." },
          { jp: "です", reading: "です", romaji: "desu", en: "am (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "よろしくお願いします", reading: "よろしくおねがいします", romaji: "yoroshiku onegaishimasu", en: "pleased to meet you", pos: "expression", grammarNote: "Closing phrase in introductions asking for goodwill and friendship." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r01-s5",
        en: "It is 2:30 PM right now. Club time is at 3:00.",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "今", reading: "いま", romaji: "ima", en: "now", pos: "noun", grammarNote: "Time word meaning 'right now'." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "午後", reading: "ごご", romaji: "gogo", en: "PM / afternoon", pos: "noun", grammarNote: "Placed before the hour to specify afternoon/evening (AM is 午前)." },
          { jp: "二時半", reading: "にじはん", romaji: "nijihan", en: "2:30", pos: "counter", grammarNote: "二時 (にじ, 2 o'clock) + 半 (はん, half past)." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula stating the current time." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "クラブ", reading: "クラブ", romaji: "kurabu", en: "club", pos: "noun", grammarNote: "Loanword from English 'club'." },
          { jp: "の", reading: "の", romaji: "no", en: "'s / for", pos: "particle", grammarNote: "Connects クラブ and 時間 ('the club's time')." },
          { jp: "時間", reading: "じかん", romaji: "jikan", en: "time / session", pos: "noun", grammarNote: "Refers to scheduled time or duration." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks 'club time' as the topic." },
          { jp: "三時", reading: "さんじ", romaji: "sanji", en: "3 o'clock", pos: "counter", grammarNote: "Number + 時 (じ) tells the hour." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "What year is Mina at Sakura University?",
        options: ["First-year student", "Second-year student", "Third-year student", "Fourth-year student"],
        answer: "First-year student",
        explanation: "Mina introduces herself as さくら大学の一年生のミナです (a first-year student at Sakura University); Ren is the third-year student (三年生)."
      },
      {
        prompt: "What time does the club start?",
        options: ["2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM"],
        answer: "3:00 PM",
        explanation: "It is 2:30 PM right now (午後二時半), and Ren says クラブの時間は三時です (club time is at 3:00)."
      }
    ]
  },

  {
    id: "r02",
    lesson: 2,
    level: "N5 Starter",
    title: "At the Stationery Shop",
    japaneseTitle: "ぶんぼうぐやで",
    summary: "Kaito shops at a small stationery store and asks about notebooks, pens, and prices.",
    sentences: [
      {
        id: "r02-s1",
        en: "Excuse me. How much is this?",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "すみません", reading: "すみません", romaji: "sumimasen", en: "excuse me", pos: "expression", grammarNote: "Polite expression used to get a shopkeeper's attention." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "これ", reading: "これ", romaji: "kore", en: "this (near me)", pos: "noun", grammarNote: "Standalone demonstrative for an item close to the speaker." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks これ as the topic of the question." },
          { jp: "いくら", reading: "いくら", romaji: "ikura", en: "how much", pos: "noun", grammarNote: "Question word used to ask the price of something." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "か", reading: "か", romaji: "ka", en: "question marker", pos: "particle", grammarNote: "Marks the sentence as a polite question." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r02-s2",
        en: "That is 300 yen. This pen is also 300 yen.",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "それ", reading: "それ", romaji: "sore", en: "that (near you)", pos: "noun", grammarNote: "Standalone demonstrative for an item near the listener." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks それ as the topic." },
          { jp: "三百円", reading: "さんびゃくえん", romaji: "sanbyaku-en", en: "300 yen", pos: "counter", grammarNote: "Note the sound change: 百 becomes びゃく after 三 (さん)." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "この", reading: "この", romaji: "kono", en: "this (+ noun)", pos: "adj", grammarNote: "Noun-modifying demonstrative; must always be followed directly by a noun." },
          { jp: "ペン", reading: "ペン", romaji: "pen", en: "pen", pos: "noun", grammarNote: "Loanword from English 'pen'." },
          { jp: "も", reading: "も", romaji: "mo", en: "also / too", pos: "particle", grammarNote: "Indicates that this pen shares the same price (300 yen)." },
          { jp: "三百円", reading: "さんびゃくえん", romaji: "sanbyaku-en", en: "300 yen", pos: "counter", grammarNote: "Yen counter attached to numbers." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r02-s3",
        en: "Then, how much is that blue pen over there?",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "じゃあ", reading: "じゃあ", romaji: "jaa", en: "then / well then", pos: "expression", grammarNote: "Conversational transition word based on what was just said." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "あの", reading: "あの", romaji: "ano", en: "that over there (+ noun)", pos: "adj", grammarNote: "Points to a specific noun far from both speaker and listener." },
          { jp: "青い", reading: "あおい", romaji: "aoi", en: "blue", pos: "adj", grammarNote: "い-adjective placed directly before a noun." },
          { jp: "ペン", reading: "ペン", romaji: "pen", en: "pen", pos: "noun", grammarNote: "Modified by あの and 青い." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks 'that blue pen over there' as the topic." },
          { jp: "いくら", reading: "いくら", romaji: "ikura", en: "how much", pos: "noun", grammarNote: "Asks for the price." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "か", reading: "か", romaji: "ka", en: "question marker", pos: "particle", grammarNote: "Forms a polite question." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r02-s4",
        en: "That over there is not a pen. It is a pencil. It is 150 yen.",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "あれ", reading: "あれ", romaji: "are", en: "that over there", pos: "noun", grammarNote: "Standalone demonstrative for an item away from both speakers." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks あれ as the topic." },
          { jp: "ペン", reading: "ペン", romaji: "pen", en: "pen", pos: "noun", grammarNote: "Noun being negated." },
          { jp: "じゃないです", reading: "じゃないです", romaji: "janai desu", en: "is not (polite)", pos: "verb", grammarNote: "Polite negative form of です for nouns (Noun + じゃないです)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "えんぴつ", reading: "えんぴつ", romaji: "enpitsu", en: "pencil", pos: "noun", grammarNote: "Common stationery word written here in hiragana." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite affirmative copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "百五十円", reading: "ひゃくごじゅうえん", romaji: "hyakugojuu-en", en: "150 yen", pos: "counter", grammarNote: "百 (100) + 五十 (50) + 円 (yen)." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r02-s5",
        en: "I see. Then please give me this notebook and that pencil over there.",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "そうですか", reading: "そうですか", romaji: "sou desu ka", en: "I see / is that so?", pos: "expression", grammarNote: "Natural reaction showing you understood new information." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "じゃあ", reading: "じゃあ", romaji: "jaa", en: "then", pos: "expression", grammarNote: "Conversational 'well then'." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "この", reading: "この", romaji: "kono", en: "this (+ noun)", pos: "adj", grammarNote: "Points to the notebook near the buyer." },
          { jp: "ノート", reading: "ノート", romaji: "nooto", en: "notebook", pos: "noun", grammarNote: "Loanword from 'notebook'." },
          { jp: "と", reading: "と", romaji: "to", en: "and", pos: "particle", grammarNote: "Exhaustive listing particle connecting two nouns ('A and B')." },
          { jp: "あの", reading: "あの", romaji: "ano", en: "that over there (+ noun)", pos: "adj", grammarNote: "Points to the pencil across the counter." },
          { jp: "えんぴつ", reading: "えんぴつ", romaji: "enpitsu", en: "pencil", pos: "noun", grammarNote: "Second item requested." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Written を, pronounced 'o'; marks what you are asking for." },
          { jp: "ください", reading: "ください", romaji: "kudasai", en: "please give me", pos: "verb", grammarNote: "Noun + をください is the go-to phrase for ordering or buying items." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "How much does the notebook Kaito asked about first cost?",
        options: ["150 yen", "200 yen", "300 yen", "450 yen"],
        answer: "300 yen",
        explanation: "The shopkeeper answers それは三百円です (That is 300 yen) when Kaito points to the notebook near him."
      },
      {
        prompt: "What is the blue item over there that costs 150 yen?",
        options: ["A notebook", "A pen", "A pencil", "A bag"],
        answer: "A pencil",
        explanation: "The shopkeeper clarifies あれはペンじゃないです。えんぴつです。百五十円です。 (That is not a pen; it is a pencil for 150 yen.)"
      }
    ]
  },

  {
    id: "r03",
    lesson: 3,
    level: "N5 Starter",
    title: "A Day in Tokyo",
    japaneseTitle: "まいにちのせいかつ",
    summary: "Yuna describes her weekday routine in Tokyo and invites a friend to Shibuya.",
    sentences: [
      {
        id: "r03-s1",
        en: "Every day, I wake up at 7:00 AM.",
        tokens: [
          { jp: "私", reading: "わたし", romaji: "watashi", en: "I", pos: "noun", grammarNote: "Topic of the diary entry." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks 私 as the topic." },
          { jp: "毎日", reading: "まいにち", romaji: "mainichi", en: "every day", pos: "noun", grammarNote: "General/recurring time words like 毎日 do not take the particle に." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "午前", reading: "ごぜん", romaji: "gozen", en: "AM / morning", pos: "noun", grammarNote: "Placed before the clock hour." },
          { jp: "七時", reading: "しちじ", romaji: "shichiji", en: "7 o'clock", pos: "counter", grammarNote: "7 o'clock uses the reading しちじ (not ななじ)." },
          { jp: "に", reading: "に", romaji: "ni", en: "at (specific time)", pos: "particle", grammarNote: "Marks the exact clock time when an action happens." },
          { jp: "起きます", reading: "おきます", romaji: "okimasu", en: "wake up", pos: "verb", grammarNote: "Polite present Ru-verb (dictionary form: 起きる)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r03-s2",
        en: "In the morning, I eat bread and eggs at home. I do not drink coffee.",
        tokens: [
          { jp: "朝", reading: "あさ", romaji: "asa", en: "morning", pos: "noun", grammarNote: "Parts of the day like 朝 generally appear without に." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "うち", reading: "うち", romaji: "uchi", en: "home", pos: "noun", grammarNote: "Means 'home / my house'." },
          { jp: "で", reading: "で", romaji: "de", en: "at (action location)", pos: "particle", grammarNote: "Marks the location where an action (eating) takes place." },
          { jp: "パン", reading: "パン", romaji: "pan", en: "bread", pos: "noun", grammarNote: "Loanword originally from Portuguese 'pão'." },
          { jp: "と", reading: "と", romaji: "to", en: "and", pos: "particle", grammarNote: "Connects two nouns completely." },
          { jp: "たまご", reading: "たまご", romaji: "tamago", en: "egg(s)", pos: "noun", grammarNote: "Japanese nouns do not distinguish singular and plural." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks what is being eaten." },
          { jp: "食べます", reading: "たべます", romaji: "tabemasu", en: "eat", pos: "verb", grammarNote: "Polite present Ru-verb (dictionary form: 食べる)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "コーヒー", reading: "コーヒー", romaji: "koohii", en: "coffee", pos: "noun", grammarNote: "Loanword for coffee." },
          { jp: "は", reading: "は", romaji: "wa", en: "contrastive topic marker", pos: "particle", grammarNote: "Often replaces を in negative sentences to emphasize contrast ('as for coffee, I don't drink it')." },
          { jp: "飲みません", reading: "のみません", romaji: "nomimasen", en: "do not drink", pos: "verb", grammarNote: "Polite negative U-verb (飲む -> 飲みません)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r03-s3",
        en: "At 9:00, I go to the university by train.",
        tokens: [
          { jp: "九時", reading: "くじ", romaji: "kuji", en: "9 o'clock", pos: "counter", grammarNote: "9 o'clock uses the irregular reading くじ (not きゅうじ)." },
          { jp: "に", reading: "に", romaji: "ni", en: "at (time)", pos: "particle", grammarNote: "Marks specific time 9:00." },
          { jp: "電車", reading: "でんしゃ", romaji: "densha", en: "train", pos: "noun", grammarNote: "Common daily transport in Tokyo." },
          { jp: "で", reading: "で", romaji: "de", en: "by (means/transport)", pos: "particle", grammarNote: "Indicates the vehicle or tool used to travel." },
          { jp: "大学", reading: "だいがく", romaji: "daigaku", en: "university", pos: "noun", grammarNote: "Destination noun." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to / toward", pos: "particle", grammarNote: "Written へ, pronounced 'e'; marks direction toward a destination with motion verbs." },
          { jp: "行きます", reading: "いきます", romaji: "ikimasu", en: "go", pos: "verb", grammarNote: "Polite present U-verb (dictionary form: 行く)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r03-s4",
        en: "In the afternoon, I study Japanese at the library.",
        tokens: [
          { jp: "午後", reading: "ごご", romaji: "gogo", en: "afternoon", pos: "noun", grammarNote: "Time period setting the scene." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "図書館", reading: "としょかん", romaji: "toshokan", en: "library", pos: "noun", grammarNote: "Location where studying takes place." },
          { jp: "で", reading: "で", romaji: "de", en: "at (action location)", pos: "particle", grammarNote: "Marks the place where the action happens." },
          { jp: "日本語", reading: "にほんご", romaji: "nihongo", en: "Japanese", pos: "noun", grammarNote: "Direct object of study." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks 日本語 as the object studied." },
          { jp: "勉強します", reading: "べんきょうします", romaji: "benkyou shimasu", en: "study", pos: "verb", grammarNote: "Irregular する-verb combining noun 勉強 with します." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r03-s5",
        en: "On Saturday, would you like to go to Shibuya together?",
        tokens: [
          { jp: "土曜日", reading: "どようび", romaji: "doyoubi", en: "Saturday", pos: "noun", grammarNote: "Day of the week (に after days of the week is optional in casual/friendly speech)." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "いっしょに", reading: "いっしょに", romaji: "issho ni", en: "together", pos: "adverb", grammarNote: "Common adverb used when inviting someone." },
          { jp: "渋谷", reading: "しぶや", romaji: "Shibuya", en: "Shibuya", pos: "noun", grammarNote: "Popular shopping and transit district in Tokyo." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to / toward", pos: "particle", grammarNote: "Pronounced 'e'; marks destination." },
          { jp: "行きません", reading: "いきません", romaji: "ikimasen", en: "won't [we] go", pos: "verb", grammarNote: "Negative polite stem used with か to make an invitation." },
          { jp: "か", reading: "か", romaji: "ka", en: "invitation marker", pos: "particle", grammarNote: "Verb ませんか politely invites someone ('Won't you / Would you like to...?')." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "What does Yuna NOT have in the morning?",
        options: ["Bread", "Eggs", "Coffee", "Breakfast"],
        answer: "Coffee",
        explanation: "Yuna says パンとたまごを食べます (I eat bread and eggs), followed by コーヒーは飲みません (I do not drink coffee)."
      },
      {
        prompt: "Where does Yuna study Japanese in the afternoon?",
        options: ["At home", "At the library", "In Shibuya", "On the train"],
        answer: "At the library",
        explanation: "Sentence 4 states 午後、図書館で日本語を勉強します (In the afternoon, I study Japanese at the library)."
      }
    ]
  },

  {
    id: "r04",
    lesson: 4,
    level: "N5 Core",
    title: "Searching for Lost Keys",
    japaneseTitle: "かぎはどこ？",
    summary: "Daiki checks every spot in his apartment to find his missing keys before heading out.",
    sentences: [
      {
        id: "r04-s1",
        en: "This morning, my house keys were not there.",
        tokens: [
          { jp: "今朝", reading: "けさ", romaji: "kesa", en: "this morning", pos: "noun", grammarNote: "Irregular reading けさ (from 今 + 朝)." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "いえ", reading: "いえ", romaji: "ie", en: "house / home", pos: "noun", grammarNote: "Modifies かぎ via の." },
          { jp: "の", reading: "の", romaji: "no", en: "of / for", pos: "particle", grammarNote: "Connects いえ and かぎ ('house keys')." },
          { jp: "かぎ", reading: "かぎ", romaji: "kagi", en: "key(s)", pos: "noun", grammarNote: "Inanimate object, so existence uses あります / ありませんでした." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Existence verbs (あります・います) mark the existing thing with が." },
          { jp: "ありませんでした", reading: "ありませんでした", romaji: "arimasen deshita", en: "were not (there)", pos: "verb", grammarNote: "Polite past negative of あります ('did not exist / wasn't there')." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r04-s2",
        en: "There were many books on top of the desk. However, the keys were not there.",
        tokens: [
          { jp: "つくえ", reading: "つくえ", romaji: "tsukue", en: "desk", pos: "noun", grammarNote: "Reference object for the position noun 上." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Links つくえ to the spatial noun 上." },
          { jp: "上", reading: "うえ", romaji: "ue", en: "top / on", pos: "noun", grammarNote: "Spatial noun: つくえの上 means 'on top of the desk'." },
          { jp: "に", reading: "に", romaji: "ni", en: "at / in (location)", pos: "particle", grammarNote: "Existence verbs use に (not で) to mark where something is located." },
          { jp: "本", reading: "ほん", romaji: "hon", en: "book(s)", pos: "noun", grammarNote: "Inanimate noun." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Marks what existed on the desk." },
          { jp: "たくさん", reading: "たくさん", romaji: "takusan", en: "many / a lot", pos: "adverb", grammarNote: "Quantifier placed directly before the verb ありました." },
          { jp: "ありました", reading: "ありました", romaji: "arimashita", en: "were (there)", pos: "verb", grammarNote: "Polite past tense of あります for inanimate objects." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "でも", reading: "でも", romaji: "demo", en: "however / but", pos: "expression", grammarNote: "Starts a contrasting sentence." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "かぎ", reading: "かぎ", romaji: "kagi", en: "key(s)", pos: "noun", grammarNote: "Topic of the negative clause." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Replaces が to contrast the keys with the books." },
          { jp: "ありませんでした", reading: "ありませんでした", romaji: "arimasen deshita", en: "were not (there)", pos: "verb", grammarNote: "Polite past negative of あります." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r04-s3",
        en: "I looked under the chair. A cat was there.",
        tokens: [
          { jp: "いす", reading: "いす", romaji: "isu", en: "chair", pos: "noun", grammarNote: "Reference object." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Connects いす and 下." },
          { jp: "下", reading: "した", romaji: "shita", en: "under / below", pos: "noun", grammarNote: "Spatial noun: いすの下 means 'under the chair'." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks the space looked at." },
          { jp: "見ました", reading: "みました", romaji: "mimashita", en: "looked at", pos: "verb", grammarNote: "Polite past tense of 見る (みる, to look/see)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "そこ", reading: "そこ", romaji: "soko", en: "there", pos: "noun", grammarNote: "Place demonstrative referring to under the chair." },
          { jp: "に", reading: "に", romaji: "ni", en: "in / at (location)", pos: "particle", grammarNote: "Marks the location of existence." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Combined に + は highlights 'in that spot'." },
          { jp: "ねこ", reading: "ねこ", romaji: "neko", en: "cat", pos: "noun", grammarNote: "Animate creature, so existence uses いました (not ありました)." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Marks the subject of いました." },
          { jp: "いました", reading: "いました", romaji: "imashita", en: "was (there)", pos: "verb", grammarNote: "Polite past tense of います, used for people and animals." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r04-s4",
        en: "I searched inside my bag too. However, the keys were not there.",
        tokens: [
          { jp: "かばん", reading: "かばん", romaji: "kaban", en: "bag", pos: "noun", grammarNote: "Bag or backpack." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Connects かばん and 中." },
          { jp: "中", reading: "なか", romaji: "naka", en: "inside", pos: "noun", grammarNote: "Spatial noun: かばんの中 means 'inside the bag'." },
          { jp: "も", reading: "も", romaji: "mo", en: "also / too", pos: "particle", grammarNote: "Replaces を to show another place searched." },
          { jp: "さがしました", reading: "さがしました", romaji: "sagashimashita", en: "searched", pos: "verb", grammarNote: "Polite past tense of さがす (to search/look for)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "でも", reading: "でも", romaji: "demo", en: "however", pos: "expression", grammarNote: "Introduces contrast." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "かぎ", reading: "かぎ", romaji: "kagi", en: "key(s)", pos: "noun", grammarNote: "Missing item." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "ありませんでした", reading: "ありませんでした", romaji: "arimasen deshita", en: "were not (there)", pos: "verb", grammarNote: "Polite past negative of あります." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r04-s5",
        en: "Oh, I found them! The keys were behind the TV!",
        tokens: [
          { jp: "あ", reading: "あ", romaji: "a", en: "oh!", pos: "expression", grammarNote: "Exclamation of sudden discovery." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "ありました", reading: "ありました", romaji: "arimashita", en: "here they are! / found them!", pos: "verb", grammarNote: "Past tense ありました is used in Japanese right at the moment you find a lost item!" },
          { jp: "！", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "かぎ", reading: "かぎ", romaji: "kagi", en: "key(s)", pos: "noun", grammarNote: "Topic." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks かぎ as the topic." },
          { jp: "テレビ", reading: "テレビ", romaji: "terebi", en: "TV", pos: "noun", grammarNote: "Loanword shortened from 'television'." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Connects テレビ and 後ろ." },
          { jp: "後ろ", reading: "うしろ", romaji: "ushiro", en: "behind", pos: "noun", grammarNote: "Spatial noun meaning 'behind / back'." },
          { jp: "に", reading: "に", romaji: "ni", en: "at / in (location)", pos: "particle", grammarNote: "Marks the resting location with ありました." },
          { jp: "ありました", reading: "ありました", romaji: "arimashita", en: "were", pos: "verb", grammarNote: "Polite past tense of あります." },
          { jp: "！", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "What did Daiki find under the chair?",
        options: ["His house keys", "Many books", "A cat", "His bag"],
        answer: "A cat",
        explanation: "When Daiki looked under the chair (いすの下を見ました), a cat was there (そこにはねこがいました)."
      },
      {
        prompt: "Where were the keys finally found?",
        options: ["On top of the desk", "Inside the bag", "Under the chair", "Behind the TV"],
        answer: "Behind the TV",
        explanation: "At the end, Daiki finds them behind the TV: かぎはテレビの後ろにありました！"
      }
    ]
  },

  {
    id: "r05",
    lesson: 5,
    level: "N5 Core",
    title: "Weekend Trip to Kamakura",
    japaneseTitle: "かまくらりょこう",
    summary: "Sora visits Kamakura on a sunny weekend and plans a return trip by the sea.",
    sentences: [
      {
        id: "r05-s1",
        en: "On the weekend, I went to Kamakura with a friend.",
        tokens: [
          { jp: "週末", reading: "しゅうまつ", romaji: "shuumatsu", en: "weekend", pos: "noun", grammarNote: "General time word." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "友達", reading: "ともだち", romaji: "tomodachi", en: "friend", pos: "noun", grammarNote: "Companion." },
          { jp: "と", reading: "と", romaji: "to", en: "with", pos: "particle", grammarNote: "When placed after a person + action verb, と means 'together with'." },
          { jp: "かまくら", reading: "かまくら", romaji: "Kamakura", en: "Kamakura", pos: "noun", grammarNote: "Historic coastal city south of Tokyo." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to", pos: "particle", grammarNote: "Marks travel destination." },
          { jp: "行きました", reading: "いきました", romaji: "ikimashita", en: "went", pos: "verb", grammarNote: "Polite past tense of 行く (いく, to go)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r05-s2",
        en: "The weather was good. The old temple was very quiet.",
        tokens: [
          { jp: "天気", reading: "てんき", romaji: "tenki", en: "weather", pos: "noun", grammarNote: "Topic of the first sentence." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "よかった", reading: "よかった", romaji: "yokatta", en: "was good", pos: "adj", grammarNote: "Irregular past form of the い-adjective いい (never *いかった)." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Makes an い-adjective sentence polite (no meaning change)." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "古い", reading: "ふるい", romaji: "furui", en: "old", pos: "adj", grammarNote: "い-adjective modifying お寺 directly." },
          { jp: "お寺", reading: "おてら", romaji: "otera", en: "temple", pos: "noun", grammarNote: "Polite prefix お + 寺 (てら, temple)." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "とても", reading: "とても", romaji: "totemo", en: "very", pos: "adverb", grammarNote: "Degree adverb modifying adjectives." },
          { jp: "静か", reading: "しずか", romaji: "shizuka", en: "quiet", pos: "adj", grammarNote: "な-adjective (looks like it ends in か, not い)." },
          { jp: "でした", reading: "でした", romaji: "deshita", en: "was (polite)", pos: "verb", grammarNote: "Past polite copula used after な-adjectives and nouns." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r05-s3",
        en: "The food at a small shop was delicious. It was not expensive!",
        tokens: [
          { jp: "小さい", reading: "ちいさい", romaji: "chiisai", en: "small", pos: "adj", grammarNote: "い-adjective before おみせ." },
          { jp: "おみせ", reading: "おみせ", romaji: "omise", en: "shop", pos: "noun", grammarNote: "Polite prefix お + みせ (shop)." },
          { jp: "の", reading: "の", romaji: "no", en: "'s / at", pos: "particle", grammarNote: "Connects おみせ and 食べ物." },
          { jp: "食べ物", reading: "たべもの", romaji: "tabemono", en: "food", pos: "noun", grammarNote: "食べる stem + 物 (thing) = food." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks food as the topic." },
          { jp: "おいしかった", reading: "おいしかった", romaji: "oishikatta", en: "was delicious", pos: "adj", grammarNote: "Past form of い-adjective おいしい (drop い, add かった)." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Adds politeness to the い-adjective." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "高くなかった", reading: "たかくなかった", romaji: "takakunakatta", en: "was not expensive", pos: "adj", grammarNote: "Past negative of 高い (たかい): drop い + くなかった." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "！", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r05-s4",
        en: "I love the pretty ocean.",
        tokens: [
          { jp: "私", reading: "わたし", romaji: "watashi", en: "I", pos: "noun", grammarNote: "Experiencer of the liking." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks the person who likes something." },
          { jp: "きれい", reading: "きれい", romaji: "kirei", en: "pretty / clean", pos: "adj", grammarNote: "Watch out! Ends in い, but きれい is actually a な-adjective." },
          { jp: "な", reading: "な", romaji: "na", en: "adjective linker", pos: "particle", grammarNote: "な-adjectives must take な when placed directly before a noun." },
          { jp: "海", reading: "うみ", romaji: "umi", en: "ocean / sea", pos: "noun", grammarNote: "Kamakura sits right on Sagami Bay." },
          { jp: "が", reading: "が", romaji: "ga", en: "object/subject marker", pos: "particle", grammarNote: "好き and 大好き mark the liked thing with が (never を)." },
          { jp: "大好き", reading: "だいすき", romaji: "daisuki", en: "really like / love", pos: "adj", grammarNote: "な-adjective stronger than 好き (すき)." },
          { jp: "です", reading: "です", romaji: "desu", en: "am / is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r05-s5",
        en: "\"Let's go to Kamakura again next month too!\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "来月", reading: "らいげつ", romaji: "raigetsu", en: "next month", pos: "noun", grammarNote: "Time expression; no に needed." },
          { jp: "も", reading: "も", romaji: "mo", en: "also / too", pos: "particle", grammarNote: "Means 'next month too'." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "また", reading: "また", romaji: "mata", en: "again", pos: "adverb", grammarNote: "Adverb meaning 'again'." },
          { jp: "かまくら", reading: "かまくら", romaji: "Kamakura", en: "Kamakura", pos: "noun", grammarNote: "Destination." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to", pos: "particle", grammarNote: "Marks destination." },
          { jp: "行きましょう", reading: "いきましょう", romaji: "ikimashou", en: "let's go", pos: "verb", grammarNote: "Verb stem + ましょう makes an enthusiastic suggestion ('Let's...')." },
          { jp: "！", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "How was the food at the small shop?",
        options: [
          "Expensive and salty",
          "Delicious and not expensive",
          "Quiet and cold",
          "Cheap but not tasty"
        ],
        answer: "Delicious and not expensive",
        explanation: "Sora writes 食べ物はおいしかったです。高くなかったです！ (The food was delicious, and it wasn't expensive!)."
      },
      {
        prompt: "What did they suggest at the end of the story?",
        options: [
          "Moving to Kamakura",
          "Taking a bus tomorrow",
          "Going to Kamakura again next month",
          "Visiting a museum at home"
        ],
        answer: "Going to Kamakura again next month",
        explanation: "来月も、またかまくらへ行きましょう！ uses ましょう to suggest going to Kamakura again next month."
      }
    ]
  },

  {
    id: "r06",
    lesson: 6,
    level: "N5 Core",
    title: "Rules at the Shared Kitchen",
    japaneseTitle: "シェアキッチン",
    summary: "A dorm manager explains the house rules for using the shared kitchen cleanly and safely.",
    sentences: [
      {
        id: "r06-s1",
        en: "Everyone may use this shared kitchen.",
        tokens: [
          { jp: "みなさん", reading: "みなさん", romaji: "minasan", en: "everyone", pos: "noun", grammarNote: "Polite way to address a group of people." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic marker." },
          { jp: "この", reading: "この", romaji: "kono", en: "this", pos: "adj", grammarNote: "Modifies シェアキッチン." },
          { jp: "シェアキッチン", reading: "シェアキッチン", romaji: "shea kitchin", en: "shared kitchen", pos: "noun", grammarNote: "Loanword compound from 'share kitchen'." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks what is used." },
          { jp: "使って", reading: "つかって", romaji: "tsukatte", en: "use (te-form)", pos: "verb", grammarNote: "て-form of 使う (つかう): verbs ending in う take って." },
          { jp: "も", reading: "も", romaji: "mo", en: "even", pos: "particle", grammarNote: "Combines with て-form + いい to grant permission." },
          { jp: "いい", reading: "いい", romaji: "ii", en: "okay / allowed", pos: "adj", grammarNote: "Verb て-form + もいいです means 'you may / it is okay to...'." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r06-s2",
        en: "However, because everyone sleeps, you must not cook from 11:00 PM.",
        tokens: [
          { jp: "でも", reading: "でも", romaji: "demo", en: "however", pos: "expression", grammarNote: "Introduces a rule or exception." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "みんな", reading: "みんな", romaji: "minna", en: "everyone", pos: "noun", grammarNote: "Casual/neutral word for 'everyone'." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Marks the subject inside the reason clause." },
          { jp: "ねます", reading: "ねます", romaji: "nemasu", en: "sleep", pos: "verb", grammarNote: "Polite present of ねる (to sleep)." },
          { jp: "から", reading: "から", romaji: "kara", en: "because", pos: "particle", grammarNote: "Placed at the end of a clause to explain the reason ('because everyone sleeps')." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "夜", reading: "よる", romaji: "yoru", en: "night", pos: "noun", grammarNote: "Specifies night time." },
          { jp: "十一時", reading: "じゅういちじ", romaji: "juuichiji", en: "11 o'clock", pos: "counter", grammarNote: "Hour counter." },
          { jp: "から", reading: "から", romaji: "kara", en: "from", pos: "particle", grammarNote: "After a time noun, から means 'from / starting at' (different from clause-final 'because')." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic/contrast marker", pos: "particle", grammarNote: "Emphasizes 'from 11 PM onward'." },
          { jp: "料理", reading: "りょうり", romaji: "ryouri", en: "cooking", pos: "noun", grammarNote: "Noun paired with をする." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "して", reading: "して", romaji: "shite", en: "do (te-form)", pos: "verb", grammarNote: "て-form of irregular verb する." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic/contrast marker", pos: "particle", grammarNote: "Part of the prohibition pattern てはいけません." },
          { jp: "いけません", reading: "いけません", romaji: "ikemasen", en: "must not", pos: "verb", grammarNote: "Verb て-form + はいけません states a strict rule: 'you must not...'." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r06-s3",
        en: "After cooking, please wash the dishes right away.",
        tokens: [
          { jp: "料理", reading: "りょうり", romaji: "ryouri", en: "cooking", pos: "noun", grammarNote: "Noun before のあとで." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Links 料理 to あと." },
          { jp: "あと", reading: "あと", romaji: "ato", en: "after", pos: "noun", grammarNote: "Noun meaning 'afterward'." },
          { jp: "で", reading: "で", romaji: "de", en: "at / after", pos: "particle", grammarNote: "Noun のあとで means 'after [Noun]'." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "お皿", reading: "おさら", romaji: "osara", en: "dishes / plates", pos: "noun", grammarNote: "Polite prefix お + 皿 (さら, plate)." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks what to wash." },
          { jp: "すぐ", reading: "すぐ", romaji: "sugu", en: "right away", pos: "adverb", grammarNote: "Adverb meaning 'immediately'." },
          { jp: "洗って", reading: "あらって", romaji: "aratte", en: "wash (te-form)", pos: "verb", grammarNote: "て-form of 洗う (あらう)." },
          { jp: "ください", reading: "ください", romaji: "kudasai", en: "please", pos: "verb", grammarNote: "Verb て-form + ください makes a polite request." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r06-s4",
        en: "Please write your own name on your food in the refrigerator.",
        tokens: [
          { jp: "冷蔵庫", reading: "れいぞうこ", romaji: "reizouko", en: "refrigerator", pos: "noun", grammarNote: "Kitchen appliance." },
          { jp: "の", reading: "の", romaji: "no", en: "in / of", pos: "particle", grammarNote: "Links 冷蔵庫 and 食べ物 ('food in the fridge')." },
          { jp: "食べ物", reading: "たべもの", romaji: "tabemono", en: "food", pos: "noun", grammarNote: "Items stored in the fridge." },
          { jp: "に", reading: "に", romaji: "ni", en: "on (target surface)", pos: "particle", grammarNote: "Marks the surface where you write your name." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "自分", reading: "じぶん", romaji: "jibun", en: "oneself / your own", pos: "noun", grammarNote: "Reflexive noun meaning 'oneself'." },
          { jp: "の", reading: "の", romaji: "no", en: "'s", pos: "particle", grammarNote: "Possessive linker: 'your own name'." },
          { jp: "名前", reading: "なまえ", romaji: "namae", en: "name", pos: "noun", grammarNote: "Direct object of 書いてください." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks 名前 as the object written." },
          { jp: "書いて", reading: "かいて", romaji: "kaite", en: "write (te-form)", pos: "verb", grammarNote: "て-form of 書く (かく): く changes to いて." },
          { jp: "ください", reading: "ください", romaji: "kudasai", en: "please", pos: "verb", grammarNote: "Polite request auxiliary." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r06-s5",
        en: "Because the next person uses it too, please wipe the table.",
        tokens: [
          { jp: "つぎ", reading: "つぎ", romaji: "tsugi", en: "next", pos: "noun", grammarNote: "Modifies 人 via の." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Connects つぎ and 人 ('the next person')." },
          { jp: "人", reading: "ひと", romaji: "hito", en: "person", pos: "noun", grammarNote: "Subject of 使います." },
          { jp: "も", reading: "も", romaji: "mo", en: "also / too", pos: "particle", grammarNote: "Means 'the next person too'." },
          { jp: "使います", reading: "つかいます", romaji: "tsukaimasu", en: "uses", pos: "verb", grammarNote: "Polite present of 使う (つかう)." },
          { jp: "から", reading: "から", romaji: "kara", en: "because", pos: "particle", grammarNote: "Gives the reason for wiping the table." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "テーブル", reading: "テーブル", romaji: "teeburu", en: "table", pos: "noun", grammarNote: "Loanword from 'table'." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks テーブル as what to wipe." },
          { jp: "ふいて", reading: "ふいて", romaji: "fuite", en: "wipe (te-form)", pos: "verb", grammarNote: "て-form of ふく (to wipe): く changes to いて." },
          { jp: "ください", reading: "ください", romaji: "kudasai", en: "please", pos: "verb", grammarNote: "Polite request." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "Why must residents not cook from 11:00 PM?",
        options: [
          "The water is turned off",
          "Because everyone sleeps",
          "The kitchen is locked",
          "Only drinks are allowed"
        ],
        answer: "Because everyone sleeps",
        explanation: "The rule states みんながねますから、夜十一時からは料理をしてはいけません (Because everyone sleeps, you must not cook from 11 PM)."
      },
      {
        prompt: "What should you write on your food in the refrigerator?",
        options: ["Your room number", "Today's date", "Your own name", "The food price"],
        answer: "Your own name",
        explanation: "Sentence 4 instructs 冷蔵庫の食べ物に、自分の名前を書いてください (Please write your own name on your food in the refrigerator)."
      }
    ]
  },

  {
    id: "r07",
    lesson: 7,
    level: "N5 Core",
    title: "Photo of My Hometown",
    japaneseTitle: "ふるさとのしゃしん",
    summary: "Hina shows a photo of her hometown and talks about her family and local scenery.",
    sentences: [
      {
        id: "r07-s1",
        en: "This is a photo of my hometown.",
        tokens: [
          { jp: "これ", reading: "これ", romaji: "kore", en: "this", pos: "noun", grammarNote: "Refers to the photo Hina is holding." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "私", reading: "わたし", romaji: "watashi", en: "my / I", pos: "noun", grammarNote: "Possessor." },
          { jp: "の", reading: "の", romaji: "no", en: "'s", pos: "particle", grammarNote: "Links 私 to ふるさと ('my hometown')." },
          { jp: "ふるさと", reading: "ふるさと", romaji: "furusato", en: "hometown", pos: "noun", grammarNote: "Warm word for one's native town or home region." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Links ふるさと to 写真 ('photo of my hometown')." },
          { jp: "写真", reading: "しゃしん", romaji: "shashin", en: "photo", pos: "noun", grammarNote: "Photograph." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r07-s2",
        en: "My parents still live in this town even now.",
        tokens: [
          { jp: "私", reading: "わたし", romaji: "watashi", en: "my", pos: "noun", grammarNote: "Possessor." },
          { jp: "の", reading: "の", romaji: "no", en: "'s", pos: "particle", grammarNote: "Possessive linker." },
          { jp: "両親", reading: "りょうしん", romaji: "ryoushin", en: "parents", pos: "noun", grammarNote: "Both mother and father." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "今", reading: "いま", romaji: "ima", en: "now", pos: "noun", grammarNote: "Emphasizes the present state." },
          { jp: "も", reading: "も", romaji: "mo", en: "even / still", pos: "particle", grammarNote: "今も means 'even now / still'." },
          { jp: "この", reading: "この", romaji: "kono", en: "this", pos: "adj", grammarNote: "Modifies 町." },
          { jp: "町", reading: "まち", romaji: "machi", en: "town", pos: "noun", grammarNote: "Location of residence." },
          { jp: "に", reading: "に", romaji: "ni", en: "in", pos: "particle", grammarNote: "住む (to live) marks the place of residence with に." },
          { jp: "住んで", reading: "すんで", romaji: "sunde", en: "live (te-form)", pos: "verb", grammarNote: "て-form of 住む (すむ): verbs ending in む take んで." },
          { jp: "います", reading: "います", romaji: "imasu", en: "are (ongoing state)", pos: "verb", grammarNote: "V-ている expresses an ongoing state ('currently reside')." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r07-s3",
        en: "In the photo, my father is playing the guitar, and my mother is singing.",
        tokens: [
          { jp: "写真", reading: "しゃしん", romaji: "shashin", en: "photo", pos: "noun", grammarNote: "Frame of reference." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Links 写真 and 中." },
          { jp: "中", reading: "なか", romaji: "naka", en: "inside", pos: "noun", grammarNote: "写真の中 means 'in the photo'." },
          { jp: "で", reading: "で", romaji: "de", en: "in", pos: "particle", grammarNote: "Marks the setting where the actions happen." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "父", reading: "ちち", romaji: "chichi", en: "(my) father", pos: "noun", grammarNote: "Humble/plain word used when referring to your own father." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic of first clause." },
          { jp: "ギター", reading: "ギター", romaji: "gitaa", en: "guitar", pos: "noun", grammarNote: "Loanword from 'guitar'." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Marks instrument played." },
          { jp: "ひいて", reading: "ひいて", romaji: "hiite", en: "play (te-form)", pos: "verb", grammarNote: "て-form of ひく (to play a stringed instrument); chains this clause to the next!" },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "母", reading: "はは", romaji: "haha", en: "(my) mother", pos: "noun", grammarNote: "Word used when talking about your own mother to outsiders." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic of second clause." },
          { jp: "歌って", reading: "うたって", romaji: "utatte", en: "singing (te-form)", pos: "verb", grammarNote: "て-form of 歌う (うたう)." },
          { jp: "います", reading: "います", romaji: "imasu", en: "is (ongoing action)", pos: "verb", grammarNote: "V-ている describes an action in progress ('is singing')." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r07-s4",
        en: "This town is small and very quiet.",
        tokens: [
          { jp: "この", reading: "この", romaji: "kono", en: "this", pos: "adj", grammarNote: "Modifies 町." },
          { jp: "町", reading: "まち", romaji: "machi", en: "town", pos: "noun", grammarNote: "Subject/topic." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic marker." },
          { jp: "小さくて", reading: "ちいさくて", romaji: "chiisakute", en: "is small and", pos: "adj", grammarNote: "て-form of い-adjective 小さい (drop い, add くて) to chain adjectives." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "とても", reading: "とても", romaji: "totemo", en: "very", pos: "adverb", grammarNote: "Intensifies 静か." },
          { jp: "静か", reading: "しずか", romaji: "shizuka", en: "quiet", pos: "adj", grammarNote: "な-adjective." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula ending the sentence." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r07-s5",
        en: "The air is clean, and the food is truly delicious.",
        tokens: [
          { jp: "空気", reading: "くうき", romaji: "kuuki", en: "air", pos: "noun", grammarNote: "Subject of the first clause." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Marks 空気 as the subject." },
          { jp: "きれい", reading: "きれい", romaji: "kirei", en: "clean / fresh", pos: "adj", grammarNote: "な-adjective." },
          { jp: "で", reading: "で", romaji: "de", en: "is ... and", pos: "particle", grammarNote: "て-form linker after a な-adjective or noun (な-Adj + で) to chain clauses." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "食べ物", reading: "たべもの", romaji: "tabemono", en: "food", pos: "noun", grammarNote: "Subject of the second clause." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Marks 食べ物 as the subject." },
          { jp: "本当に", reading: "ほんとうに", romaji: "hontou ni", en: "truly / really", pos: "adverb", grammarNote: "Adverb emphasizing sincerity." },
          { jp: "おいしい", reading: "おいしい", romaji: "oishii", en: "delicious", pos: "adj", grammarNote: "い-adjective." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "Who lives in Hina's hometown right now?",
        options: ["Only her friend", "Her parents", "Her grandparents", "No one"],
        answer: "Her parents",
        explanation: "Sentence 2 says 私の両親は、今もこの町に住んでいます (My parents still live in this town even now)."
      },
      {
        prompt: "What are Hina's father and mother doing in the photo?",
        options: [
          "Cooking and washing dishes",
          "Reading books together",
          "Playing the guitar and singing",
          "Drinking coffee and chatting"
        ],
        answer: "Playing the guitar and singing",
        explanation: "Sentence 3 describes 父はギターをひいて、母は歌っています (My father is playing the guitar, and my mother is singing)."
      }
    ]
  },

  {
    id: "r08",
    lesson: 8,
    level: "N5 Core",
    title: "Casual Coffee Chat",
    japaneseTitle: "ともだちとカフェ",
    summary: "Two friends relax at a cafe and talk casually about hobbies and study habits.",
    sentences: [
      {
        id: "r08-s1",
        en: "\"Kenji, the coffee at this cafe is really delicious, isn't it.\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "ケンジ", reading: "ケンジ", romaji: "Kenji", en: "Kenji", pos: "noun", grammarNote: "Close friends drop -さん when addressing each other casually." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "この", reading: "この", romaji: "kono", en: "this", pos: "adj", grammarNote: "Modifies カフェ." },
          { jp: "カフェ", reading: "カフェ", romaji: "kafe", en: "cafe", pos: "noun", grammarNote: "Loanword." },
          { jp: "の", reading: "の", romaji: "no", en: "'s / at", pos: "particle", grammarNote: "Links カフェ and コーヒー." },
          { jp: "コーヒー", reading: "コーヒー", romaji: "koohii", en: "coffee", pos: "noun", grammarNote: "Topic." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "本当に", reading: "ほんとうに", romaji: "hontou ni", en: "really", pos: "adverb", grammarNote: "Emphasizes おいしい." },
          { jp: "おいしい", reading: "おいしい", romaji: "oishii", en: "delicious", pos: "adj", grammarNote: "Short (casual) form of an い-adjective simply drops です." },
          { jp: "ね", reading: "ね", romaji: "ne", en: "isn't it?", pos: "particle", grammarNote: "Sentence-final particle seeking agreement from the listener." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r08-s2",
        en: "\"Yeah! Because it is quiet here, I like reading books on my days off.\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "うん", reading: "うん", romaji: "un", en: "yeah", pos: "expression", grammarNote: "Casual equivalent of はい." },
          { jp: "！", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "ここ", reading: "ここ", romaji: "koko", en: "here", pos: "noun", grammarNote: "Refers to the cafe." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "静か", reading: "しずか", romaji: "shizuka", en: "quiet", pos: "adj", grammarNote: "な-adjective." },
          { jp: "だ", reading: "だ", romaji: "da", en: "is (casual)", pos: "verb", grammarNote: "Plain/short copula replacing です (required before から in casual speech)." },
          { jp: "から", reading: "から", romaji: "kara", en: "because", pos: "particle", grammarNote: "Gives the reason." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "休み", reading: "やすみ", romaji: "yasumi", en: "day off / rest", pos: "noun", grammarNote: "Modifies 日." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "休みの日 means 'day off'." },
          { jp: "日", reading: "ひ", romaji: "hi", en: "day", pos: "noun", grammarNote: "Specific day." },
          { jp: "に", reading: "に", romaji: "ni", en: "on", pos: "particle", grammarNote: "Marks the time day off." },
          { jp: "本", reading: "ほん", romaji: "hon", en: "books", pos: "noun", grammarNote: "Object of 読む." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "読む", reading: "よむ", romaji: "yomu", en: "read", pos: "verb", grammarNote: "Dictionary (short) form of 読みます." },
          { jp: "の", reading: "の", romaji: "no", en: "doing (~ing)", pos: "particle", grammarNote: "Nominalizer that turns the verb phrase 'read books' into a noun ('reading books')." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Used before 好き." },
          { jp: "好き", reading: "すき", romaji: "suki", en: "like", pos: "adj", grammarNote: "Verb Dict + のが好き means 'like doing...'." },
          { jp: "だ", reading: "だ", romaji: "da", en: "is (casual)", pos: "verb", grammarNote: "Plain copula after a な-adjective." },
          { jp: "よ", reading: "よ", romaji: "yo", en: "(informative/friendly emphasis)", pos: "particle", grammarNote: "Adds friendly emphasis when sharing personal info." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r08-s3",
        en: "\"Then, don't you study much at home?\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "じゃあ", reading: "じゃあ", romaji: "jaa", en: "then", pos: "expression", grammarNote: "Conversational 'then'." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "家", reading: "いえ", romaji: "ie", en: "home", pos: "noun", grammarNote: "Location." },
          { jp: "で", reading: "で", romaji: "de", en: "at", pos: "particle", grammarNote: "Action location." },
          { jp: "は", reading: "は", romaji: "wa", en: "contrastive marker", pos: "particle", grammarNote: "では contrasts 'at home' with 'at the cafe'." },
          { jp: "あまり", reading: "あまり", romaji: "amari", en: "not much", pos: "adverb", grammarNote: "Used together with a negative verb to mean 'not very much'." },
          { jp: "勉強しない", reading: "べんきょうしない", romaji: "benkyou shinai", en: "don't study", pos: "verb", grammarNote: "Present negative short form of 勉強する (する -> しない)." },
          { jp: "？", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r08-s4",
        en: "\"Yeah, because I immediately play games at home, I don't study much there.\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "うん", reading: "うん", romaji: "un", en: "yeah", pos: "expression", grammarNote: "Casual 'yes/yeah' agreeing with a negative question." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "家", reading: "いえ", romaji: "ie", en: "home", pos: "noun", grammarNote: "Place." },
          { jp: "で", reading: "で", romaji: "de", en: "at", pos: "particle", grammarNote: "Action location." },
          { jp: "は", reading: "は", romaji: "wa", en: "contrastive marker", pos: "particle", grammarNote: "Contrasts home with the cafe." },
          { jp: "すぐ", reading: "すぐ", romaji: "sugu", en: "immediately / right away", pos: "adverb", grammarNote: "Adverb." },
          { jp: "ゲーム", reading: "ゲーム", romaji: "geemu", en: "video games", pos: "noun", grammarNote: "Loanword from 'game'." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "する", reading: "する", romaji: "suru", en: "do / play", pos: "verb", grammarNote: "Dictionary (short) form of します." },
          { jp: "から", reading: "から", romaji: "kara", en: "because", pos: "particle", grammarNote: "Short form + から states a reason." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "あまり", reading: "あまり", romaji: "amari", en: "not much", pos: "adverb", grammarNote: "Pairs with negative 勉強しない." },
          { jp: "勉強しない", reading: "べんきょうしない", romaji: "benkyou shinai", en: "don't study", pos: "verb", grammarNote: "Negative short form of 勉強する." },
          { jp: "よ", reading: "よ", romaji: "yo", en: "(emphasis)", pos: "particle", grammarNote: "Friendly sentence-final particle." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r08-s5",
        en: "I think Kenji will come to this cafe tomorrow too.",
        tokens: [
          { jp: "ケンジ", reading: "ケンジ", romaji: "Kenji", en: "Kenji", pos: "noun", grammarNote: "Topic of the narrator's thought." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "あした", reading: "あした", romaji: "ashita", en: "tomorrow", pos: "noun", grammarNote: "Time noun." },
          { jp: "も", reading: "も", romaji: "mo", en: "also / too", pos: "particle", grammarNote: "Means 'tomorrow too'." },
          { jp: "この", reading: "この", romaji: "kono", en: "this", pos: "adj", grammarNote: "Modifies カフェ." },
          { jp: "カフェ", reading: "カフェ", romaji: "kafe", en: "cafe", pos: "noun", grammarNote: "Destination." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to", pos: "particle", grammarNote: "Direction particle." },
          { jp: "来る", reading: "くる", romaji: "kuru", en: "will come", pos: "verb", grammarNote: "Dictionary (short) form of irregular verb 来ます; short forms are required before と思います." },
          { jp: "と", reading: "と", romaji: "to", en: "that (quotation)", pos: "particle", grammarNote: "Quotation particle linking the thought to 思います." },
          { jp: "思います", reading: "おもいます", romaji: "omoimasu", en: "I think", pos: "verb", grammarNote: "Short Form + と思います expresses an opinion or guess ('I think that...')." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "What does Kenji like doing at the cafe on his days off?",
        options: ["Drinking tea", "Reading books", "Playing video games", "Meeting teachers"],
        answer: "Reading books",
        explanation: "Kenji tells his friend 休みの日に本を読むのが好きだよ (I like reading books on my days off)."
      },
      {
        prompt: "Why doesn't Kenji study much at home?",
        options: [
          "His house is too noisy",
          "He does not have a desk",
          "He immediately plays games",
          "He works all day"
        ],
        answer: "He immediately plays games",
        explanation: "Kenji explains 家ではすぐゲームをするから、あまり勉強しないよ (Because I immediately play games at home, I don't study much there)."
      }
    ]
  },

  {
    id: "r09",
    lesson: 9,
    level: "N5 Core",
    title: "My Favorite Ramen Place",
    japaneseTitle: "おいしいラーメンや",
    summary: "Leo describes a cozy neighborhood ramen shop he visited yesterday.",
    sentences: [
      {
        id: "r09-s1",
        en: "Yesterday, I went to a ramen shop that I heard about from a friend.",
        tokens: [
          { jp: "きのう", reading: "きのう", romaji: "kinou", en: "yesterday", pos: "noun", grammarNote: "Time expression; takes no に." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "友達", reading: "ともだち", romaji: "tomodachi", en: "friend", pos: "noun", grammarNote: "Source of information." },
          { jp: "に", reading: "に", romaji: "ni", en: "from", pos: "particle", grammarNote: "With 聞く (to hear/ask), に marks the person you heard from." },
          { jp: "聞いた", reading: "きいた", romaji: "kiita", en: "heard about", pos: "verb", grammarNote: "Past short form of 聞く; placed before ラーメン屋 to modify it ('ramen shop I heard about')." },
          { jp: "ラーメン屋", reading: "らーめんや", romaji: "raamen-ya", en: "ramen shop", pos: "noun", grammarNote: "屋 (や) means shop or restaurant; modified by the clause 友達に聞いた." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to", pos: "particle", grammarNote: "Marks destination." },
          { jp: "行きました", reading: "いきました", romaji: "ikimashita", en: "went", pos: "verb", grammarNote: "Polite past tense." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r09-s2",
        en: "It is a small shop located near the station.",
        tokens: [
          { jp: "それ", reading: "それ", romaji: "sore", en: "it / that", pos: "noun", grammarNote: "Refers back to the ramen shop." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "駅", reading: "えき", romaji: "eki", en: "station", pos: "noun", grammarNote: "Train station." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Links 駅 and 近く." },
          { jp: "近く", reading: "ちかく", romaji: "chikaku", en: "vicinity / near", pos: "noun", grammarNote: "Position noun meaning 'nearby area'." },
          { jp: "に", reading: "に", romaji: "ni", en: "at / in", pos: "particle", grammarNote: "Location marker with ある." },
          { jp: "ある", reading: "ある", romaji: "aru", en: "that exists / located", pos: "verb", grammarNote: "Short present form of あります modifying 小さいお店 ('a small shop that is near the station')." },
          { jp: "小さい", reading: "ちいさい", romaji: "chiisai", en: "small", pos: "adj", grammarNote: "い-adjective modifying お店." },
          { jp: "お店", reading: "おみせ", romaji: "omise", en: "shop", pos: "noun", grammarNote: "Modified by both 駅の近くにある and 小さい." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r09-s3",
        en: "The miso ramen I ate was very delicious.",
        tokens: [
          { jp: "私", reading: "わたし", romaji: "watashi", en: "I", pos: "noun", grammarNote: "Subject inside the noun-modifying clause." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Inside a modifying clause, the subject takes が (never は)." },
          { jp: "食べた", reading: "たべた", romaji: "tabeta", en: "ate", pos: "verb", grammarNote: "Past short form of 食べる modifying みそラーメン ('the miso ramen that I ate')." },
          { jp: "みそラーメン", reading: "みそラーメン", romaji: "miso raamen", en: "miso ramen", pos: "noun", grammarNote: "Ramen in savory soybean-paste broth." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks the entire noun phrase 'the miso ramen I ate' as the main topic." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "とても", reading: "とても", romaji: "totemo", en: "very", pos: "adverb", grammarNote: "Degree adverb." },
          { jp: "おいしかった", reading: "おいしかった", romaji: "oishikatta", en: "was delicious", pos: "adj", grammarNote: "Past い-adjective." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r09-s4",
        en: "Because it was a popular shop, there were already no dumplings left at 7:00 PM.",
        tokens: [
          { jp: "人気", reading: "にんき", romaji: "ninki", en: "popular", pos: "noun", grammarNote: "Noun often paired with の to mean 'popular'." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Links 人気 to お店 ('a popular shop')." },
          { jp: "お店", reading: "おみせ", romaji: "omise", en: "shop", pos: "noun", grammarNote: "Main noun." },
          { jp: "だった", reading: "だった", romaji: "datta", en: "was (plain past)", pos: "verb", grammarNote: "Past short form of です (used before から)." },
          { jp: "から", reading: "から", romaji: "kara", en: "because", pos: "particle", grammarNote: "Explains the reason." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "夜", reading: "よる", romaji: "yoru", en: "night", pos: "noun", grammarNote: "Time context." },
          { jp: "七時", reading: "しちじ", romaji: "shichiji", en: "7 o'clock", pos: "counter", grammarNote: "Hour counter." },
          { jp: "に", reading: "に", romaji: "ni", en: "at", pos: "particle", grammarNote: "Time particle." },
          { jp: "は", reading: "は", romaji: "wa", en: "emphasis/topic marker", pos: "particle", grammarNote: "には highlights 'by 7 PM'." },
          { jp: "もう", reading: "もう", romaji: "mou", en: "already", pos: "adverb", grammarNote: "もう + negative past means 'no longer / already gone'." },
          { jp: "ぎょうざ", reading: "ぎょうざ", romaji: "gyouza", en: "dumplings", pos: "noun", grammarNote: "Pan-fried dumplings often served with ramen." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Subject marker with ありませんでした." },
          { jp: "ありませんでした", reading: "ありませんでした", romaji: "arimasen deshita", en: "were none left", pos: "verb", grammarNote: "Polite past negative of あります." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r09-s5",
        en: "I have not eaten the soy-sauce ramen yet. Because it was not expensive, I will go again next week.",
        tokens: [
          { jp: "私", reading: "わたし", romaji: "watashi", en: "I", pos: "noun", grammarNote: "Topic." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic marker." },
          { jp: "まだ", reading: "まだ", romaji: "mada", en: "not yet", pos: "adverb", grammarNote: "Always pairs with V-ていません to express 'have not done ... yet'." },
          { jp: "しょうゆラーメン", reading: "しょうゆラーメン", romaji: "shouyu raamen", en: "soy-sauce ramen", pos: "noun", grammarNote: "Classic clear soy-sauce ramen." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "食べて", reading: "たべて", romaji: "tabete", en: "eaten (te-form)", pos: "verb", grammarNote: "て-form of 食べる." },
          { jp: "いません", reading: "いません", romaji: "imasen", en: "have not (yet)", pos: "verb", grammarNote: "まだ + V-ていません expresses an action still uncompleted." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "高くなかった", reading: "たかくなかった", romaji: "takakunakatta", en: "was not expensive", pos: "adj", grammarNote: "Past negative short form of 高い (before から)." },
          { jp: "から", reading: "から", romaji: "kara", en: "because", pos: "particle", grammarNote: "Reason marker." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "来週", reading: "らいしゅう", romaji: "raishuu", en: "next week", pos: "noun", grammarNote: "Time noun." },
          { jp: "また", reading: "また", romaji: "mata", en: "again", pos: "adverb", grammarNote: "Adverb." },
          { jp: "行きます", reading: "いきます", romaji: "ikimasu", en: "will go", pos: "verb", grammarNote: "Polite non-past covers future actions." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "Which kind of ramen did Leo eat yesterday?",
        options: ["Shoyu ramen", "Miso ramen", "Salt ramen", "Cold noodles"],
        answer: "Miso ramen",
        explanation: "Leo writes 私が食べたみそラーメンは、とてもおいしかったです (The miso ramen I ate was very delicious); he hasn't eaten shoyu ramen yet."
      },
      {
        prompt: "Why didn't Leo have dumplings at 7:00 PM?",
        options: [
          "They were too expensive",
          "He does not like dumplings",
          "There were already none left",
          "The shop only sells ramen"
        ],
        answer: "There were already none left",
        explanation: "Because it was a popular shop (人気のお店だったから), by 7 PM there were already no dumplings left (もうぎょうざがありませんでした)."
      }
    ]
  },

  {
    id: "r10",
    lesson: 10,
    level: "N5 Core",
    title: "Comparing Train & Bus",
    japaneseTitle: "しんかんせんとバス",
    summary: "Claire compares taking the Shinkansen bullet train versus a highway bus for her trip to Kyoto.",
    sentences: [
      {
        id: "r10-s1",
        en: "Next month, I plan to go on a trip to Kyoto.",
        tokens: [
          { jp: "来月", reading: "らいげつ", romaji: "raigetsu", en: "next month", pos: "noun", grammarNote: "Future time expression." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "京都", reading: "きょうと", romaji: "Kyouto", en: "Kyoto", pos: "noun", grammarNote: "Historic cultural capital of Japan." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to", pos: "particle", grammarNote: "Marks destination." },
          { jp: "旅行", reading: "りょこう", romaji: "ryokou", en: "trip / travel", pos: "noun", grammarNote: "Purpose noun." },
          { jp: "に", reading: "に", romaji: "ni", en: "for (purpose)", pos: "particle", grammarNote: "Marks the purpose of going (旅行に行く)." },
          { jp: "行く", reading: "いく", romaji: "iku", en: "go", pos: "verb", grammarNote: "Dictionary short form required before つもり." },
          { jp: "つもり", reading: "つもり", romaji: "tsumori", en: "plan / intention", pos: "noun", grammarNote: "V-short + つもりです expresses a firm personal plan." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r10-s2",
        en: "The bus is much cheaper than the Shinkansen.",
        tokens: [
          { jp: "バス", reading: "バス", romaji: "basu", en: "bus", pos: "noun", grammarNote: "Highway bus." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Marks A in the comparison pattern A は B より Adj." },
          { jp: "新幹線", reading: "しんかんせん", romaji: "shinkansen", en: "Shinkansen (bullet train)", pos: "noun", grammarNote: "Japan's high-speed rail network." },
          { jp: "より", reading: "より", romaji: "yori", en: "than", pos: "particle", grammarNote: "Marks the standard of comparison ('than the Shinkansen')." },
          { jp: "ずっと", reading: "ずっと", romaji: "zutto", en: "much / by far", pos: "adverb", grammarNote: "Emphasizes a big difference in comparisons." },
          { jp: "安い", reading: "やすい", romaji: "yasui", en: "cheap / inexpensive", pos: "adj", grammarNote: "い-adjective." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r10-s3",
        en: "However, the Shinkansen is much faster.",
        tokens: [
          { jp: "でも", reading: "でも", romaji: "demo", en: "however", pos: "expression", grammarNote: "Contrasts with the previous sentence." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "新幹線", reading: "しんかんせん", romaji: "shinkansen", en: "Shinkansen", pos: "noun", grammarNote: "Preferred option being highlighted." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Links the noun to ほう." },
          { jp: "ほう", reading: "ほう", romaji: "hou", en: "side / option", pos: "noun", grammarNote: "Noun + のほうが literally means 'the side of [Noun] is more...'." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Marks the favored side in comparisons." },
          { jp: "ずっと", reading: "ずっと", romaji: "zutto", en: "much / far", pos: "adverb", grammarNote: "Strengthens the comparison." },
          { jp: "速い", reading: "はやい", romaji: "hayai", en: "fast", pos: "adj", grammarNote: "い-adjective (速い = fast speed; 早い = early time)." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r10-s4",
        en: "Among modes of transport in Japan, I think the Shinkansen is the most convenient.",
        tokens: [
          { jp: "日本", reading: "にほん", romaji: "Nihon", en: "Japan", pos: "noun", grammarNote: "Country name." },
          { jp: "の", reading: "の", romaji: "no", en: "in / of", pos: "particle", grammarNote: "Links Japan and 乗り物." },
          { jp: "乗り物", reading: "のりもの", romaji: "norimono", en: "vehicles / transport", pos: "noun", grammarNote: "乗る stem + 物 = thing to ride (vehicle)." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Part of the superlative frame Category の中で." },
          { jp: "中", reading: "なか", romaji: "naka", en: "among / inside", pos: "noun", grammarNote: "Used to define the group being compared." },
          { jp: "で", reading: "で", romaji: "de", en: "within / among", pos: "particle", grammarNote: "Category の中で means 'among [Category]'." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "新幹線", reading: "しんかんせん", romaji: "shinkansen", en: "Shinkansen", pos: "noun", grammarNote: "Top choice." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Superlatives mark the #1 item with が." },
          { jp: "いちばん", reading: "いちばん", romaji: "ichiban", en: "the most / #1", pos: "adverb", grammarNote: "Placed before an adjective to form a superlative." },
          { jp: "べんり", reading: "べんり", romaji: "benri", en: "convenient", pos: "adj", grammarNote: "な-adjective." },
          { jp: "だ", reading: "だ", romaji: "da", en: "is (plain)", pos: "verb", grammarNote: "Plain copula required before と." },
          { jp: "と", reading: "と", romaji: "to", en: "that", pos: "particle", grammarNote: "Quotation particle." },
          { jp: "思います", reading: "おもいます", romaji: "omoimasu", en: "I think", pos: "verb", grammarNote: "Expresses personal opinion." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r10-s5",
        en: "In Kyoto, I plan to see old temples somewhere.",
        tokens: [
          { jp: "京都", reading: "きょうと", romaji: "Kyouto", en: "Kyoto", pos: "noun", grammarNote: "Location." },
          { jp: "で", reading: "で", romaji: "de", en: "in", pos: "particle", grammarNote: "Action location." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "では focuses on what Claire will do in Kyoto." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "どこか", reading: "どこか", romaji: "dokoka", en: "somewhere", pos: "noun", grammarNote: "Question word どこ + か forms the indefinite pronoun 'somewhere'." },
          { jp: "で", reading: "で", romaji: "de", en: "at / in", pos: "particle", grammarNote: "Action location after どこか." },
          { jp: "古い", reading: "ふるい", romaji: "furui", en: "old", pos: "adj", grammarNote: "い-adjective." },
          { jp: "お寺", reading: "おてら", romaji: "otera", en: "temple(s)", pos: "noun", grammarNote: "Direct object." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "見る", reading: "みる", romaji: "miru", en: "see / visit", pos: "verb", grammarNote: "Dictionary form before つもり." },
          { jp: "つもり", reading: "つもり", romaji: "tsumori", en: "plan", pos: "noun", grammarNote: "V-short + つもりです expresses intention." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "What is an advantage of the bus mentioned in the passage?",
        options: [
          "It is faster than the train",
          "It is much cheaper than the Shinkansen",
          "It stops directly at temples",
          "It is the most convenient vehicle"
        ],
        answer: "It is much cheaper than the Shinkansen",
        explanation: "Sentence 2 states バスは新幹線よりずっと安いです (The bus is much cheaper than the Shinkansen)."
      },
      {
        prompt: "Which mode of transport does Claire think is the most convenient in Japan?",
        options: ["The highway bus", "The subway", "The Shinkansen", "A taxi"],
        answer: "The Shinkansen",
        explanation: "Claire writes 日本の乗り物の中で、新幹線がいちばんべんりだと思います (Among vehicles in Japan, I think the Shinkansen is the most convenient)."
      }
    ]
  },

  {
    id: "r11",
    lesson: 11,
    level: "N5 Core",
    title: "Summer Bucket List",
    japaneseTitle: "なつやすみにしたいこと",
    summary: "Ren talks about his summer vacation goals and the trip to Hokkaido he wants to take.",
    sentences: [
      {
        id: "r11-s1",
        en: "Summer vacation is almost here. This year, I want to go to Hokkaido.",
        tokens: [
          { jp: "もうすぐ", reading: "もうすぐ", romaji: "mousugu", en: "soon / almost", pos: "adverb", grammarNote: "Adverb meaning 'very soon'." },
          { jp: "夏休み", reading: "なつやすみ", romaji: "natsuyasumi", en: "summer vacation", pos: "noun", grammarNote: "夏 (summer) + 休み (break/holiday)." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "私", reading: "わたし", romaji: "watashi", en: "I", pos: "noun", grammarNote: "Topic." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic marker." },
          { jp: "今年", reading: "ことし", romaji: "kotoshi", en: "this year", pos: "noun", grammarNote: "Time expression; takes no に." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "北海道", reading: "ほっかいどう", romaji: "Hokkaidou", en: "Hokkaido", pos: "noun", grammarNote: "Japan's northernmost main island, famous for cool summers and nature." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to", pos: "particle", grammarNote: "Direction marker." },
          { jp: "行きたい", reading: "いきたい", romaji: "ikitai", en: "want to go", pos: "verb", grammarNote: "Verb stem (行き) + たい expresses personal desire ('want to go')." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Adds politeness; たい conjugates like an い-adjective." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r11-s2",
        en: "In Hokkaido, I want to do things like seeing pretty mountains and eating delicious ramen.",
        tokens: [
          { jp: "北海道", reading: "ほっかいどう", romaji: "Hokkaidou", en: "Hokkaido", pos: "noun", grammarNote: "Location." },
          { jp: "で", reading: "で", romaji: "de", en: "in", pos: "particle", grammarNote: "Action location." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "きれい", reading: "きれい", romaji: "kirei", en: "pretty", pos: "adj", grammarNote: "な-adjective." },
          { jp: "な", reading: "な", romaji: "na", en: "adjective linker", pos: "particle", grammarNote: "Links きれい to 山." },
          { jp: "山", reading: "やま", romaji: "yama", en: "mountain(s)", pos: "noun", grammarNote: "Direct object of 見る." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "見たり", reading: "みたり", romaji: "mitari", en: "do things like seeing", pos: "verb", grammarNote: "Past short form 見た + り gives an example action in a list." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "おいしい", reading: "おいしい", romaji: "oishii", en: "delicious", pos: "adj", grammarNote: "い-adjective." },
          { jp: "ラーメン", reading: "ラーメン", romaji: "raamen", en: "ramen", pos: "noun", grammarNote: "Sapporo miso ramen is famous in Hokkaido." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "食べたり", reading: "たべたり", romaji: "tabetari", en: "and eating", pos: "verb", grammarNote: "Past short form 食べた + り lists another representative action." },
          { jp: "したい", reading: "したい", romaji: "shitai", en: "want to do", pos: "verb", grammarNote: "V1-たり V2-たり したいです means 'I want to do things like V1 and V2'." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r11-s3",
        en: "Actually, I have never been to Hokkaido yet.",
        tokens: [
          { jp: "実は", reading: "じつは", romaji: "jitsu wa", en: "actually / to tell the truth", pos: "expression", grammarNote: "Common phrase used to share a surprising or personal fact." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "私", reading: "わたし", romaji: "watashi", en: "I", pos: "noun", grammarNote: "Topic." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "まだ", reading: "まだ", romaji: "mada", en: "still / yet", pos: "adverb", grammarNote: "Used with negative experience ('have not yet')." },
          { jp: "北海道", reading: "ほっかいどう", romaji: "Hokkaidou", en: "Hokkaido", pos: "noun", grammarNote: "Destination." },
          { jp: "へ", reading: "へ", romaji: "e", en: "to", pos: "particle", grammarNote: "Direction particle." },
          { jp: "行った", reading: "いった", romaji: "itta", en: "gone (past short)", pos: "verb", grammarNote: "Irregular た-form of 行く (いく -> いった)." },
          { jp: "こと", reading: "こと", romaji: "koto", en: "experience / occasion", pos: "noun", grammarNote: "V-た + ことがあります means 'have had the experience of...'." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Subject particle used with ありません." },
          { jp: "ありません", reading: "ありません", romaji: "arimasen", en: "have not", pos: "verb", grammarNote: "V-た + ことがありません means 'have never done...'." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r11-s4",
        en: "For souvenirs, I want to buy things like chocolate and cheese.",
        tokens: [
          { jp: "おみやげ", reading: "おみやげ", romaji: "omiyage", en: "souvenir(s)", pos: "noun", grammarNote: "Gifts brought back from a trip." },
          { jp: "に", reading: "に", romaji: "ni", en: "as / for", pos: "particle", grammarNote: "Marks the purpose or role ('as souvenirs')." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "チョコレート", reading: "チョコレート", romaji: "chokoreeto", en: "chocolate", pos: "noun", grammarNote: "First example item." },
          { jp: "や", reading: "や", romaji: "ya", en: "and (non-exhaustive)", pos: "particle", grammarNote: "Connects nouns as examples ('such things as A and B'), unlike と." },
          { jp: "チーズ", reading: "チーズ", romaji: "chiizu", en: "cheese", pos: "noun", grammarNote: "Second example item." },
          { jp: "など", reading: "など", romaji: "nado", en: "and so on / etc.", pos: "particle", grammarNote: "Often pairs with や to imply there are other items too." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "買いたい", reading: "かいたい", romaji: "kaitai", en: "want to buy", pos: "verb", grammarNote: "買い (stem of 買う) + たい ('want to buy')." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r11-s5",
        en: "Everyone, what do you want to do this summer?",
        tokens: [
          { jp: "みなさん", reading: "みなさん", romaji: "minasan", en: "everyone", pos: "noun", grammarNote: "Addresses the readers." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "今年", reading: "ことし", romaji: "kotoshi", en: "this year", pos: "noun", grammarNote: "Modifies 夏." },
          { jp: "の", reading: "の", romaji: "no", en: "'s / of", pos: "particle", grammarNote: "Links 今年 and 夏 ('this summer')." },
          { jp: "夏", reading: "なつ", romaji: "natsu", en: "summer", pos: "noun", grammarNote: "Season." },
          { jp: "に", reading: "に", romaji: "ni", en: "in / during", pos: "particle", grammarNote: "Marks the time frame." },
          { jp: "何", reading: "なに", romaji: "nani", en: "what", pos: "noun", grammarNote: "Read なに before を." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "したい", reading: "したい", romaji: "shitai", en: "want to do", pos: "verb", grammarNote: "し (stem of する) + たい." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "か", reading: "か", romaji: "ka", en: "question marker", pos: "particle", grammarNote: "Question marker." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "Has Ren ever been to Hokkaido before?",
        options: [
          "Yes, last summer",
          "Yes, many times",
          "No, never",
          "Only for one day"
        ],
        answer: "No, never",
        explanation: "Ren says まだ北海道へ行ったことがありません (I have never been to Hokkaido yet)."
      },
      {
        prompt: "What kinds of souvenirs does Ren want to buy?",
        options: [
          "Notebooks and pens",
          "Chocolate and cheese",
          "Tea and ramen",
          "Postcards and stamps"
        ],
        answer: "Chocolate and cheese",
        explanation: "Sentence 4 mentions チョコレートやチーズなどを買いたいです (I want to buy things like chocolate and cheese)."
      }
    ]
  },

  {
    id: "r12",
    lesson: 12,
    level: "N5 Core",
    title: "Rainy Day Advice",
    japaneseTitle: "かぜをひいたとき",
    summary: "Emi gives warm advice to a friend who caught a cold after walking in the rain.",
    sentences: [
      {
        id: "r12-s1",
        en: "\"You don't look energetic. What happened?\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "元気", reading: "げんき", romaji: "genki", en: "energy / good spirits", pos: "noun", grammarNote: "Noun/な-adj meaning health or pep." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Marks 元気 as the subject of ない." },
          { jp: "ない", reading: "ない", romaji: "nai", en: "don't have / lacking", pos: "adj", grammarNote: "Negative adjective/verb meaning 'does not exist / lacks'; 元気がない means 'look unwell/tired'." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "ね", reading: "ね", romaji: "ne", en: "isn't it / right?", pos: "particle", grammarNote: "Softens the observation with empathy." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "どうした", reading: "どうした", romaji: "doushita", en: "what happened", pos: "expression", grammarNote: "Short past form of どうする; standard phrase to ask 'What's wrong?'." },
          { jp: "ん", reading: "ん", romaji: "n", en: "explanatory tone", pos: "particle", grammarNote: "Shortened form of の; seeks an explanation ('What is it that happened?')." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "か", reading: "か", romaji: "ka", en: "question marker", pos: "particle", grammarNote: "Marks the question." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r12-s2",
        en: "\"Yesterday, because I walked for a long time in the rain, I caught a cold.\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "昨日", reading: "きのう", romaji: "kinou", en: "yesterday", pos: "noun", grammarNote: "Time noun." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "雨", reading: "あめ", romaji: "ame", en: "rain", pos: "noun", grammarNote: "Weather noun." },
          { jp: "の", reading: "の", romaji: "no", en: "of", pos: "particle", grammarNote: "Links 雨 and 中 ('in the rain')." },
          { jp: "中", reading: "なか", romaji: "naka", en: "inside / midst", pos: "noun", grammarNote: "雨の中 means 'in the rain'." },
          { jp: "で", reading: "で", romaji: "de", en: "in", pos: "particle", grammarNote: "Action setting." },
          { jp: "長く", reading: "ながく", romaji: "nagaku", en: "for a long time", pos: "adverb", grammarNote: "Adverbial form of い-adjective 長い (drop い, add く)." },
          { jp: "歩いた", reading: "あるいた", romaji: "aruita", en: "walked", pos: "verb", grammarNote: "Past short form of 歩く (あるく)." },
          { jp: "ので", reading: "ので", romaji: "node", en: "because / so", pos: "particle", grammarNote: "Polite, softer alternative to から for giving a reason." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "かぜ", reading: "かぜ", romaji: "kaze", en: "a cold", pos: "noun", grammarNote: "Common illness." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "ひいた", reading: "ひいた", romaji: "hiita", en: "caught", pos: "verb", grammarNote: "Past short form of ひく; かぜをひく is the idiom 'to catch a cold'." },
          { jp: "ん", reading: "ん", romaji: "n", en: "explanatory tone", pos: "particle", grammarNote: "Short form + んです explains the situation behind one's condition." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r12-s3",
        en: "\"That is tough. Today, you had better rest at home.\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "それ", reading: "それ", romaji: "sore", en: "that", pos: "noun", grammarNote: "Refers to catching a cold." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic marker", pos: "particle", grammarNote: "Topic particle." },
          { jp: "大変", reading: "たいへん", romaji: "taihen", en: "tough / hard", pos: "adj", grammarNote: "な-adjective expressing sympathy." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "ね", reading: "ね", romaji: "ne", en: "isn't it", pos: "particle", grammarNote: "Empathetic ending." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "今日", reading: "きょう", romaji: "kyou", en: "today", pos: "noun", grammarNote: "Time noun." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic/contrast marker", pos: "particle", grammarNote: "Focuses on today." },
          { jp: "家", reading: "いえ", romaji: "ie", en: "home", pos: "noun", grammarNote: "Location." },
          { jp: "で", reading: "で", romaji: "de", en: "at", pos: "particle", grammarNote: "Action location." },
          { jp: "休んだ", reading: "やすんだ", romaji: "yasunda", en: "rest (past short)", pos: "verb", grammarNote: "Past short form of 休む (やすむ), used in advice patterns." },
          { jp: "ほう", reading: "ほう", romaji: "hou", en: "option / side", pos: "noun", grammarNote: "Part of V-た + ほうがいいです ('you had better...')." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Subject marker before いい." },
          { jp: "いい", reading: "いい", romaji: "ii", en: "better / good", pos: "adj", grammarNote: "V-た + ほうがいいです gives friendly affirmative advice." },
          { jp: "です", reading: "です", romaji: "desu", en: "is (polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "よ", reading: "よ", romaji: "yo", en: "(caring emphasis)", pos: "particle", grammarNote: "Softens and personalizes the advice." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r12-s4",
        en: "\"Thank you. However, I have to do my homework by tomorrow.\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "ありがとうございます", reading: "ありがとうございます", romaji: "arigatou gozaimasu", en: "thank you very much", pos: "expression", grammarNote: "Polite thank-you." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "でも", reading: "でも", romaji: "demo", en: "however", pos: "expression", grammarNote: "Introduces a dilemma." },
          { jp: "、", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "あした", reading: "あした", romaji: "ashita", en: "tomorrow", pos: "noun", grammarNote: "Deadline day." },
          { jp: "までに", reading: "までに", romaji: "made ni", en: "by (deadline)", pos: "particle", grammarNote: "までに sets a final deadline ('by tomorrow'), unlike まで ('until')." },
          { jp: "宿題", reading: "しゅくだい", romaji: "shukudai", en: "homework", pos: "noun", grammarNote: "Direct object." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "しなければ", reading: "しなければ", romaji: "shinakereba", en: "if I don't do", pos: "verb", grammarNote: "Negative conditional stem of する (しない -> しなければ)." },
          { jp: "いけません", reading: "いけません", romaji: "ikemasen", en: "must / have to", pos: "verb", grammarNote: "V-なければいけません literally means 'if I don't do it, it won't do' -> 'I must...'." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      },
      {
        id: "r12-s5",
        en: "\"You had better not overdo it too much. Please go to sleep early tonight. Take care!\"",
        tokens: [
          { jp: "「", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "無理", reading: "むり", romaji: "muri", en: "overdoing it / impossible", pos: "noun", grammarNote: "無理をする means 'to push oneself too hard'." },
          { jp: "を", reading: "を", romaji: "o", en: "direct object marker", pos: "particle", grammarNote: "Object marker." },
          { jp: "しすぎない", reading: "しすぎない", romaji: "shisuginai", en: "don't do too much", pos: "verb", grammarNote: "Verb stem (し) + すぎる means 'do too much'; negative short form before ほうがいい." },
          { jp: "ほう", reading: "ほう", romaji: "hou", en: "option / side", pos: "noun", grammarNote: "V-ない + ほうがいいです advises against doing something." },
          { jp: "が", reading: "が", romaji: "ga", en: "subject marker", pos: "particle", grammarNote: "Subject marker." },
          { jp: "いい", reading: "いい", romaji: "ii", en: "better", pos: "adj", grammarNote: "'It is better not to overdo it too much'." },
          { jp: "です", reading: "です", romaji: "desu", en: "(polite)", pos: "verb", grammarNote: "Polite copula." },
          { jp: "よ", reading: "よ", romaji: "yo", en: "(caring emphasis)", pos: "particle", grammarNote: "Friendly emphasis." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "今夜", reading: "こんや", romaji: "kon'ya", en: "tonight", pos: "noun", grammarNote: "Time expression; no に needed." },
          { jp: "は", reading: "は", romaji: "wa", en: "topic/contrast marker", pos: "particle", grammarNote: "Focuses on tonight." },
          { jp: "早く", reading: "はやく", romaji: "hayaku", en: "early", pos: "adverb", grammarNote: "Adverbial form of い-adjective 早い (はやい)." },
          { jp: "ねて", reading: "ねて", romaji: "nete", en: "sleep (te-form)", pos: "verb", grammarNote: "て-form of ねる (to sleep)." },
          { jp: "ください", reading: "ください", romaji: "kudasai", en: "please", pos: "verb", grammarNote: "Polite request." },
          { jp: "。", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "お大事に", reading: "おだいじに", romaji: "odaiji ni", en: "get well soon / take care", pos: "expression", grammarNote: "Warm standard phrase said to someone who is sick or injured." },
          { jp: "！", reading: "", romaji: "", en: "punctuation", pos: "punct" },
          { jp: "」", reading: "", romaji: "", en: "punctuation", pos: "punct" }
        ]
      }
    ],
    questions: [
      {
        prompt: "Why did Emi's friend catch a cold?",
        options: [
          "They slept with the window open",
          "They walked for a long time in the rain yesterday",
          "They forgot to eat dinner",
          "They studied outside in the snow"
        ],
        answer: "They walked for a long time in the rain yesterday",
        explanation: "The friend explains 昨日、雨の中で長く歩いたので、かぜをひいたんです (Yesterday, because I walked for a long time in the rain, I caught a cold)."
      },
      {
        prompt: "What must the friend finish by tomorrow?",
        options: [
          "Cleaning the kitchen",
          "Buying cold medicine",
          "Doing their homework",
          "Planning a trip"
        ],
        answer: "Doing their homework",
        explanation: "In sentence 4, the friend says あしたまでに宿題をしなければいけません (I have to do my homework by tomorrow)."
      }
    ]
  }
];
