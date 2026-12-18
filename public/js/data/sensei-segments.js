// Kotoki — Word-level Interactive Alignment Segments for Roleplay & Local Conversation Turns
// Keys match stripFurigana(turn.botJp).trim() across all 56 turns in roleplay.js and natural-japanese.js.

export const SENSEI_TURN_SEGMENTS = {
  "おはようございます！私は佐藤あおいです。お名前は何ですか。": {
    segments: [
      { id: 0, jp: "おはようございます！", romaji: "Ohayou gozaimasu!", en: "Good morning!" },
      { id: 1, jp: "私[わたし]は", romaji: "Watashi wa", en: "I" },
      { id: 2, jp: "佐藤[さとう]あおいです。", romaji: "Satou Aoi desu.", en: "am Aoi Sato." },
      { id: 3, jp: "お名前[なまえ]は", romaji: "Onamae wa", en: "your name" },
      { id: 4, jp: "何[なん]ですか。", romaji: "nan desu ka.", en: "What is" }
    ],
    enOrder: [
      { text: "Good morning!", seg: 0 },
      { text: " ", seg: null },
      { text: "I", seg: 1 },
      { text: " ", seg: null },
      { text: "am Aoi Sato.", seg: 2 },
      { text: " ", seg: null },
      { text: "What is", seg: 4 },
      { text: " ", seg: null },
      { text: "your name", seg: 3 },
      { text: "?", seg: null }
    ]
  },

  "よろしくお願いします！ご専門やお仕事は何ですか。": {
    segments: [
      { id: 0, jp: "よろしくお願[ねが]いします！", romaji: "Yoroshiku onegaishimasu!", en: "Nice to meet you!" },
      { id: 1, jp: "ご専門[せんもん]や", romaji: "Gosenmon ya", en: "your major or" },
      { id: 2, jp: "お仕事[しごと]は", romaji: "oshigoto wa", en: "occupation" },
      { id: 3, jp: "何[なん]ですか。", romaji: "nan desu ka.", en: "What is" }
    ],
    enOrder: [
      { text: "Nice to meet you!", seg: 0 },
      { text: " ", seg: null },
      { text: "What is", seg: 3 },
      { text: " ", seg: null },
      { text: "your major or", seg: 1 },
      { text: " ", seg: null },
      { text: "occupation", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "そうなんですね、すごい！出身はどちらですか。": {
    segments: [
      { id: 0, jp: "そうなんですね、", romaji: "Sou nan desu ne,", en: "Oh really," },
      { id: 1, jp: "すごい！", romaji: "sugoi!", en: "that's great!" },
      { id: 2, jp: "出身[しゅっしん]は", romaji: "Shusshin wa", en: "your hometown" },
      { id: 3, jp: "どちらですか。", romaji: "dochira desu ka.", en: "Where is (polite)" }
    ],
    enOrder: [
      { text: "Oh really,", seg: 0 },
      { text: " ", seg: null },
      { text: "that's great!", seg: 1 },
      { text: " ", seg: null },
      { text: "Where is", seg: 3 },
      { text: " ", seg: null },
      { text: "your hometown", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "いいところですね！あ、時計を見てください。次の日本語クラスは何時からですか。": {
    segments: [
      { id: 0, jp: "いいところですね！", romaji: "Ii tokoro desu ne!", en: "What a nice place!" },
      { id: 1, jp: "あ、", romaji: "A,", en: "Oh," },
      { id: 2, jp: "時計[とけい]を", romaji: "tokei o", en: "the clock" },
      { id: 3, jp: "見[み]てください。", romaji: "mite kudasai.", en: "look at" },
      { id: 4, jp: "次[つぎ]の", romaji: "Tsugi no", en: "your next" },
      { id: 5, jp: "日本語[にほんご]", romaji: "nihongo", en: "Japanese" },
      { id: 6, jp: "クラスは", romaji: "kurasu wa", en: "class" },
      { id: 7, jp: "何時[なんじ]からですか。", romaji: "nanji kara desu ka.", en: "What time does ... start?" }
    ],
    enOrder: [
      { text: "What a nice place!", seg: 0 },
      { text: " ", seg: null },
      { text: "Oh,", seg: 1 },
      { text: " ", seg: null },
      { text: "look at", seg: 3 },
      { text: " ", seg: null },
      { text: "the clock.", seg: 2 },
      { text: " ", seg: null },
      { text: "What time does", seg: 7 },
      { text: " ", seg: null },
      { text: "your next", seg: 4 },
      { text: " ", seg: null },
      { text: "Japanese", seg: 5 },
      { text: " ", seg: null },
      { text: "class", seg: 6 },
      { text: " ", seg: null },
      { text: "start", seg: 7 },
      { text: "?", seg: null }
    ]
  },

  "いらっしゃいませ！今日は何かお探しですか。": {
    segments: [
      { id: 0, jp: "いらっしゃいませ！", romaji: "Irasshaimase!", en: "Welcome!" },
      { id: 1, jp: "今日[きょう]は", romaji: "Kyou wa", en: "today" },
      { id: 2, jp: "何[なに]か", romaji: "nanika", en: "anything" },
      { id: 3, jp: "お探[さが]しですか。", romaji: "osagashi desu ka.", en: "Are you looking for" }
    ],
    enOrder: [
      { text: "Welcome!", seg: 0 },
      { text: " ", seg: null },
      { text: "Are you looking for", seg: 3 },
      { text: " ", seg: null },
      { text: "anything", seg: 2 },
      { text: " ", seg: null },
      { text: "today", seg: 1 },
      { text: "?", seg: null }
    ]
  },

  "これは京都の和紙ノートですよ。一冊五百円です。ペンはどれが見たいですか。": {
    segments: [
      { id: 0, jp: "これは", romaji: "Kore wa", en: "This" },
      { id: 1, jp: "京都[きょうと]の", romaji: "Kyouto no", en: "Kyoto" },
      { id: 2, jp: "和紙[わし]ノートですよ。", romaji: "washi nooto desu yo.", en: "is a washi-paper notebook." },
      { id: 3, jp: "一冊[いっさつ]", romaji: "Issatsu", en: "per notebook" },
      { id: 4, jp: "五百円[ごひゃくえん]です。", romaji: "gohyaku-en desu.", en: "It is 500 yen" },
      { id: 5, jp: "ペンは", romaji: "Pen wa", en: "pen" },
      { id: 6, jp: "どれが", romaji: "dore ga", en: "Which" },
      { id: 7, jp: "見[み]たいですか。", romaji: "mitai desu ka.", en: "would you like to see" }
    ],
    enOrder: [
      { text: "This", seg: 0 },
      { text: " ", seg: null },
      { text: "is a", seg: 2 },
      { text: " ", seg: null },
      { text: "Kyoto", seg: 1 },
      { text: " ", seg: null },
      { text: "washi-paper notebook.", seg: 2 },
      { text: " ", seg: null },
      { text: "It is 500 yen", seg: 4 },
      { text: " ", seg: null },
      { text: "per notebook.", seg: 3 },
      { text: " ", seg: null },
      { text: "Which", seg: 6 },
      { text: " ", seg: null },
      { text: "pen", seg: 5 },
      { text: " ", seg: null },
      { text: "would you like to see", seg: 7 },
      { text: "?", seg: null }
    ]
  },

  "あの緑のペンは日本製で、八百円です。黒いペンは千円ですよ。どちらにしますか。": {
    segments: [
      { id: 0, jp: "あの", romaji: "Ano", en: "That" },
      { id: 1, jp: "緑[みどり]の", romaji: "midori no", en: "green" },
      { id: 2, jp: "ペンは", romaji: "pen wa", en: "pen" },
      { id: 3, jp: "日本製[にほんせい]で、", romaji: "Nihonsei de,", en: "is made in Japan and" },
      { id: 4, jp: "八百円[はっぴゃくえん]です。", romaji: "happyaku-en desu.", en: "costs 800 yen." },
      { id: 5, jp: "黒[くろ]い", romaji: "Kuroi", en: "The black" },
      { id: 6, jp: "ペンは", romaji: "pen wa", en: "pen" },
      { id: 7, jp: "千円[せんえん]ですよ。", romaji: "sen-en desu yo.", en: "is 1,000 yen." },
      { id: 8, jp: "どちらに", romaji: "Dochira ni", en: "Which one" },
      { id: 9, jp: "しますか。", romaji: "shimasu ka.", en: "will you choose" }
    ],
    enOrder: [
      { text: "That", seg: 0 },
      { text: " ", seg: null },
      { text: "green", seg: 1 },
      { text: " ", seg: null },
      { text: "pen", seg: 2 },
      { text: " ", seg: null },
      { text: "is made in Japan and", seg: 3 },
      { text: " ", seg: null },
      { text: "costs 800 yen.", seg: 4 },
      { text: " ", seg: null },
      { text: "The black", seg: 5 },
      { text: " ", seg: null },
      { text: "pen", seg: 6 },
      { text: " ", seg: null },
      { text: "is 1,000 yen.", seg: 7 },
      { text: " ", seg: null },
      { text: "Which one", seg: 8 },
      { text: " ", seg: null },
      { text: "will you choose", seg: 9 },
      { text: "?", seg: null }
    ]
  },

  "かしこまりました！お会計は全部で千三百円です。お支払いはカードですか、現金ですか。": {
    segments: [
      { id: 0, jp: "かしこまりました！", romaji: "Kashikomarimashita!", en: "Certainly!" },
      { id: 1, jp: "お会計[かいけい]は", romaji: "Okaikei wa", en: "Your total" },
      { id: 2, jp: "全部[ぜんぶ]で", romaji: "zenbu de", en: "in total / altogether" },
      { id: 3, jp: "千三百円[せんさんびゃくえん]です。", romaji: "sensanbyaku-en desu.", en: "comes to 1,300 yen." },
      { id: 4, jp: "お支払[しはら]いは", romaji: "Oshiharai wa", en: "Will you pay" },
      { id: 5, jp: "カードですか、", romaji: "kaado desu ka,", en: "by card or" },
      { id: 6, jp: "現金[げんきん]ですか。", romaji: "genkin desu ka.", en: "cash" }
    ],
    enOrder: [
      { text: "Certainly!", seg: 0 },
      { text: " ", seg: null },
      { text: "Your bill", seg: 1 },
      { text: " ", seg: null },
      { text: "in total", seg: 2 },
      { text: " ", seg: null },
      { text: "comes to 1,300 yen.", seg: 3 },
      { text: " ", seg: null },
      { text: "Will you pay", seg: 4 },
      { text: " ", seg: null },
      { text: "by card or", seg: 5 },
      { text: " ", seg: null },
      { text: "cash", seg: 6 },
      { text: "?", seg: null }
    ]
  },

  "おつかれさま！今週の土曜日、どこかへ行きますか。": {
    segments: [
      { id: 0, jp: "おつかれさま！", romaji: "Otsukaresama!", en: "Good work today!" },
      { id: 1, jp: "今週[こんしゅう]の", romaji: "Konshuu no", en: "this" },
      { id: 2, jp: "土曜日[どようび]、", romaji: "doyoubi,", en: "Saturday" },
      { id: 3, jp: "どこかへ", romaji: "dokoka e", en: "anywhere" },
      { id: 4, jp: "行[い]きますか。", romaji: "ikimasu ka.", en: "Are you going" }
    ],
    enOrder: [
      { text: "Good work today!", seg: 0 },
      { text: " ", seg: null },
      { text: "Are you going", seg: 4 },
      { text: " ", seg: null },
      { text: "anywhere", seg: 3 },
      { text: " ", seg: null },
      { text: "this", seg: 1 },
      { text: " ", seg: null },
      { text: "Saturday", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "よかったら、土曜日の朝、一緒に駅前のカフェで勉強しませんか。": {
    segments: [
      { id: 0, jp: "よかったら、", romaji: "Yokattara,", en: "If you like," },
      { id: 1, jp: "土曜日[どようび]の", romaji: "doyoubi no", en: "on Saturday" },
      { id: 2, jp: "朝[あさ]、", romaji: "asa,", en: "morning" },
      { id: 3, jp: "一緒[いっしょ]に", romaji: "issho ni", en: "together" },
      { id: 4, jp: "駅前[えきまえ]の", romaji: "ekimae no", en: "in front of the station" },
      { id: 5, jp: "カフェで", romaji: "kafe de", en: "at the cafe" },
      { id: 6, jp: "勉強[べんきょう]しませんか。", romaji: "benkyou shimasen ka.", en: "won't you study" }
    ],
    enOrder: [
      { text: "If you like,", seg: 0 },
      { text: " ", seg: null },
      { text: "won't you study", seg: 6 },
      { text: " ", seg: null },
      { text: "together", seg: 3 },
      { text: " ", seg: null },
      { text: "at the cafe", seg: 5 },
      { text: " ", seg: null },
      { text: "in front of the station", seg: 4 },
      { text: " ", seg: null },
      { text: "on Saturday", seg: 1 },
      { text: " ", seg: null },
      { text: "morning", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "じゃあ、十時に駅の前で会いましょう。あそこでよく朝ごはんを食べますか。何を飲みますか。": {
    segments: [
      { id: 0, jp: "じゃあ、", romaji: "Jaa,", en: "Then" },
      { id: 1, jp: "十時[じゅうじ]に", romaji: "juuji ni", en: "at 10:00" },
      { id: 2, jp: "駅[えき]の", romaji: "eki no", en: "the station" },
      { id: 3, jp: "前[まえ]で", romaji: "mae de", en: "in front of" },
      { id: 4, jp: "会[あ]いましょう。", romaji: "aimashou.", en: "let's meet" },
      { id: 5, jp: "あそこで", romaji: "Asoko de", en: "there" },
      { id: 6, jp: "よく", romaji: "yoku", en: "often" },
      { id: 7, jp: "朝[あさ]ごはんを", romaji: "asagohan o", en: "breakfast" },
      { id: 8, jp: "食[た]べますか。", romaji: "tabemasu ka.", en: "Do you eat" },
      { id: 9, jp: "何[なに]を", romaji: "Nani o", en: "What" },
      { id: 10, jp: "飲[の]みますか。", romaji: "nomimasu ka.", en: "do you drink" }
    ],
    enOrder: [
      { text: "Then", seg: 0 },
      { text: " ", seg: null },
      { text: "let's meet", seg: 4 },
      { text: " ", seg: null },
      { text: "at 10:00", seg: 1 },
      { text: " ", seg: null },
      { text: "in front of", seg: 3 },
      { text: " ", seg: null },
      { text: "the station.", seg: 2 },
      { text: " ", seg: null },
      { text: "Do you eat", seg: 8 },
      { text: " ", seg: null },
      { text: "breakfast", seg: 7 },
      { text: " ", seg: null },
      { text: "there", seg: 5 },
      { text: " ", seg: null },
      { text: "often", seg: 6 },
      { text: "?", seg: null },
      { text: " ", seg: null },
      { text: "What", seg: 9 },
      { text: " ", seg: null },
      { text: "do you drink", seg: 10 },
      { text: "?", seg: null }
    ]
  },

  "いいですね！それじゃ、土曜日の十時に。日曜日も学校に来ますか。": {
    segments: [
      { id: 0, jp: "いいですね！", romaji: "Ii desu ne!", en: "Sounds great!" },
      { id: 1, jp: "それじゃ、", romaji: "Sore jaa,", en: "See you ... then." },
      { id: 2, jp: "土曜日[どようび]の", romaji: "doyoubi no", en: "Saturday" },
      { id: 3, jp: "十時[じゅうじ]に。", romaji: "juuji ni.", en: "at 10:00" },
      { id: 4, jp: "日曜日[にちようび]も", romaji: "Nichiyoubi mo", en: "on Sundays too" },
      { id: 5, jp: "学校[がっこう]に", romaji: "gakkou ni", en: "to school" },
      { id: 6, jp: "来[き]ますか。", romaji: "kimasu ka.", en: "Do you come" }
    ],
    enOrder: [
      { text: "Sounds great!", seg: 0 },
      { text: " ", seg: null },
      { text: "See you", seg: 1 },
      { text: " ", seg: null },
      { text: "Saturday", seg: 2 },
      { text: " ", seg: null },
      { text: "at 10:00", seg: 3 },
      { text: " ", seg: null },
      { text: "then.", seg: 1 },
      { text: " ", seg: null },
      { text: "Do you come", seg: 6 },
      { text: " ", seg: null },
      { text: "to school", seg: 5 },
      { text: " ", seg: null },
      { text: "on Sundays too", seg: 4 },
      { text: "?", seg: null }
    ]
  },

  "こんにちは！駅の案内所です。今日はどうしましたか。": {
    segments: [
      { id: 0, jp: "こんにちは！", romaji: "Konnichiwa!", en: "Hello!" },
      { id: 1, jp: "駅[えき]の", romaji: "Eki no", en: "the station" },
      { id: 2, jp: "案内所[あんないじょ]です。", romaji: "annaijo desu.", en: "This is ... information desk." },
      { id: 3, jp: "今日[きょう]は", romaji: "Kyou wa", en: "today" },
      { id: 4, jp: "どうしましたか。", romaji: "dou shimashita ka.", en: "How can I help you" }
    ],
    enOrder: [
      { text: "Hello!", seg: 0 },
      { text: " ", seg: null },
      { text: "This is", seg: 2 },
      { text: " ", seg: null },
      { text: "the station", seg: 1 },
      { text: " ", seg: null },
      { text: "information desk.", seg: 2 },
      { text: " ", seg: null },
      { text: "How can I help you", seg: 4 },
      { text: " ", seg: null },
      { text: "today", seg: 3 },
      { text: "?", seg: null }
    ]
  },

  "そうですか。昨日は何時ごろ電車に乗りましたか。誰か一緒にいましたか。": {
    segments: [
      { id: 0, jp: "そうですか。", romaji: "Sou desu ka.", en: "I see." },
      { id: 1, jp: "昨日[きのう]は", romaji: "Kinou wa", en: "yesterday" },
      { id: 2, jp: "何時[なんじ]ごろ", romaji: "nanji goro", en: "Around what time" },
      { id: 3, jp: "電車[でんしゃ]に", romaji: "densha ni", en: "the train" },
      { id: 4, jp: "乗[の]りましたか。", romaji: "norimashita ka.", en: "did you ride" },
      { id: 5, jp: "誰[だれ]か", romaji: "Dareka", en: "anyone" },
      { id: 6, jp: "一緒[いっしょ]に", romaji: "issho ni", en: "with you" },
      { id: 7, jp: "いましたか。", romaji: "imashita ka.", en: "Was" }
    ],
    enOrder: [
      { text: "I see.", seg: 0 },
      { text: " ", seg: null },
      { text: "Around what time", seg: 2 },
      { text: " ", seg: null },
      { text: "did you ride", seg: 4 },
      { text: " ", seg: null },
      { text: "the train", seg: 3 },
      { text: " ", seg: null },
      { text: "yesterday", seg: 1 },
      { text: "?", seg: null },
      { text: " ", seg: null },
      { text: "Was", seg: 7 },
      { text: " ", seg: null },
      { text: "anyone", seg: 5 },
      { text: " ", seg: null },
      { text: "with you", seg: 6 },
      { text: "?", seg: null }
    ]
  },

  "ちょっと確認しますね…あ、棚の上に青い傘がありますよ。その隣の黒い傘ですか。": {
    segments: [
      { id: 0, jp: "ちょっと確認[かくにん]しますね…", romaji: "Chotto kakunin shimasu ne...", en: "Let me check..." },
      { id: 1, jp: "あ、", romaji: "A,", en: "Oh," },
      { id: 2, jp: "棚[たな]の", romaji: "tana no", en: "the shelf" },
      { id: 3, jp: "上[うえ]に", romaji: "ue ni", en: "on top of" },
      { id: 4, jp: "青[あお]い", romaji: "aoi", en: "a blue" },
      { id: 5, jp: "傘[かさ]が", romaji: "kasa ga", en: "umbrella" },
      { id: 6, jp: "ありますよ。", romaji: "arimasu yo.", en: "there is" },
      { id: 7, jp: "その隣[となり]の", romaji: "Sono tonari no", en: "next to it" },
      { id: 8, jp: "黒[くろ]い", romaji: "kuroi", en: "the black" },
      { id: 9, jp: "傘[かさ]ですか。", romaji: "kasa desu ka.", en: "Is yours ... umbrella" }
    ],
    enOrder: [
      { text: "Let me check...", seg: 0 },
      { text: " ", seg: null },
      { text: "Oh,", seg: 1 },
      { text: " ", seg: null },
      { text: "there is", seg: 6 },
      { text: " ", seg: null },
      { text: "a blue", seg: 4 },
      { text: " ", seg: null },
      { text: "umbrella", seg: 5 },
      { text: " ", seg: null },
      { text: "on top of", seg: 3 },
      { text: " ", seg: null },
      { text: "the shelf.", seg: 2 },
      { text: " ", seg: null },
      { text: "Is yours", seg: 9 },
      { text: " ", seg: null },
      { text: "the black", seg: 8 },
      { text: " ", seg: null },
      { text: "umbrella", seg: 9 },
      { text: " ", seg: null },
      { text: "next to it", seg: 7 },
      { text: "?", seg: null }
    ]
  },

  "はい、どうぞ！あと、お探しの本屋さんは改札の外、カフェの左にありますよ。": {
    segments: [
      { id: 0, jp: "はい、どうぞ！", romaji: "Hai, douzo!", en: "Here you go!" },
      { id: 1, jp: "あと、", romaji: "Ato,", en: "Also," },
      { id: 2, jp: "お探[さが]しの", romaji: "osagashi no", en: "you were looking for" },
      { id: 3, jp: "本屋[ほんや]さんは", romaji: "hon'ya-san wa", en: "the bookstore" },
      { id: 4, jp: "改札[かいさつ]の", romaji: "kaisatsu no", en: "the ticket gate" },
      { id: 5, jp: "外[そと]、", romaji: "soto,", en: "outside" },
      { id: 6, jp: "カフェの", romaji: "kafe no", en: "of the cafe" },
      { id: 7, jp: "左[ひだり]に", romaji: "hidari ni", en: "to the left" },
      { id: 8, jp: "ありますよ。", romaji: "arimasu yo.", en: "is" }
    ],
    enOrder: [
      { text: "Here you go!", seg: 0 },
      { text: " ", seg: null },
      { text: "Also,", seg: 1 },
      { text: " ", seg: null },
      { text: "the bookstore", seg: 3 },
      { text: " ", seg: null },
      { text: "you were looking for", seg: 2 },
      { text: " ", seg: null },
      { text: "is", seg: 8 },
      { text: " ", seg: null },
      { text: "outside", seg: 5 },
      { text: " ", seg: null },
      { text: "the ticket gate,", seg: 4 },
      { text: " ", seg: null },
      { text: "to the left", seg: 7 },
      { text: " ", seg: null },
      { text: "of the cafe.", seg: 6 }
    ]
  },

  "ようこそ、高瀬旅館へ！今日はここまで遠くて大変でしたか。": {
    segments: [
      { id: 0, jp: "ようこそ、", romaji: "Youkoso,", en: "Welcome to" },
      { id: 1, jp: "高瀬[たかせ]旅館[りょかん]へ！", romaji: "Takase Ryokan e!", en: "Takase Ryokan!" },
      { id: 2, jp: "今日[きょう]は", romaji: "Kyou wa", en: "today" },
      { id: 3, jp: "ここまで", romaji: "koko made", en: "the trip here" },
      { id: 4, jp: "遠[とお]くて", romaji: "tookute", en: "long and" },
      { id: 5, jp: "大変[たいへん]でしたか。", romaji: "taihen deshita ka.", en: "Was ... tiring" }
    ],
    enOrder: [
      { text: "Welcome to", seg: 0 },
      { text: " ", seg: null },
      { text: "Takase Ryokan!", seg: 1 },
      { text: " ", seg: null },
      { text: "Was", seg: 5 },
      { text: " ", seg: null },
      { text: "the trip here", seg: 3 },
      { text: " ", seg: null },
      { text: "long and", seg: 4 },
      { text: " ", seg: null },
      { text: "tiring", seg: 5 },
      { text: " ", seg: null },
      { text: "today", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "それはよかったです。お部屋は二階です。あまり広くないですが、静かですよ。いかがですか。": {
    segments: [
      { id: 0, jp: "それはよかったです。", romaji: "Sore wa yokatta desu.", en: "I'm glad to hear that." },
      { id: 1, jp: "お部屋[へや]は", romaji: "Oheya wa", en: "Your room" },
      { id: 2, jp: "二階[にかい]です。", romaji: "nikai desu.", en: "is on the second floor." },
      { id: 3, jp: "あまり", romaji: "Amari", en: "(not) very" },
      { id: 4, jp: "広[ひろ]くないですが、", romaji: "hirokunai desu ga,", en: "It isn't ... spacious, but" },
      { id: 5, jp: "静[しず]かですよ。", romaji: "shizuka desu yo.", en: "it's quiet." },
      { id: 6, jp: "いかがですか。", romaji: "Ikaga desu ka.", en: "How do you find it?" }
    ],
    enOrder: [
      { text: "I'm glad to hear that.", seg: 0 },
      { text: " ", seg: null },
      { text: "Your room", seg: 1 },
      { text: " ", seg: null },
      { text: "is on the second floor.", seg: 2 },
      { text: " ", seg: null },
      { text: "It isn't", seg: 4 },
      { text: " ", seg: null },
      { text: "very", seg: 3 },
      { text: " ", seg: null },
      { text: "spacious, but", seg: 4 },
      { text: " ", seg: null },
      { text: "it's quiet.", seg: 5 },
      { text: " ", seg: null },
      { text: "How do you find it?", seg: 6 }
    ]
  },

  "お気に召してうれしいです。今晩の夕食ですが、好きな日本料理は何ですか。": {
    segments: [
      { id: 0, jp: "お気[き]に召[め]して", romaji: "Okini meshite", en: "you like it." },
      { id: 1, jp: "うれしいです。", romaji: "ureshii desu.", en: "I am glad" },
      { id: 2, jp: "今晩[こんばん]の", romaji: "Konban no", en: "tonight's" },
      { id: 3, jp: "夕食[ゆうしょく]ですが、", romaji: "yuushoku desu ga,", en: "Regarding ... dinner," },
      { id: 4, jp: "好[す]きな", romaji: "suki na", en: "do you like" },
      { id: 5, jp: "日本料理[にほんりょうり]は", romaji: "nihon ryouri wa", en: "Japanese dishes" },
      { id: 6, jp: "何[なん]ですか。", romaji: "nan desu ka.", en: "what" }
    ],
    enOrder: [
      { text: "I am glad", seg: 1 },
      { text: " ", seg: null },
      { text: "you like it.", seg: 0 },
      { text: " ", seg: null },
      { text: "Regarding", seg: 3 },
      { text: " ", seg: null },
      { text: "tonight's", seg: 2 },
      { text: " ", seg: null },
      { text: "dinner,", seg: 3 },
      { text: " ", seg: null },
      { text: "what", seg: 6 },
      { text: " ", seg: null },
      { text: "Japanese dishes", seg: 5 },
      { text: " ", seg: null },
      { text: "do you like", seg: 4 },
      { text: "?", seg: null }
    ]
  },

  "承知いたしました！明日は晴れて暖かい日になりそうですよ。よい旅になりますように。": {
    segments: [
      { id: 0, jp: "承知[しょうち]いたしました！", romaji: "Shouchi itashimashita!", en: "Understood!" },
      { id: 1, jp: "明日[あした]は", romaji: "Ashita wa", en: "Tomorrow" },
      { id: 2, jp: "晴[は]れて", romaji: "harete", en: "sunny," },
      { id: 3, jp: "暖[あたた]かい", romaji: "atatakai", en: "warm" },
      { id: 4, jp: "日[ひ]に", romaji: "hi ni", en: "day." },
      { id: 5, jp: "なりそうですよ。", romaji: "narisou desu yo.", en: "looks like it will be" },
      { id: 6, jp: "よい旅[たび]に", romaji: "Yoi tabi ni", en: "a wonderful trip." },
      { id: 7, jp: "なりますように。", romaji: "narimasu you ni.", en: "Have" }
    ],
    enOrder: [
      { text: "Understood!", seg: 0 },
      { text: " ", seg: null },
      { text: "Tomorrow", seg: 1 },
      { text: " ", seg: null },
      { text: "looks like it will be", seg: 5 },
      { text: " ", seg: null },
      { text: "a", seg: null },
      { text: " ", seg: null },
      { text: "sunny,", seg: 2 },
      { text: " ", seg: null },
      { text: "warm", seg: 3 },
      { text: " ", seg: null },
      { text: "day.", seg: 4 },
      { text: " ", seg: null },
      { text: "Have", seg: 7 },
      { text: " ", seg: null },
      { text: "a wonderful trip.", seg: 6 }
    ]
  },

  "こんにちは！茶庵へようこそ。まず、玄関で靴を脱いで、畳の上に座ってください。": {
    segments: [
      { id: 0, jp: "こんにちは！", romaji: "Konnichiwa!", en: "Hello!" },
      { id: 1, jp: "茶[ちゃ]庵[あん]へ", romaji: "Cha-an e", en: "to Cha-an." },
      { id: 2, jp: "ようこそ。", romaji: "youkoso.", en: "Welcome" },
      { id: 3, jp: "まず、", romaji: "Mazu,", en: "First," },
      { id: 4, jp: "玄関[げんかん]で", romaji: "genkan de", en: "at the entrance" },
      { id: 5, jp: "靴[くつ]を", romaji: "kutsu o", en: "your shoes" },
      { id: 6, jp: "脱[ぬ]いで、", romaji: "nuide,", en: "take off ... and" },
      { id: 7, jp: "畳[たたみ]の上[うえ]に", romaji: "tatami no ue ni", en: "on the tatami mat." },
      { id: 8, jp: "座[すわ]ってください。", romaji: "suwatte kudasai.", en: "please ... sit" }
    ],
    enOrder: [
      { text: "Hello!", seg: 0 },
      { text: " ", seg: null },
      { text: "Welcome", seg: 2 },
      { text: " ", seg: null },
      { text: "to Cha-an.", seg: 1 },
      { text: " ", seg: null },
      { text: "First,", seg: 3 },
      { text: " ", seg: null },
      { text: "please", seg: 8 },
      { text: " ", seg: null },
      { text: "take off", seg: 6 },
      { text: " ", seg: null },
      { text: "your shoes", seg: 5 },
      { text: " ", seg: null },
      { text: "at the entrance", seg: 4 },
      { text: " ", seg: null },
      { text: "and", seg: 6 },
      { text: " ", seg: null },
      { text: "sit", seg: 8 },
      { text: " ", seg: null },
      { text: "on the tatami mat.", seg: 7 }
    ]
  },

  "はい、そこにお願いします。大切な茶道具がありますから、勝手に触ってはいけませんよ。何か質問はありますか。": {
    segments: [
      { id: 0, jp: "はい、", romaji: "Hai,", en: "Yes," },
      { id: 1, jp: "そこに", romaji: "soko ni", en: "right there" },
      { id: 2, jp: "お願[ねが]いします。", romaji: "onegaishimasu.", en: "please." },
      { id: 3, jp: "大切[たいせつ]な", romaji: "Taisetsu na", en: "delicate" },
      { id: 4, jp: "茶道具[ちゃどうぐ]が", romaji: "chadougu ga", en: "tea utensils," },
      { id: 5, jp: "ありますから、", romaji: "arimasu kara,", en: "Because there are" },
      { id: 6, jp: "勝手[かって]に", romaji: "katte ni", en: "without asking." },
      { id: 7, jp: "触[さわ]っては", romaji: "sawatte wa", en: "touch them" },
      { id: 8, jp: "いけませんよ。", romaji: "ikemasen yo.", en: "you must not" },
      { id: 9, jp: "何[なに]か", romaji: "Nanika", en: "any" },
      { id: 10, jp: "質問[しつもん]はありますか。", romaji: "shitsumon wa arimasu ka.", en: "Do you have ... questions" }
    ],
    enOrder: [
      { text: "Yes,", seg: 0 },
      { text: " ", seg: null },
      { text: "right there", seg: 1 },
      { text: " ", seg: null },
      { text: "please.", seg: 2 },
      { text: " ", seg: null },
      { text: "Because there are", seg: 5 },
      { text: " ", seg: null },
      { text: "delicate", seg: 3 },
      { text: " ", seg: null },
      { text: "tea utensils,", seg: 4 },
      { text: " ", seg: null },
      { text: "you must not", seg: 8 },
      { text: " ", seg: null },
      { text: "touch them", seg: 7 },
      { text: " ", seg: null },
      { text: "without asking.", seg: 6 },
      { text: " ", seg: null },
      { text: "Do you have", seg: 10 },
      { text: " ", seg: null },
      { text: "any", seg: 9 },
      { text: " ", seg: null },
      { text: "questions", seg: 10 },
      { text: "?", seg: null }
    ]
  },

  "写真はどうぞ！では、茶碗にお湯を入れてから、茶筅で早く混ぜてみてください。いかがですか。": {
    segments: [
      { id: 0, jp: "写真[しゃしん]は", romaji: "Shashin wa", en: "photos!" },
      { id: 1, jp: "どうぞ！", romaji: "douzo!", en: "Go ahead with" },
      { id: 2, jp: "では、", romaji: "Dewa,", en: "Now," },
      { id: 3, jp: "茶碗[ちゃわん]に", romaji: "chawan ni", en: "into the bowl," },
      { id: 4, jp: "お湯[ゆ]を", romaji: "oyu o", en: "hot water" },
      { id: 5, jp: "入[い]れてから、", romaji: "irete kara,", en: "after pouring" },
      { id: 6, jp: "茶筅[ちゃせん]で", romaji: "chasen de", en: "with the bamboo whisk." },
      { id: 7, jp: "早[はや]く", romaji: "hayaku", en: "quickly" },
      { id: 8, jp: "混[ま]ぜてみてください。", romaji: "mazete mite kudasai.", en: "please try whisking" },
      { id: 9, jp: "いかがですか。", romaji: "Ikaga desu ka.", en: "How is it going?" }
    ],
    enOrder: [
      { text: "Go ahead with", seg: 1 },
      { text: " ", seg: null },
      { text: "photos!", seg: 0 },
      { text: " ", seg: null },
      { text: "Now,", seg: 2 },
      { text: " ", seg: null },
      { text: "after pouring", seg: 5 },
      { text: " ", seg: null },
      { text: "hot water", seg: 4 },
      { text: " ", seg: null },
      { text: "into the bowl,", seg: 3 },
      { text: " ", seg: null },
      { text: "please try whisking", seg: 8 },
      { text: " ", seg: null },
      { text: "quickly", seg: 7 },
      { text: " ", seg: null },
      { text: "with the bamboo whisk.", seg: 6 },
      { text: " ", seg: null },
      { text: "How is it going?", seg: 9 }
    ]
  },

  "手首を軽く動かすと上手にできますよ！さあ、抹茶が苦いですから、先にお菓子を食べてくださいね。": {
    segments: [
      { id: 0, jp: "手首[てくび]を", romaji: "Tekubi o", en: "your wrist" },
      { id: 1, jp: "軽[かる]く", romaji: "karuku", en: "lightly," },
      { id: 2, jp: "動[うご]かすと", romaji: "ugokasu to", en: "If you move" },
      { id: 3, jp: "上手[じょうず]に", romaji: "jouzu ni", en: "well!" },
      { id: 4, jp: "できますよ！", romaji: "dekimasu yo!", en: "you can do it" },
      { id: 5, jp: "さあ、", romaji: "Saa,", en: "Now," },
      { id: 6, jp: "抹茶[まっちゃ]が", romaji: "matcha ga", en: "matcha" },
      { id: 7, jp: "苦[にが]いですから、", romaji: "nigai desu kara,", en: "since ... is bitter," },
      { id: 8, jp: "先[さき]に", romaji: "saki ni", en: "first." },
      { id: 9, jp: "お菓子[かし]を", romaji: "okashi o", en: "the sweet" },
      { id: 10, jp: "食[た]べてくださいね。", romaji: "tabete kudasai ne.", en: "please eat" }
    ],
    enOrder: [
      { text: "If you move", seg: 2 },
      { text: " ", seg: null },
      { text: "your wrist", seg: 0 },
      { text: " ", seg: null },
      { text: "lightly,", seg: 1 },
      { text: " ", seg: null },
      { text: "you can do it", seg: 4 },
      { text: " ", seg: null },
      { text: "well!", seg: 3 },
      { text: " ", seg: null },
      { text: "Now,", seg: 5 },
      { text: " ", seg: null },
      { text: "since", seg: 7 },
      { text: " ", seg: null },
      { text: "matcha", seg: 6 },
      { text: " ", seg: null },
      { text: "is bitter,", seg: 7 },
      { text: " ", seg: null },
      { text: "please eat", seg: 10 },
      { text: " ", seg: null },
      { text: "the sweet", seg: 9 },
      { text: " ", seg: null },
      { text: "first.", seg: 8 }
    ]
  },

  "おつかれ！今日のお昼、何を食べる？ここの唐揚げ定食、すごくおいしいと思うよ。": {
    segments: [
      { id: 0, jp: "おつかれ！", romaji: "Otsukare!", en: "Good work this morning!" },
      { id: 1, jp: "今日[きょう]の", romaji: "Kyou no", en: "today" },
      { id: 2, jp: "お昼[ひる]、", romaji: "ohiru,", en: "for lunch" },
      { id: 3, jp: "何[なに]を", romaji: "nani o", en: "What" },
      { id: 4, jp: "食[た]べる？", romaji: "taberu?", en: "are you having" },
      { id: 5, jp: "ここの", romaji: "Koko no", en: "here" },
      { id: 6, jp: "唐揚[からあ]げ定食[ていしょく]、", romaji: "karaage teishoku,", en: "the fried chicken set" },
      { id: 7, jp: "すごく", romaji: "sugoku", en: "super" },
      { id: 8, jp: "おいしいと", romaji: "oishii to", en: "is ... good." },
      { id: 9, jp: "思[おも]うよ。", romaji: "omou yo.", en: "I think" }
    ],
    enOrder: [
      { text: "Good work this morning!", seg: 0 },
      { text: " ", seg: null },
      { text: "What", seg: 3 },
      { text: " ", seg: null },
      { text: "are you having", seg: 4 },
      { text: " ", seg: null },
      { text: "for lunch", seg: 2 },
      { text: " ", seg: null },
      { text: "today", seg: 1 },
      { text: "?", seg: null },
      { text: " ", seg: null },
      { text: "I think", seg: 9 },
      { text: " ", seg: null },
      { text: "the fried chicken set", seg: 6 },
      { text: " ", seg: null },
      { text: "here", seg: 5 },
      { text: " ", seg: null },
      { text: "is", seg: 8 },
      { text: " ", seg: null },
      { text: "super", seg: 7 },
      { text: " ", seg: null },
      { text: "good.", seg: 8 }
    ]
  },

  "わかる！ところで、週末はいつも何をしているの？私は最近、カメラで街の風景を撮るのが好きなんだ。": {
    segments: [
      { id: 0, jp: "わかる！", romaji: "Wakaru!", en: "Totally!" },
      { id: 1, jp: "ところで、", romaji: "Tokoro de,", en: "By the way," },
      { id: 2, jp: "週末[しゅうまつ]は", romaji: "shuumatsu wa", en: "on weekends" },
      { id: 3, jp: "いつも", romaji: "itsumo", en: "usually" },
      { id: 4, jp: "何[なに]を", romaji: "nani o", en: "what" },
      { id: 5, jp: "しているの？", romaji: "shite iru no?", en: "do you do" },
      { id: 6, jp: "私[わたし]は", romaji: "Watashi wa", en: "I" },
      { id: 7, jp: "最近[さいきん]、", romaji: "saikin,", en: "Lately" },
      { id: 8, jp: "カメラで", romaji: "kamera de", en: "with my camera." },
      { id: 9, jp: "街[まち]の風景[ふうけい]を", romaji: "machi no fuukei o", en: "of street scenes" },
      { id: 10, jp: "撮[と]るのが", romaji: "toru no ga", en: "taking photos" },
      { id: 11, jp: "好[す]きなんだ。", romaji: "suki nan da.", en: "love" }
    ],
    enOrder: [
      { text: "Totally!", seg: 0 },
      { text: " ", seg: null },
      { text: "By the way,", seg: 1 },
      { text: " ", seg: null },
      { text: "what", seg: 4 },
      { text: " ", seg: null },
      { text: "do you", seg: 5 },
      { text: " ", seg: null },
      { text: "usually", seg: 3 },
      { text: " ", seg: null },
      { text: "do", seg: 5 },
      { text: " ", seg: null },
      { text: "on weekends", seg: 2 },
      { text: "?", seg: null },
      { text: " ", seg: null },
      { text: "Lately", seg: 7 },
      { text: " ", seg: null },
      { text: "I", seg: 6 },
      { text: " ", seg: null },
      { text: "love", seg: 11 },
      { text: " ", seg: null },
      { text: "taking photos", seg: 10 },
      { text: " ", seg: null },
      { text: "of street scenes", seg: 9 },
      { text: " ", seg: null },
      { text: "with my camera.", seg: 8 }
    ]
  },

  "へえ、いいね！そういえば、部長が「来週の資料は忘れないで提出してください」と言っていたよ。もう進んだ？": {
    segments: [
      { id: 0, jp: "へえ、いいね！", romaji: "Hee, ii ne!", en: "Oh nice!" },
      { id: 1, jp: "そういえば、", romaji: "Sou ieba,", en: "By the way," },
      { id: 2, jp: "部長[ぶちょう]が", romaji: "buchou ga", en: "the manager" },
      { id: 3, jp: "「来週[らいしゅう]の", romaji: "'raishuu no", en: "next week's" },
      { id: 4, jp: "資料[しりょう]は", romaji: "shiryou wa", en: "materials.'" },
      { id: 5, jp: "忘[わす]れないで", romaji: "wasurenaide", en: "don't forget to" },
      { id: 6, jp: "提出[ていしゅつ]してください」と", romaji: "teishutsu shite kudasai' to", en: "'Please ... submit" },
      { id: 7, jp: "言[い]っていたよ。", romaji: "itte ita yo.", en: "said," },
      { id: 8, jp: "もう", romaji: "Mou", en: "yet" },
      { id: 9, jp: "進[すす]んだ？", romaji: "susunda?", en: "Have you made progress" }
    ],
    enOrder: [
      { text: "Oh nice!", seg: 0 },
      { text: " ", seg: null },
      { text: "By the way,", seg: 1 },
      { text: " ", seg: null },
      { text: "the manager", seg: 2 },
      { text: " ", seg: null },
      { text: "said,", seg: 7 },
      { text: " ", seg: null },
      { text: "'Please", seg: 6 },
      { text: " ", seg: null },
      { text: "don't forget to", seg: 5 },
      { text: " ", seg: null },
      { text: "submit", seg: 6 },
      { text: " ", seg: null },
      { text: "next week's", seg: 3 },
      { text: " ", seg: null },
      { text: "materials.'", seg: 4 },
      { text: " ", seg: null },
      { text: "Have you made progress", seg: 9 },
      { text: " ", seg: null },
      { text: "yet", seg: 8 },
      { text: "?", seg: null }
    ]
  },

  "お、偉いね！そろそろ一時だから、仕事に戻ろうか。": {
    segments: [
      { id: 0, jp: "お、偉[えら]いね！", romaji: "O, erai ne!", en: "Oh, impressive!" },
      { id: 1, jp: "そろそろ", romaji: "Sorosoro", en: "almost" },
      { id: 2, jp: "一時[いちじ]だから、", romaji: "ichiji da kara,", en: "It's ... one o'clock, so" },
      { id: 3, jp: "仕事[しごと]に", romaji: "shigoto ni", en: "to work" },
      { id: 4, jp: "戻[もど]ろうか。", romaji: "modorou ka.", en: "shall we head back" }
    ],
    enOrder: [
      { text: "Oh, impressive!", seg: 0 },
      { text: " ", seg: null },
      { text: "It's", seg: 2 },
      { text: " ", seg: null },
      { text: "almost", seg: 1 },
      { text: " ", seg: null },
      { text: "one o'clock, so", seg: 2 },
      { text: " ", seg: null },
      { text: "shall we head back", seg: 4 },
      { text: " ", seg: null },
      { text: "to work", seg: 3 },
      { text: "?", seg: null }
    ]
  },

  "こんにちは！次の連休に、どこか旅行へ行きたいですか。": {
    segments: [
      { id: 0, jp: "こんにちは！", romaji: "Konnichiwa!", en: "Hello!" },
      { id: 1, jp: "次[つぎ]の", romaji: "Tsugi no", en: "during the upcoming" },
      { id: 2, jp: "連休[れんきゅう]に、", romaji: "renkyuu ni,", en: "long holiday" },
      { id: 3, jp: "どこか", romaji: "dokoka", en: "somewhere" },
      { id: 4, jp: "旅行[りょこう]へ", romaji: "ryokou e", en: "travel" },
      { id: 5, jp: "行[い]きたいですか。", romaji: "ikitai desu ka.", en: "Would you like to (go)" }
    ],
    enOrder: [
      { text: "Hello!", seg: 0 },
      { text: " ", seg: null },
      { text: "Would you like to", seg: 5 },
      { text: " ", seg: null },
      { text: "travel", seg: 4 },
      { text: " ", seg: null },
      { text: "somewhere", seg: 3 },
      { text: " ", seg: null },
      { text: "during the upcoming", seg: 1 },
      { text: " ", seg: null },
      { text: "long holiday", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "いいですね！今までに日本の温泉に入ったことがありますか。": {
    segments: [
      { id: 0, jp: "いいですね！", romaji: "Ii desu ne!", en: "Sounds wonderful!" },
      { id: 1, jp: "今[いま]までに", romaji: "Ima made ni", en: "before" },
      { id: 2, jp: "日本[にほん]の", romaji: "Nihon no", en: "a Japanese" },
      { id: 3, jp: "温泉[おんせん]に", romaji: "onsen ni", en: "hot spring" },
      { id: 4, jp: "入[はい]った", romaji: "haitta", en: "been to" },
      { id: 5, jp: "ことがありますか。", romaji: "koto ga arimasu ka.", en: "Have you ever" }
    ],
    enOrder: [
      { text: "Sounds wonderful!", seg: 0 },
      { text: " ", seg: null },
      { text: "Have you ever", seg: 5 },
      { text: " ", seg: null },
      { text: "been to", seg: 4 },
      { text: " ", seg: null },
      { text: "a Japanese", seg: 2 },
      { text: " ", seg: null },
      { text: "hot spring", seg: 3 },
      { text: " ", seg: null },
      { text: "before", seg: 1 },
      { text: "?", seg: null }
    ]
  },

  "そうなんですね。現地ではどんなことをしたいですか。ゆっくり計画を立てましょう。": {
    segments: [
      { id: 0, jp: "そうなんですね。", romaji: "Sou nan desu ne.", en: "I see!" },
      { id: 1, jp: "現地[げんち]では", romaji: "Genchi de wa", en: "once you're there" },
      { id: 2, jp: "どんなことを", romaji: "donna koto o", en: "What kinds of things" },
      { id: 3, jp: "したいですか。", romaji: "shitai desu ka.", en: "do you want to do" },
      { id: 4, jp: "ゆっくり", romaji: "Yukkuri", en: "nicely." },
      { id: 5, jp: "計画[けいかく]を", romaji: "keikaku o", en: "plan" },
      { id: 6, jp: "立[た]てましょう。", romaji: "tatemashou.", en: "Let's ... it out" }
    ],
    enOrder: [
      { text: "I see!", seg: 0 },
      { text: " ", seg: null },
      { text: "What kinds of things", seg: 2 },
      { text: " ", seg: null },
      { text: "do you want to do", seg: 3 },
      { text: " ", seg: null },
      { text: "once you're there", seg: 1 },
      { text: "?", seg: null },
      { text: " ", seg: null },
      { text: "Let's", seg: 6 },
      { text: " ", seg: null },
      { text: "plan", seg: 5 },
      { text: " ", seg: null },
      { text: "it out", seg: 6 },
      { text: " ", seg: null },
      { text: "nicely.", seg: 4 }
    ]
  },

  "すてきなプランになりそうですね！お土産にはお茶やお菓子などが人気ですよ。他に質問はありますか。": {
    segments: [
      { id: 0, jp: "すてきな", romaji: "Suteki na", en: "a wonderful" },
      { id: 1, jp: "プランに", romaji: "puran ni", en: "itinerary!" },
      { id: 2, jp: "なりそうですね！", romaji: "narisou desu ne!", en: "That sounds like it will be" },
      { id: 3, jp: "お土産[みやげ]には", romaji: "Omiyage ni wa", en: "souvenirs." },
      { id: 4, jp: "お茶[ちゃ]や", romaji: "ocha ya", en: "green tea and" },
      { id: 5, jp: "お菓子[かし]などが", romaji: "okashi nado ga", en: "Things like ... sweets" },
      { id: 6, jp: "人気[にんき]ですよ。", romaji: "ninki desu yo.", en: "are popular" },
      { id: 7, jp: "他[ほか]に", romaji: "Hoka ni", en: "any other" },
      { id: 8, jp: "質問[しつもん]は", romaji: "shitsumon wa", en: "questions" },
      { id: 9, jp: "ありますか。", romaji: "arimasu ka.", en: "Do you have" }
    ],
    enOrder: [
      { text: "That sounds like it will be", seg: 2 },
      { text: " ", seg: null },
      { text: "a wonderful", seg: 0 },
      { text: " ", seg: null },
      { text: "itinerary!", seg: 1 },
      { text: " ", seg: null },
      { text: "Things like", seg: 5 },
      { text: " ", seg: null },
      { text: "green tea and", seg: 4 },
      { text: " ", seg: null },
      { text: "sweets", seg: 5 },
      { text: " ", seg: null },
      { text: "are popular", seg: 6 },
      { text: " ", seg: null },
      { text: "souvenirs.", seg: 3 },
      { text: " ", seg: null },
      { text: "Do you have", seg: 9 },
      { text: " ", seg: null },
      { text: "any other", seg: 7 },
      { text: " ", seg: null },
      { text: "questions", seg: 8 },
      { text: "?", seg: null }
    ]
  },

  "いらっしゃいませ！こちらのお弁当、お温めしますか。": {
    segments: [
      { id: 0, jp: "いらっしゃいませ！", romaji: "Irasshaimase!", en: "Welcome!" },
      { id: 1, jp: "こちらの", romaji: "Kochira no", en: "this" },
      { id: 2, jp: "お弁当[べんとう]、", romaji: "obentou,", en: "bento" },
      { id: 3, jp: "お温[あたた]めしますか。", romaji: "oatatame shimasu ka.", en: "Would you like me to warm up" }
    ],
    enOrder: [
      { text: "Welcome!", seg: 0 },
      { text: " ", seg: null },
      { text: "Would you like me to warm up", seg: 3 },
      { text: " ", seg: null },
      { text: "this", seg: 1 },
      { text: " ", seg: null },
      { text: "bento", seg: 2 },
      { text: " ", seg: null },
      { text: "for you", seg: 3 },
      { text: "?", seg: null }
    ]
  },

  "かしこまりました。レジ袋はご利用になりますか。": {
    segments: [
      { id: 0, jp: "かしこまりました。", romaji: "Kashikomarimashita.", en: "Certainly." },
      { id: 1, jp: "レジ袋[ぶくろ]は", romaji: "Rejibukuro wa", en: "a plastic shopping bag" },
      { id: 2, jp: "ご利用[りよう]に", romaji: "goriyou ni", en: "needing" },
      { id: 3, jp: "なりますか。", romaji: "narimasu ka.", en: "Will you be" }
    ],
    enOrder: [
      { text: "Certainly.", seg: 0 },
      { text: " ", seg: null },
      { text: "Will you be", seg: 3 },
      { text: " ", seg: null },
      { text: "needing", seg: 2 },
      { text: " ", seg: null },
      { text: "a plastic shopping bag", seg: 1 },
      { text: "?", seg: null }
    ]
  },

  "承知しました。ポイントカードはお持ちですか。": {
    segments: [
      { id: 0, jp: "承知[しょうち]しました。", romaji: "Shouchi shimashita.", en: "Got it." },
      { id: 1, jp: "ポイントカードは", romaji: "Pointo kaado wa", en: "a point card" },
      { id: 2, jp: "お持[も]ち", romaji: "omochi", en: "have ... with you" },
      { id: 3, jp: "ですか。", romaji: "desu ka.", en: "Do you" }
    ],
    enOrder: [
      { text: "Got it.", seg: 0 },
      { text: " ", seg: null },
      { text: "Do you", seg: 3 },
      { text: " ", seg: null },
      { text: "have", seg: 2 },
      { text: " ", seg: null },
      { text: "a point card", seg: 1 },
      { text: " ", seg: null },
      { text: "with you", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "お会計六百八十円になります。レシートはご入用ですか。": {
    segments: [
      { id: 0, jp: "お会計[かいけい]", romaji: "Okaikei", en: "Your total" },
      { id: 1, jp: "六百八十円[ろっぴゃくはちじゅうえん]に", romaji: "roppyaku-hachijuu-en ni", en: "680 yen." },
      { id: 2, jp: "なります。", romaji: "narimasu.", en: "comes to" },
      { id: 3, jp: "レシートは", romaji: "Reshiito wa", en: "your receipt" },
      { id: 4, jp: "ご入用[にゅうよう]ですか。", romaji: "gonyuuyou desu ka.", en: "Would you like" }
    ],
    enOrder: [
      { text: "Your total", seg: 0 },
      { text: " ", seg: null },
      { text: "comes to", seg: 2 },
      { text: " ", seg: null },
      { text: "680 yen.", seg: 1 },
      { text: " ", seg: null },
      { text: "Would you like", seg: 4 },
      { text: " ", seg: null },
      { text: "your receipt", seg: 3 },
      { text: "?", seg: null }
    ]
  },

  "いらっしゃい！お一人ですか。奥のカウンター、空いてますよ。": {
    segments: [
      { id: 0, jp: "いらっしゃい！", romaji: "Irasshai!", en: "Welcome in!" },
      { id: 1, jp: "お一人[ひとり]ですか。", romaji: "Ohitori desu ka.", en: "Just one?" },
      { id: 2, jp: "奥[おく]の", romaji: "Oku no", en: "at the back of" },
      { id: 3, jp: "カウンター、", romaji: "kauntaa,", en: "the counter." },
      { id: 4, jp: "空[あ]いてますよ。", romaji: "aitemasu yo.", en: "There's an open seat" }
    ],
    enOrder: [
      { text: "Welcome in!", seg: 0 },
      { text: " ", seg: null },
      { text: "Just one?", seg: 1 },
      { text: " ", seg: null },
      { text: "There's an open seat", seg: 4 },
      { text: " ", seg: null },
      { text: "at the back of", seg: 2 },
      { text: " ", seg: null },
      { text: "the counter.", seg: 3 }
    ]
  },

  "どうぞどうぞ！今日は醤油ラーメンですね。麺の硬さやトッピングはどうしますか。": {
    segments: [
      { id: 0, jp: "どうぞどうぞ！", romaji: "Douzo douzo!", en: "Go right ahead!" },
      { id: 1, jp: "今日[きょう]は", romaji: "Kyou wa", en: "Today's" },
      { id: 2, jp: "醤油[しょうゆ]ラーメンですね。", romaji: "shouyu raamen desu ne.", en: "the soy sauce ramen, right?" },
      { id: 3, jp: "麺[めん]の", romaji: "Men no", en: "your noodle" },
      { id: 4, jp: "硬[かた]さや", romaji: "katasa ya", en: "firmness or" },
      { id: 5, jp: "トッピングは", romaji: "toppingu wa", en: "toppings" },
      { id: 6, jp: "どうしますか。", romaji: "dou shimasu ka.", en: "How would you like" }
    ],
    enOrder: [
      { text: "Go right ahead!", seg: 0 },
      { text: " ", seg: null },
      { text: "Today's", seg: 1 },
      { text: " ", seg: null },
      { text: "the soy sauce ramen, right?", seg: 2 },
      { text: " ", seg: null },
      { text: "How would you like", seg: 6 },
      { text: " ", seg: null },
      { text: "your noodle", seg: 3 },
      { text: " ", seg: null },
      { text: "firmness or", seg: 4 },
      { text: " ", seg: null },
      { text: "toppings", seg: 5 },
      { text: "?", seg: null }
    ]
  },

  "お待たせ！硬め、味玉入りです。お水のおかわりや、別の追加はいりますか。": {
    segments: [
      { id: 0, jp: "お待[ま]たせ！", romaji: "Omatase!", en: "Sorry for the wait!" },
      { id: 1, jp: "硬[かた]め、", romaji: "Katame,", en: "Firm noodles" },
      { id: 2, jp: "味玉[あじたま]入[い]りです。", romaji: "ajitama iri desu.", en: "with seasoned egg." },
      { id: 3, jp: "お水[みず]の", romaji: "Omizu no", en: "a water" },
      { id: 4, jp: "おかわりや、", romaji: "okawari ya,", en: "refill or" },
      { id: 5, jp: "別[べつ]の追加[ついか]は", romaji: "betsu no tsuika wa", en: "any extras" },
      { id: 6, jp: "いりますか。", romaji: "irimasu ka.", en: "Need" }
    ],
    enOrder: [
      { text: "Sorry for the wait!", seg: 0 },
      { text: " ", seg: null },
      { text: "Firm noodles", seg: 1 },
      { text: " ", seg: null },
      { text: "with seasoned egg.", seg: 2 },
      { text: " ", seg: null },
      { text: "Need", seg: 6 },
      { text: " ", seg: null },
      { text: "a water", seg: 3 },
      { text: " ", seg: null },
      { text: "refill or", seg: 4 },
      { text: " ", seg: null },
      { text: "any extras", seg: 5 },
      { text: "?", seg: null }
    ]
  },

  "お味、いかがでしたか。お会計は入口のレジで大丈夫ですよ！": {
    segments: [
      { id: 0, jp: "お味[あじ]、", romaji: "Oaji,", en: "the flavor" },
      { id: 1, jp: "いかがでしたか。", romaji: "ikaga deshita ka.", en: "How was" },
      { id: 2, jp: "お会計[かいけい]は", romaji: "Okaikei wa", en: "You can pay" },
      { id: 3, jp: "入口[いりぐち]の", romaji: "iriguchi no", en: "by the entrance" },
      { id: 4, jp: "レジで", romaji: "reji de", en: "at the register" },
      { id: 5, jp: "大丈夫[だいじょうぶ]ですよ！", romaji: "daijoubu desu yo!", en: "right (it's fine)" }
    ],
    enOrder: [
      { text: "How was", seg: 1 },
      { text: " ", seg: null },
      { text: "the flavor", seg: 0 },
      { text: "?", seg: null },
      { text: " ", seg: null },
      { text: "You can pay", seg: 2 },
      { text: " ", seg: null },
      { text: "right", seg: 5 },
      { text: " ", seg: null },
      { text: "at the register", seg: 4 },
      { text: " ", seg: null },
      { text: "by the entrance", seg: 3 },
      { text: "!", seg: null }
    ]
  },

  "こんにちは！何かお困りですか？どちらまで行かれますか。": {
    segments: [
      { id: 0, jp: "こんにちは！", romaji: "Konnichiwa!", en: "Hello!" },
      { id: 1, jp: "何[なに]か", romaji: "Nanika", en: "any" },
      { id: 2, jp: "お困[こま]りですか？", romaji: "okomari desu ka?", en: "Need ... help?" },
      { id: 3, jp: "どちらまで", romaji: "Dochira made", en: "Where" },
      { id: 4, jp: "行[い]かれますか。", romaji: "ikaremasu ka.", en: "are you heading" }
    ],
    enOrder: [
      { text: "Hello!", seg: 0 },
      { text: " ", seg: null },
      { text: "Need", seg: 2 },
      { text: " ", seg: null },
      { text: "any", seg: 1 },
      { text: " ", seg: null },
      { text: "help?", seg: 2 },
      { text: " ", seg: null },
      { text: "Where", seg: 3 },
      { text: " ", seg: null },
      { text: "are you heading", seg: 4 },
      { text: "?", seg: null }
    ]
  },

  "山手線はあっちの緑の案内を右ですよ！改札を通る前に、他に大丈夫ですか。": {
    segments: [
      { id: 0, jp: "山手線[やまのてせん]は", romaji: "Yamanote-sen wa", en: "The Yamanote Line" },
      { id: 1, jp: "あっちの", romaji: "acchi no", en: "over there!" },
      { id: 2, jp: "緑[みどり]の", romaji: "midori no", en: "that green" },
      { id: 3, jp: "案内[あんない]を", romaji: "annai o", en: "sign" },
      { id: 4, jp: "右[みぎ]ですよ！", romaji: "migi desu yo!", en: "is right past" },
      { id: 5, jp: "改札[かいさつ]を", romaji: "Kaisatsu o", en: "the gates," },
      { id: 6, jp: "通[とお]る", romaji: "tooru", en: "going through" },
      { id: 7, jp: "前[まえ]に、", romaji: "mae ni,", en: "Before" },
      { id: 8, jp: "他[ほか]に", romaji: "hoka ni", en: "with everything else" },
      { id: 9, jp: "大丈夫[だいじょうぶ]ですか。", romaji: "daijoubu desu ka.", en: "all set" }
    ],
    enOrder: [
      { text: "The Yamanote Line", seg: 0 },
      { text: " ", seg: null },
      { text: "is right past", seg: 4 },
      { text: " ", seg: null },
      { text: "that green", seg: 2 },
      { text: " ", seg: null },
      { text: "sign", seg: 3 },
      { text: " ", seg: null },
      { text: "over there!", seg: 1 },
      { text: " ", seg: null },
      { text: "Before", seg: 7 },
      { text: " ", seg: null },
      { text: "going through", seg: 6 },
      { text: " ", seg: null },
      { text: "the gates,", seg: 5 },
      { text: " ", seg: null },
      { text: "all set", seg: 9 },
      { text: " ", seg: null },
      { text: "with everything else", seg: 8 },
      { text: "?", seg: null }
    ]
  },

  "すぐ左手のピンクの券売機でチャージできますよ。あ、現金はお持ちですか。スマホのモバイルSuicaですか。": {
    segments: [
      { id: 0, jp: "すぐ左手[ひだりて]の", romaji: "Sugu hidarite no", en: "right on your left!" },
      { id: 1, jp: "ピンクの", romaji: "pinku no", en: "the pink" },
      { id: 2, jp: "券売機[けんばいき]で", romaji: "kenbaiki de", en: "at ... ticket machine" },
      { id: 3, jp: "チャージできますよ。", romaji: "chaaji dekimasu yo.", en: "You can top up" },
      { id: 4, jp: "あ、", romaji: "A,", en: "Oh," },
      { id: 5, jp: "現金[げんきん]は", romaji: "genkin wa", en: "cash" },
      { id: 6, jp: "お持[も]ちですか。", romaji: "omochi desu ka.", en: "do you have ... on you," },
      { id: 7, jp: "スマホの", romaji: "Sumaho no", en: "on your phone" },
      { id: 8, jp: "モバイルSuica", romaji: "Mobairu Suica", en: "Mobile Suica" },
      { id: 9, jp: "ですか。", romaji: "desu ka.", en: "or" }
    ],
    enOrder: [
      { text: "You can top up", seg: 3 },
      { text: " ", seg: null },
      { text: "at", seg: 2 },
      { text: " ", seg: null },
      { text: "the pink", seg: 1 },
      { text: " ", seg: null },
      { text: "ticket machine", seg: 2 },
      { text: " ", seg: null },
      { text: "right on your left!", seg: 0 },
      { text: " ", seg: null },
      { text: "Oh,", seg: 4 },
      { text: " ", seg: null },
      { text: "do you have", seg: 6 },
      { text: " ", seg: null },
      { text: "cash", seg: 5 },
      { text: " ", seg: null },
      { text: "on you,", seg: 6 },
      { text: " ", seg: null },
      { text: "or", seg: 9 },
      { text: " ", seg: null },
      { text: "Mobile Suica", seg: 8 },
      { text: " ", seg: null },
      { text: "on your phone", seg: 7 },
      { text: "?", seg: null }
    ]
  },

  "千円札を入れて「チャージ」を押すだけなので簡単ですよ！気をつけていってらっしゃい。": {
    segments: [
      { id: 0, jp: "千円札[せんえんさつ]を", romaji: "Senen-satsu o", en: "a 1,000-yen bill" },
      { id: 1, jp: "入[い]れて", romaji: "irete", en: "insert" },
      { id: 2, jp: "「チャージ」を", romaji: "'Chaaji' o", en: "'Charge'," },
      { id: 3, jp: "押[お]す", romaji: "osu", en: "and tap" },
      { id: 4, jp: "だけなので", romaji: "dake na no de", en: "You just ... so" },
      { id: 5, jp: "簡単[かんたん]ですよ！", romaji: "kantan desu yo!", en: "it's super easy!" },
      { id: 6, jp: "気[き]をつけて", romaji: "Ki o tsukete", en: "safe" },
      { id: 7, jp: "いってらっしゃい。", romaji: "itterasshai.", en: "Have a ... trip." }
    ],
    enOrder: [
      { text: "You just", seg: 4 },
      { text: " ", seg: null },
      { text: "insert", seg: 1 },
      { text: " ", seg: null },
      { text: "a 1,000-yen bill", seg: 0 },
      { text: " ", seg: null },
      { text: "and tap", seg: 3 },
      { text: " ", seg: null },
      { text: "'Charge',", seg: 2 },
      { text: " ", seg: null },
      { text: "so", seg: 4 },
      { text: " ", seg: null },
      { text: "it's super easy!", seg: 5 },
      { text: " ", seg: null },
      { text: "Have a", seg: 7 },
      { text: " ", seg: null },
      { text: "safe", seg: 6 },
      { text: " ", seg: null },
      { text: "trip.", seg: 7 }
    ]
  },

  "おつかれ〜！今週末さ、天気めっちゃいいらしいよ。どこ行く？": {
    segments: [
      { id: 0, jp: "おつかれ〜！", romaji: "Otsukare~!", en: "Hey, good work today!" },
      { id: 1, jp: "今週末[こんしゅうまつ]さ、", romaji: "Konshuumatsu sa,", en: "this weekend." },
      { id: 2, jp: "天気[てんき]", romaji: "tenki", en: "the weather's" },
      { id: 3, jp: "めっちゃいい", romaji: "meccha ii", en: "gonna be awesome" },
      { id: 4, jp: "らしいよ。", romaji: "rashii yo.", en: "Looks like" },
      { id: 5, jp: "どこ", romaji: "Doko", en: "Where" },
      { id: 6, jp: "行[い]く？", romaji: "iku?", en: "should we go" }
    ],
    enOrder: [
      { text: "Hey, good work today!", seg: 0 },
      { text: " ", seg: null },
      { text: "Looks like", seg: 4 },
      { text: " ", seg: null },
      { text: "the weather's", seg: 2 },
      { text: " ", seg: null },
      { text: "gonna be awesome", seg: 3 },
      { text: " ", seg: null },
      { text: "this weekend.", seg: 1 },
      { text: " ", seg: null },
      { text: "Where", seg: 5 },
      { text: " ", seg: null },
      { text: "should we go", seg: 6 },
      { text: "?", seg: null }
    ]
  },

  "おお、めっちゃいいね！ちょうどそのあたり、行ってみたいパン屋さんがあるんだよね。最近パン食べてる？": {
    segments: [
      { id: 0, jp: "おお、めっちゃいいね！", romaji: "Oo, meccha ii ne!", en: "Ooh, I love that!" },
      { id: 1, jp: "ちょうど", romaji: "Choudo", en: "Right" },
      { id: 2, jp: "そのあたり、", romaji: "sono atari,", en: "around there," },
      { id: 3, jp: "行[い]ってみたい", romaji: "itte mitai", en: "I've been wanting to try." },
      { id: 4, jp: "パン屋[や]さんが", romaji: "pan'ya-san ga", en: "a bakery" },
      { id: 5, jp: "あるんだよね。", romaji: "aru n da yo ne.", en: "there's actually" },
      { id: 6, jp: "最近[さいきん]", romaji: "Saikin", en: "lately" },
      { id: 7, jp: "パン", romaji: "pan", en: "much bread" },
      { id: 8, jp: "食[た]べてる？", romaji: "tabeteru?", en: "Have you been eating" }
    ],
    enOrder: [
      { text: "Ooh, I love that!", seg: 0 },
      { text: " ", seg: null },
      { text: "Right", seg: 1 },
      { text: " ", seg: null },
      { text: "around there,", seg: 2 },
      { text: " ", seg: null },
      { text: "there's actually", seg: 5 },
      { text: " ", seg: null },
      { text: "a bakery", seg: 4 },
      { text: " ", seg: null },
      { text: "I've been wanting to try.", seg: 3 },
      { text: " ", seg: null },
      { text: "Have you been eating", seg: 8 },
      { text: " ", seg: null },
      { text: "much bread", seg: 7 },
      { text: " ", seg: null },
      { text: "lately", seg: 6 },
      { text: "?", seg: null }
    ]
  },

  "わあ、人気のお店だから、昼すぎには売り切れちゃうかも！午前中に集まる？": {
    segments: [
      { id: 0, jp: "わあ、", romaji: "Waa,", en: "Whoa," },
      { id: 1, jp: "人気[にんき]の", romaji: "ninki no", en: "it's a popular" },
      { id: 2, jp: "お店[みせ]だから、", romaji: "omise da kara,", en: "spot, so" },
      { id: 3, jp: "昼[ひる]すぎには", romaji: "hirusugi ni wa", en: "past noon!" },
      { id: 4, jp: "売[う]り切[き]れちゃう", romaji: "urikirechau", en: "sell out" },
      { id: 5, jp: "かも！", romaji: "kamo!", en: "they might" },
      { id: 6, jp: "午前中[ごぜんちゅう]に", romaji: "Gozenchuu ni", en: "in the morning" },
      { id: 7, jp: "集[あつ]まる？", romaji: "atsumaru?", en: "Wanna meet up" }
    ],
    enOrder: [
      { text: "Whoa,", seg: 0 },
      { text: " ", seg: null },
      { text: "it's a popular", seg: 1 },
      { text: " ", seg: null },
      { text: "spot, so", seg: 2 },
      { text: " ", seg: null },
      { text: "they might", seg: 5 },
      { text: " ", seg: null },
      { text: "sell out", seg: 4 },
      { text: " ", seg: null },
      { text: "past noon!", seg: 3 },
      { text: " ", seg: null },
      { text: "Wanna meet up", seg: 7 },
      { text: " ", seg: null },
      { text: "in the morning", seg: 6 },
      { text: "?", seg: null }
    ]
  },

  "さんきゅー！じゃあ土曜の朝十時、改札の前ね。また近づいたら連絡するね！": {
    segments: [
      { id: 0, jp: "さんきゅー！", romaji: "Sankyuu!", en: "Thanks!" },
      { id: 1, jp: "じゃあ", romaji: "Jaa", en: "So" },
      { id: 2, jp: "土曜[どよう]の", romaji: "doyou no", en: "Saturday" },
      { id: 3, jp: "朝[あさ]十時[じゅうじ]、", romaji: "asa juu-ji,", en: "at 10 AM" },
      { id: 4, jp: "改札[かいさつ]の", romaji: "kaisatsu no", en: "the ticket gates," },
      { id: 5, jp: "前[まえ]ね。", romaji: "mae ne.", en: "in front of ... right?" },
      { id: 6, jp: "また", romaji: "Mata", en: "again" },
      { id: 7, jp: "近[ちか]づいたら", romaji: "chikazuitara", en: "when it's closer!" },
      { id: 8, jp: "連絡[れんらく]するね！", romaji: "renraku suru ne!", en: "I'll message you" }
    ],
    enOrder: [
      { text: "Thanks!", seg: 0 },
      { text: " ", seg: null },
      { text: "So", seg: 1 },
      { text: " ", seg: null },
      { text: "Saturday", seg: 2 },
      { text: " ", seg: null },
      { text: "at 10 AM", seg: 3 },
      { text: " ", seg: null },
      { text: "in front of", seg: 5 },
      { text: " ", seg: null },
      { text: "the ticket gates,", seg: 4 },
      { text: " ", seg: null },
      { text: "right?", seg: 5 },
      { text: " ", seg: null },
      { text: "I'll message you", seg: 8 },
      { text: " ", seg: null },
      { text: "again", seg: 6 },
      { text: " ", seg: null },
      { text: "when it's closer!", seg: 7 }
    ]
  },

  "いらっしゃいませ！四名様ですね。お飲み物はお決まりですか。": {
    segments: [
      { id: 0, jp: "いらっしゃいませ！", romaji: "Irasshaimase!", en: "Welcome!" },
      { id: 1, jp: "四名様[よんめいさま]ですね。", romaji: "Yonmei-sama desu ne.", en: "Party of four, right?" },
      { id: 2, jp: "お飲[の]み物[もの]は", romaji: "Onomimono wa", en: "your drinks" },
      { id: 3, jp: "お決[き]まりですか。", romaji: "okimari desu ka.", en: "Have you decided on" }
    ],
    enOrder: [
      { text: "Welcome!", seg: 0 },
      { text: " ", seg: null },
      { text: "Party of four, right?", seg: 1 },
      { text: " ", seg: null },
      { text: "Have you decided on", seg: 3 },
      { text: " ", seg: null },
      { text: "your drinks", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "かしこまりました！お通しの後、お料理もご一緒にいかがですか。": {
    segments: [
      { id: 0, jp: "かしこまりました！", romaji: "Kashikomarimashita!", en: "Got it!" },
      { id: 1, jp: "お通[とお]しの後[あと]、", romaji: "Otooshi no ato,", en: "the table appetizer (after it)," },
      { id: 2, jp: "お料理[りょうり]も", romaji: "oryouri mo", en: "some dishes too" },
      { id: 3, jp: "ご一緒[いっしょ]に", romaji: "goissho ni", en: "Along with" },
      { id: 4, jp: "いかがですか。", romaji: "ikaga desu ka.", en: "would you like to order" }
    ],
    enOrder: [
      { text: "Got it!", seg: 0 },
      { text: " ", seg: null },
      { text: "Along with", seg: 3 },
      { text: " ", seg: null },
      { text: "the table appetizer,", seg: 1 },
      { text: " ", seg: null },
      { text: "would you like to order", seg: 4 },
      { text: " ", seg: null },
      { text: "some dishes too", seg: 2 },
      { text: "?", seg: null }
    ]
  },

  "おすすめは炙りサーモンですよ！あ、グラスが空きそうですね。追加のお飲み物はいかがですか。": {
    segments: [
      { id: 0, jp: "おすすめは", romaji: "Osusume wa", en: "Our top recommendation" },
      { id: 1, jp: "炙[あぶ]りサーモンですよ！", romaji: "aburi saamon desu yo!", en: "is seared salmon!" },
      { id: 2, jp: "あ、", romaji: "A,", en: "Oh," },
      { id: 3, jp: "グラスが", romaji: "gurasu ga", en: "your glasses" },
      { id: 4, jp: "空[あ]きそうですね。", romaji: "akisou desu ne.", en: "looks like ... are getting empty." },
      { id: 5, jp: "追加[ついか]の", romaji: "Tsuika no", en: "another round of" },
      { id: 6, jp: "お飲[の]み物[もの]は", romaji: "onomimono wa", en: "drinks" },
      { id: 7, jp: "いかがですか。", romaji: "ikaga desu ka.", en: "Would you like" }
    ],
    enOrder: [
      { text: "Our top recommendation", seg: 0 },
      { text: " ", seg: null },
      { text: "is seared salmon!", seg: 1 },
      { text: " ", seg: null },
      { text: "Oh,", seg: 2 },
      { text: " ", seg: null },
      { text: "looks like", seg: 4 },
      { text: " ", seg: null },
      { text: "your glasses", seg: 3 },
      { text: " ", seg: null },
      { text: "are getting empty.", seg: 4 },
      { text: " ", seg: null },
      { text: "Would you like", seg: 7 },
      { text: " ", seg: null },
      { text: "another round of", seg: 5 },
      { text: " ", seg: null },
      { text: "drinks", seg: 6 },
      { text: "?", seg: null }
    ]
  },

  "お料理は以上でよろしいでしょうか。他にご注文はありますか。": {
    segments: [
      { id: 0, jp: "お料理[りょうり]は", romaji: "Oryouri wa", en: "for food" },
      { id: 1, jp: "以上[いじょう]で", romaji: "ijou de", en: "everything" },
      { id: 2, jp: "よろしいでしょうか。", romaji: "yoroshii deshou ka.", en: "Will that be" },
      { id: 3, jp: "他[ほか]に", romaji: "Hoka ni", en: "anything else" },
      { id: 4, jp: "ご注文[ちゅうもん]は", romaji: "gochuumon wa", en: "to order" },
      { id: 5, jp: "ありますか。", romaji: "arimasu ka.", en: "Would you like" }
    ],
    enOrder: [
      { text: "Will that be", seg: 2 },
      { text: " ", seg: null },
      { text: "everything", seg: 1 },
      { text: " ", seg: null },
      { text: "for food", seg: 0 },
      { text: "?", seg: null },
      { text: " ", seg: null },
      { text: "Would you like", seg: 5 },
      { text: " ", seg: null },
      { text: "to order", seg: 4 },
      { text: " ", seg: null },
      { text: "anything else", seg: 3 },
      { text: "?", seg: null }
    ]
  },

  "すみません、今お時間いいですか？新しいスマホプランのご案内をしているんですが…": {
    segments: [
      { id: 0, jp: "すみません、", romaji: "Sumimasen,", en: "Excuse me," },
      { id: 1, jp: "今[いま]", romaji: "ima", en: "right now" },
      { id: 2, jp: "お時間[じかん]", romaji: "ojikan", en: "a minute" },
      { id: 3, jp: "いいですか？", romaji: "ii desu ka?", en: "do you have" },
      { id: 4, jp: "新[あたら]しい", romaji: "Atarashii", en: "a new" },
      { id: 5, jp: "スマホプランの", romaji: "sumaho puran no", en: "about ... smartphone plan" },
      { id: 6, jp: "ご案内[あんない]を", romaji: "goannai o", en: "info" },
      { id: 7, jp: "しているんですが…", romaji: "shite iru n desu ga...", en: "We're sharing ..." }
    ],
    enOrder: [
      { text: "Excuse me,", seg: 0 },
      { text: " ", seg: null },
      { text: "do you have", seg: 3 },
      { text: " ", seg: null },
      { text: "a minute", seg: 2 },
      { text: " ", seg: null },
      { text: "right now", seg: 1 },
      { text: "?", seg: null },
      { text: " ", seg: null },
      { text: "We're sharing", seg: 7 },
      { text: " ", seg: null },
      { text: "info", seg: 6 },
      { text: " ", seg: null },
      { text: "about", seg: 5 },
      { text: " ", seg: null },
      { text: "a new", seg: 4 },
      { text: " ", seg: null },
      { text: "smartphone plan", seg: 5 },
      { text: "...", seg: 7 }
    ]
  },

  "あ、お急ぎのところすみません！パンフレットだけでも、もしよかったらお持ちになりませんか。": {
    segments: [
      { id: 0, jp: "あ、", romaji: "A,", en: "Oh," },
      { id: 1, jp: "お急[いそ]ぎのところ", romaji: "oisogi no tokoro", en: "when you're in a hurry!" },
      { id: 2, jp: "すみません！", romaji: "sumimasen!", en: "sorry to bother you" },
      { id: 3, jp: "パンフレットだけでも、", romaji: "Panfuretto dake demo,", en: "just a brochure" },
      { id: 4, jp: "もしよかったら", romaji: "moshi yokattara", en: "If you'd like," },
      { id: 5, jp: "お持[も]ちになりませんか。", romaji: "omochi ni narimasen ka.", en: "would you care to take" }
    ],
    enOrder: [
      { text: "Oh,", seg: 0 },
      { text: " ", seg: null },
      { text: "sorry to bother you", seg: 2 },
      { text: " ", seg: null },
      { text: "when you're in a hurry!", seg: 1 },
      { text: " ", seg: null },
      { text: "If you'd like,", seg: 4 },
      { text: " ", seg: null },
      { text: "would you care to take", seg: 5 },
      { text: " ", seg: null },
      { text: "just a brochure", seg: 3 },
      { text: "?", seg: null }
    ]
  },

  "承知しました！お気になさらず。あ、駅の工事で東口が混み合っているので、西口を使うといいみたいですよ。": {
    segments: [
      { id: 0, jp: "承知[しょうち]しました！", romaji: "Shouchi shimashita!", en: "Understood!" },
      { id: 1, jp: "お気[き]になさらず。", romaji: "Oki ni nasarazu.", en: "Please don't worry at all." },
      { id: 2, jp: "あ、", romaji: "A,", en: "Oh," },
      { id: 3, jp: "駅[えき]の工事[こうじ]で", romaji: "eki no kouji de", en: "from station construction," },
      { id: 4, jp: "東口[ひがしぐち]が", romaji: "higashiguchi ga", en: "the East Exit" },
      { id: 5, jp: "混[こ]み合[あ]っているので、", romaji: "komiatte iru no de,", en: "is crowded ... so" },
      { id: 6, jp: "西口[にしぐち]を", romaji: "nishiguchi o", en: "the West Exit" },
      { id: 7, jp: "使[つか]うと", romaji: "tsukau to", en: "using" },
      { id: 8, jp: "いい", romaji: "ii", en: "a good idea." },
      { id: 9, jp: "みたいですよ。", romaji: "mitai desu yo.", en: "seems like" }
    ],
    enOrder: [
      { text: "Understood!", seg: 0 },
      { text: " ", seg: null },
      { text: "Please don't worry at all.", seg: 1 },
      { text: " ", seg: null },
      { text: "Oh,", seg: 2 },
      { text: " ", seg: null },
      { text: "the East Exit", seg: 4 },
      { text: " ", seg: null },
      { text: "is crowded", seg: 5 },
      { text: " ", seg: null },
      { text: "from station construction,", seg: 3 },
      { text: " ", seg: null },
      { text: "so", seg: 5 },
      { text: " ", seg: null },
      { text: "using", seg: 7 },
      { text: " ", seg: null },
      { text: "the West Exit", seg: 6 },
      { text: " ", seg: null },
      { text: "seems like", seg: 9 },
      { text: " ", seg: null },
      { text: "a good idea.", seg: 8 }
    ]
  },

  "いえいえ、お役に立ててよかったです！それでは、今日もよい一日を。お気をつけて！": {
    segments: [
      { id: 0, jp: "いえいえ、", romaji: "Ieie,", en: "Not at all," },
      { id: 1, jp: "お役[やく]に立[た]てて", romaji: "oyaku ni tatete", en: "I could help!" },
      { id: 2, jp: "よかったです！", romaji: "yokatta desu!", en: "glad" },
      { id: 3, jp: "それでは、", romaji: "Sore de wa,", en: "Well then," },
      { id: 4, jp: "今日[きょう]も", romaji: "kyou mo", en: "today." },
      { id: 5, jp: "よい一日[いちにち]を。", romaji: "yoi ichinichi o.", en: "have a great day" },
      { id: 6, jp: "お気[き]をつけて！", romaji: "Oki o tsukete!", en: "Take care!" }
    ],
    enOrder: [
      { text: "Not at all,", seg: 0 },
      { text: " ", seg: null },
      { text: "glad", seg: 2 },
      { text: " ", seg: null },
      { text: "I could help!", seg: 1 },
      { text: " ", seg: null },
      { text: "Well then,", seg: 3 },
      { text: " ", seg: null },
      { text: "have a great day", seg: 5 },
      { text: " ", seg: null },
      { text: "today.", seg: 4 },
      { text: " ", seg: null },
      { text: "Take care!", seg: 6 }
    ]
  }
};
