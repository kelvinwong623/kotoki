/**
 * KotoPad — Curriculum Track 1 (JLPT N5 Foundations I)
 * 100% original beginner Japanese lessons, grammar notes, vocabulary, and interactive quizzes.
 */

export const TRACK1_LESSONS = [
  {
    id: 1,
    track: 1,
    title: "Introductions & Basics",
    japaneseTitle: "はじめまして",
    subtitle: "Introduce yourself, ask polite yes/no questions, connect nouns, and tell time.",
    canDo: [
      "State your name, nationality, and role politely using X は Y です.",
      "Ask and answer simple yes/no questions with か.",
      "Link nouns with の and tell the hour and minutes."
    ],
    grammar: [
      {
        id: "g1-1",
        title: "Polite Identity Statements",
        pattern: "A は B です",
        summary: "Declare what or who a topic is using the topic marker は and polite ending です.",
        explanation: "Place the topic before the particle は (pronounced \"wa\" here, even though it is written with the hiragana は). Follow it with a noun and です to form a polite statement. In natural conversation, once everyone knows who you are talking about, Japanese speakers often drop 私 (わたし) は altogether.",
        tip: "On your iPad Japanese Kana keyboard, tap は twice or watch the predictive bar—it stays は even when pronounced wa!",
        examples: [
          {
            jp: "私[わたし]は学生[がくせい]です。",
            romaji: "Watashi wa gakusei desu.",
            en: "I am a student."
          },
          {
            jp: "佐藤[さとう]さんは日本語[にほんご]の先生[せんせい]です。",
            romaji: "Satou-san wa nihongo no sensei desu.",
            en: "Ms. Sato is a Japanese teacher."
          },
          {
            jp: "ケンさんは会社員[かいしゃいん]です。",
            romaji: "Ken-san wa kaishain desu.",
            en: "Ken is an office worker."
          }
        ]
      },
      {
        id: "g1-2",
        title: "Polite Yes/No Questions",
        pattern: "Statement + か",
        summary: "Turn any polite statement into a question simply by adding か at the end.",
        explanation: "Japanese does not flip word order to form a question. Keep the exact same sentence structure and attach か at the very end—か already acts like a spoken question mark, so traditional Japanese ends with 。 (or ? in casual messages). Reply with はい、そうです (Yes, that is right) or いいえ、ちがいます (No, that is not right).",
        tip: "Practice rising intonation on か by recording short self-check clips in Voice Memos beside KotoPad in iPad Split View.",
        examples: [
          {
            jp: "山田[やまだ]さんは大学生[だいがくせい]ですか。",
            romaji: "Yamada-san wa daigakusei desu ka.",
            en: "Is Yamada a university student?"
          },
          {
            jp: "お名前[なまえ]はさくらさんですか。",
            romaji: "O-namae wa Sakura-san desu ka.",
            en: "Is your name Sakura?"
          },
          {
            jp: "はい、私[わたし]は東京[とうきょう]の学生[がくせい]です。",
            romaji: "Hai, watashi wa Toukyou no gakusei desu.",
            en: "Yes, I am a student in Tokyo."
          }
        ]
      },
      {
        id: "g1-3",
        title: "Connecting Nouns & Affiliation",
        pattern: "N1 の N2",
        summary: "Link two nouns so the first describes, owns, or hosts the second.",
        explanation: "The particle の connects two nouns in the reverse order of English \"of\": N1 modifies N2. You can use it for possession (私 (わたし) の本 (ほん) = my book), affiliation (さくら大学 (だいがく) の学生 (がくせい) = a student at Sakura University), or topic/subject matter (日本語 (にほんご) の先生 (せんせい) = a teacher of Japanese).",
        tip: "Think of の as an arrow pointing right: the broad category or owner sits on the left, and the main noun sits on the right.",
        examples: [
          {
            jp: "私[わたし]の友達[ともだち]は日本人[にほんじん]です。",
            romaji: "Watashi no tomodachi wa nihonjin desu.",
            en: "My friend is Japanese."
          },
          {
            jp: "たけしさんは大阪[おおさか]の大学[だいがく]の学生[がくせい]です。",
            romaji: "Takeshi-san wa Oosaka no daigaku no gakusei desu.",
            en: "Takeshi is a student at a university in Osaka."
          },
          {
            jp: "これは私[わたし]の名前[なまえ]のカードです。",
            romaji: "Kore wa watashi no namae no kaado desu.",
            en: "This is my name card."
          }
        ]
      },
      {
        id: "g1-4",
        title: "Numbers & Telling Time",
        pattern: "Number + 時 (じ) / 分 (ふん・ぷん)",
        summary: "Ask for the time with 何時 (なんじ) ですか and state hours, half-hours, and minutes.",
        explanation: "Count 1–10 as いち、に、さん、よん/し、ご、ろく、なな/しち、はち、きゅう/く、じゅう. To tell the hour, attach 時 (じ), watching three irregular readings: 4 o'clock is よじ, 7 o'clock is しちじ, and 9 o'clock is くじ. Add 半 (はん) for half past, and place 午前 (ごぜん, AM) or 午後 (ごご, PM) before the hour. Minutes alternate between ふん and ぷん (for example, ごふん = 5 min, じゅっぷん = 10 min).",
        tip: "Use Apple Pencil in the KotoPad scratchpad to write out 4時 (よじ), 7時 (しちじ), and 9時 (くじ) three times so those irregular hours stick.",
        examples: [
          {
            jp: "今[いま]、午前[ごぜん]九時[くじ]です。",
            romaji: "Ima, gozen kuji desu.",
            en: "It is 9:00 AM right now."
          },
          {
            jp: "日本語[にほんご]のクラスは午後[ごご]二時[にじ]十五分[じゅうごふん]です。",
            romaji: "Nihongo no kurasu wa gogo niji juugofun desu.",
            en: "The Japanese class is at 2:15 PM."
          },
          {
            jp: "今[いま]、日本[にほん]は何時[なんじ]ですか。午後[ごご]八時半[はちじはん]です。",
            romaji: "Ima, Nihon wa nanji desu ka. Gogo hachijihan desu.",
            en: "What time is it in Japan right now? It is 8:30 PM."
          }
        ]
      }
    ],
    vocab: [
      { id: "v1-01", jp: "私", reading: "わたし", romaji: "watashi", en: "I / me", pos: "pronoun" },
      { id: "v1-02", jp: "学生", reading: "がくせい", romaji: "gakusei", en: "student", pos: "noun" },
      { id: "v1-03", jp: "先生", reading: "せんせい", romaji: "sensei", en: "teacher / instructor", pos: "noun" },
      { id: "v1-04", jp: "会社員", reading: "かいしゃいん", romaji: "kaishain", en: "office worker / employee", pos: "noun" },
      { id: "v1-05", jp: "大学", reading: "だいがく", romaji: "daigaku", en: "university / college", pos: "noun" },
      { id: "v1-06", jp: "日本", reading: "にほん", romaji: "nihon", en: "Japan", pos: "noun" },
      { id: "v1-07", jp: "日本語", reading: "にほんご", romaji: "nihongo", en: "Japanese language", pos: "noun" },
      { id: "v1-08", jp: "友達", reading: "ともだち", romaji: "tomodachi", en: "friend", pos: "noun" },
      { id: "v1-09", jp: "名前", reading: "なまえ", romaji: "namae", en: "name", pos: "noun" },
      { id: "v1-10", jp: "今", reading: "いま", romaji: "ima", en: "now", pos: "noun" },
      { id: "v1-11", jp: "午前", reading: "ごぜん", romaji: "gozen", en: "AM / morning", pos: "noun" },
      { id: "v1-12", jp: "午後", reading: "ごご", romaji: "gogo", en: "PM / afternoon", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Choose the correct particle to introduce your friend's job.",
        jpHint: "私[わたし]の友達[ともだち]＿＿会社員[かいしゃいん]です。",
        options: ["は", "の", "か", "を"],
        answer: "は",
        explanation: "は marks the topic of the sentence (my friend) before stating their role with です."
      },
      {
        type: "mc",
        prompt: "Which particle connects a university to a student belonging to it?",
        jpHint: "ミアさんは桜[さくら]大学[だいがく]＿＿学生[がくせい]です。",
        options: ["の", "は", "か", "に"],
        answer: "の",
        explanation: "N1 の N2 shows affiliation: Sakura University's student."
      },
      {
        type: "mc",
        prompt: "How do you read \"9 o'clock\" in Japanese?",
        jpHint: "今[いま]、九時[くじ]です。",
        options: ["くじ", "きゅうじ", "ここのじ", "しちじ"],
        answer: "くじ",
        explanation: "9 o'clock uses the irregular reading くじ (not きゅうじ)."
      },
      {
        type: "mc",
        prompt: "What does this sentence mean?",
        jpHint: "田中[たなか]さんは日本語[にほんご]の先生[せんせい]ですか。",
        options: [
          "Is Tanaka a Japanese teacher?",
          "Tanaka is a Japanese student.",
          "Is Tanaka from Japan?",
          "Tanaka is my friend's teacher."
        ],
        answer: "Is Tanaka a Japanese teacher?",
        explanation: "日本語の先生 means Japanese language teacher, and か at the end turns it into a yes/no question."
      },
      {
        type: "build",
        prompt: "Build: \"I am a university student.\"",
        tiles: ["がくせい", "わたし", "だいがく", "です", "は", "の", "か"],
        answer: ["わたし", "は", "だいがく", "の", "がくせい", "です"],
        explanation: "Place the topic (わたしは) first, then link 大学 (だいがく) の 学生 (がくせい), and end with です."
      },
      {
        type: "build",
        prompt: "Build: \"What time is it now?\"",
        tiles: ["ですか", "いま", "なんじ", "は", "ごぜん"],
        answer: ["いま", "なんじ", "ですか"],
        explanation: "Put 今 (いま) at the start, followed by the question word 何時 (なんじ) and ですか."
      }
    ]
  },
  {
    id: 2,
    track: 1,
    title: "Shopping & Demonstratives",
    japaneseTitle: "これとそれ",
    subtitle: "Point out items near or far, ask prices, identify owners, and negate nouns.",
    canDo: [
      "Distinguish これ, それ, and あれ from この, その, and あの.",
      "Ask how much something costs and ask who an item belongs to.",
      "Use も for \"also\" and じゃないです to say what something is not."
    ],
    grammar: [
      {
        id: "g2-1",
        title: "Standalone Demonstratives",
        pattern: "これ / それ / あれ / どれ",
        summary: "Point to objects by distance without repeating the noun.",
        explanation: "Use これ for an item near you (the speaker), それ for an item near the person you are speaking with, and あれ for an item far from both of you. To ask \"which one?\" among three or more objects, use どれ. These words stand alone as complete nouns—never place another noun right after them.",
        tip: "Remember the こ・そ・あ pattern across Japanese: こ = close to me, そ = close to you, あ = away from both, ど = question!",
        examples: [
          {
            jp: "これは私[わたし]の傘[かさ]です。",
            romaji: "Kore wa watashi no kasa desu.",
            en: "This is my umbrella."
          },
          {
            jp: "すみません、それはいくらですか。",
            romaji: "Sumimasen, sore wa ikura desu ka.",
            en: "Excuse me, how much is that (near you)?"
          },
          {
            jp: "あれは駅[えき]の時計[とけい]です。",
            romaji: "Are wa eki no tokei desu.",
            en: "That over there is the station clock."
          }
        ]
      },
      {
        id: "g2-2",
        title: "Noun-Modifying Demonstratives",
        pattern: "この / その / あの / どの + Noun",
        summary: "Specify a particular noun right after この, その, あの, or どの.",
        explanation: "Whenever you want to name the object directly (\"this bag\", \"that coffee\", \"which book\"), switch from れ to の: この + Noun, その + Noun, あの + Noun, and どの + Noun. Saying *これかばん is ungrammatical; it must always be このかばん.",
        tip: "Double-check your sentence before tapping Submit: if a noun follows immediately, the word must end in の (この/その/あの/どの).",
        examples: [
          {
            jp: "このコーヒーは三百円[さんびゃくえん]です。",
            romaji: "Kono koohii wa sanbyaku-en desu.",
            en: "This coffee is 300 yen."
          },
          {
            jp: "その黒[くろ]いかばんはいいですか。",
            romaji: "Sono kuroi kaban wa ii desu ka.",
            en: "Is that black bag good?"
          },
          {
            jp: "あなたの財布[さいふ]はどれですか。あの茶色[ちゃいろ]の財布[さいふ]です。",
            romaji: "Anata no saifu wa dore desu ka. Ano chairo no saifu desu.",
            en: "Which one is your wallet? That brown wallet over there."
          }
        ]
      },
      {
        id: "g2-3",
        title: "Asking \"Whose?\" & Using も",
        pattern: "だれの Noun / Noun も",
        summary: "Ask about ownership with だれの and add \"too / also\" with も.",
        explanation: "Combine だれ (who) with の to ask \"whose?\" (だれの). To say \"this is also ...\" or \"I am also ...\", use the particle も in place of は. Remember that も completely replaces は—never stack them together as *はも.",
        tip: "In flashcard reviews, quiz yourself on pairs: だれ (who) -> だれの (whose), and 私 (わたし) は -> 私 (わたし) も.",
        examples: [
          {
            jp: "このスマートフォンはだれのですか。",
            romaji: "Kono sumaatofon wa dare no desu ka.",
            en: "Whose smartphone is this?"
          },
          {
            jp: "あのお店[みせ]のパンはおいしいです。コーヒーもおいしいです。",
            romaji: "Ano omise no pan wa oishii desu. Koohii mo oishii desu.",
            en: "That shop's bread is delicious. The coffee is also delicious."
          },
          {
            jp: "リサさんは学生[がくせい]です。マイクさんも学生[がくせい]です。",
            romaji: "Risa-san wa gakusei desu. Maiku-san mo gakusei desu.",
            en: "Lisa is a student. Mike is also a student."
          }
        ]
      },
      {
        id: "g2-4",
        title: "Polite Negative Noun Sentences",
        pattern: "Noun + じゃないです",
        summary: "Politely state what something is not using じゃないです or ではありません.",
        explanation: "To make a noun sentence negative, replace です with じゃないです in everyday polite conversation. In formal speeches, written notices, or very polite store interactions, you will also hear and read ではありません.",
        tip: "Try saying both aloud while shopping roleplay: \"これは私 (わたし) のじゃないです\" sounds relaxed and natural with friends.",
        examples: [
          {
            jp: "これは私[わたし]の時計[とけい]じゃないです。",
            romaji: "Kore wa watashi no tokei ja nai desu.",
            en: "This is not my watch."
          },
          {
            jp: "それはお茶[ちゃ]じゃないです。コーヒーです。",
            romaji: "Sore wa ocha ja nai desu. Koohii desu.",
            en: "That is not green tea. It is coffee."
          },
          {
            jp: "あの人[ひと]は先生[せんせい]ではありません。",
            romaji: "Ano hito wa sensei de wa arimasen.",
            en: "That person over there is not a teacher."
          }
        ]
      }
    ],
    vocab: [
      { id: "v2-01", jp: "本", reading: "ほん", romaji: "hon", en: "book", pos: "noun" },
      { id: "v2-02", jp: "時計", reading: "とけい", romaji: "tokei", en: "watch / clock", pos: "noun" },
      { id: "v2-03", jp: "傘", reading: "かさ", romaji: "kasa", en: "umbrella", pos: "noun" },
      { id: "v2-04", jp: "かばん", reading: "かばん", romaji: "kaban", en: "bag", pos: "noun" },
      { id: "v2-05", jp: "財布", reading: "さいふ", romaji: "saifu", en: "wallet", pos: "noun" },
      { id: "v2-06", jp: "スマートフォン", reading: "スマートフォン", romaji: "sumaatofon", en: "smartphone", pos: "noun" },
      { id: "v2-07", jp: "コーヒー", reading: "コーヒー", romaji: "koohii", en: "coffee", pos: "noun" },
      { id: "v2-08", jp: "お茶", reading: "おちゃ", romaji: "ocha", en: "green tea / tea", pos: "noun" },
      { id: "v2-09", jp: "パン", reading: "パン", romaji: "pan", en: "bread", pos: "noun" },
      { id: "v2-10", jp: "いくら", reading: "いくら", romaji: "ikura", en: "how much (price)", pos: "pronoun" },
      { id: "v2-11", jp: "だれ", reading: "だれ", romaji: "dare", en: "who", pos: "pronoun" },
      { id: "v2-12", jp: "お店", reading: "おみせ", romaji: "omise", en: "shop / store", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Choose the correct demonstrative before the noun 本 (ほん).",
        jpHint: "＿＿本[ほん]は千五百円[せんごひゃくえん]です。",
        options: ["この", "これ", "それ", "あれ"],
        answer: "この",
        explanation: "Because a noun (本) comes directly after, you must use the の-series (この, その, あの)."
      },
      {
        type: "mc",
        prompt: "Select the word that completes \"also\" without doubling particles.",
        jpHint: "パンはおいしいです。お茶[ちゃ]＿＿おいしいです。",
        options: ["も", "はも", "の", "がも"],
        answer: "も",
        explanation: "The particle も replaces は completely to mean \"also\" or \"too\"."
      },
      {
        type: "mc",
        prompt: "How do you politely ask \"Whose bag is that over there?\"",
        jpHint: "あのかばんは＿＿ですか。",
        options: ["だれの", "だれのほん", "いくらの", "どれの"],
        answer: "だれの",
        explanation: "だれ (who) + の forms \"whose\", and the noun かばん can be omitted after の when already mentioned."
      },
      {
        type: "mc",
        prompt: "Which ending makes this noun sentence politely negative?",
        jpHint: "いいえ、これは私[わたし]の財布[さいふ]＿＿。",
        options: ["じゃないです", "ません", "くないです", "じゃないます"],
        answer: "じゃないです",
        explanation: "Nouns negate politely with じゃないです (or ではありません), never with verb or adjective endings."
      },
      {
        type: "build",
        prompt: "Build: \"How much is that watch (near you)?\"",
        tiles: ["ですか", "とけい", "は", "その", "いくら", "これ"],
        answer: ["その", "とけい", "は", "いくら", "ですか"],
        explanation: "Use その before the noun とけい (watch near the listener), mark the topic with は, and ask いくらですか."
      },
      {
        type: "build",
        prompt: "Build: \"That over there is not my umbrella.\"",
        tiles: ["わたし", "あれ", "かさ", "じゃないです", "は", "の", "です"],
        answer: ["あれ", "は", "わたし", "の", "かさ", "じゃないです"],
        explanation: "Start with standalone あれは, connect 私 (わたし) の 傘 (かさ), and close with じゃないです."
      }
    ]
  },
  {
    id: 3,
    track: 1,
    title: "Daily Routines & Present Verbs",
    japaneseTitle: "まいにちのせいかつ",
    subtitle: "Describe everyday habits with polite verbs, action particles, and friendly invitations.",
    canDo: [
      "Identify Ru-verbs, U-verbs, and irregular verbs to conjugate into ～ます / ～ません.",
      "Use を, に, で, and へ to connect objects, times, places, and destinations.",
      "Invite someone politely with ～ませんか."
    ],
    grammar: [
      {
        id: "g3-1",
        title: "Verb Classes & Polite Present",
        pattern: "Verb Stem + ます / ません",
        summary: "Conjugate Ru-verbs, U-verbs, and irregular verbs into polite present and negative forms.",
        explanation: "Japanese verbs belong to three groups. Ru-verbs (Ichidan) end in -eru or -iru; drop る and add ます (食 (た) べる -> 食 (た) べます). U-verbs (Godan) change their final -u vowel to -i before adding ます (飲 (の) む -> 飲 (の) みます, 行 (い) く -> 行 (い) きます). Only two verbs are irregular: する -> します and 来 (く) る -> 来 (き) ます. Swap ます for ません to make any verb negative. Remember that ～ます covers both habitual actions and future plans!",
        tip: "Watch out for \"trap\" U-verbs ending in -eru/-iru such as 帰 (かえ) る (kaeru -> 帰 (かえ) ります), which conjugates as a U-verb.",
        examples: [
          {
            jp: "毎朝[まいあさ]、パンとコーヒーを食[た]べます。",
            romaji: "Maiasa, pan to koohii o tabemasu.",
            en: "Every morning, I eat bread and (have) coffee."
          },
          {
            jp: "今日[きょう]、テレビを見[み]ません。",
            romaji: "Kyou, terebi o mimasen.",
            en: "I will not watch TV today."
          },
          {
            jp: "夜[よる]はいつも日本語[にほんご]を勉強[べんきょう]します。",
            romaji: "Yoru wa itsumo nihongo o benkyou shimasu.",
            en: "At night, I always study Japanese."
          }
        ]
      },
      {
        id: "g3-2",
        title: "Direct Objects (を) & Destinations (へ / に)",
        pattern: "Object を Verb / Place へ・に Motion Verb",
        summary: "Mark what receives an action with を and where you head with へ or に.",
        explanation: "The particle を (pronounced \"o\" in modern speech) marks the direct object acted upon by a verb. With motion verbs like 行 (い) く (go), 来 (く) る (come), and 帰 (かえ) る (return), use へ (pronounced \"e\") to stress the direction or に to stress the destination.",
        tip: "On the iPad Romaji keyboard, type \"wo\" to get the particle を; on the Kana grid, it sits beside わ and ん.",
        examples: [
          {
            jp: "図書館[としょかん]へ行[い]きます。",
            romaji: "Toshokan e ikimasu.",
            en: "I am going to the library."
          },
          {
            jp: "よく日本[にほん]の音楽[おんがく]を聞[き]きます。",
            romaji: "Yoku Nihon no ongaku o kikimasu.",
            en: "I often listen to Japanese music."
          },
          {
            jp: "午後[ごご]五時[ごじ]に家[うち]に帰[かえ]ります。",
            romaji: "Gogo goji ni uchi ni kaerimasu.",
            en: "I return home at 5:00 PM."
          }
        ]
      },
      {
        id: "g3-3",
        title: "Specific Time (に) vs. Action Place (で)",
        pattern: "Time に / Location で Action Verb",
        summary: "Pinpoint exact times with に and mark the stage of an activity with で.",
        explanation: "Attach に to specific clock times, days of the week, and dates (七時 (しちじ) に, 日曜日 (にちようび) に). Do NOT use に after relative time words like 今日 (きょう, today), 明日 (あした, tomorrow), or 毎日 (まいにち, every day). Use で—never に—for the location where an active verb takes place.",
        tip: "Think of で as a stage spotlight: wherever someone studies, eats, reads, or drinks gets で!",
        examples: [
          {
            jp: "土曜日[どようび]にカフェで本[ほん]を読[よ]みます。",
            romaji: "Doyoubi ni kafe de hon o yomimasu.",
            en: "On Saturday, I read books at a cafe."
          },
          {
            jp: "毎日[まいにち]、七時[しちじ]に朝[あさ]ごはんを食[た]べます。",
            romaji: "Mainichi, shichiji ni asagohan o tabemasu.",
            en: "Every day, I eat breakfast at 7 o'clock."
          },
          {
            jp: "図書館[としょかん]で友達[ともだち]と勉強[べんきょう]します。",
            romaji: "Toshokan de tomodachi to benkyou shimasu.",
            en: "I study with my friend at the library."
          }
        ]
      },
      {
        id: "g3-4",
        title: "Polite Invitations",
        pattern: "Verb Stem + ませんか",
        summary: "Extend gentle, polite invitations using the negative question form ～ませんか.",
        explanation: "To invite someone warmly without sounding pushy, ask using the negative polite form plus か: Verb Stem + ませんか (\"Won't you ...? / Would you like to ...?\"). An enthusiastic reply is ええ、いいですね (Yes, sounds great!).",
        tip: "Try pairing 一緒 (いっしょ) に (together) right before the verb to make invitations extra warm and friendly.",
        examples: [
          {
            jp: "一緒[いっしょ]にコーヒーを飲[の]みませんか。",
            romaji: "Issho ni koohii o nomimasen ka.",
            en: "Would you like to have coffee together?"
          },
          {
            jp: "明日[あした]、図書館[としょかん]へ行[い]きませんか。",
            romaji: "Ashita, toshokan e ikimasen ka.",
            en: "Won't you go to the library tomorrow?"
          },
          {
            jp: "週末[しゅうまつ]、日本語[にほんご]を勉強[べんきょう]しませんか。",
            romaji: "Shuumatsu, nihongo o benkyou shimasen ka.",
            en: "Shall we study Japanese this weekend?"
          }
        ]
      }
    ],
    vocab: [
      { id: "v3-01", jp: "食べる", reading: "たべる", romaji: "taberu", en: "to eat", pos: "verb (ru)" },
      { id: "v3-02", jp: "飲む", reading: "のむ", romaji: "nomu", en: "to drink", pos: "verb (u)" },
      { id: "v3-03", jp: "見る", reading: "みる", romaji: "miru", en: "to watch / look at", pos: "verb (ru)" },
      { id: "v3-04", jp: "聞く", reading: "きく", romaji: "kiku", en: "to listen / ask", pos: "verb (u)" },
      { id: "v3-05", jp: "読む", reading: "よむ", romaji: "yomu", en: "to read", pos: "verb (u)" },
      { id: "v3-06", jp: "行く", reading: "いく", romaji: "iku", en: "to go", pos: "verb (u)" },
      { id: "v3-07", jp: "帰る", reading: "かえる", romaji: "kaeru", en: "to return home", pos: "verb (u)" },
      { id: "v3-08", jp: "勉強する", reading: "べんきょうする", romaji: "benkyou suru", en: "to study", pos: "verb (irr)" },
      { id: "v3-09", jp: "朝ごはん", reading: "あさごはん", romaji: "asagohan", en: "breakfast", pos: "noun" },
      { id: "v3-10", jp: "音楽", reading: "おんがく", romaji: "ongaku", en: "music", pos: "noun" },
      { id: "v3-11", jp: "図書館", reading: "としょかん", romaji: "toshokan", en: "library", pos: "noun" },
      { id: "v3-12", jp: "毎日", reading: "まいにち", romaji: "mainichi", en: "every day", pos: "adverb" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Choose the correct polite form of 帰る (かえる, to go home).",
        jpHint: "今日[きょう]、五時[ごじ]にうちへ＿＿。",
        options: ["かえります", "かえます", "かえりす", "かえません"],
        answer: "かえります",
        explanation: "帰る is a U-verb despite ending in -eru, so its stem is かえり -> かえります."
      },
      {
        type: "mc",
        prompt: "Which particle marks the location where you study?",
        jpHint: "私[わたし]は図書館[としょかん]＿＿本[ほん]を読[よ]みます。",
        options: ["で", "を", "へ", "に"],
        answer: "で",
        explanation: "Action verbs like 読む (read) take で to mark the place where the action happens."
      },
      {
        type: "mc",
        prompt: "How do you invite a friend to drink tea together?",
        jpHint: "一緒[いっしょ]にお茶[ちゃ]を＿＿。",
        options: ["のみませんか", "のみます", "のみません", "のむですか"],
        answer: "のみませんか",
        explanation: "Verb stem + ませんか is the standard polite way to invite someone to do something."
      },
      {
        type: "mc",
        prompt: "How should you use に with 毎日 (まいにち) and 七時 (しちじ)?",
        jpHint: "毎日[まいにち]、七時[しちじ]＿＿朝[あさ]ごはんを食[た]べます。",
        options: [
          "Only に after しちじ (7 o'clock)",
          "に after both まいにち and しちじ",
          "で after しちじ and に after まいにち",
          "No particles after either word"
        ],
        answer: "Only に after しちじ (7 o'clock)",
        explanation: "Specific clock times (七時) take に, whereas relative time expressions (毎日, 今日, 明日) do not."
      },
      {
        type: "build",
        prompt: "Build: \"I listen to music at home every day.\"",
        tiles: ["ききます", "を", "まいにち", "おんがく", "で", "うち", "に"],
        answer: ["まいにち", "うち", "で", "おんがく", "を", "ききます"],
        explanation: "Order naturally: Time (まいにち) -> Place of action (うちで) -> Direct object (おんがくを) -> Verb (ききます)."
      },
      {
        type: "build",
        prompt: "Build: \"Won't you go to the library tomorrow?\"",
        tiles: ["へ", "いきませんか", "あした", "としょかん", "を", "いきます"],
        answer: ["あした", "としょかん", "へ", "いきませんか"],
        explanation: "No に is needed after あした; use へ for destination and いきませんか to invite."
      }
    ]
  },
  {
    id: 4,
    track: 1,
    title: "Past Tense & Locations",
    japaneseTitle: "どこにありますか",
    subtitle: "Describe where things and people are, talk about past actions, and express quantity.",
    canDo: [
      "Choose between あります (non-living) and います (living) to state existence.",
      "Give exact positions with 上, 下, 中, 前, and 後ろ.",
      "Describe past events with ～ました / ～ませんでした and express large amounts with たくさん."
    ],
    grammar: [
      {
        id: "g4-1",
        title: "Existence: あります vs. います",
        pattern: "Place に Thing が あります / Person が います",
        summary: "Say where objects or living beings are located using the existence verbs ある and いる.",
        explanation: "Japanese divides existence into two verbs: あります for inanimate objects, plants, and scheduled events, and います for people and animals. Notice that the location takes に (not で) and the item that exists takes が. If the item is already the topic of conversation, put it first with は (e.g., 猫 (ねこ) はいすの下 (した) にいます).",
        tip: "Quick check: Can it walk or swim on its own? Use います. If not (even robots or plants!), use あります.",
        examples: [
          {
            jp: "駅[えき]の前[まえ]にコンビニがあります。",
            romaji: "Eki no mae ni konbini ga arimasu.",
            en: "There is a convenience store in front of the station."
          },
          {
            jp: "庭[にわ]に白[しろ]い猫[ねこ]がいます。",
            romaji: "Niwa ni shiroi neko ga imasu.",
            en: "There is a white cat in the yard."
          },
          {
            jp: "先生[せんせい]は今[いま]、教室[きょうしつ]にいますか。",
            romaji: "Sensei wa ima, kyoushitsu ni imasu ka.",
            en: "Is the teacher in the classroom right now?"
          }
        ]
      },
      {
        id: "g4-2",
        title: "Spatial & Position Nouns",
        pattern: "Noun の 上 / 下 / 中 / 前 / 後ろ に",
        summary: "Describe exact positions relative to another object using の + position noun.",
        explanation: "Spatial words like 上 (うえ, on/above), 下 (した, under/below), 中 (なか, inside), 前 (まえ, in front), 後 (うし) ろ (behind), and 隣 (となり, next to) are nouns in Japanese. Connect them to the landmark noun with の, and follow the position noun with に (for location) or で (if an action takes place there).",
        tip: "Draw a quick box with an apple in your iPad Notes app and label 上, 下, 中, 前, 後ろ around it—spatial memory boosts recall!",
        examples: [
          {
            jp: "机[つくえ]の上[うえ]にノートとペンがあります。",
            romaji: "Tsukue no ue ni nooto to pen ga arimasu.",
            en: "There is a notebook and a pen on the desk."
          },
          {
            jp: "かばんの中[なか]に財布[さいふ]がありません。",
            romaji: "Kaban no naka ni saifu ga arimasen.",
            en: "My wallet is not inside my bag."
          },
          {
            jp: "図書館[としょかん]の後[うし]ろにカフェがあります。",
            romaji: "Toshokan no ushiro ni kafe ga arimasu.",
            en: "There is a cafe behind the library."
          }
        ]
      },
      {
        id: "g4-3",
        title: "Polite Past Tense",
        pattern: "Verb Stem + ました / ませんでした",
        summary: "Talk about completed past actions and what did not happen in the past.",
        explanation: "To shift any polite ～ます verb into the past, change ます to ました (食 (た) べました = ate). For past negative, change ません to ませんでした (食 (た) べませんでした = did not eat). For nouns in the past, です becomes でした (was) and じゃないです becomes じゃなかったです (was not).",
        tip: "Notice the symmetry: ます -> ました, ません -> ませんでした. Once you know the stem, past tense needs no extra rules!",
        examples: [
          {
            jp: "昨日[きのう]、コンビニでお茶[ちゃ]を買[か]いました。",
            romaji: "Kinou, konbini de ocha o kaimashita.",
            en: "Yesterday, I bought green tea at a convenience store."
          },
          {
            jp: "今朝[けさ]、時間[じかん]がなくて、朝[あさ]ごはんを食[た]べませんでした。",
            romaji: "Kesa, jikan ga nakute, asagohan o tabemasen deshita.",
            en: "This morning, I didn't have time, so I didn't eat breakfast."
          },
          {
            jp: "昨日[きのう]は日曜日[にちようび]でした。図書館[としょかん]で手紙[てがみ]を書[か]きました。",
            romaji: "Kinou wa nichiyoubi deshita. Toshokan de tegami o kakimashita.",
            en: "Yesterday was Sunday. I wrote a letter at the library."
          }
        ]
      },
      {
        id: "g4-4",
        title: "Expressing \"Many / A Lot\"",
        pattern: "たくさん + Verb / Noun が たくさん あります",
        summary: "Use たくさん as an adverb right before a verb or with あります/います to show large quantity.",
        explanation: "たくさん means \"many\" or \"a lot.\" Most commonly it sits directly before the verb without any particle (本 (ほん) をたくさん買 (か) いました), or after が before あります/います (人 (ひと) がたくさんいます). You can also put it directly before a noun using の (たくさんの人 (ひと)).",
        tip: "Avoid putting を after たくさん when it sits before a verb: write 本 (ほん) をたくさん読 (よ) みました, not *たくさんを読みました.",
        examples: [
          {
            jp: "公園[こうえん]に木[き]がたくさんあります。",
            romaji: "Kouen ni ki ga takusan arimasu.",
            en: "There are many trees in the park."
          },
          {
            jp: "昨日[きのう]、駅[えき]で友達[ともだち]を待[ま]ちました。人[ひと]がたくさんいました。",
            romaji: "Kinou, eki de tomodachi o machimashita. Hito ga takusan imashita.",
            en: "Yesterday I waited for my friend at the station. There were a lot of people."
          },
          {
            jp: "お正月[しょうがつ]に写真[しゃしん]をたくさん見[み]ました。",
            romaji: "Oshougatsu ni shashin o takusan mimashita.",
            en: "I looked at lots of photos at New Year's."
          }
        ]
      }
    ],
    vocab: [
      { id: "v4-01", jp: "ある", reading: "ある", romaji: "aru", en: "to exist (inanimate) / have", pos: "verb (u)" },
      { id: "v4-02", jp: "いる", reading: "いる", romaji: "iru", en: "to exist (animate)", pos: "verb (ru)" },
      { id: "v4-03", jp: "買う", reading: "かう", romaji: "kau", en: "to buy", pos: "verb (u)" },
      { id: "v4-04", jp: "書く", reading: "かく", romaji: "kaku", en: "to write", pos: "verb (u)" },
      { id: "v4-05", jp: "待つ", reading: "まつ", romaji: "matsu", en: "to wait", pos: "verb (u)" },
      { id: "v4-06", jp: "机", reading: "つくえ", romaji: "tsukue", en: "desk", pos: "noun" },
      { id: "v4-07", jp: "上", reading: "うえ", romaji: "ue", en: "on / above", pos: "noun" },
      { id: "v4-08", jp: "下", reading: "した", romaji: "shita", en: "under / below", pos: "noun" },
      { id: "v4-09", jp: "中", reading: "なか", romaji: "naka", en: "inside", pos: "noun" },
      { id: "v4-10", jp: "前", reading: "まえ", romaji: "mae", en: "in front / before", pos: "noun" },
      { id: "v4-11", jp: "後ろ", reading: "うしろ", romaji: "ushiro", en: "behind", pos: "noun" },
      { id: "v4-12", jp: "昨日", reading: "きのう", romaji: "kinou", en: "yesterday", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Select the proper existence verb for a puppy under the table.",
        jpHint: "テーブルの下[した]にかわいい犬[いぬ]が＿＿。",
        options: ["います", "あります", "です", "します"],
        answer: "います",
        explanation: "Animals and people take います to state their existence."
      },
      {
        type: "mc",
        prompt: "Fill in the missing particle connecting the landmark to the position noun.",
        jpHint: "本[ほん]はかばん＿＿中[なか]にあります。",
        options: ["の", "に", "で", "を"],
        answer: "の",
        explanation: "Landmark + の + Position Noun (かばんの中) forms the location phrase."
      },
      {
        type: "mc",
        prompt: "Choose the polite past negative form for \"did not buy.\"",
        jpHint: "昨日[きのう]、何[なに]も＿＿。",
        options: ["かいませんでした", "かいません", "かいました", "かわないでした"],
        answer: "かいませんでした",
        explanation: "Past negative for polite verbs adds でした onto ません: 買 (か) いませんでした."
      },
      {
        type: "mc",
        prompt: "Choose the natural placement of たくさん (a lot) before a verb.",
        jpHint: "昨日[きのう]、本[ほん]を＿＿買[か]いました。",
        options: ["たくさん", "たくさんに", "たくさんの", "たくさんを"],
        answer: "たくさん",
        explanation: "たくさん acts as an adverb right before the verb without adding に, の, or を."
      },
      {
        type: "build",
        prompt: "Build: \"There is a book on top of the desk.\"",
        tiles: ["うえ", "つくえ", "が", "に", "の", "ほん", "あります", "います"],
        answer: ["つくえ", "の", "うえ", "に", "ほん", "が", "あります"],
        explanation: "Location phrase 机の上 (つくえのうえ) + に, followed by 本 (ほん) が あります."
      },
      {
        type: "build",
        prompt: "Build: \"Yesterday I waited for my friend in front of the store.\"",
        tiles: ["まちました", "おみせ", "きのう", "の", "ともだち", "を", "で", "まえ"],
        answer: ["きのう", "おみせ", "の", "まえ", "で", "ともだち", "を", "まちました"],
        explanation: "Wait (待つ) is an action, so the location お店の前 takes で, and the person waited for takes を."
      }
    ]
  },
  {
    id: 5,
    track: 1,
    title: "Adjectives & Weekend Plans",
    japaneseTitle: "しゅうまつのよてい",
    subtitle: "Describe experiences in present and past, share likes, and propose plans together.",
    canDo: [
      "Conjugate い-adjectives and な-adjectives into present, negative, and past polite forms.",
      "Express likes and dislikes with 好きです and きらいです.",
      "Make enthusiastic suggestions with ～ましょう and ～ましょうか."
    ],
    grammar: [
      {
        id: "g5-1",
        title: "い-Adjectives: Present & Past",
        pattern: "A-い です / A-くない です / A-かった です",
        summary: "Conjugate い-adjectives directly before です to show tense and negation.",
        explanation: "All い-adjectives end in い (like 新 (あたら) しい or おいしい). Before a noun, leave い intact (新 (あたら) しい公園 (こうえん)). At the end of a sentence, change the final い directly: present negative is ～くないです, past affirmative is ～かったです, and past negative is ～くなかったです. The single irregular exception is いい (good), which switches to its original stem よ-: よくないです, よかったです, よくなかったです.",
        tip: "Never attach じゃないです or でした directly to an い-adjective—always conjugate the い ending itself!",
        examples: [
          {
            jp: "このパンはとてもおいしいです。",
            romaji: "Kono pan wa totemo oishii desu.",
            en: "This bread is very delicious."
          },
          {
            jp: "昨日[きのう]のテストはあまり難[むずか]しくなかったです。",
            romaji: "Kinou no tesuto wa amari muzukashikunakatta desu.",
            en: "Yesterday's test was not very difficult."
          },
          {
            jp: "海[うみ]の旅行[りょこう]はとても楽[たの]しかったです。",
            romaji: "Umi no ryokou wa totemo tanoshikatta desu.",
            en: "The trip to the beach was very fun."
          }
        ]
      },
      {
        id: "g5-2",
        title: "な-Adjectives: Present & Past",
        pattern: "A-な + Noun / A です・じゃないです・でした",
        summary: "Keep な before nouns and conjugate like nouns at the end of a sentence.",
        explanation: "な-adjectives add な only when sitting directly before a noun (静 (しず) かな公園 (こうえん) = a quiet park). At the end of a sentence, drop な and use the exact same endings as nouns: です (is), じゃないです (is not), でした (was), and じゃなかったです (was not). Watch out for a few famous な-adjectives that happen to end in い, such as きれい (pretty/clean) and 有名 (ゆうめい, famous)!",
        tip: "Mark きれい and 嫌 (きら) い with a star in your study notes—even though they end in い, both are な-adjectives!",
        examples: [
          {
            jp: "ここはとても静[しず]かな公園[こうえん]です。",
            romaji: "Koko wa totemo shizuka na kouen desu.",
            en: "This is a very quiet park."
          },
          {
            jp: "去年[きょねん]、この町[まち]はあまりきれいじゃなかったです。",
            romaji: "Kyonen, kono machi wa amari kirei ja nakatta desu.",
            en: "Last year, this town was not very clean."
          },
          {
            jp: "おとといは暇[ひま]でしたから、ずっと家[いえ]にいました。",
            romaji: "Ototoi wa hima deshita kara, zutto ie ni imashita.",
            en: "Because the day before yesterday was free, I stayed home all day."
          }
        ]
      },
      {
        id: "g5-3",
        title: "Likes & Dislikes",
        pattern: "Person は Thing が 好き・きらい です",
        summary: "Express fondness or dislike using the な-adjectives 好き and きらい with the particle が.",
        explanation: "In Japanese, 好 (す) き (liked) and きらい (disliked) are な-adjectives, not verbs. That means the thing you like or dislike is marked by が (never を!). To intensify them, add 大 (だい) in front: 大好 (だいす) きです (I love it) or 大きらいです (I really dislike it).",
        tip: "When placing 好き before a noun (\"a book I like\"), remember to keep な: 好き (すき) な本 (ほん).",
        examples: [
          {
            jp: "私[わたし]は海[うみ]が大[だい]好[す]きです。",
            romaji: "Watashi wa umi ga daisuki desu.",
            en: "I love the ocean."
          },
          {
            jp: "トムさんはコーヒーがきらいです。",
            romaji: "Tomu-san wa koohii ga kirai desu.",
            en: "Tom dislikes coffee."
          },
          {
            jp: "どんな音楽[おんがく]が好[す]きですか。",
            romaji: "Donna ongaku ga suki desu ka.",
            en: "What kind of music do you like?"
          }
        ]
      },
      {
        id: "g5-4",
        title: "Making Suggestions: Let's!",
        pattern: "Verb Stem + ましょう / ましょうか",
        summary: "Propose doing something together with ～ましょう or offer help with ～ましょうか.",
        explanation: "Change the verb ending ます to ましょう to say \"Let's ...!\" Use it to propose an activity when you are already discussing plans, or to accept someone's ～ませんか invitation. Adding か (ましょうか) turns it into \"Shall we ...?\" or \"Shall I ... for you?\"",
        tip: "Compare the two: ～ませんか leaves the choice open (\"Would you like to?\"), while ～ましょう says \"Let's do it!\"",
        examples: [
          {
            jp: "日曜日[にちようび]に海[うみ]で泳[およ]ぎましょう。",
            romaji: "Nichiyoubi ni umi de oyogimashou.",
            en: "Let's swim in the ocean on Sunday."
          },
          {
            jp: "新[あたら]しいカフェでケーキを食[た]べましょう。",
            romaji: "Atarashii kafe de keeki o tabemashou.",
            en: "Let's eat cake at the new cafe."
          },
          {
            jp: "窓[まど]を開[あ]けましょうか。ええ、お願[ねが]いします。",
            romaji: "Mado o akemashou ka. Ee, onegai shimasu.",
            en: "Shall I open the window? Yes, please."
          }
        ]
      }
    ],
    vocab: [
      { id: "v5-01", jp: "おいしい", reading: "おいしい", romaji: "oishii", en: "delicious", pos: "i-adj" },
      { id: "v5-02", jp: "新しい", reading: "あたらしい", romaji: "atarashii", en: "new", pos: "i-adj" },
      { id: "v5-03", jp: "忙しい", reading: "いそがしい", romaji: "isogashii", en: "busy", pos: "i-adj" },
      { id: "v5-04", jp: "楽しい", reading: "たのしい", romaji: "tanoshii", en: "fun / enjoyable", pos: "i-adj" },
      { id: "v5-05", jp: "大きい", reading: "おおきい", romaji: "ookii", en: "big / large", pos: "i-adj" },
      { id: "v5-06", jp: "静か", reading: "しずか", romaji: "shizuka", en: "quiet", pos: "na-adj" },
      { id: "v5-07", jp: "きれい", reading: "きれい", romaji: "kirei", en: "pretty / clean", pos: "na-adj" },
      { id: "v5-08", jp: "好き", reading: "すき", romaji: "suki", en: "like / fond of", pos: "na-adj" },
      { id: "v5-09", jp: "きらい", reading: "きらい", romaji: "kirai", en: "dislike", pos: "na-adj" },
      { id: "v5-10", jp: "泳ぐ", reading: "およぐ", romaji: "oyogu", en: "to swim", pos: "verb (u)" },
      { id: "v5-11", jp: "公園", reading: "こうえん", romaji: "kouen", en: "park", pos: "noun" },
      { id: "v5-12", jp: "海", reading: "うみ", romaji: "umi", en: "sea / beach", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Conjugate 忙しい (いそがしい) to polite past affirmative (\"was busy\").",
        jpHint: "先週[せんしゅう]はとても＿＿。",
        options: ["いそがしかったです", "いそがしいでした", "いそがしくなかったです", "いそがしでした"],
        answer: "いそがしかったです",
        explanation: "Drop the final い of an い-adjective and add かったです for polite past."
      },
      {
        type: "mc",
        prompt: "Choose the correct form of きれい before the noun 公園 (こうえん).",
        jpHint: "これはとても＿＿公園[こうえん]ですね。",
        options: ["きれいな", "きれいの", "きれいで", "きれい"],
        answer: "きれいな",
        explanation: "Even though きれい ends in い, it is a な-adjective and requires な before a noun."
      },
      {
        type: "mc",
        prompt: "Select the particle that pairs with 好き (すき).",
        jpHint: "あなたはお茶[ちゃ]＿＿好[す]きですか。",
        options: ["が", "を", "に", "で"],
        answer: "が",
        explanation: "Because 好き is a な-adjective, the liked item is marked with が."
      },
      {
        type: "mc",
        prompt: "How do you say \"Let's go to the park!\"?",
        jpHint: "公園[こうえん]へ＿＿。",
        options: ["いきましょう", "いくましょう", "いきました", "いかないです"],
        answer: "いきましょう",
        explanation: "Attach ましょう to the verb stem (行き) to suggest \"Let's go.\""
      },
      {
        type: "build",
        prompt: "Build: \"Yesterday's dinner was not very delicious.\"",
        tiles: ["きのう", "おいしくなかったです", "の", "ばんごはん", "あまり", "は", "おいしいでした"],
        answer: ["きのう", "の", "ばんごはん", "は", "あまり", "おいしくなかったです"],
        explanation: "あまり pairs with negative endings; the past negative of おいしい is おいしくなかったです."
      },
      {
        type: "build",
        prompt: "Build: \"I love swimming in the quiet sea.\"",
        tiles: ["しずかな", "で", "うみ", "が", "およぐ", "のが", "だいすき", "です"],
        answer: ["しずかな", "うみ", "で", "およぐ", "のが", "だいすき", "です"],
        explanation: "Keep な on 静か (しずか) before 海 (うみ); action place takes で; 泳ぐのが大好きです expresses loving an activity."
      }
    ]
  },
  {
    id: 6,
    track: 1,
    title: "Te-Form & Everyday Requests",
    japaneseTitle: "おねがいとルール",
    subtitle: "Master the て-form to make polite requests, ask permission, state rules, and give reasons.",
    canDo: [
      "Form the て-form for Ru-verbs, U-verbs, and irregular verbs accurately.",
      "Make polite requests with ～てください and ask permission with ～てもいいですか.",
      "State rules with ～てはいけません and connect reasons with ～から."
    ],
    grammar: [
      {
        id: "g6-1",
        title: "Forming the て-Form",
        pattern: "Ru: +て | U: って・んで・いて・いで・して | Irr: して・きて",
        summary: "Transform dictionary-form verbs into the versatile て-form connector.",
        explanation: "For Ru-verbs, drop る and add て (開 (あ) ける -> 開 (あ) けて). For U-verbs, follow the ending: う・つ・る -> って (待 (ま) つ -> 待 (ま) って); む・ぶ・ぬ -> んで (飲 (の) む -> 飲 (の) んで); く -> いて (書 (か) く -> 書 (か) いて); ぐ -> いで (泳 (およ) ぐ -> 泳 (およ) いで); す -> して (話 (はな) す -> 話 (はな) して). Watch the single U-verb exception: 行 (い) く becomes 行 (い) って! Irregular verbs are する -> して and 来 (く) る -> 来 (き) て.",
        tip: "Hum the て-form rhythm on your commute: \"u-tsu-ru = tte, mu-bu-nu = nde, ku = ite, gu = ide, su = shite!\"",
        examples: [
          {
            jp: "窓[まど]を開[あ]けて、部屋[へや]を涼[すず]しくします。",
            romaji: "Mado o akete, heya o suzushiku shimasu.",
            en: "I open the window and cool down the room."
          },
          {
            jp: "駅[えき]へ行[い]って、切符[きっぷ]を買[か]います。",
            romaji: "Eki e itte, kippu o kaimasu.",
            en: "I go to the station and buy a ticket."
          },
          {
            jp: "荷物[にもつ]を持[も]って、階段[かいだん]を上[のぼ]ります。",
            romaji: "Nimotsu o motte, kaidan o noborimasu.",
            en: "I carry my luggage and go up the stairs."
          }
        ]
      },
      {
        id: "g6-2",
        title: "Polite Requests",
        pattern: "Verb て-form + ください",
        summary: "Politely ask or instruct someone to do something using ～てください.",
        explanation: "Take any verb's て-form and attach ください to ask someone to do an action (\"Please ...\"). When asking a favor of a teacher or stranger, start with すみませんが (Excuse me, but...) to sound even softer and more considerate.",
        tip: "In iPad flashcards, practice tapping the dictionary verb and immediately saying its ～てください command aloud.",
        examples: [
          {
            jp: "すみませんが、ここにお名前[なまえ]を書[か]いてください。",
            romaji: "Sumimasen ga, koko ni o-namae o kaite kudasai.",
            en: "Excuse me, please write your name here."
          },
          {
            jp: "この荷物[にもつ]を手伝[てつだ]ってください。",
            romaji: "Kono nimotsu o tetsudatte kudasai.",
            en: "Please help me with this luggage."
          },
          {
            jp: "漢字[かんじ]の読[よ]み方[かた]を教[おし]えてください。",
            romaji: "Kanji no yomikata o oshiete kudasai.",
            en: "Please teach me how to read this kanji."
          }
        ]
      },
      {
        id: "g6-3",
        title: "Asking Permission & Stating Rules",
        pattern: "V て + もいいですか / V て + はいけません",
        summary: "Ask \"May I ...?\" with ～てもいいですか and prohibit actions with ～てはいけません.",
        explanation: "Attach もいいですか to a て-form verb to ask for permission (\"Is it okay if I ...?\"). Approve politely with ええ、いいですよ or どうぞ (Go ahead). To state a rule or say someone must not do something, attach はいけません to the て-form (\"You must not ...\").",
        tip: "Remember: も means \"even if\" (even if I do X, is it good?), while は singles out a contrastively forbidden action.",
        examples: [
          {
            jp: "ここで写真[しゃしん]を撮[と]ってもいいですか。",
            romaji: "Koko de shashin o totte mo ii desu ka.",
            en: "May I take photos here?"
          },
          {
            jp: "このいすに座[すわ]ってもいいですか。はい、どうぞ。",
            romaji: "Kono isu ni suwatte mo ii desu ka. Hai, douzo.",
            en: "May I sit on this chair? Yes, go ahead."
          },
          {
            jp: "図書館[としょかん]の中[なか]で電話[でんわ]を使[つか]ってはいけません。",
            romaji: "Toshokan no naka de denwa o tsukatte wa ikemasen.",
            en: "You must not use your phone inside the library."
          }
        ]
      },
      {
        id: "g6-4",
        title: "Giving Reasons with から",
        pattern: "Reason + から、Result",
        summary: "Place から after a reason clause to explain why a request, action, or rule applies.",
        explanation: "Unlike English \"because,\" which comes before the reason, Japanese から sits right AFTER the reason clause: [Reason] から、[Result]. You can place から after polite forms (暑 (あつ) いですから) or short forms when conversing naturally.",
        tip: "Build two-part cards: put the reason + から on the front, and invent a sensible ～てください request for the back!",
        examples: [
          {
            jp: "部屋[へや]が暑[あつ]いですから、窓[まど]を開[あ]けてください。",
            romaji: "Heya ga atsui desu kara, mado o akete kudasai.",
            en: "Because the room is hot, please open the window."
          },
          {
            jp: "今日[きょう]は暗[くら]いですから、電気[でんき]をつけましょう。",
            romaji: "Kyou wa kurai desu kara, denki o tsukemashou.",
            en: "Because it is dark today, let's turn on the light."
          },
          {
            jp: "テストが始[はじ]まりますから、ノートを閉[し]めてください。",
            romaji: "Tesuto ga hajimarimasu kara, nooto o shimete kudasai.",
            en: "Because the test is starting, please close your notebooks."
          }
        ]
      }
    ],
    vocab: [
      { id: "v6-01", jp: "開ける", reading: "あける", romaji: "akeru", en: "to open (something)", pos: "verb (ru)" },
      { id: "v6-02", jp: "閉める", reading: "しめる", romaji: "shimeru", en: "to close (something)", pos: "verb (ru)" },
      { id: "v6-03", jp: "教える", reading: "おしえる", romaji: "oshieru", en: "to teach / tell", pos: "verb (ru)" },
      { id: "v6-04", jp: "座る", reading: "すわる", romaji: "suwaru", en: "to sit down", pos: "verb (u)" },
      { id: "v6-05", jp: "立つ", reading: "たつ", romaji: "tatsu", en: "to stand up", pos: "verb (u)" },
      { id: "v6-06", jp: "使う", reading: "つかう", romaji: "tsukau", en: "to use", pos: "verb (u)" },
      { id: "v6-07", jp: "手伝う", reading: "てつだう", romaji: "tetsudau", en: "to help", pos: "verb (u)" },
      { id: "v6-08", jp: "忘れる", reading: "わすれる", romaji: "wasureru", en: "to forget", pos: "verb (ru)" },
      { id: "v6-09", jp: "写真", reading: "しゃしん", romaji: "shashin", en: "photo / picture", pos: "noun" },
      { id: "v6-10", jp: "窓", reading: "まど", romaji: "mado", en: "window", pos: "noun" },
      { id: "v6-11", jp: "電気", reading: "でんき", romaji: "denki", en: "electricity / light", pos: "noun" },
      { id: "v6-12", jp: "荷物", reading: "にもつ", romaji: "nimotsu", en: "luggage / baggage", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "What is the correct て-form of 使う (つかう, to use)?",
        jpHint: "ペンを＿＿ください。",
        options: ["つかって", "つかんて", "つかいて", "つかうて"],
        answer: "つかって",
        explanation: "Verbs ending in う, つ, or る (U-verbs) change to って: 使う -> 使って."
      },
      {
        type: "mc",
        prompt: "Which expression asks \"May I open the window?\"",
        jpHint: "すみません、窓[まど]を＿＿。",
        options: ["あけてもいいですか", "あけてはいけません", "あけてください", "あけますか"],
        answer: "あけてもいいですか",
        explanation: "Verb て-form + もいいですか politely asks permission."
      },
      {
        type: "mc",
        prompt: "Choose the phrase that means \"You must not sit here.\"",
        jpHint: "ここに＿＿。",
        options: ["すわってはいけません", "すわってもいいですか", "すわってください", "すわりました"],
        answer: "すわってはいけません",
        explanation: "Verb て-form + はいけません expresses prohibition or a rule."
      },
      {
        type: "mc",
        prompt: "What does this sentence mean?",
        jpHint: "寒[さむ]いですから、窓[まど]を閉[し]めてください。",
        options: [
          "Because it's cold, please close the window.",
          "Open the window when it gets cold.",
          "You must not open the window.",
          "May I close the window because it's cold?"
        ],
        answer: "Because it's cold, please close the window.",
        explanation: "から marks the reason (cold) before the polite request 閉 (し) めてください (please close)."
      },
      {
        type: "build",
        prompt: "Build: \"Please teach me Japanese.\"",
        tiles: ["を", "にほんご", "おしえて", "ください", "てつだって", "が"],
        answer: ["にほんご", "を", "おしえて", "ください"],
        explanation: "Direct object 日本語 takes を, followed by 教える in て-form (おしえて) + ください."
      },
      {
        type: "build",
        prompt: "Build: \"You must not forget your luggage.\"",
        tiles: ["わすれて", "にもつ", "を", "はいけません", "もいいですか"],
        answer: ["にもつ", "を", "わすれて", "はいけません"],
        explanation: "Combine 荷物 (にもつ) を with 忘れる in て-form (わすれて) + はいけません."
      }
    ]
  },
  {
    id: 7,
    track: 1,
    title: "Family & Ongoing Actions",
    japaneseTitle: "かぞくといま",
    subtitle: "Describe ongoing actions, current states, physical traits, chained verbs, and purpose of travel.",
    canDo: [
      "Use ～ています for actions happening now and resulting life states.",
      "Describe people's features cleanly with X は Y が Z.",
      "Chain actions with the て-form and express purpose with Verb Stem + に行く."
    ],
    grammar: [
      {
        id: "g7-1",
        title: "Ongoing Actions & States",
        pattern: "Verb て-form + います",
        summary: "Express both actions happening right now and continuous states resulting from a change.",
        explanation: "Attach います to a て-form verb for two key meanings. First, an action currently in progress (今 (いま)、音楽 (おんがく) を聞 (き) いています = I am listening to music now). Second, an ongoing state such as where someone lives (大阪 (おおさか) に住 (す) んでいます), what they hold or wear (眼鏡 (めがね) をかけています), or what they know (知 (し) っています). Note the negative of 知 (し) っています is simply 知 (し) りません (I don't know).",
        tip: "With 住 (す) む (live) and 着 (き) る (wear), English uses simple present (\"I live in Tokyo\"), while Japanese requires 住 (す) んでいます!",
        examples: [
          {
            jp: "今[いま]、カフェで友達[ともだち]を待[ま]っています。",
            romaji: "Ima, kafe de tomodachi o matte imasu.",
            en: "Right now, I am waiting for my friend at a cafe."
          },
          {
            jp: "私[わたし]の兄[あに]は京都[きょうと]に住[す]んでいます。",
            romaji: "Watashi no ani wa Kyouto ni sunde imasu.",
            en: "My older brother lives in Kyoto."
          },
          {
            jp: "姉[あね]は今日[きょう]、青[あお]いシャツを着[き]ています。",
            romaji: "Ane wa kyou, aoi shatsu o kite imasu.",
            en: "My older sister is wearing a blue shirt today."
          }
        ]
      },
      {
        id: "g7-2",
        title: "Describing Features",
        pattern: "X は Y が Z です",
        summary: "Focus on a person or thing with は and describe one specific feature using が.",
        explanation: "To describe someone's eyes, hair, height, or traits, put the person as the topic (は), the body part or attribute with が, and the adjective at the end: 姉 (あね) は髪 (かみ) が長 (なが) いです (Literally: \"As for my older sister, her hair is long\"). You can also use this for cities and places.",
        tip: "Remember the Japanese family rule: use 兄 (あに) / 姉 (あね) for your own siblings, and お兄 (にい) さん / お姉 (ねえ) さん for someone else's!",
        examples: [
          {
            jp: "私[わたし]の姉[あね]は髪[かみ]が長[なが]いです。",
            romaji: "Watashi no ane wa kami ga nagai desu.",
            en: "My older sister has long hair."
          },
          {
            jp: "ケンさんのお兄[にい]さんは背[せ]が高[たか]いです。",
            romaji: "Ken-san no o-niisan wa se ga takai desu.",
            en: "Ken's older brother is tall."
          },
          {
            jp: "この猫[ねこ]は目[め]が大[おお]きくて、かわいいです。",
            romaji: "Kono neko wa me ga ookikute, kawaii desu.",
            en: "This cat has big eyes and is cute."
          }
        ]
      },
      {
        id: "g7-3",
        title: "Chaining Actions & Adjectives",
        pattern: "V1 て、V2 / A1-くて、A2 / A1 で、A2",
        summary: "Connect multiple actions in order or combine multiple descriptions in one smooth sentence.",
        explanation: "Put earlier verbs into the て-form to show a sequence: \"I do A, and then B\" (The final verb carries the tense for the whole sentence). You can also chain adjectives: い-adjectives drop い and add くて (安 (やす) くておいしい), while な-adjectives and nouns add で (静 (しず) かできれい).",
        tip: "Only conjugate the VERY LAST verb or adjective for past or negative—the て/くて/で links stay fixed!",
        examples: [
          {
            jp: "朝[あさ]起[お]きて、コーヒーを飲[の]みました。",
            romaji: "Asa okite, koohii o nomimashita.",
            en: "In the morning, I woke up and drank coffee."
          },
          {
            jp: "公園[こうえん]へ行[い]って、花[はな]の写真[しゃしん]を撮[と]ります。",
            romaji: "Kouen e itte, hana no shashin o torimasu.",
            en: "I will go to the park and take photos of flowers."
          },
          {
            jp: "この店[みせ]は安[やす]くて、とてもおいしいです。",
            romaji: "Kono mise wa yasukute, totemo oishii desu.",
            en: "This shop is inexpensive and very delicious."
          }
        ]
      },
      {
        id: "g7-4",
        title: "Purpose of Going",
        pattern: "Place へ + Verb Stem に 行く・来る・帰る",
        summary: "State the purpose of a trip by attaching に to a verb stem or activity noun.",
        explanation: "To say \"go somewhere to do something,\" take the polite verb stem (the part before ます), attach に, and end with a motion verb like 行 (い) く, 来 (く) る, or 帰 (かえ) る. If the activity is a する-noun like 買 (か) い物 (もの) (shopping) or 勉強 (べんきょう) (studying), you can attach に straight to the noun.",
        tip: "Don't mix this up with the destination! Destination + へ + Purpose + に + 行く keeps both particles distinct.",
        examples: [
          {
            jp: "週末[しゅうまつ]、海[うみ]へ泳[およ]ぎに行[い]きます。",
            romaji: "Shuumatsu, umi e oyogi ni ikimasu.",
            en: "This weekend, I'm going to the beach to swim."
          },
          {
            jp: "デパートへかばんを買[か]いに行[い]きました。",
            romaji: "Depaato e kaban o kai ni ikimashita.",
            en: "I went to the department store to buy a bag."
          },
          {
            jp: "来月[らいげつ]、日本[にほん]へ日本語[にほんご]の勉強[べんきょう]に来[き]ます。",
            romaji: "Raigetsu, Nihon e nihongo no benkyou ni kimasu.",
            en: "Next month, she is coming to Japan to study Japanese."
          }
        ]
      }
    ],
    vocab: [
      { id: "v7-01", jp: "家族", reading: "かぞく", romaji: "kazoku", en: "family", pos: "noun" },
      { id: "v7-02", jp: "兄", reading: "あに", romaji: "ani", en: "(my) older brother", pos: "noun" },
      { id: "v7-03", jp: "姉", reading: "あね", romaji: "ane", en: "(my) older sister", pos: "noun" },
      { id: "v7-04", jp: "住む", reading: "すむ", romaji: "sumu", en: "to live / reside", pos: "verb (u)" },
      { id: "v7-05", jp: "知る", reading: "しる", romaji: "shiru", en: "to know", pos: "verb (u)" },
      { id: "v7-06", jp: "持つ", reading: "もつ", romaji: "motsu", en: "to hold / have", pos: "verb (u)" },
      { id: "v7-07", jp: "着る", reading: "きる", romaji: "kiru", en: "to wear (upper body)", pos: "verb (ru)" },
      { id: "v7-08", jp: "撮る", reading: "とる", romaji: "toru", en: "to take (a photo)", pos: "verb (u)" },
      { id: "v7-09", jp: "髪", reading: "かみ", romaji: "kami", en: "hair", pos: "noun" },
      { id: "v7-10", jp: "目", reading: "め", romaji: "me", en: "eyes", pos: "noun" },
      { id: "v7-11", jp: "長い", reading: "ながい", romaji: "nagai", en: "long", pos: "i-adj" },
      { id: "v7-12", jp: "背が高い", reading: "せがたかい", romaji: "se ga takai", en: "tall (in height)", pos: "expression" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Select the natural way to say \"My family lives in Sapporo.\"",
        jpHint: "私[わたし]の家族[かぞく]は札幌[さっぽろ]に＿＿。",
        options: ["すんでいます", "すみます", "すみました", "すんであります"],
        answer: "すんでいます",
        explanation: "Ongoing living situations use the ています state form: 住 (す) んでいます."
      },
      {
        type: "mc",
        prompt: "Choose the correct particle to describe a specific physical feature.",
        jpHint: "弟[おとうと]は目[め]＿＿大[おお]きいです。",
        options: ["が", "を", "に", "で"],
        answer: "が",
        explanation: "The X は Y が Z pattern marks the topic with は and the specific trait (目) with が."
      },
      {
        type: "mc",
        prompt: "Fill in the purpose marker after the verb stem 買い (かい).",
        jpHint: "午後[ごご]、スーパーへパンを買[か]い＿＿行[い]きます。",
        options: ["に", "を", "で", "から"],
        answer: "に",
        explanation: "Verb stem + に + 行く expresses going somewhere for that purpose."
      },
      {
        type: "mc",
        prompt: "How do you say \"I don't know\" in polite Japanese?",
        jpHint: "すみません、その店[みせ]の名前[なまえ]を＿＿。",
        options: ["しりません", "しっていません", "しらないます", "しりませんでした"],
        answer: "しりません",
        explanation: "While \"I know\" is 知 (し) っています, \"I don't know\" takes the simple negative 知 (し) りません."
      },
      {
        type: "build",
        prompt: "Build: \"My older sister has long hair.\"",
        tiles: ["かみ", "は", "あね", "が", "ながい", "です", "を"],
        answer: ["あね", "は", "かみ", "が", "ながい", "です"],
        explanation: "Use X は Y が Z: 姉 (あね) は 髪 (かみ) が 長 (なが) い です."
      },
      {
        type: "build",
        prompt: "Build: \"I went to the park to take photos.\"",
        tiles: ["とりに", "こうえん", "いきました", "を", "しゃしん", "へ", "とって"],
        answer: ["こうえん", "へ", "しゃしん", "を", "とりに", "いきました"],
        explanation: "Destination (公園へ) + Object (写真を) + Purpose stem + に (撮りに) + 行きました."
      }
    ]
  },
  {
    id: 8,
    track: 1,
    title: "Casual Speech & Short Forms",
    japaneseTitle: "ふつうのことば",
    subtitle: "Learn plain present forms to talk casually, share opinions, quote others, and talk about hobbies.",
    canDo: [
      "Form present affirmative and negative short forms for verbs, adjectives, and nouns.",
      "Express opinions with ～と思います and quote speech with ～と言っていました.",
      "Make polite negative requests (～ないでください) and turn verbs into nouns with の."
    ],
    grammar: [
      {
        id: "g8-1",
        title: "Present Short Forms (Plain Style)",
        pattern: "V: Dict / V-ない | い-Adj: 〜い / 〜くない | N・な-Adj: 〜だ / 〜じゃない",
        summary: "Strip polite endings down to plain dictionary and ない forms for casual speech and embedded clauses.",
        explanation: "Affirmative short forms are the dictionary form for verbs (食 (た) べる, 飲 (の) む, する), plain い for い-adjectives, and stem + だ for な-adjectives/nouns. For negative short forms: Ru-verbs drop る + ない (食 (た) べない); U-verbs shift -u to -a + ない (飲 (の) む -> 飲 (の) まない), EXCEPT verbs ending in う which shift to わない (買 (か) う -> 買 (か) わない), and ある which simply becomes ない! Irregulars are する -> しない and 来 (く) る -> 来 (こ) ない. Adjectives drop です (おいしくない) and nouns/な-adj use じゃない.",
        tip: "Remember the golden う -> わ rule: 買 (か) う becomes 買 (か) わない (not *かあない) and 会 (あ) う becomes 会 (あ) わない!",
        examples: [
          {
            jp: "今日[きょう]、コーヒーは飲[の]まない。お茶[ちゃ]を飲[の]む。",
            romaji: "Kyou, koohii wa nomanai. Ocha o nomu.",
            en: "Today I won't drink coffee. I'll drink tea. (casual)"
          },
          {
            jp: "明日[あした]、時間[じかん]がないから、映画[えいが]を見[み]ない。",
            romaji: "Ashita, jikan ga nai kara, eiga o minai.",
            en: "Because I don't have time tomorrow, I won't watch a movie. (casual)"
          },
          {
            jp: "田中[たなか]さんは料理[りょうり]がとても上手[じょうず]だ。",
            romaji: "Tanaka-san wa ryouri ga totemo jouzu da.",
            en: "Tanaka is really good at cooking. (casual)"
          }
        ]
      },
      {
        id: "g8-2",
        title: "Opinions & Reported Speech",
        pattern: "Short Form + と思います / と言っていました",
        summary: "State what you think or report what someone else said using short forms + と.",
        explanation: "Use [Short Form] + と思 (おも) います to say \"I think that ...\" and [Short Form] + と言 (い) っていました to say \"[Person] said that ...\". Crucially, nouns and な-adjectives MUST keep だ before と in affirmative statements (例: 明日 (あした) は雨 (あめ) だと思います).",
        tip: "Notice the double check: drop だ before です, but keep だ before と!",
        examples: [
          {
            jp: "明日[あした]はたぶん雨[あめ]だと思[おも]います。",
            romaji: "Ashita wa tabun ame da to omoimasu.",
            en: "I think it will probably rain tomorrow."
          },
          {
            jp: "この料理[りょうり]は少[すこ]し辛[から]いと思[おも]います。",
            romaji: "Kono ryouri wa sukoshi karai to omoimasu.",
            en: "I think this dish is a little spicy."
          },
          {
            jp: "社長[しゃちょう]は来週[らいしゅう]東京[とうきょう]へ行[い]くと言[い]っていました。",
            romaji: "Shachou wa raishuu Toukyou e iku to itte imashita.",
            en: "The company president said that they are going to Tokyo next week."
          }
        ]
      },
      {
        id: "g8-3",
        title: "Polite Negative Requests",
        pattern: "Verb ない-form + でください",
        summary: "Politely ask someone NOT to do something using ～ないでください.",
        explanation: "Attach でください directly to a verb's plain negative ない-form to say \"Please don't ...\". It is gentler and more common for polite requests than ～てはいけません (which states a strict rule).",
        tip: "Master the pair side by side: ～てください (Please do) vs. ～ないでください (Please don't do).",
        examples: [
          {
            jp: "ここで写真[しゃしん]を撮[と]らないでください。",
            romaji: "Koko de shashin o toranaide kudasai.",
            en: "Please do not take photos here."
          },
          {
            jp: "テストの前[まえ]に宿題[しゅくだい]を忘[わす]れないでください。",
            romaji: "Tesuto no mae ni shukudai o wasurenaide kudasai.",
            en: "Please don't forget your homework before the test."
          },
          {
            jp: "危[あぶ]ないですから、速[はや]く運転[うんてん]しないでください。",
            romaji: "Abunai desu kara, hayaku unten shinaide kudasai.",
            en: "Because it's dangerous, please don't drive fast."
          }
        ]
      },
      {
        id: "g8-4",
        title: "Verbs as Nouns",
        pattern: "Verb Dictionary Form + のが 好き・上手・下手 です",
        summary: "Nominalize any verb with の to say you like doing it or are good/bad at it.",
        explanation: "Adding の right after a verb's dictionary form turns the whole action into a noun phrase (\"doing X\"). Once it acts like a noun, attach が and follow with 好 (す) き (like), 上手 (じょうず) (skilled at), or 下手 (へた) (unskilled at). Note: avoid calling yourself 上手—it sounds boastful; say 得意 (とくい) or just 好 (す) き instead!",
        tip: "If you can say \"I like pizza (ピザが好きです),\" you can swap ピザ for [Verb + の]: 作 (つく) るのが好 (す) きです!",
        examples: [
          {
            jp: "私[わたし]は料理[りょうり]を作[つく]るのが好[す]きです。",
            romaji: "Watashi wa ryouri o tsukuru no ga suki desu.",
            en: "I like cooking (making dishes)."
          },
          {
            jp: "姉[あね]は車[くるま]を運転[うんてん]するのが上手[じょうず]です。",
            romaji: "Ane wa kuruma o unten suru no ga jouzu desu.",
            en: "My older sister is good at driving a car."
          },
          {
            jp: "私[わたし]は歌[うた]を歌[うた]うのがあまり上手[じょうず]じゃないです。",
            romaji: "Watashi wa uta o utau no ga amari jouzu ja nai desu.",
            en: "I am not very good at singing songs."
          }
        ]
      }
    ],
    vocab: [
      { id: "v8-01", jp: "思う", reading: "おもう", romaji: "omou", en: "to think", pos: "verb (u)" },
      { id: "v8-02", jp: "言う", reading: "いう", romaji: "iu", en: "to say", pos: "verb (u)" },
      { id: "v8-03", jp: "作る", reading: "つくる", romaji: "tsukuru", en: "to make / cook", pos: "verb (u)" },
      { id: "v8-04", jp: "始まる", reading: "はじまる", romaji: "hajimaru", en: "to begin (intransitive)", pos: "verb (u)" },
      { id: "v8-05", jp: "運転する", reading: "うんてんする", romaji: "unten suru", en: "to drive", pos: "verb (irr)" },
      { id: "v8-06", jp: "料理", reading: "りょうり", romaji: "ryouri", en: "cooking / dish", pos: "noun" },
      { id: "v8-07", jp: "上手", reading: "じょうず", romaji: "jouzu", en: "skilled / good at", pos: "na-adj" },
      { id: "v8-08", jp: "下手", reading: "へた", romaji: "heta", en: "unskilled / poor at", pos: "na-adj" },
      { id: "v8-09", jp: "雨", reading: "あめ", romaji: "ame", en: "rain", pos: "noun" },
      { id: "v8-10", jp: "天気", reading: "てんき", romaji: "tenki", en: "weather", pos: "noun" },
      { id: "v8-11", jp: "会社", reading: "かいしゃ", romaji: "kaisha", en: "company", pos: "noun" },
      { id: "v8-12", jp: "多分", reading: "たぶん", romaji: "tabun", en: "probably / maybe", pos: "adverb" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "What is the plain negative (ない-form) of 言う (いう, to say)?",
        jpHint: "何[なに]も＿＿ないでください。",
        options: ["いわ", "いあ", "い", "いう"],
        answer: "いわ",
        explanation: "U-verbs ending in う shift to わ before ない: 言う -> 言わない."
      },
      {
        type: "mc",
        prompt: "Complete the opinion sentence properly after the noun 天気 (てんき).",
        jpHint: "明日[あした]はいい天気[てんき]＿＿と思[おも]います。",
        options: ["だ", "です", "な", "の"],
        answer: "だ",
        explanation: "Nouns and な-adjectives require だ before と in affirmative ～と思います clauses."
      },
      {
        type: "mc",
        prompt: "Choose the correct polite negative request.",
        jpHint: "雨[あめ]が降[ふ]っていますから、速[はや]く＿＿。",
        options: [
          "うんてんしないでください",
          "うんてんないてください",
          "うんてんしないてください",
          "うんてんしませんでください"
        ],
        answer: "うんてんしないでください",
        explanation: "The plain negative of 運転する is 運転しない; attach でください."
      },
      {
        type: "mc",
        prompt: "Select the word that turns 作る (つくる) into a noun phrase.",
        jpHint: "兄[あに]はケーキを作[つく]る＿＿が上手[じょうず]です。",
        options: ["の", "こと", "を", "は"],
        answer: "の",
        explanation: "Verb dictionary form + の + が pairs with 好き, 上手, and 下手."
      },
      {
        type: "build",
        prompt: "Build: \"I think this company is good.\"",
        tiles: ["いい", "わたし", "かいしゃ", "は", "この", "と", "おもいます", "だ"],
        answer: ["この", "かいしゃ", "は", "いい", "と", "おもいます"],
        explanation: "い-adjectives (いい) connect straight to と思います without adding だ."
      },
      {
        type: "build",
        prompt: "Build: \"I like watching Japanese movies.\"",
        tiles: ["えいが", "を", "みる", "のが", "にほん", "の", "すき", "です"],
        answer: ["にほん", "の", "えいが", "を", "みる", "のが", "すき", "です"],
        explanation: "Connect 日本 (にほん) の 映画 (えいが), mark the object with を, and nominalize 見る with のが."
      }
    ]
  },
  {
    id: 9,
    track: 1,
    title: "Past Short Forms & Modifiers",
    japaneseTitle: "きのうのできごと",
    subtitle: "Use past short forms to build descriptive noun clauses, check completion, and link causes.",
    canDo: [
      "Form past affirmative (～た) and past negative (～なかった) short forms.",
      "Describe nouns with full modifying clauses placed before the noun.",
      "Contrast もう～ました (already) with まだ～ていません (not yet) and link past reasons with から."
    ],
    grammar: [
      {
        id: "g9-1",
        title: "Past Short Forms",
        pattern: "V-た / V-なかった | い-Adj: 〜かった | N・な-Adj: 〜だった",
        summary: "Swap the て-form ending for た/だ to create casual past verbs and past modifiers.",
        explanation: "The verb past short form (た-form) follows the EXACT same sound changes as the て-form—just swap て for た and で for だ! (例: 食 (た) べて -> 食 (た) べた, 飲 (の) んで -> 飲 (の) んだ, 行 (い) って -> 行 (い) った). For past negative verbs, replace ない with なかった (飲 (の) まなかった). い-adjectives use ～かった / ～くなかった, and nouns/な-adjectives use ～だった / ～じゃなかった.",
        tip: "If you already know the て-form of any verb, you automatically know its past short form—zero new memorization needed!",
        examples: [
          {
            jp: "昨日[きのう]の映画[えいが]はとても面白[おもしろ]かった。",
            romaji: "Kinou no eiga wa totemo omoshirokatta.",
            en: "Yesterday's movie was really interesting. (casual)"
          },
          {
            jp: "先週[せんしゅう]、図書館[としょかん]で本[ほん]を借[か]りた。",
            romaji: "Senshuu, toshokan de hon o karita.",
            en: "Last week, I borrowed a book at the library. (casual)"
          },
          {
            jp: "昨日[きのう]は試験[しけん]だったけど、あまり難[むずか]しくなかった。",
            romaji: "Kinou wa shiken datta kedo, amari muzukashikunakatta.",
            en: "Yesterday was an exam, though it wasn't very hard. (casual)"
          }
        ]
      },
      {
        id: "g9-2",
        title: "Noun-Modifying Clauses",
        pattern: "[Plain Short-Form Clause] + Noun",
        summary: "Put an entire sentence clause right before a noun to describe it without \"which\" or \"that.\"",
        explanation: "In Japanese, descriptive clauses always sit directly in front of the noun they modify, with no extra word like \"that\" or \"who.\" Put the verb or adjective at the end of the clause in its short form (never です/ます!). If the modifying clause includes its own subject, mark that subject with が (or の), never は.",
        tip: "Read from the noun backward in your mind: [昨日 (きのう) 兄 (あに) が買 (か) った] ケーキ = \"the cake [that my brother bought yesterday].\"",
        examples: [
          {
            jp: "これは昨日[きのう]、姉[あね]が作[つく]ったケーキです。",
            romaji: "Kore wa kinou, ane ga tsukutta keeki desu.",
            en: "This is the cake that my older sister made yesterday."
          },
          {
            jp: "私[わたし]が今[いま]読[よ]んでいる本[ほん]はとても長[なが]いです。",
            romaji: "Watashi ga ima yonde iru hon wa totemo nagai desu.",
            en: "The book that I am reading right now is very long."
          },
          {
            jp: "あそこでピアノを弾[ひ]いている人[ひと]は友達[ともだち]です。",
            romaji: "Asoko de piano o hiite iru hito wa tomodachi desu.",
            en: "The person playing the piano over there is my friend."
          }
        ]
      },
      {
        id: "g9-3",
        title: "Already vs. Not Yet",
        pattern: "もう + V ました / まだ + V ていません",
        summary: "Say an action is already finished with もう or still not done yet with まだ～ていません.",
        explanation: "To ask \"Have you already ...?\", use もう + past tense (もう～ましたか). Reply \"Yes, I already did\" with はい、もう～ました. To say \"No, not yet,\" use まだ + ～ていません (do NOT use simple past ～ませんでした, because ～ていません highlights that the state of completion has not arrived yet!).",
        tip: "Memorize the fixed reply chunk: いいえ、まだです (No, not yet) or まだ [Vて] いません.",
        examples: [
          {
            jp: "もう宿題[しゅくだい]を終[お]わりましたか。はい、もう終[お]わりました。",
            romaji: "Mou shukudai o owarimashita ka. Hai, mou owarimashita.",
            en: "Have you already finished your homework? Yes, I already finished."
          },
          {
            jp: "いいえ、まだ昼[ひる]ごはんを食[た]べていません。",
            romaji: "Iie, mada hirugohan o tabete imasen.",
            en: "No, I haven't eaten lunch yet."
          },
          {
            jp: "皿[さら]はまだ洗[あら]っていませんから、これから洗[あら]います。",
            romaji: "Sara wa mada aratte imasen kara, korekara araimasu.",
            en: "Because I haven't washed the dishes yet, I'll wash them now."
          }
        ]
      },
      {
        id: "g9-4",
        title: "Short-Form Reasons with から",
        pattern: "Short Form (Past/Present) + から、Result",
        summary: "Pair past or present short forms directly with から to give sleek, natural reasons.",
        explanation: "You already used から after polite forms in Lesson 6. Now combine から with short forms—including past short forms (試験 (しけん) が終 (お) わったから) and negative short forms (時間 (じかん) がなかったから). It makes multi-clause sentences sound smoother while keeping politeness at the very end of the sentence.",
        tip: "Only the very end of the sentence needs です/ます to stay polite; inner clauses connected by から sound crisp in short form!",
        examples: [
          {
            jp: "今日[きょう]は試験[しけん]が終[お]わったから、カフェで遊[あそ]びましょう。",
            romaji: "Kyou wa shiken ga owatta kara, kafe de asobimashou.",
            en: "Since the exam finished today, let's hang out at a cafe."
          },
          {
            jp: "昨日[きのう]は雨[あめ]だったから、どこへも行[い]きませんでした。",
            romaji: "Kinou wa ame datta kara, doko e mo ikimasen deshita.",
            en: "Because it was rainy yesterday, I didn't go anywhere."
          },
          {
            jp: "漢字[かんじ]をたくさん覚[おぼ]えたから、この本[ほん]が読[よ]めます。",
            romaji: "Kanji o takusan oboeta kara, kono hon ga yomemasu.",
            en: "Because I memorized many kanji, I can read this book."
          }
        ]
      }
    ],
    vocab: [
      { id: "v9-01", jp: "終わる", reading: "おわる", romaji: "owaru", en: "to end / finish", pos: "verb (u)" },
      { id: "v9-02", jp: "遊ぶ", reading: "あそぶ", romaji: "asobu", en: "to hang out / play", pos: "verb (u)" },
      { id: "v9-03", jp: "洗う", reading: "あらう", romaji: "arau", en: "to wash", pos: "verb (u)" },
      { id: "v9-04", jp: "借りる", reading: "かりる", romaji: "kariru", en: "to borrow", pos: "verb (ru)" },
      { id: "v9-05", jp: "覚える", reading: "おぼえる", romaji: "oboeru", en: "to memorize / remember", pos: "verb (ru)" },
      { id: "v9-06", jp: "映画", reading: "えいが", romaji: "eiga", en: "movie", pos: "noun" },
      { id: "v9-07", jp: "ケーキ", reading: "ケーキ", romaji: "keeki", en: "cake", pos: "noun" },
      { id: "v9-08", jp: "試験", reading: "しけん", romaji: "shiken", en: "exam / test", pos: "noun" },
      { id: "v9-09", jp: "宿題", reading: "しゅくだい", romaji: "shukudai", en: "homework", pos: "noun" },
      { id: "v9-10", jp: "もう", reading: "もう", romaji: "mou", en: "already", pos: "adverb" },
      { id: "v9-11", jp: "まだ", reading: "まだ", romaji: "mada", en: "not yet / still", pos: "adverb" },
      { id: "v9-12", jp: "先週", reading: "せんしゅう", romaji: "senshuu", en: "last week", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "What is the past short form (た-form) of 遊ぶ (あそぶ, to hang out)?",
        jpHint: "先週[せんしゅう]、友達[ともだち]と＿＿。",
        options: ["あそんだ", "あそった", "あそびた", "あそいた"],
        answer: "あそんだ",
        explanation: "Verbs ending in む, ぶ, ぬ take んで in the て-form and んだ in the た-form: 遊ぶ -> 遊んだ."
      },
      {
        type: "mc",
        prompt: "Complete the noun-modifying clause: \"the photo that Ken took.\"",
        jpHint: "これはケンさん＿＿撮[と]った写真[しゃしん]です。",
        options: ["が", "は", "を", "へ"],
        answer: "が",
        explanation: "Inside a noun-modifying clause, the subject (ケンさん) takes が, never は."
      },
      {
        type: "mc",
        prompt: "How do you reply \"No, I haven't memorized it yet\"?",
        jpHint: "いいえ、まだ＿＿。",
        options: ["おぼえていません", "おぼえませんでした", "おぼえなかったです", "おぼえます"],
        answer: "おぼえていません",
        explanation: "まだ pairs with ～ていません to express that an action has not happened yet."
      },
      {
        type: "mc",
        prompt: "Choose the correct short-form reason before から.",
        jpHint: "先週[せんしゅう]はとても＿＿から、休[やす]みました。",
        options: ["いそがしかった", "いそがしいだった", "いそがしく", "いそがして"],
        answer: "いそがしかった",
        explanation: "い-adjectives form past short simply by replacing い with かった."
      },
      {
        type: "build",
        prompt: "Build: \"This is the book I borrowed last week.\"",
        tiles: ["かりた", "わたし", "せんしゅう", "これは", "ほん", "が", "です", "は"],
        answer: ["これは", "せんしゅう", "わたし", "が", "かりた", "ほん", "です"],
        explanation: "Put the modifying clause [先週私が借りた] directly before the noun 本 (ほん), then end with です."
      },
      {
        type: "build",
        prompt: "Build: \"I haven't finished my homework yet.\"",
        tiles: ["しゅくだい", "おわっていません", "まだ", "を", "もう", "おわりませんでした"],
        answer: ["まだ", "しゅくだい", "を", "おわっていません"],
        explanation: "Pair まだ with the object 宿題を and the ～ていません ending."
      }
    ]
  },
  {
    id: 10,
    track: 1,
    title: "Comparisons & Travel Plans",
    japaneseTitle: "くらべてみよう",
    subtitle: "Compare options, name the best, share travel intentions, describe changes, and use indefinite words.",
    canDo: [
      "Compare two things with より / のほうが and pick the top choice with いちばん.",
      "State future intentions using ～つもりです and describe changes with ～なる.",
      "Use indefinite words like どこかに (somewhere) and どこにも (nowhere)."
    ],
    grammar: [
      {
        id: "g10-1",
        title: "Comparing Two Things",
        pattern: "A は B より Adj です / A と B と どちらが Adj ですか",
        summary: "Compare two items with より (than) and answer \"which of the two\" using のほうが.",
        explanation: "Put より right after the baseline item you are comparing against: 新幹線 (しんかんせん) は電車 (でんしゃ) より速 (はや) いです (The bullet train is faster than a regular train). To ask someone to compare two choices, use A と B と どちらが + Adj ですか, and answer with A のほうが + Adj です (\"A is more ...\").",
        tip: "Remember: どちら is only for TWO items! For 3 or more items, move up to いちばん in the next grammar point.",
        examples: [
          {
            jp: "飛行機[ひこうき]は新幹線[しんかんせん]より速[はや]いです。",
            romaji: "Hikouki wa shinkansen yori hayai desu.",
            en: "Airplanes are faster than the bullet train."
          },
          {
            jp: "春[はる]と秋[あき]と、どちらが暖[あたた]かいですか。",
            romaji: "Haru to aki to, dochira ga atatakai desu ka.",
            en: "Between spring and autumn, which is warmer?"
          },
          {
            jp: "私[わたし]は冬[ふゆ]より夏[なつ]のほうが好[す]きです。",
            romaji: "Watashi wa fuyu yori natsu no hou ga suki desu.",
            en: "I like summer better than winter."
          }
        ]
      },
      {
        id: "g10-2",
        title: "Superlatives (The Most / Best)",
        pattern: "Category の中で Item が いちばん Adj です",
        summary: "Pick the #1 item out of three or more choices using の中で and いちばん.",
        explanation: "Define the group with [Group] の中 (なか) で (\"among ...\"), mark the winner with が, and add いちばん (\"the most / number one\") right before the adjective or verb. In questions, pick the matching question word: どれ (which thing), だれ (who), どこ (where), or いつ (when) + がいちばん.",
        tip: "Japanese puts いちばん directly in front of the adjective, never at the end of the phrase.",
        examples: [
          {
            jp: "季節[きせつ]の中[なか]で、秋[あき]がいちばん好[す]きです。",
            romaji: "Kisetsu no naka de, aki ga ichiban suki desu.",
            en: "Among the seasons, I like autumn the best."
          },
          {
            jp: "日本[にほん]の食[た]べ物[もの]の中[なか]で、何[なに]がいちばんおいしいですか。",
            romaji: "Nihon no tabemono no naka de, nani ga ichiban oishii desu ka.",
            en: "Among Japanese foods, what is the most delicious?"
          },
          {
            jp: "一年[いちねん]の中[なか]で、八月[はちがつ]がいちばん暑[あつ]いです。",
            romaji: "Ichinen no naka de, hachigatsu ga ichiban atsui desu.",
            en: "In the whole year, August is the hottest."
          }
        ]
      },
      {
        id: "g10-3",
        title: "Plans (つもり) & Changes (なる)",
        pattern: "V Short + つもりです | い-Adj(く) / な-Adj(に) / N(に) + なる",
        summary: "Express concrete intentions with ～つもりです and describe states changing with なる.",
        explanation: "Attach つもりです to a plain verb (dictionary form or ない-form) to state what you intend or plan to do (旅行 (りょこう) に行くつもりです). To describe something changing or becoming different, use なる (to become): い-adjectives replace い with く (暖 (あたた) かくなる), while nouns and な-adjectives attach に (医者 (いしゃ) になる, 静 (しず) かになる).",
        tip: "Make a mental rhyme for なる: \"い -> く + なる, な/Noun + に + なる!\"",
        examples: [
          {
            jp: "夏[なつ]休[やす]みに北海道[ほっかいどう]へ旅行[りょこう]に行[い]くつもりです。",
            romaji: "Natsuyasumi ni Hokkaidou e ryokou ni iku tsumori desu.",
            en: "I plan to go on a trip to Hokkaido during summer break."
          },
          {
            jp: "三月[さんがつ]になって、だんだん暖[あたた]かくなりました。",
            romaji: "Sangatsu ni natte, dandan atatakaku narimashita.",
            en: "It became March, and it gradually got warmer."
          },
          {
            jp: "姉[あね]は来年[らいねん]、医者[いしゃ]になります。",
            romaji: "Ane wa rainen, isha ni narimasu.",
            en: "My older sister is going to become a doctor next year."
          }
        ]
      },
      {
        id: "g10-4",
        title: "Indefinite Words: Somewhere & Nowhere",
        pattern: "Question Word + か (Positive) / Question Word + (に/へ) + も + Neg",
        summary: "Turn question words into \"some-\" with か and \"no- / not any-\" with も + negative.",
        explanation: "Add か to a question word for \"some-\": 何 (なに) か (something), だれか (someone), どこか (somewhere). Particles like に or へ follow か (どこかに). To say \"nothing / nobody / nowhere,\" pair the question word + も with a NEGATIVE verb: 何 (なに) も食 (た) べません, だれもいません. Watch the particle order: に and へ come BEFORE も (どこにも行 (い) きません).",
        tip: "Check particle order on どこにも: に goes FIRST, も goes LAST—never write *どこもに!",
        examples: [
          {
            jp: "冬[ふゆ]休[やす]みにどこかへ行[い]きたいですか。",
            romaji: "Fuyuyasumi ni dokoka e ikitai desu ka.",
            en: "Do you want to go somewhere during winter break?"
          },
          {
            jp: "昨日[きのう]は忙[いそ]しかったから、どこにも行[い]きませんでした。",
            romaji: "Kinou wa isogashikatta kara, doko ni mo ikimasen deshita.",
            en: "Because yesterday was busy, I didn't go anywhere."
          },
          {
            jp: "今朝[けさ]、何[なに]か食[た]べましたか。いいえ、何[なに]も食[た]べませんでした。",
            romaji: "Kesa, nanika tabemashita ka. Iie, nanimo tabemasen deshita.",
            en: "Did you eat anything this morning? No, I didn't eat anything."
          }
        ]
      }
    ],
    vocab: [
      { id: "v10-01", jp: "電車", reading: "でんしゃ", romaji: "densha", en: "train", pos: "noun" },
      { id: "v10-02", jp: "飛行機", reading: "ひこうき", romaji: "hikouki", en: "airplane", pos: "noun" },
      { id: "v10-03", jp: "新幹線", reading: "しんかんせん", romaji: "shinkansen", en: "bullet train", pos: "noun" },
      { id: "v10-04", jp: "旅行", reading: "りょこう", romaji: "ryokou", en: "travel / trip", pos: "noun" },
      { id: "v10-05", jp: "季節", reading: "きせつ", romaji: "kisetsu", en: "season", pos: "noun" },
      { id: "v10-06", jp: "春", reading: "はる", romaji: "haru", en: "spring", pos: "noun" },
      { id: "v10-07", jp: "夏", reading: "なつ", romaji: "natsu", en: "summer", pos: "noun" },
      { id: "v10-08", jp: "秋", reading: "あき", romaji: "aki", en: "autumn / fall", pos: "noun" },
      { id: "v10-09", jp: "冬", reading: "ふゆ", romaji: "fuyu", en: "winter", pos: "noun" },
      { id: "v10-10", jp: "速い", reading: "はやい", romaji: "hayai", en: "fast / speedy", pos: "i-adj" },
      { id: "v10-11", jp: "暖かい", reading: "あたたかい", romaji: "atatakai", en: "warm", pos: "i-adj" },
      { id: "v10-12", jp: "医者", reading: "いしゃ", romaji: "isha", en: "doctor", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Complete the comparison: \"Airplanes are faster than trains.\"",
        jpHint: "飛行機[ひこうき]は電車[でんしゃ]＿＿速[はや]いです。",
        options: ["より", "のほうが", "いちばん", "ほど"],
        answer: "より",
        explanation: "Place より directly after the item being compared against (電車より)."
      },
      {
        type: "mc",
        prompt: "Choose the right adjective form before なる (to become warm).",
        jpHint: "春[はる]になって、＿＿なりました。",
        options: ["あたたかく", "あたたかに", "あたたかい", "あたたかった"],
        answer: "あたたかく",
        explanation: "い-adjectives change their final い to く before なる: 暖 (あたた) かくなる."
      },
      {
        type: "mc",
        prompt: "Select the correct order to say \"I am not going anywhere.\"",
        jpHint: "日曜日[にちようび]は＿＿行[い]きません。",
        options: ["どこにも", "どこもに", "どこかに", "どこを"],
        answer: "どこにも",
        explanation: "Place the destination particle に BEFORE も when pairing with a negative verb."
      },
      {
        type: "mc",
        prompt: "Which phrase completes \"I plan NOT to take the bullet train\"?",
        jpHint: "新幹線[しんかんせん]には＿＿つもりです。",
        options: ["のらない", "のりました", "のって", "のりません"],
        answer: "のらない",
        explanation: "つもりです attaches to plain short forms (dictionary form or ない-form)."
      },
      {
        type: "build",
        prompt: "Build: \"Among the seasons, I like spring the best.\"",
        tiles: ["きせつ", "はる", "のなかで", "が", "いちばん", "すき", "です", "より"],
        answer: ["きせつ", "のなかで", "はる", "が", "いちばん", "すき", "です"],
        explanation: "Define the category (季節の中で), mark the winner (春が), and put いちばん before 好きです."
      },
      {
        type: "build",
        prompt: "Build: \"I intend to travel to Japan this winter.\"",
        tiles: ["いく", "ことしのふゆ", "つもりです", "にほん", "へ", "りょこう", "に"],
        answer: ["ことしのふゆ", "にほん", "へ", "りょこう", "に", "いく", "つもりです"],
        explanation: "Use 旅行 (りょこう) に行く for going on a trip, then add つもりです after the plain verb 行く."
      }
    ]
  },
  {
    id: 11,
    track: 1,
    title: "Desires & Experiences",
    japaneseTitle: "ゆめとけいけん",
    subtitle: "Talk about personal wishes, sample activities, past life experiences, and casual lists.",
    canDo: [
      "Express what you want to do using ～たいです and conjugate it like an い-adjective.",
      "List representative activities using ～たり～たりする.",
      "Share past life experiences with ～たことがある and list example nouns with や."
    ],
    grammar: [
      {
        id: "g11-1",
        title: "Expressing Desires",
        pattern: "Verb Stem + たいです / たくないです",
        summary: "Say what you want (or wanted) to do by attaching たい to the verb stem.",
        explanation: "Attach たいです to the polite verb stem (食 (た) べ -> 食 (た) べたいです = I want to eat). Because たい ends in い, it conjugates just like an い-adjective: たくないです (don't want to), たかったです (wanted to), and たくなかったです (didn't want to). The object can take either を or が (日本 (にほん) の山 (やま) に登 (のぼ) りたい). Ask someone directly with ～たいですか, or discuss what you want to possess using [Noun] がほしいです.",
        tip: "Watch out: ～たいです only states YOUR wishes or asks the listener directly; don't state a third person's wishes as plain ～たいです without adding と思 (おも) います or と言 (い) っていました.",
        examples: [
          {
            jp: "将来[しょうらい]、日本[にほん]の会社[かいしゃ]で働[はたら]きたいです。",
            romaji: "Shourai, Nihon no kaisha de hatarakitai desu.",
            en: "In the future, I want to work at a Japanese company."
          },
          {
            jp: "今年[ことし]の秋[あき]、富士山[ふじさん]に登[のぼ]りたいです。",
            romaji: "Kotoshi no aki, Fujisan ni noboritai desu.",
            en: "This autumn, I want to climb Mt. Fuji."
          },
          {
            jp: "疲[つか]れましたから、今[いま]は何[なに]もしたくないです。",
            romaji: "Tsukaremashita kara, ima wa nanimo shitakunai desu.",
            en: "Because I'm tired, I don't want to do anything right now."
          }
        ]
      },
      {
        id: "g11-2",
        title: "Listing Representative Actions",
        pattern: "V1 た-form + り、V2 た-form + り する",
        summary: "Give two or more examples of things you do using ～たり～たりする.",
        explanation: "When listing a few typical activities from a day or weekend (implying \"and things like that\"), put each verb into its past short た-form, add り, and finish the whole sentence with する (conjugated to whatever tense or form you need: します, しました, したいです). Never put the tense on the たり verbs themselves!",
        tip: "Notice how flexible ～たり～たり is: attach したいです to the final する (～たり～たりしたいです) to say you want to do a mix of things!",
        examples: [
          {
            jp: "週末[しゅうまつ]は映画[えいが]を見[み]たり、美術館[びじゅつかん]へ行[い]ったりします。",
            romaji: "Shuumatsu wa eiga o mitari, bijutsukan e ittari shimasu.",
            en: "On weekends, I do things like watch movies and go to art museums."
          },
          {
            jp: "旅行[りょこう]では温泉[おんせん]に入[はい]ったり、お土産[みやげ]を買[か]ったりしました。",
            romaji: "Ryokou de wa onsen ni haittari, omiyage o kattari shimashita.",
            en: "On the trip, I did things like soak in a hot spring and buy souvenirs."
          },
          {
            jp: "休[やす]みの日[ひ]はゆっくり休[やす]んだり、音楽[おんがく]を聞[き]いたりしたいです。",
            romaji: "Yasumi no hi wa yukkuri yasundari, ongaku o kiitari shitai desu.",
            en: "On my day off, I want to rest peacefully, listen to music, and so on."
          }
        ]
      },
      {
        id: "g11-3",
        title: "Talking About Experiences",
        pattern: "Verb た-form + ことがある・あります",
        summary: "Say whether you have ever had a particular experience using ～たことがあります.",
        explanation: "Attach ことがあります to the past short form (た-form) of a verb to say \"I have done X before (at least once in my life).\" To say \"I have never done X,\" use ことがありません (or casual ことがない). Contrast this with simple past ～ました, which refers to a specific finished event like \"yesterday.\"",
        tip: "Try pairing it with 一度 (いちど, once) or 一度 (いちど) も (+ negative = not even once) for crisp, natural answers.",
        examples: [
          {
            jp: "一度[いちど]、外国[がいこく]の大学[だいがく]で勉強[べんきょう]したことがあります。",
            romaji: "Ichido, gaikoku no daigaku de benkyou shita koto ga arimasu.",
            en: "I have studied at a university in a foreign country once."
          },
          {
            jp: "富士山[ふじさん]に登[のぼ]ったことがありますか。いいえ、一度[いちど]もありません。",
            romaji: "Fujisan ni nobotta koto ga arimasu ka. Iie, ichido mo arimasen.",
            en: "Have you ever climbed Mt. Fuji? No, not even once."
          },
          {
            jp: "温泉[おんせん]に入[はい]ったことがありますから、また行[い]きたいです。",
            romaji: "Onsen ni haitta koto ga arimasu kara, mata ikitai desu.",
            en: "Because I have been to a hot spring before, I want to go again."
          }
        ]
      },
      {
        id: "g11-4",
        title: "Non-Exhaustive Noun Listing",
        pattern: "Noun A や Noun B (など)",
        summary: "List sample nouns with や when there are other unmentioned items too.",
        explanation: "Earlier you learned と to list ALL nouns in a closed set (パンとコーヒー = bread and coffee, nothing else). Use や instead when you are giving a few examples out of a larger group (\"A, B, and such\"). You can optionally finish the list with など (\"etc.\").",
        tip: "Think of と as a locked shopping bag and や as an open sample tray!",
        examples: [
          {
            jp: "お土産[みやげ]にお茶[ちゃ]やケーキなどを買[か]いました。",
            romaji: "Omiyage ni ocha ya keeki nado o kaimashita.",
            en: "I bought things like green tea and cake as souvenirs."
          },
          {
            jp: "日本[にほん]で東京[とうきょう]や京都[きょうと]へ行[い]きたいです。",
            romaji: "Nihon de Toukyou ya Kyouto e ikitai desu.",
            en: "In Japan, I want to visit places like Tokyo and Kyoto."
          },
          {
            jp: "毎日[まいにち]、日本語[にほんご]や歴史[れきし]などを練習[れんしゅう]しています。",
            romaji: "Mainichi, nihongo ya rekishi nado o renshuu shite imasu.",
            en: "Every day, I practice subjects such as Japanese and history."
          }
        ]
      }
    ],
    vocab: [
      { id: "v11-01", jp: "登る", reading: "のぼる", romaji: "noboru", en: "to climb", pos: "verb (u)" },
      { id: "v11-02", jp: "働く", reading: "はたらく", romaji: "hataraku", en: "to work", pos: "verb (u)" },
      { id: "v11-03", jp: "休む", reading: "やすむ", romaji: "yasumu", en: "to rest / take a day off", pos: "verb (u)" },
      { id: "v11-04", jp: "練習する", reading: "れんしゅうする", romaji: "renshuu suru", en: "to practice", pos: "verb (irr)" },
      { id: "v11-05", jp: "山", reading: "やま", romaji: "yama", en: "mountain", pos: "noun" },
      { id: "v11-06", jp: "温泉", reading: "おんせん", romaji: "onsen", en: "hot spring", pos: "noun" },
      { id: "v11-07", jp: "美術館", reading: "びじゅつかん", romaji: "bijutsukan", en: "art museum", pos: "noun" },
      { id: "v11-08", jp: "お土産", reading: "おみやげ", romaji: "omiyage", en: "souvenir", pos: "noun" },
      { id: "v11-09", jp: "外国", reading: "がいこく", romaji: "gaikoku", en: "foreign country", pos: "noun" },
      { id: "v11-10", jp: "将来", reading: "しょうらい", romaji: "shourai", en: "future", pos: "noun" },
      { id: "v11-11", jp: "夢", reading: "ゆめ", romaji: "yume", en: "dream", pos: "noun" },
      { id: "v11-12", jp: "一度", reading: "いちど", romaji: "ichido", en: "once / one time", pos: "adverb" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "How do you say \"I didn't want to work yesterday\"?",
        jpHint: "昨日[きのう]はあまり＿＿。",
        options: [
          "はたらきたくなかったです",
          "はたらきたいじゃなかったです",
          "はたらくたくなかったです",
          "はたらきませんでした"
        ],
        answer: "はたらきたくなかったです",
        explanation: "Attach たい to the verb stem (働き), then conjugate たい like an い-adjective: ～たくなかったです."
      },
      {
        type: "mc",
        prompt: "Complete the ～たり～たりする pattern correctly.",
        jpHint: "休[やす]みの日[ひ]は本[ほん]を読[よ]んだり、テレビを見[み]たり＿＿。",
        options: ["します", "でした", "ます", "あります"],
        answer: "します",
        explanation: "Only the closing verb する conjugates and carries the politeness/tense for ～たり～たりする."
      },
      {
        type: "mc",
        prompt: "Choose the verb form that means \"I have climbed that mountain before.\"",
        jpHint: "あの山[やま]に＿＿ことがあります。",
        options: ["のぼった", "のぼる", "のぼって", "のぼり"],
        answer: "のぼった",
        explanation: "Past experience ～ことがある always attaches to the verb's past short た-form."
      },
      {
        type: "mc",
        prompt: "Which particle lists sample nouns (like \"mountains, hot springs, etc.\")?",
        jpHint: "日本[にほん]で山[やま]＿＿温泉[おんせん]などへ行[い]きたいです。",
        options: ["や", "と", "か", "も"],
        answer: "や",
        explanation: "や gives non-exhaustive examples and pairs naturally with など."
      },
      {
        type: "build",
        prompt: "Build: \"My dream is to live in a foreign country.\"",
        tiles: ["がいこく", "ゆめ", "すむ", "に", "は", "わたし", "の", "ことです"],
        answer: ["わたし", "の", "ゆめ", "は", "がいこく", "に", "すむ", "ことです"],
        explanation: "Subject 私 (わたし) の 夢 (ゆめ) は + plain verb phrase 外国に住む + ことです."
      },
      {
        type: "build",
        prompt: "Build: \"Have you ever practiced Japanese?\"",
        tiles: ["れんしゅうした", "を", "にほんご", "ことが", "ありますか", "れんしゅうする"],
        answer: ["にほんご", "を", "れんしゅうした", "ことが", "ありますか"],
        explanation: "Use the past short form (練習した) right before ことがありますか."
      }
    ]
  },
  {
    id: 12,
    track: 1,
    title: "Explanations & Advice",
    japaneseTitle: "アドバイスしよう",
    subtitle: "Give natural explanations, express excess, offer friendly advice, state obligations, and predict outcomes.",
    canDo: [
      "Add explanatory nuance with ～んです and state soft reasons with ～ので.",
      "Express \"too much\" with ～すぎる and offer advice with ～ほうがいいです.",
      "State obligations (～なければいけません) and likely guesses (～でしょう)."
    ],
    grammar: [
      {
        id: "g12-1",
        title: "Explanations (んです) & Polite Reasons (ので)",
        pattern: "Short Form (N/な-Adj + な) + んです / ので",
        summary: "Provide background context with ～んです and give polite, gentle reasons with ～ので.",
        explanation: "Attach んです to short forms when explaining a situation or asking for an explanation (どうしたんですか = What happened?). Use ので in place of から when giving a polite, softer reason (such as explaining an absence). Crucially, for nouns and な-adjectives in the present affirmative, replace だ with な before both んです and ので (風邪 (かぜ) なんです, 頭 (あたま) が痛 (いた) いので).",
        tip: "Watch the bridge letter な: Verb/い-Adj -> んです/ので directly; Noun/な-Adj -> な + んです/ので!",
        examples: [
          {
            jp: "どうしたんですか。昨日[きのう]から少[すこ]し熱[ねつ]があるんです。",
            romaji: "Dou shita n desu ka. Kinou kara sukoshi netsu ga aru n desu.",
            en: "What's the matter? The thing is, I've had a slight fever since yesterday."
          },
          {
            jp: "おなかが痛[いた]いので、今日[きょう]は早[はや]く帰[かえ]ります。",
            romaji: "Onaka ga itai node, kyou wa hayaku kaerimasu.",
            en: "Since my stomach hurts, I'm going home early today."
          },
          {
            jp: "風邪[かぜ]なので、今日[きょう]のアルバイトを休[やす]みます。",
            romaji: "Kaze na node, kyou no arubaito o yasumimasu.",
            en: "Because it's a cold, I'm taking the day off from my part-time job today."
          }
        ]
      },
      {
        id: "g12-2",
        title: "Expressing Excess (Too Much)",
        pattern: "Verb Stem / い-Adj Stem / な-Adj Stem + すぎる",
        summary: "Say someone did too much or something is excessive by attaching すぎる.",
        explanation: "Attach すぎる (polite: すぎます) to verb stems (食 (た) べすぎる = eat too much), い-adjective stems without い (甘 (あま) すぎる = too sweet; irregular いい -> よすぎる), or な-adjective stems (静 (しず) かすぎる = too quiet). Once attached, すぎる conjugates just like a Ru-verb (すぎます, すぎました, すぎないでください).",
        tip: "Notice how すぎる pairs smoothly with Lesson 12 health topics: 飲 (の) みすぎました (drank too much) -> おなかが痛 (いた) いです!",
        examples: [
          {
            jp: "このケーキは少[すこ]し甘[あま]すぎます。",
            romaji: "Kono keeki wa sukoshi amasugimasu.",
            en: "This cake is a little too sweet."
          },
          {
            jp: "昨日[きのう]、遅[おそ]くまで勉強[べんきょう]しすぎましたから、今[いま]とても眠[ねむ]いです。",
            romaji: "Kinou, osoku made benkyou shisugimashita kara, ima totemo nemui desu.",
            en: "Because I studied too much until late yesterday, I am very sleepy now."
          },
          {
            jp: "辛[から]い料理[りょうり]を食[た]べすぎないでくださいね。",
            romaji: "Karai ryouri o tabesuginaide kudasai ne.",
            en: "Please don't eat too much spicy food, okay?"
          }
        ]
      },
      {
        id: "g12-3",
        title: "Giving Friendly Advice",
        pattern: "Verb た-form + ほうがいいです / Verb ない-form + ほうがいいです",
        summary: "Recommend doing something with た-form or avoiding it with ない-form before ほうがいいです.",
        explanation: "When advising \"You should / had better do X,\" use the PAST short form (た-form) before ほうがいいです (薬 (くすり) を飲 (の) んだほうがいいです). When advising \"You shouldn't / had better not do X,\" use the plain negative ない-form (無理 (むり) をしないほうがいいです). Using past tense for positive advice feels unusual to English learners at first, so practice it in dialogues!",
        tip: "Quick contrast: Yes advice -> PAST (飲 (の) んだほうがいい); No advice -> NAI (飲 (の) まないほうがいい).",
        examples: [
          {
            jp: "のどが痛[いた]いですから、早[はや]く薬[くすり]を飲[の]んだほうがいいですよ。",
            romaji: "Nodo ga itai desu kara, hayaku kusuri o nonda hou ga ii desu yo.",
            en: "Because your throat hurts, you should take medicine soon."
          },
          {
            jp: "熱[ねつ]があるときは、無理[むり]をしないほうがいいです。",
            romaji: "Netsu ga aru toki wa, muri o shinai hou ga ii desu.",
            en: "When you have a fever, you shouldn't overdo it."
          },
          {
            jp: "駅[えき]まで歩[ある]くより、バスに乗[の]ったほうがいいと思[おも]います。",
            romaji: "Eki made aruku yori, basu ni notta hou ga ii to omoimasu.",
            en: "Rather than walking to the station, I think it's better to take the bus."
          }
        ]
      },
      {
        id: "g12-4",
        title: "Obligation & Probability",
        pattern: "V ない-stem + なければいけません | Short Form + でしょう",
        summary: "State duties with ～なければいけません and express likely predictions with ～でしょう.",
        explanation: "To say \"must / have to,\" take the verb's ない-form, drop the final い, and attach ければいけません (行 (い) かない -> 行 (い) かなければいけません). To make a polite guess or prediction (\"probably / I expect\"), attach でしょう directly to short forms—no だ is added after nouns or な-adjectives (明日 (あした) は晴 (は) れでしょう).",
        tip: "Congratulations on finishing Track 1! Try writing a short 3-sentence diary entry on your iPad combining ので, たほうがいい, and なければいけません.",
        examples: [
          {
            jp: "明日[あした]、試験[しけん]がありますから、今晩[こんばん]早[はや]く寝[ね]なければいけません。",
            romaji: "Ashita, shiken ga arimasu kara, konban hayaku nenakereba ikemasen.",
            en: "Because there is an exam tomorrow, I must go to sleep early tonight."
          },
          {
            jp: "外[そと]は暗[くら]いですから、気[き]をつけて帰[かえ]らなければいけませんよ。",
            romaji: "Soto wa kurai desu kara, ki o tsukete kaeranakereba ikemasen yo.",
            en: "Since it's dark outside, you must be careful going home."
          },
          {
            jp: "薬[くすり]を飲[の]みましたから、明日[あした]はきっと元気[げんき]になるでしょう。",
            romaji: "Kusuri o nomimashita kara, ashita wa kitto genki ni naru deshou.",
            en: "Because you took medicine, you will surely feel better tomorrow."
          }
        ]
      }
    ],
    vocab: [
      { id: "v12-01", jp: "風邪", reading: "かぜ", romaji: "kaze", en: "cold (illness)", pos: "noun" },
      { id: "v12-02", jp: "熱", reading: "ねつ", romaji: "netsu", en: "fever", pos: "noun" },
      { id: "v12-03", jp: "薬", reading: "くすり", romaji: "kusuri", en: "medicine", pos: "noun" },
      { id: "v12-04", jp: "のど", reading: "のど", romaji: "nodo", en: "throat", pos: "noun" },
      { id: "v12-05", jp: "おなか", reading: "おなか", romaji: "onaka", en: "stomach / belly", pos: "noun" },
      { id: "v12-06", jp: "頭", reading: "あたま", romaji: "atama", en: "head", pos: "noun" },
      { id: "v12-07", jp: "痛い", reading: "いたい", romaji: "itai", en: "painful / hurts", pos: "i-adj" },
      { id: "v12-08", jp: "眠い", reading: "ねむい", romaji: "nemui", en: "sleepy", pos: "i-adj" },
      { id: "v12-09", jp: "甘い", reading: "あまい", romaji: "amai", en: "sweet", pos: "i-adj" },
      { id: "v12-10", jp: "辛い", reading: "からい", romaji: "karai", en: "spicy", pos: "i-adj" },
      { id: "v12-11", jp: "気をつける", reading: "きをつける", romaji: "ki o tsukeru", en: "to be careful", pos: "verb (ru)" },
      { id: "v12-12", jp: "無理をする", reading: "むりをする", romaji: "muri o suru", en: "to overdo it / push oneself", pos: "verb (irr)" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Choose the bridge form required after a noun before んです.",
        jpHint: "今日[きょう]、頭[あたま]が痛[いた]いし、風邪[かぜ]＿＿んです。",
        options: ["な", "だ", "の", "に"],
        answer: "な",
        explanation: "Nouns and な-adjectives insert な right before んです and ので in present affirmative."
      },
      {
        type: "mc",
        prompt: "How do you say \"this ramen is too spicy\"?",
        jpHint: "このラーメンは少[すこ]し＿＿。",
        options: ["からすぎます", "からいすぎます", "からくすぎます", "からなすぎます"],
        answer: "からすぎます",
        explanation: "Drop the final い from 辛い (からい) and attach すぎます -> からすぎます."
      },
      {
        type: "mc",
        prompt: "Select the proper verb form to advise: \"You should rest today.\"",
        jpHint: "熱[ねつ]がありますから、今日[きょう]は＿＿ほうがいいです。",
        options: ["やすんだ", "やすむ", "やすんで", "やすみました"],
        answer: "やすんだ",
        explanation: "Positive advice with ほうがいいです takes the past short た-form (休んだ)."
      },
      {
        type: "mc",
        prompt: "Complete the obligation: \"I have to take my medicine.\"",
        jpHint: "もうすぐ薬[くすり]を＿＿。",
        options: [
          "のまなければいけません",
          "のむなければいけません",
          "のんでなければいけません",
          "のまないければいけません"
        ],
        answer: "のまなければいけません",
        explanation: "Replace the final い of the ない-form (飲まない) with ければいけません."
      },
      {
        type: "build",
        prompt: "Build: \"Because my throat hurts, I will not sing.\"",
        tiles: ["のど", "いたいの", "が", "で", "いたい", "うたいません", "ので"],
        answer: ["のど", "が", "いたい", "ので", "うたいません"],
        explanation: "Combine 痛い (いたい) directly with ので (no な needed for い-adjectives) before the result."
      },
      {
        type: "build",
        prompt: "Build: \"You had better not push yourself too hard.\"",
        tiles: ["むり", "しない", "ほうがいい", "を", "です", "した", "が"],
        answer: ["むり", "を", "しない", "ほうがいい", "です"],
        explanation: "Negative advice uses the plain negative ない-form (無理をしない) before ほうがいいです."
      }
    ]
  }
];
