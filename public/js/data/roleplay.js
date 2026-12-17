// KotoPad — Interactive Roleplay Scenarios & Particle Drills
// 100% original multi-turn scenarios (Lessons 1, 2, 3, 4, 5, 6, 8, 11) and 38 particle drills (Lessons 1–23).

export const ROLEPLAY_SCENARIOS = [
  {
    id: "rp-01",
    lesson: 1,
    title: "Language Exchange First Greeting",
    level: "N5 Starter",
    persona: "Aoi Sato, Kyoto University Junior",
    setting: "A Saturday morning language-exchange meetup table at Cafe Kamo.",
    turns: [
      {
        botJp: "おはようございます！私[わたし]は佐藤[さとう]あおいです。お名前[なまえ]は何[なん]ですか。",
        botRomaji: "Ohayou gozaimasu! Watashi wa Satou Aoi desu. Onamae wa nan desu ka.",
        botEn: "Good morning! I am Aoi Sato. What is your name?",
        expectedKeywords: ["desu", "です", "moushi", "もうし", "申", "watashi", "わたし", "私", "namae", "なまえ", "名前"],
        grammarTip: "Introduce yourself politely with [Your Name] + です (or more formally, と申します).",
        quickReplies: [
          {
            jp: "おはようございます。私はアレックスです。",
            romaji: "Ohayou gozaimasu. Watashi wa Arekkusu desu.",
            en: "Good morning. I am Alex."
          },
          {
            jp: "はじめまして。メイと申します。よろしくお願いします。",
            romaji: "Hajimemashite. Mei to moushimasu. Yoroshiku onegaishimasu.",
            en: "Nice to meet you. My name is Mei. Pleased to meet you."
          },
          {
            jp: "私の名前はサムです。どうぞよろしくお願いします。",
            romaji: "Watashi no namae wa Samu desu. Douzo yoroshiku onegaishimasu.",
            en: "My name is Sam. Nice to meet you."
          }
        ],
        feedbackGood: "Warm and natural self-introduction! Using です or と申します sets a polite tone right away.",
        feedbackCoach: "Try answering with '[Your Name] + です' (for example: 私はアレックスです) to introduce yourself clearly."
      },
      {
        botJp: "よろしくお願[ねが]いします！ご専門[せんもん]やお仕事[しごと]は何[なん]ですか。",
        botRomaji: "Yoroshiku onegaishimasu! Gosenmon ya oshigoto wa nan desu ka.",
        botEn: "Nice to meet you! What is your major or occupation?",
        expectedKeywords: ["desu", "です", "senmon", "せんもん", "専門", "nihongo", "にほんご", "日本語", "shigoto", "しごと", "仕事", "daigaku", "だいがく", "大学", "kaisha", "かいしゃ", "会社", "konpyuutaa", "コンピュータ", "enjinia", "エンジニア", "gakusei", "がくせい", "学生"],
        grammarTip: "Answer 'What is your major/job?' with [Topic] は [Noun] です (e.g., 専門は日本語です).",
        quickReplies: [
          {
            jp: "専門は日本語です。大学の三年生です。",
            romaji: "Senmon wa nihongo desu. Daigaku no sannensei desu.",
            en: "My major is Japanese. I am a third-year university student."
          },
          {
            jp: "コンピュータの学生です。デザインも勉強しています。",
            romaji: "Konpyuutaa no gakusei desu. Dezain mo benkyou shite imasu.",
            en: "I am a computer science student. I study design too."
          },
          {
            jp: "会社員です。エンジニアの仕事をしています。",
            romaji: "Kaishain desu. Enjinia no shigoto o shite imasu.",
            en: "I am a company employee. I work as an engineer."
          }
        ],
        feedbackGood: "Clear answer! Linking nouns with の (like 日本語の学生) sounds smooth and natural.",
        feedbackCoach: "Use '[Major/Job] + です'—for instance, 専門は日本語です or 会社員です."
      },
      {
        botJp: "そうなんですね、すごい！出身[しゅっしん]はどちらですか。",
        botRomaji: "Sou nan desu ne, sugoi! Shusshin wa dochira desu ka.",
        botEn: "Oh really, that's great! Where is your hometown / where are you from?",
        expectedKeywords: ["shusshin", "しゅっしん", "出身", "kara", "から", "desu", "です", "amerika", "アメリカ", "kanada", "カナダ", "igirisu", "イギリス", "oosutoraria", "オーストラリア", "nyuuyooku", "ニューヨーク", "torondo", "トロント", "rondon", "ロンドン"],
        grammarTip: "Say where you are from using [Place] + 出身です or [Place] + から来ました.",
        quickReplies: [
          {
            jp: "アメリカのシアトル出身です。",
            romaji: "Amerika no Shiatoru shusshin desu.",
            en: "I am from Seattle in the US."
          },
          {
            jp: "カナダのトロントから来ました。",
            romaji: "Kanada no Toronto kara kimashita.",
            en: "I came from Toronto, Canada."
          },
          {
            jp: "出身はオーストラリアのメルボルンです。",
            romaji: "Shusshin wa Oosutoraria no Meruborun desu.",
            en: "My hometown is Melbourne, Australia."
          }
        ],
        feedbackGood: "Spot on! Placing the country before の + city (アメリカのシアトル) is natural Japanese phrasing.",
        feedbackCoach: "Try answering with '[Country/City] + 出身です' or '[Place] + から来ました'."
      },
      {
        botJp: "いいところですね！あ、時計[とけい]を見[み]てください。次[つぎ]の日本語[にほんご]クラスは何時[なんじ]からですか。",
        botRomaji: "Ii tokoro desu ne! A, tokei o mite kudasai. Tsugi no nihongo kurasu wa nanji kara desu ka.",
        botEn: "What a nice place! Oh, look at the clock. What time does your next Japanese class start?",
        expectedKeywords: ["ji", "じ", "時", "kara", "から", "desu", "です", "han", "はん", "半", "gogo", "ごご", "午後", "gozen", "ごぜん", "午前"],
        grammarTip: "State starting times with [Hour]時(半)からです.",
        quickReplies: [
          {
            jp: "十時半からです。まだ時間があります。",
            romaji: "Juujihan kara desu. Mada jikan ga arimasu.",
            en: "It starts at 10:30. There is still time."
          },
          {
            jp: "午後一時からです。ゆっくり話せます。",
            romaji: "Gogo ichiji kara desu. Yukkuri hanasemasu.",
            en: "It is from 1:00 PM. We can chat calmly."
          },
          {
            jp: "十一時からです。あと三十分ですね。",
            romaji: "Juuichiji kara desu. Ato sanjuppun desu ne.",
            en: "It starts at 11:00. Thirty minutes left!"
          }
        ],
        feedbackGood: "Great job telling time with 時 and から! You handled the whole first meetup smoothly.",
        feedbackCoach: "Include a time expression with 時 (ji) and から (from), such as 十時半からです."
      }
    ]
  },

  {
    id: "rp-02",
    lesson: 2,
    title: "Stationery Shopping in Kyoto",
    level: "N5 Starter",
    persona: "Clerk Haruto at Teramachi Bunguya",
    setting: "A cozy stationery boutique lined with fountain pens, handmade notebooks, and washi paper.",
    turns: [
      {
        botJp: "いらっしゃいませ！今日[きょう]は何[なに]かお探[さが]しですか。",
        botRomaji: "Irasshaimase! Kyou wa nanika osagashi desu ka.",
        botEn: "Welcome! Are you looking for anything in particular today?",
        expectedKeywords: ["kore", "これ", "sore", "それ", "are", "あれ", "ikura", "いくら", "nan", "なん", "何", "nooto", "ノート", "pen", "ペン", "kudasai", "ください", "onegaishimasu", "おねがい", "お願"],
        grammarTip: "Point out items using これ (this by me), それ (that by you), or あれ (that over there).",
        quickReplies: [
          {
            jp: "すみません、それは日本語で何ですか。",
            romaji: "Sumimasen, sore wa nihongo de nan desu ka.",
            en: "Excuse me, what is that (by you) in Japanese?"
          },
          {
            jp: "この青いノートはいくらですか。",
            romaji: "Kono aoi nooto wa ikura desu ka.",
            en: "How much is this blue notebook?"
          },
          {
            jp: "日本のペンを探しています。それはいくらですか。",
            romaji: "Nihon no pen o sagashite imasu. Sore wa ikura desu ka.",
            en: "I am looking for Japanese pens. How much is that one?"
          }
        ],
        feedbackGood: "Nice use of demonstratives and question words!",
        feedbackCoach: "Try using これ / それ / あれ with 何ですか or いくらですか to ask about an item."
      },
      {
        botJp: "これは京都[きょうと]の和紙[わし]ノートですよ。一冊[いっさつ]五百円[ごひゃくえん]です。ペンはどれが見[み]たいですか。",
        botRomaji: "Kore wa Kyouto no washi nooto desu yo. Issatsu gohyaku-en desu. Pen wa dore ga mitai desu ka.",
        botEn: "This is a Kyoto washi-paper notebook. It is 500 yen per notebook. Which pen would you like to see?",
        expectedKeywords: ["kono", "この", "sono", "その", "ano", "あの", "dore", "どれ", "kore", "これ", "sore", "それ", "are", "あれ", "pen", "ペン", "ikura", "いくら"],
        grammarTip: "When modifying a noun directly, switch from これ/それ/あれ to この/その/あの + [Noun].",
        quickReplies: [
          {
            jp: "あの緑のペンはいくらですか。",
            romaji: "Ano midori no pen wa ikura desu ka.",
            en: "How much is that green pen over there?"
          },
          {
            jp: "その黒いペンも見せてください。",
            romaji: "Sono kuroi pen mo misete kudasai.",
            en: "Please show me that black pen too."
          },
          {
            jp: "一番右のペンはどこのペンですか。",
            romaji: "Ichiban migi no pen wa doko no pen desu ka.",
            en: "Where is the rightmost pen made?"
          }
        ],
        feedbackGood: "Accurate distinction between これ and この + Noun! That sounds super natural in a shop.",
        feedbackCoach: "Point out a specific pen with この / その / あの + ペン, or ask its price with いくらですか."
      },
      {
        botJp: "あの緑[みどり]のペンは日本製[にほんせい]で、八百円[はっぴゃくえん]です。黒[くろ]いペンは千円[せんえん]ですよ。どちらにしますか。",
        botRomaji: "Ano midori no pen wa Nihonsei de, happyaku-en desu. Kuroi pen wa sen-en desu yo. Dochira ni shimasu ka.",
        botEn: "That green pen is made in Japan and costs 800 yen. The black pen is 1,000 yen. Which one will you choose?",
        expectedKeywords: ["kore", "これ", "sore", "それ", "ano", "あの", "midori", "みどり", "緑", "kuro", "くろ", "黒", "nooto", "ノート", "pen", "ペン", "shimasu", "します", "kudasai", "ください", "onegaishimasu", "おねがい", "お願"],
        grammarTip: "Decide on a shop item smoothly with [Item] + にします ('I'll go with...') or [Item] + をください.",
        quickReplies: [
          {
            jp: "緑のペンと和紙ノートをお願いします。",
            romaji: "Midori no pen to washi nooto o onegaishimasu.",
            en: "The green pen and the washi notebook, please."
          },
          {
            jp: "黒いペンにします。これもください。",
            romaji: "Kuroi pen ni shimasu. Kore mo kudasai.",
            en: "I will take the black pen. Please give me this too."
          },
          {
            jp: "じゃあ、八百円の緑のペンにします。",
            romaji: "Jaa, happyaku-en no midori no pen ni shimasu.",
            en: "Then I will choose the 800-yen green pen."
          }
        ],
        feedbackGood: "Great choice! Using にします or をお願いします is exactly how native speakers order or select goods.",
        feedbackCoach: "Tell the clerk which item you want using '[Item] にします' or '[Item] をください'."
      },
      {
        botJp: "かしこまりました！お会計[かいけい]は全部[ぜんぶ]で千三百円[せんさんびゃくえん]です。お支払[しはら]いはカードですか、現金[げんきん]ですか。",
        botRomaji: "Kashikomarimashita! Okaikei wa zenbu de sensanbyaku-en desu. Oshiharai wa kaado desu ka, genkin desu ka.",
        botEn: "Certainly! Your total comes to 1,300 yen. Will you pay by card or cash?",
        expectedKeywords: ["kaado", "カード", "genkin", "げんきん", "現金", "onegaishimasu", "おねがい", "お願", "douzo", "どうぞ", "arigatou", "ありがとう", "desu", "です"],
        grammarTip: "Use [Payment Method] + でお願いします ('By card / In cash, please').",
        quickReplies: [
          {
            jp: "カードでお願いします。",
            romaji: "Kaado de onegaishimasu.",
            en: "By card, please."
          },
          {
            jp: "現金でお願いします。どうぞ。",
            romaji: "Genkin de onegaishimasu. Douzo.",
            en: "In cash, please. Here you go."
          },
          {
            jp: "クレジットカードです。ありがとうございます。",
            romaji: "Kurejitto kaado desu. Arigatou gozaimasu.",
            en: "Credit card. Thank you very much."
          }
        ],
        feedbackGood: "Smooth checkout! You handled prices, demonstratives, and payment politely.",
        feedbackCoach: "Reply with your payment method, e.g., カードでお願いします or 現金です."
      }
    ]
  },

  {
    id: "rp-03",
    lesson: 3,
    title: "Planning Saturday Coffee & Study",
    level: "N5 Starter",
    persona: "Classmate Ren Takahashi",
    setting: "Chatting in the university hallway right after Friday afternoon lecture.",
    turns: [
      {
        botJp: "おつかれさま！今週[こんしゅう]の土曜日[どようび]、どこかへ行[い]きますか。",
        botRomaji: "Otsukaresama! Konshuu no doyoubi, dokoka e ikimasu ka.",
        botEn: "Good work today! Are you going anywhere this Saturday?",
        expectedKeywords: ["ikimasu", "いきます", "行きます", "ikimasen", "いきません", "行きません", "shimasu", "します", "yasumi", "やすみ", "休み", "toshokan", "としょかん", "図書館", "ie", "いえ", "家", "kafe", "カフェ", "machi", "まち", "町", "hon'ya", "ほんや", "本屋", "kaimasu", "かいます", "買います", "itte", "いって", "行って"],
        grammarTip: "Use [Place] + へ行く ('go to...') or [Place] + で [Action] ('do X at Place').",
        quickReplies: [
          {
            jp: "午前に図書館へ行きます。",
            romaji: "Gozen ni toshokan e ikimasu.",
            en: "I am going to the library in the morning."
          },
          {
            jp: "いいえ、どこへも行きません。家で勉強します。",
            romaji: "Iie, doko e mo ikimasen. Ie de benkyou shimasu.",
            en: "No, I am not going anywhere. I will study at home."
          },
          {
            jp: "町の本屋へ行って、本を買います。",
            romaji: "Machi no hon'ya e itte, hon o kaimasu.",
            en: "I will go to the town bookstore and buy books."
          }
        ],
        feedbackGood: "Nice! Remember へ/に marks destination while で marks where an action takes place.",
        feedbackCoach: "Try answering with '[Place] + へ行きます' or 'どこへも行きません' (not going anywhere)."
      },
      {
        botJp: "よかったら、土曜日[どようび]の朝[あさ]、一緒[いっしょ]に駅前[えきまえ]のカフェで勉強[べんきょう]しませんか。",
        botRomaji: "Yokattara, doyoubi no asa, issho ni ekimae no kafe de benkyou shimasen ka.",
        botEn: "If you like, won't you study together at the cafe in front of the station on Saturday morning?",
        expectedKeywords: ["ii", "いい", "ikimashou", "いきましょう", "行きましょう", "zehi", "ぜひ", "hai", "はい", "ee", "ええ", "chotto", "ちょっと", "gogo", "ごご", "午後", "nanji", "なんじ", "何時"],
        grammarTip: "Accept an invitation warmly with いいですね！行きましょう！ or decline softly with ちょっと…",
        quickReplies: [
          {
            jp: "いいですね！ぜひ行きましょう。",
            romaji: "Ii desu ne! Zehi ikimashou.",
            en: "Sounds great! Let's definitely go."
          },
          {
            jp: "はい、土曜日の朝ですね。何時に会いますか。",
            romaji: "Hai, doyoubi no asa desu ne. Nanji ni aimasu ka.",
            en: "Yes, Saturday morning! What time shall we meet?"
          },
          {
            jp: "朝はちょっと…午後ならいいですよ。",
            romaji: "Asa wa chotto... gogo nara ii desu yo.",
            en: "Morning is a bit tough... afternoon works for me!"
          }
        ],
        feedbackGood: "Natural response! Japanese invites often use 〜ませんか, and accepting with 〜ましょう feels warm.",
        feedbackCoach: "Accept with いいですね / 行きましょう, or politely suggest another time like 午後ならいいですよ."
      },
      {
        botJp: "じゃあ、十時[じゅうじ]に駅[えき]の前[まえ]で会[あ]いましょう。あそこでよく朝[あさ]ごはんを食[た]べますか。何[なに]を飲[の]みますか。",
        botRomaji: "Jaa, juuji ni eki no mae de aimashou. Asoko de yoku asagohan o tabemasu ka. Nani o nomimasu ka.",
        botEn: "Then let's meet at 10:00 in front of the station. Do you eat breakfast there often? What do you drink?",
        expectedKeywords: ["nomimasu", "のみます", "飲みます", "tabemasu", "たべます", "食べます", "koohii", "コーヒー", "ocha", "おちゃ", "お茶", "koucha", "こうちゃ", "紅茶", "pan", "パン", "yoku", "よく", "tokidoki", "ときどき", "時々"],
        grammarTip: "Put frequency adverbs like よく (often), 時々 (sometimes), or あまり〜ません (not often) before the verb.",
        quickReplies: [
          {
            jp: "はい、よくホットコーヒーを飲みます。",
            romaji: "Hai, yoku hotto koohii o nomimasu.",
            en: "Yes, I often drink hot coffee."
          },
          {
            jp: "朝ごはんは食べませんが、紅茶をよく飲みます。",
            romaji: "Asagohan wa tabemasen ga, koucha o yoku nomimasu.",
            en: "I don't eat breakfast, but I often drink black tea."
          },
          {
            jp: "時々トーストと抹茶ラテを頼みます。",
            romaji: "Tokidoki toosuto to matcha rate o tanomimasu.",
            en: "Sometimes I order toast and a matcha latte."
          }
        ],
        feedbackGood: "Great sentence structure! You placed the frequency adverb and を object particle cleanly.",
        feedbackCoach: "Mention what you drink or eat using '[Item] を飲みます / 食べます' with a word like よく or 時々."
      },
      {
        botJp: "いいですね！それじゃ、土曜日[どようび]の十時[じゅうじ]に。日曜日[にちようび]も学校[がっこう]に来[き]ますか。",
        botRomaji: "Ii desu ne! Sore jaa, doyoubi no juuji ni. Nichiyoubi mo gakkou ni kimasu ka.",
        botEn: "Sounds great! See you Saturday at 10:00 then. Do you come to school on Sundays too?",
        expectedKeywords: ["kimasu", "きます", "来ます", "kimasen", "きません", "来ません", "ikimasen", "いきません", "行きません", "yasumi", "やすみ", "休み", "ie", "いえ", "家", "mata", "また", "doyoubi", "どようび", "土曜"],
        grammarTip: "Use frequency/negatives like ぜんぜん〜ません ('not at all') or あまり〜ません ('not very often').",
        quickReplies: [
          {
            jp: "いいえ、日曜日は全然来ません。家で休みます。",
            romaji: "Iie, nichiyoubi wa zenzen kimasen. Ie de yasumimasu.",
            en: "No, I never come on Sundays. I rest at home."
          },
          {
            jp: "あまり来ません。じゃあ、また土曜日に！",
            romaji: "Amari kimasen. Jaa, mata doyoubi ni!",
            en: "I don't come very often. See you on Saturday!"
          },
          {
            jp: "時々図書館へ来ます。では、土曜日に会いましょう。",
            romaji: "Tokidoki toshokan e kimasu. Dewa, doyoubi ni aimashou.",
            en: "Sometimes I come to the library. See you Saturday!"
          }
        ],
        feedbackGood: "Awesome! Remember that 全然 and あまり always pair with a negative verb.",
        feedbackCoach: "Reply with 来ます or 来ません (e.g., いいえ、日曜日はあまり来ません) to wrap up the plan."
      }
    ]
  },

  {
    id: "rp-04",
    lesson: 4,
    title: "Lost Umbrella at the Station Desk",
    level: "N5 Core",
    persona: "Attendant Mika at Kita Station Info Desk",
    setting: "A bright train station lost-and-found desk where commuters check locations and missing items.",
    turns: [
      {
        botJp: "こんにちは！駅[えき]の案内所[あんないじょ]です。今日[きょう]はどうしましたか。",
        botRomaji: "Konnichiwa! Eki no annaijo desu. Kyou wa dou shimashita ka.",
        botEn: "Hello! This is the station information desk. How can I help you today?",
        expectedKeywords: ["kasa", "かさ", "傘", "wasure", "わすれ", "忘れ", "nakushi", "なくし", "otosh", "おとし", "落とし", "arimasu", "あります", "hon'ya", "ほんや", "本屋", "doko", "どこ"],
        grammarTip: "Describe what happened in the past using verb 〜ました (忘れました 'I forgot', 落としました 'I dropped').",
        quickReplies: [
          {
            jp: "昨日、電車の中に傘を忘れました。",
            romaji: "Kinou, densha no naka ni kasa o wasuremashita.",
            en: "Yesterday I left my umbrella inside the train."
          },
          {
            jp: "駅の近くで財布を落としました。",
            romaji: "Eki no chikaku de saifu o otoshimashita.",
            en: "I dropped my wallet near the station."
          },
          {
            jp: "すみません、この駅の中に本屋がありますか。",
            romaji: "Sumimasen, kono eki no naka ni hon'ya ga arimasu ka.",
            en: "Excuse me, is there a bookstore inside this station?"
          }
        ],
        feedbackGood: "Clear explanation! Using location words like の中 + に/で pinpoints the spot right away.",
        feedbackCoach: "Tell Mika what you lost using past tense 〜ました (e.g., 電車に傘を忘れました)."
      },
      {
        botJp: "そうですか。昨日[きのう]は何時[なんじ]ごろ電車[でんしゃ]に乗[の]りましたか。誰[だれ]か一緒[いっしょ]にいましたか。",
        botRomaji: "Sou desu ka. Kinou wa nanji goro densha ni norimashita ka. Dareka issho ni imashita ka.",
        botEn: "I see. Around what time did you ride the train yesterday? Was anyone with you?",
        expectedKeywords: ["ji", "じ", "時", "goro", "ごろ", "hitori", "ひとり", "一人", "tomodachi", "ともだち", "友達", "imashita", "いました", "imasen", "いません", "norimashita", "のりました", "乗りました"],
        grammarTip: "Use います (past: いました) for people/animals and あります (past: ありました) for non-living things.",
        quickReplies: [
          {
            jp: "午後三時ごろ乗りました。一人でした。",
            romaji: "Gogo sanji goro norimashita. Hitori deshita.",
            en: "I rode it around 3:00 PM. I was alone."
          },
          {
            jp: "夕方五時ごろ、友達が一緒にいました。",
            romaji: "Yuugata goji goro, tomodachi ga issho ni imashita.",
            en: "Around 5:00 PM in the evening, my friend was with me."
          },
          {
            jp: "夜八時ごろ電車に乗りました。誰ともいませんでした。",
            romaji: "Yoru hachiji goro densha ni norimashita. Dare to mo imasen deshita.",
            en: "I got on around 8:00 PM. Nobody was with me."
          }
        ],
        feedbackGood: "Great distinction using いました for people and ごろ for approximate times!",
        feedbackCoach: "Mention the time you rode with ごろ and whether anyone was there (いました / 一人でした)."
      },
      {
        botJp: "ちょっと確認[かくにん]しますね…あ、棚[たな]の上[うえ]に青[あお]い傘[かさ]がありますよ。その隣[となり]の黒[くろ]い傘[かさ]ですか。",
        botRomaji: "Chotto kakunin shimasu ne... A, tana no ue ni aoi kasa ga arimasu yo. Sono tonari no kuroi kasa desu ka.",
        botEn: "Let me check... Oh, there is a blue umbrella on top of the shelf. Is yours the black umbrella next to it?",
        expectedKeywords: ["aoi", "あおい", "青い", "kuroi", "くろい", "黒い", "ue", "うえ", "上", "tonari", "となり", "隣", "migi", "みぎ", "右", "hidari", "ひだり", "左", "hai", "はい", "iie", "いいえ", "desu", "です"],
        grammarTip: "Combine [Reference Noun] + の + [Position: 上/下/中/隣/左/右] + に to describe exact locations.",
        quickReplies: [
          {
            jp: "いいえ、棚の上の青い傘です。",
            romaji: "Iie, tana no ue no aoi kasa desu.",
            en: "No, it is the blue umbrella on top of the shelf."
          },
          {
            jp: "はい、青い傘の隣にある黒い傘です。",
            romaji: "Hai, aoi kasa no tonari ni aru kuroi kasa desu.",
            en: "Yes, it is the black umbrella next to the blue one."
          },
          {
            jp: "あ、右の箱の中にある傘だと思います。",
            romaji: "A, migi no hako no naka ni aru kasa da to omoimasu.",
            en: "Oh, I think it is the umbrella inside the box on the right."
          }
        ],
        feedbackGood: "Excellent use of position words like 上, 隣, and 中!",
        feedbackCoach: "Confirm which item is yours using a color or position word (青い傘 / 隣の黒い傘)."
      },
      {
        botJp: "はい、どうぞ！あと、お探[さが]しの本屋[ほんや]さんは改札[かいさつ]の外[そと]、カフェの左[ひだり]にありますよ。",
        botRomaji: "Hai, douzo! Ato, osagashi no hon'ya-san wa kaisatsu no soto, kafe no hidari ni arimasu yo.",
        botEn: "Here you go! Also, the bookstore you were looking for is outside the ticket gate, to the left of the cafe.",
        expectedKeywords: ["arigatou", "ありがとう", "wakarimashita", "わかりました", "分かりました", "tasukari", "たすかり", "助かり", "hidari", "ひだり", "左", "doumo", "どうも", "shitsurei", "しつれい", "失礼"],
        grammarTip: "Confirm directions politely with 分かりました ('I understood') and thank the staff with ありがとうございます / 助かりました.",
        quickReplies: [
          {
            jp: "どうもありがとうございます！とても助かりました。",
            romaji: "Doumo arigatou gozaimasu! Totemo tasukarimashita.",
            en: "Thank you very much! That was a huge help."
          },
          {
            jp: "分かりました。カフェの左ですね。ありがとうございます。",
            romaji: "Wakarimashita. Kafe no hidari desu ne. Arigatou gozaimasu.",
            en: "Got it. To the left of the cafe. Thank you."
          },
          {
            jp: "本当にありがとうございました。失礼します。",
            romaji: "Hontou ni arigatou gozaimashita. Shitsurei shimasu.",
            en: "Thank you very much indeed. Excuse me."
          }
        ],
        feedbackGood: "Polite and accurate! Remember ありがとうございました (past) after someone finishes helping you.",
        feedbackCoach: "Thank Mika with ありがとうございました and confirm you understood with 分かりました."
      }
    ]
  },

  {
    id: "rp-05",
    lesson: 5,
    title: "Ryokan Check-In & Dinner Chat",
    level: "N5 Core",
    persona: "Innkeeper Fumiko at Takase Ryokan",
    setting: "Stepping into a peaceful wooden Japanese inn overlooking a mossy courtyard garden.",
    turns: [
      {
        botJp: "ようこそ、高瀬[たかせ]旅館[りょかん]へ！今日[きょう]はここまで遠[とお]くて大変[たいへん]でしたか。",
        botRomaji: "Youkoso, Takase Ryokan e! Kyou wa koko made tookute taihen deshita ka.",
        botEn: "Welcome to Takase Ryokan! Was the trip here long and tiring today?",
        expectedKeywords: ["deshita", "でした", "kunakatta", "くなかった", "hayakute", "はやくて", "速くて", "atsukatta", "あつかった", "暑かった", "tanoshikatta", "たのしかった", "楽しかった", "shizuka", "しずか", "静か", "raku", "らく", "楽", "suteki", "すてき", "素敵"],
        grammarTip: "Past tense of i-adjectives drops い and adds かった (楽しい → 楽しかった); na-adjectives add でした (楽 → 楽でした).",
        quickReplies: [
          {
            jp: "いいえ、電車が速くて楽でした。",
            romaji: "Iie, densha ga hayakute raku deshita.",
            en: "No, the train was fast and comfortable."
          },
          {
            jp: "少し暑かったですが、景色がきれいで楽しかったです。",
            romaji: "Sukoshi atsukatta desu ga, keshiki ga kirei de tanoshikatta desu.",
            en: "It was a little hot, but the scenery was pretty and fun."
          },
          {
            jp: "いいえ、大変じゃなかったです。とても静かな町ですね。",
            romaji: "Iie, taihen ja nakatta desu. Totemo shizuka na machi desu ne.",
            en: "No, it wasn't hard at all. What a quiet town."
          }
        ],
        feedbackGood: "Great adjective conjugations! Connecting adjectives with 〜くて / 〜で makes your description flow.",
        feedbackCoach: "Respond using past adjective forms like 楽しかったです, 楽でした, or 大変じゃなかったです."
      },
      {
        botJp: "それはよかったです。お部屋[へや]は二階[にかい]です。あまり広[ひろ]くないですが、静[しず]かですよ。いかがですか。",
        botRomaji: "Sore wa yokatta desu. Oheya wa nikai desu. Amari hirokunai desu ga, shizuka desu yo. Ikaga desu ka.",
        botEn: "I'm glad to hear that. Your room is on the second floor. It isn't very spacious, but it's quiet. How do you find it?",
        expectedKeywords: ["kirei", "きれい", "shizuka", "しずか", "静か", "akarui", "あかるい", "明るい", "ii", "いい", "suteki", "すてき", "素敵", "hiroi", "ひろい", "広い", "keshiki", "けしき", "景色", "desu", "です"],
        grammarTip: "Don't forget な before a noun for na-adjectives (きれいな部屋, 静かな部屋), while i-adjectives attach directly (明るい部屋).",
        quickReplies: [
          {
            jp: "わあ、明るくてきれいな部屋ですね！",
            romaji: "Waa, akarukute kirei na heya desu ne!",
            en: "Wow, what a bright and clean room!"
          },
          {
            jp: "窓からの景色がとてもきれいです。静かでいいですね。",
            romaji: "Mado kara no keshiki ga totemo kirei desu. Shizuka de ii desu ne.",
            en: "The view from the window is really pretty. It's quiet and lovely."
          },
          {
            jp: "とても素敵な旅館ですね。落ち着きます。",
            romaji: "Totemo suteki na ryokan desu ne. Ochitsukimasu.",
            en: "It is a wonderful inn. Very relaxing."
          }
        ],
        feedbackGood: "Natural compliment! Notice how きれい looks like an i-adjective but actually takes な before nouns.",
        feedbackCoach: "Share your impression of the room using adjectives like きれい, 静か, 明るい, or 素敵."
      },
      {
        botJp: "お気[き]に召[め]してうれしいです。今晩[こんばん]の夕食[ゆうしょく]ですが、好[す]きな日本料理[にほんりょうり]は何[なん]ですか。",
        botRomaji: "Okini meshite ureshii desu. Konban no yuushoku desu ga, suki na nihon ryouri wa nan desu ka.",
        botEn: "I am glad you like it. Regarding tonight's dinner, what Japanese dishes do you like?",
        expectedKeywords: ["suki", "すき", "好き", "daisuki", "だいすき", "大好き", "sushi", "すし", "寿司", "sashimi", "さしみ", "刺身", "tenpura", "てんぷら", "天ぷら", "sakana", "さかな", "魚", "raamen", "ラーメン", "misoshiru", "みそしる", "味噌汁", "wagashi", "わがし", "和菓子"],
        grammarTip: "Mark the thing you like or dislike with が before 好き / 嫌い / 大好き (e.g., 天ぷらが好きです).",
        quickReplies: [
          {
            jp: "お刺身と天ぷらが大好きです。",
            romaji: "Osashimi to tenpura ga daisuki desu.",
            en: "I love sashimi and tempura."
          },
          {
            jp: "温かいお味噌汁と焼き魚が好きです。",
            romaji: "Atatakai omisoshiru to yakizakana ga suki desu.",
            en: "I like warm miso soup and grilled fish."
          },
          {
            jp: "お寿司も好きですが、甘い和菓子も大好きです。",
            romaji: "Osushi mo suki desu ga, amai wagashi mo daisuki desu.",
            en: "I like sushi, and I also love sweet Japanese confections."
          }
        ],
        feedbackGood: "Delicious answer! Marking your favorite dish with が + 好きです is spot on.",
        feedbackCoach: "Answer using '[Dish] + が好きです' or '[Dish] + が大好きです'."
      },
      {
        botJp: "承知[しょうち]いたしました！明日[あした]は晴[は]れて暖[あたた]かい日[ひ]になりそうですよ。よい旅[たび]になりますように。",
        botRomaji: "Shouchi itashimashita! Ashita wa harete atatakai hi ni narisou desu yo. Yoi tabi ni narimasu you ni.",
        botEn: "Understood! Tomorrow looks like it will be a sunny, warm day. Have a wonderful trip.",
        expectedKeywords: ["arigatou", "ありがとう", "tanoshimi", "たのしみ", "楽しみ", "ii", "いい", "sanpo", "さんぽ", "散歩", "mitai", "みたい", "見たい", "ikitai", "いきたい", "行きたい", "ureshii", "うれしい"],
        grammarTip: "Wrap up warmly by sharing what you look forward to using 楽しみです or 〜たいです.",
        quickReplies: [
          {
            jp: "ありがとうございます！明日の朝ごはんも楽しみです。",
            romaji: "Arigatou gozaimasu! Ashita no asagohan mo tanoshimi desu.",
            en: "Thank you! I am looking forward to tomorrow's breakfast too."
          },
          {
            jp: "はい、明日はきれいな庭や公園を散歩したいです。",
            romaji: "Hai, ashita wa kirei na niwa ya kouen o sanpo shitai desu.",
            en: "Yes, tomorrow I want to stroll around the pretty gardens and parks."
          },
          {
            jp: "ありがとうございます。今夜はゆっくり休みます。",
            romaji: "Arigatou gozaimasu. Kon'ya wa yukkuri yasumimasu.",
            en: "Thank you. I will rest comfortably tonight."
          }
        ],
        feedbackGood: "Wonderful! You navigated adjectives, likes, and polite inn conversation with ease.",
        feedbackCoach: "Thank Fumiko with ありがとうございます and share a quick plan or say 楽しみです ('I'm looking forward to it')."
      }
    ]
  },

  {
    id: "rp-06",
    lesson: 6,
    title: "Uji Matcha Tea Workshop",
    level: "N5 Core",
    persona: "Instructor Takumi at Cha-an Studio",
    setting: "A hands-on traditional tea-whisking workshop inside a tatami room in Uji, Kyoto.",
    turns: [
      {
        botJp: "こんにちは！茶[ちゃ]庵[あん]へようこそ。まず、玄関[げんかん]で靴[くつ]を脱[ぬ]いで、畳[たたみ]の上[うえ]に座[すわ]ってください。",
        botRomaji: "Konnichiwa! Cha-an e youkoso. Mazu, genkan de kutsu o nuide, tatami no ue ni suwatte kudasai.",
        botEn: "Hello! Welcome to Cha-an. First, please take off your shoes at the entrance and sit on the tatami mat.",
        expectedKeywords: ["hai", "はい", "wakarimashita", "わかりました", "分かりました", "shitsurei", "しつれい", "失礼", "nimotsu", "にもつ", "荷物", "iidesu", "いいです", "oite", "おいて", "置いて", "koko", "ここ"],
        grammarTip: "Use 〜てもいいですか to politely ask for permission ('May I...?').",
        quickReplies: [
          {
            jp: "はい、分かりました。荷物はここに置いてもいいですか。",
            romaji: "Hai, wakarimashita. Nimotsu wa koko ni oite mo ii desu ka.",
            en: "Yes, understood. May I put my bag here?"
          },
          {
            jp: "はい、失礼します。ここに座ってもいいですか。",
            romaji: "Hai, shitsurei shimasu. Koko ni suwatte mo ii desu ka.",
            en: "Yes, excuse me. May I sit here?"
          },
          {
            jp: "分かりました。靴を脱いでから上がりますね。",
            romaji: "Wakarimashita. Kutsu o nuide kara agarimasu ne.",
            en: "Understood. I will step up after taking off my shoes."
          }
        ],
        feedbackGood: "Polite and accurate! Asking 〜てもいいですか is super useful in workshops and museums.",
        feedbackCoach: "Acknowledge the instruction with 分かりました or ask permission with 〜てもいいですか."
      },
      {
        botJp: "はい、そこにお願[ねが]いします。大切[たいせつ]な茶道具[ちゃどうぐ]がありますから、勝手[かって]に触[さわ]ってはいけませんよ。何[なに]か質問[しつもん]はありますか。",
        botRomaji: "Hai, soko ni onegaishimasu. Taisetsu na chadougu ga arimasu kara, katte ni sawatte wa ikemasen yo. Nanika shitsumon wa arimasu ka.",
        botEn: "Yes, right there please. Because there are delicate tea utensils, you must not touch them without asking. Do you have any questions?",
        expectedKeywords: ["shashin", "しゃしん", "写真", "totte", "とって", "撮って", "iidesu", "いいです", "bideo", "ビデオ", "ikemasen", "いけません", "wakarimashita", "わかりました", "分かりました", "ki", "き", "気"],
        grammarTip: "Notice how から connects a reason ('because there are delicate utensils') and 〜てはいけません states a strict rule.",
        quickReplies: [
          {
            jp: "すみません、写真を撮ってもいいですか。",
            romaji: "Sumimasen, shashin o totte mo ii desu ka.",
            en: "Excuse me, may I take photos?"
          },
          {
            jp: "ビデオを撮ってはいけませんか。",
            romaji: "Bideo o totte wa ikemasen ka.",
            en: "Are we not allowed to take videos?"
          },
          {
            jp: "はい、分かりました。気をつけます。",
            romaji: "Hai, wakarimashita. Ki o tsukemasu.",
            en: "Yes, understood. I will be careful."
          }
        ],
        feedbackGood: "Great job using te-form permission and checking the workshop rules!",
        feedbackCoach: "Ask if photos are okay using 写真を撮ってもいいですか, or confirm you understood with 分かりました."
      },
      {
        botJp: "写真[しゃしん]はどうぞ！では、茶碗[ちゃわん]にお湯[ゆ]を入[い]れてから、茶筅[ちゃせん]で早[はや]く混[ま]ぜてみてください。いかがですか。",
        botRomaji: "Shashin wa douzo! Dewa, chawan ni oyu o irete kara, chasen de hayaku mazete mite kudasai. Ikaga desu ka.",
        botEn: "Go ahead with photos! Now, after pouring hot water into the bowl, please try whisking quickly with the bamboo whisk. How is it going?",
        expectedKeywords: ["muzukashii", "むずかしい", "難しい", "tanoshii", "たのしい", "楽しい", "tetsuda", "てつだ", "手伝", "oshie", "おしえ", "教え", "mitemasu", "みます", "tekubi", "てくび", "手首", "yukkuri", "ゆっくり", "kudasai", "ください"],
        grammarTip: "Use 〜てから to show sequence ('after doing X, do Y') and 〜てください to ask for tips.",
        quickReplies: [
          {
            jp: "少し難しそうですが、もう一度教えてください。",
            romaji: "Sukoshi muzukashisou desu ga, mou ichido oshiete kudasai.",
            en: "It looks a little tricky, could you show me once more?"
          },
          {
            jp: "とても楽しいです！もっと速く混ぜたほうがいいですか。",
            romaji: "Totemo tanoshii desu! Motto hayaku mazeta hou ga ii desu ka.",
            en: "It is so fun! Should I whisk even faster?"
          },
          {
            jp: "ちょっと難しいです。手伝っていただけますか。",
            romaji: "Chotto muzukashii desu. Tetsudatte itadakemasu ka.",
            en: "It is a little hard. Could you please help me?"
          }
        ],
        feedbackGood: "Natural request! Using 教えてください or asking a follow-up keeps the workshop moving smoothly.",
        feedbackCoach: "Share how it feels or ask Takumi to demonstrate/help using 〜てください."
      },
      {
        botJp: "手首[てくび]を軽[かる]く動[うご]かすと上手[じょうず]にできますよ！さあ、抹茶[まっちゃ]が苦[にが]いですから、先[さき]にお菓子[かし]を食[た]べてくださいね。",
        botRomaji: "Tekubi o karuku ugokasu to jouzu ni dekimasu yo! Saa, matcha ga nigai desu kara, saki ni okashi o tabete kudasai ne.",
        botEn: "If you move your wrist lightly, you can do it well! Now, since matcha is bitter, please eat the sweet first.",
        expectedKeywords: ["arigatou", "ありがとう", "itadaki", "いただき", "いただきます", "oishii", "おいしい", "amaku", "あまく", "甘く", "matcha", "まっちゃ", "抹茶", "okashi", "おかし", "お菓子", "hai", "はい"],
        grammarTip: "Always say いただきます before eating or drinking tea and sweets!",
        quickReplies: [
          {
            jp: "ありがとうございます。では、お菓子をいただきます！",
            romaji: "Arigatou gozaimasu. Dewa, okashi o itadakimasu!",
            en: "Thank you very much. Then I will eat the sweet!"
          },
          {
            jp: "わあ、甘くておいしいです。抹茶もいただきます。",
            romaji: "Waa, amakute oishii desu. Matcha mo itadakimasu.",
            en: "Wow, it is sweet and delicious. I will have the matcha too."
          },
          {
            jp: "ご親切にありがとうございます。とても良い経験になりました。",
            romaji: "Goshinsetsu ni arigatou gozaimasu. Totemo yoi keiken ni narimashita.",
            en: "Thank you for your kindness. It was a wonderful experience."
          }
        ],
        feedbackGood: "Spot on! Saying いただきます and praising the sweet completes a memorable Uji tea session.",
        feedbackCoach: "Thank Takumi and say いただきます before enjoying the sweet and matcha."
      }
    ]
  },

  {
    id: "rp-07",
    lesson: 8,
    title: "Casual Lunch with Coworker Yuki",
    level: "N4 Bridge",
    persona: "Coworker Yuki Morita",
    setting: "Sharing lunch at a lively neighborhood teishoku diner using casual plain-form Japanese.",
    turns: [
      {
        botJp: "おつかれ！今日[きょう]のお昼[ひる]、何[なに]を食[た]べる？ここの唐揚[からあ]げ定食[ていしょく]、すごくおいしいと思[おも]うよ。",
        botRomaji: "Otsukare! Kyou no ohiru, nani o taberu? Koko no karaage teishoku, sugoku oishii to omou yo.",
        botEn: "Good work this morning! What are you having for lunch today? I think the fried chicken set here is super good.",
        expectedKeywords: ["omou", "おもう", "思う", "omoimasu", "おもいます", "思います", "taberu", "たべる", "食べる", "suru", "する", "nisuru", "にする", "iine", "いいね", "oishisou", "おいしそう", "karaage", "からあげ", "唐揚げ", "sakana", "さかな", "魚"],
        grammarTip: "In casual talk with peers, drop です/ます and use plain forms (食べる, 思う) plus friendly particles like よ or ね.",
        quickReplies: [
          {
            jp: "いいね！僕も唐揚げ定食にするよ。",
            romaji: "Ii ne! Boku mo karaage teishoku ni suru yo.",
            en: "Sounds good! I'll get the fried chicken set too."
          },
          {
            jp: "私は焼き魚定食を食べようと思う。",
            romaji: "Watashi wa yakizakana teishoku o tabeyou to omou.",
            en: "I think I'll eat the grilled fish set."
          },
          {
            jp: "ここ、初めて来たけどすごくおいしそうだね！",
            romaji: "Koko, hajimete kita kedo sugoku oishisou da ne!",
            en: "It's my first time coming here, and it looks really delicious!"
          }
        ],
        feedbackGood: "Natural casual tone! Dropping です and ending with 〜と思う or 〜にする fits a friend lunch perfectly.",
        feedbackCoach: "Try answering in plain form, like 僕も唐揚げにする or 〜を食べようと思う."
      },
      {
        botJp: "わかる！ところで、週末[しゅうまつ]はいつも何[なに]をしているの？私[わたし]は最近[さいきん]、カメラで街[まち]の風景[ふうけい]を撮[と]るのが好[す]きなんだ。",
        botRomaji: "Wakaru! Tokoro de, shuumatsu wa itsumo nani o shite iru no? Watashi wa saikin, kamera de machi no fuukei o toru no ga suki nan da.",
        botEn: "Totally! By the way, what do you usually do on weekends? Lately I love taking photos of street scenes with my camera.",
        expectedKeywords: ["no ga suki", "のがすき", "のが好き", "suki", "すき", "好き", "ryouri", "りょうり", "料理", "eiga", "えいが", "映画", "ongaku", "おんがく", "音楽", "hon", "ほん", "本", "undou", "うんどう", "運動", "hashiru", "はしる", "走る", "tsukuru", "つくる", "作る"],
        grammarTip: "Nominalize a plain verb with の to talk about hobbies: [Plain Verb] + のが好き(だ).",
        quickReplies: [
          {
            jp: "休みの日は料理を作るのが好きだよ。",
            romaji: "Yasumi no hi wa ryouri o tsukuru no ga suki da yo.",
            en: "On days off I like cooking."
          },
          {
            jp: "私は映画を見たり音楽を聴いたりするのが好き。",
            romaji: "Watashi wa eiga o mitari ongaku o kiitari suru no ga suki.",
            en: "I like watching movies and listening to music."
          },
          {
            jp: "朝早く公園を走るのが好きなんだ。",
            romaji: "Asa hayaku kouen o hashiru no ga suki nan da.",
            en: "I enjoy jogging in the park early in the morning."
          }
        ],
        feedbackGood: "Awesome! Plain verb + のが好き is the key building block for talking about hobbies.",
        feedbackCoach: "Share a hobby using '[Plain Verb] + のが好き' (for example, 映画を見るのが好き)."
      },
      {
        botJp: "へえ、いいね！そういえば、部長[ぶちょう]が「来週[らいしゅう]の資料[しりょう]は忘[わす]れないで提出[ていしゅつ]してください」と言[い]っていたよ。もう進[すす]んだ？",
        botRomaji: "Hee, ii ne! Sou ieba, buchou ga 'raishuu no shiryou wa wasurenaide teishutsu shite kudasai' to itte ita yo. Mou susunda?",
        botEn: "Oh nice! By the way, the manager said, 'Please don't forget to submit next week's materials.' Have you made progress yet?",
        expectedKeywords: ["un", "うん", "mada", "まだ", "dekita", "できた", "omou", "おもう", "思う", "tsukuru", "つくる", "作る", "arigatou", "ありがとう", "wasure", "わすれ", "忘れ", "kyou", "きょう", "今日", "ganbaru", "がんばる", "頑張る"],
        grammarTip: "Use 〜と言っていた to report what someone else said, and 〜ないで to say 'without doing' (忘れないで).",
        quickReplies: [
          {
            jp: "うん、半分くらいできたと思うよ。",
            romaji: "Un, hanbun kurai dekita to omou yo.",
            en: "Yeah, I think I finished about half of it."
          },
          {
            jp: "まだなんだ！今日中に必ず作るね。",
            romaji: "Mada nan da! Kyoujuu ni kanarazu tsukuru ne.",
            en: "Not yet! I will definitely make it today."
          },
          {
            jp: "教えてくれてありがとう。忘れないで出すよ。",
            romaji: "Oshiete kurete arigatou. Wasurenaide dasu yo.",
            en: "Thanks for telling me. I won't forget to submit it."
          }
        ],
        feedbackGood: "Natural peer reply! Combining plain past (できた) with と思う sounds genuinely conversational.",
        feedbackCoach: "Let Yuki know where things stand using plain forms like できたと思う or まだだよ."
      },
      {
        botJp: "お、偉[えら]いね！そろそろ一時[いちじ]だから、仕事[しごと]に戻[もど]ろうか。",
        botRomaji: "O, erai ne! Sorosoro ichiji da kara, shigoto ni modorou ka.",
        botEn: "Oh, impressive! It's almost one o'clock, so shall we head back to work?",
        expectedKeywords: ["un", "うん", "sou", "そう", "modorou", "もどろう", "戻ろう", "ganbarou", "がんばろう", "頑張ろう", "gochisousama", "ごちそうさま", "oishikatta", "おいしかった", "ikou", "いこう", "行こう"],
        grammarTip: "Agree with a casual volitional proposal using 〜よう / 〜おう (行こう, 戻ろう, 頑張ろう) and finish meals with ごちそうさま！",
        quickReplies: [
          {
            jp: "うん、午後も頑張ろう！",
            romaji: "Un, gogo mo ganbarou!",
            en: "Yeah, let's do our best this afternoon too!"
          },
          {
            jp: "そうだね、遅れないうちに戻ろう。",
            romaji: "Sou da ne, okurenai uchi ni modorou.",
            en: "Right, let's head back before we're late."
          },
          {
            jp: "ごちそうさま！おいしかったね。行こう！",
            romaji: "Gochisousama! Oishikatta ne. Ikou!",
            en: "Thanks for the meal! That was tasty. Let's go!"
          }
        ],
        feedbackGood: "Spot-on casual conversation! You switched effortlessly to plain speech and natural endings.",
        feedbackCoach: "Reply casually with うん、戻ろう or 午後も頑張ろう!"
      }
    ]
  },

  {
    id: "rp-08",
    lesson: 11,
    title: "Planning a Golden Week Trip",
    level: "N4 Bridge",
    persona: "Travel Planner Mei at Tabi-Navi",
    setting: "Discussing travel dreams, past experiences, and activities at a travel agency desk.",
    turns: [
      {
        botJp: "こんにちは！次[つぎ]の連休[れんきゅう]に、どこか旅行[りょこう]へ行[い]きたいですか。",
        botRomaji: "Konnichiwa! Tsugi no renkyuu ni, dokoka ryokou e ikitai desu ka.",
        botEn: "Hello! Would you like to travel somewhere during the upcoming long holiday?",
        expectedKeywords: ["ikitai", "いきたい", "行きたい", "itai", "いたい", "mitai", "みたい", "onsen", "おんせん", "温泉", "hokkaidou", "ほっかいどう", "北海道", "okinawa", "おきなわ", "沖縄", "kyuushuu", "きゅうしゅう", "九州", "hai", "はい", "ryokou", "りょこう", "旅行"],
        grammarTip: "Express personal wishes for actions by attaching 〜たいです to the verb ます-stem (行きたいです).",
        quickReplies: [
          {
            jp: "はい、北海道や沖縄へ行ってみたいです。",
            romaji: "Hai, Hokkaidou ya Okinawa e itte mitai desu.",
            en: "Yes, I would like to try going to places like Hokkaido or Okinawa."
          },
          {
            jp: "静かな温泉に入って、のんびりしたいです。",
            romaji: "Shizuka na onsen ni haitte, nonbiri shitai desu.",
            en: "I want to soak in a quiet hot spring and relax."
          },
          {
            jp: "まだ迷っていますが、九州へ旅行したいです。",
            romaji: "Mada mayotte imasu ga, Kyuushuu e ryokou shitai desu.",
            en: "I'm still deciding, but I want to travel to Kyushu."
          }
        ],
        feedbackGood: "Great use of 〜たいです (and や for non-exhaustive examples)!",
        feedbackCoach: "Share where you want to go using [Destination] + へ行きたいです or 〜てみたいです."
      },
      {
        botJp: "いいですね！今[いま]までに日本[にほん]の温泉[おんせん]に入[はい]ったことがありますか。",
        botRomaji: "Ii desu ne! Ima made ni Nihon no onsen ni haitta koto ga arimasu ka.",
        botEn: "Sounds wonderful! Have you ever been to a Japanese hot spring before?",
        expectedKeywords: ["koto ga arimasu", "ことがあります", "koto ga arimasen", "ことがありません", "haitta", "はいった", "入った", "itta", "いった", "行った", "ichido", "いちど", "一度", "mada", "まだ", "hai", "はい", "iie", "いいえ"],
        grammarTip: "Express past life experiences with [Past Plain Verb] + ことがあります (or ことがありません for 'never').",
        quickReplies: [
          {
            jp: "はい、去年箱根の温泉に入ったことがあります。",
            romaji: "Hai, kyonen Hakone no onsen ni haitta koto ga arimasu.",
            en: "Yes, I went to a hot spring in Hakone last year."
          },
          {
            jp: "いいえ、まだ一度も入ったことがありません。",
            romaji: "Iie, mada ichido mo haitta koto ga arimasen.",
            en: "No, I have never been in one yet."
          },
          {
            jp: "はい、友だちと一回だけ行ったことがあります。",
            romaji: "Hai, tomodachi to ikkai dake itta koto ga arimasu.",
            en: "Yes, I have been once with friends."
          }
        ],
        feedbackGood: "Spot on! Remember to always put the verb before ことがあります in the plain PAST form (入った).",
        feedbackCoach: "Reply using 〜たことがあります (have done) or 〜たことがありません (have never done)."
      },
      {
        botJp: "そうなんですね。現地[げんち]ではどんなことをしたいですか。ゆっくり計画[けいかく]を立[た]てましょう。",
        botRomaji: "Sou nan desu ne. Genchi de wa donna koto o shitai desu ka. Yukkuri keikaku o tatemashou.",
        botEn: "I see! What kinds of things do you want to do once you're there? Let's plan it out nicely.",
        expectedKeywords: ["tari", "たり", "shitai", "したい", "tabetari", "たべたり", "食べたり", "mitari", "みたり", "見たり", "tottari", "とったり", "撮ったり", "kattari", "かったり", "買ったり", "sanpo", "さんぽ", "散歩", "kaisen", "かいせん", "海鮮"],
        grammarTip: "List representative activities smoothly with 〜たり〜たりする (食べたり見たりしたいです).",
        quickReplies: [
          {
            jp: "おいしい海鮮を食べたり、お寺を見たりしたいです。",
            romaji: "Oishii kaisen o tabetari, otera o mitari shitai desu.",
            en: "I want to do things like eat delicious seafood and visit temples."
          },
          {
            jp: "きれいな写真を撮ったり、お土産を買ったりしたいです。",
            romaji: "Kirei na shashin o tottari, omiyage o kattari shitai desu.",
            en: "I want to take pretty photos, buy souvenirs, and things like that."
          },
          {
            jp: "美術館に行ったり、公園を散歩したりしたいです。",
            romaji: "Bijutsukan ni ittari, kouen o sanpo shitari shitai desu.",
            en: "I want to go to art museums and stroll around parks."
          }
        ],
        feedbackGood: "Excellent! Don't forget that 〜たり〜たり ALWAYS finishes with a form of する (like したいです).",
        feedbackCoach: "Try listing two activities using 〜たり〜たりしたいです."
      },
      {
        botJp: "すてきなプランになりそうですね！お土産[みやげ]にはお茶[ちゃ]やお菓子[かし]などが人気[にんき]ですよ。他[ほか]に質問[しつもん]はありますか。",
        botRomaji: "Suteki na puran ni narisou desu ne! Omiyage ni wa ocha ya okashi nado ga ninki desu yo. Hoka ni shitsumon wa arimasu ka.",
        botEn: "That sounds like it will be a wonderful itinerary! Things like green tea and sweets are popular souvenirs. Do you have any other questions?",
        expectedKeywords: ["daijoubu", "だいじょうぶ", "大丈夫", "panfuretto", "パンフレット", "arigatou", "ありがとう", "densha", "でんしゃ", "電車", "basu", "バス", "benri", "べんり", "便利", "soudan", "そうだん", "相談", "iie", "いいえ", "morae", "もらえ", "kudasai", "ください"],
        grammarTip: "Use や〜など to mention example items casually, and wrap up politely with ありがとうございます / 相談してみます.",
        quickReplies: [
          {
            jp: "いいえ、大丈夫です。パンフレットをもらえますか。",
            romaji: "Iie, daijoubu desu. Panfuretto o moraemasu ka.",
            en: "No, I am all set. Could I get a brochure?"
          },
          {
            jp: "現地では電車とバス、どちらが便利ですか。",
            romaji: "Genchi de wa densha to basu, dochira ga benri desu ka.",
            en: "There, which is more convenient, trains or buses?"
          },
          {
            jp: "ありがとうございます。家族と相談してみます。",
            romaji: "Arigatou gozaimasu. Kazoku to soudan shite mimasu.",
            en: "Thank you. I will discuss it with my family."
          }
        ],
        feedbackGood: "Awesome wrap-up! You combined desires, experiences, and activity lists seamlessly.",
        feedbackCoach: "Either ask a follow-up question or thank Mei and mention checking a brochure / asking family."
      }
    ]
  }
];

export const PARTICLE_DRILLS = [
  {
    id: "p01",
    lesson: 1,
    sentenceBefore: "私[わたし]",
    sentenceAfter: "大学生[だいがくせい]です。",
    romaji: "Watashi ___ daigakusei desu.",
    en: "I am a university student.",
    options: ["は", "を", "に", "で"],
    answer: "は",
    explanation: "は marks the topic of the sentence ('As for me, I am a university student')."
  },
  {
    id: "p02",
    lesson: 1,
    sentenceBefore: "私[わたし]は東京[とうきょう]大学[だいがく]",
    sentenceAfter: "学生[がくせい]です。",
    romaji: "Watashi wa Toukyou Daigaku ___ gakusei desu.",
    en: "I am a student at the University of Tokyo.",
    options: ["の", "を", "で", "へ"],
    answer: "の",
    explanation: "の connects two nouns to show affiliation or belonging."
  },
  {
    id: "p03",
    lesson: 2,
    sentenceBefore: "田中[たなか]さんは日本人[にほんじん]です。佐藤[さとう]さん",
    sentenceAfter: "日本人[にほんじん]です。",
    romaji: "Tanaka-san wa Nihonjin desu. Satou-san ___ Nihonjin desu.",
    en: "Tanaka-san is Japanese. Sato-san is also Japanese.",
    options: ["も", "を", "に", "から"],
    answer: "も",
    explanation: "も replaces は when adding 'also / too' to a shared statement."
  },
  {
    id: "p04",
    lesson: 2,
    sentenceBefore: "この黒[くろ]い傘[かさ]は誰[だれ]",
    sentenceAfter: "ですか。",
    romaji: "Kono kuroi kasa wa dare ___ desu ka.",
    en: "Whose black umbrella is this?",
    options: ["の", "が", "を", "へ"],
    answer: "の",
    explanation: "誰の stands in for 'whose (umbrella),' using の as a possessive pronoun."
  },
  {
    id: "p05",
    lesson: 3,
    sentenceBefore: "毎朝[まいあさ]カフェでコーヒー",
    sentenceAfter: "飲[の]みます。",
    romaji: "Maiasa kafe de koohii ___ nomimasu.",
    en: "Every morning I drink coffee at a cafe.",
    options: ["を", "が", "に", "へ"],
    answer: "を",
    explanation: "を marks the direct object of an action verb like 飲みます."
  },
  {
    id: "p06",
    lesson: 3,
    sentenceBefore: "週末[しゅうまつ]は友達[ともだち]と図書館[としょかん]",
    sentenceAfter: "行[い]きます。",
    romaji: "Shuumatsu wa tomodachi to toshokan ___ ikimasu.",
    en: "On the weekend I will go to the library with my friend.",
    options: ["へ", "を", "が", "で"],
    answer: "へ",
    explanation: "へ (pronounced 'e') indicates direction toward a destination with movement verbs like 行きます."
  },
  {
    id: "p07",
    lesson: 3,
    sentenceBefore: "毎日[まいにち]図書館[としょかん]",
    sentenceAfter: "日本語[にほんご]を勉強[べんきょう]します。",
    romaji: "Mainichi toshokan ___ nihongo o benkyou shimasu.",
    en: "Every day I study Japanese at the library.",
    options: ["で", "に", "へ", "を"],
    answer: "で",
    explanation: "で marks the place where an action takes place (studying at the library)."
  },
  {
    id: "p08",
    lesson: 3,
    sentenceBefore: "いつも朝[あさ]七時[しちじ]",
    sentenceAfter: "起[お]きます。",
    romaji: "Itsumo asa shichiji ___ okimasu.",
    en: "I always wake up at seven in the morning.",
    options: ["に", "で", "を", "へ"],
    answer: "に",
    explanation: "に attaches to specific clock times, days of the week, and calendar dates."
  },
  {
    id: "p09",
    lesson: 4,
    sentenceBefore: "机[つくえ]の上[うえ]",
    sentenceAfter: "新[あたら]しいノートがあります。",
    romaji: "Tsukue no ue ___ atarashii nooto ga arimasu.",
    en: "There is a new notebook on top of the desk.",
    options: ["に", "で", "を", "へ"],
    answer: "に",
    explanation: "With existence verbs ある and いる, に marks the location where something exists."
  },
  {
    id: "p10",
    lesson: 4,
    sentenceBefore: "昨日[きのう]は姉[あね]",
    sentenceAfter: "映画館[えいがかん]へ行[い]きました。",
    romaji: "Kinou wa ane ___ eigakan e ikimashita.",
    en: "Yesterday I went to the movie theater with my older sister.",
    options: ["と", "に", "を", "で"],
    answer: "と",
    explanation: "と marks the person with whom you perform an activity ('together with')."
  },
  {
    id: "p11",
    lesson: 5,
    sentenceBefore: "私[わたし]は夏[なつ]より秋[あき]",
    sentenceAfter: "好[す]きです。",
    romaji: "Watashi wa natsu yori aki ___ suki desu.",
    en: "I like autumn more than summer.",
    options: ["が", "を", "に", "で"],
    answer: "が",
    explanation: "Adjectives of preference or skill (好き, 嫌い, 上手, 下手) take が for the liked item."
  },
  {
    id: "p12",
    lesson: 6,
    sentenceBefore: "明日[あした]は大切[たいせつ]な試験[しけん]があります",
    sentenceAfter: "、早[はや]く寝[ね]ます。",
    romaji: "Ashita wa taisetsu na shiken ga arimasu ___, hayaku nemasu.",
    en: "Because there is an important exam tomorrow, I will go to sleep early.",
    options: ["から", "まで", "より", "でも"],
    answer: "から",
    explanation: "から follows a clause to state a cause or reason ('because...')."
  },
  {
    id: "p13",
    lesson: 7,
    sentenceBefore: "毎日[まいにち]地下鉄[ちかてつ]",
    sentenceAfter: "会社[かいしゃ]へ通[かよ]っています。",
    romaji: "Mainichi chikatetsu ___ kaisha e kayotte imasu.",
    en: "Every day I commute to the office by subway.",
    options: ["で", "に", "を", "と"],
    answer: "で",
    explanation: "で indicates the means of transportation or tool used to do an action."
  },
  {
    id: "p14",
    lesson: 7,
    sentenceBefore: "あの犬[いぬ]は耳[みみ]",
    sentenceAfter: "とても長[なが]いです。",
    romaji: "Ano inu wa mimi ___ totemo nagai desu.",
    en: "That dog has very long ears.",
    options: ["が", "を", "に", "で"],
    answer: "が",
    explanation: "In the [Topic] は [Attribute] が [Adjective] pattern, が marks the specific feature being described."
  },
  {
    id: "p15",
    lesson: 8,
    sentenceBefore: "私[わたし]は絵[え]を描[か]くの",
    sentenceAfter: "大好[だいす]きです。",
    romaji: "Watashi wa e o kaku no ___ daisuki desu.",
    en: "I love drawing pictures.",
    options: ["が", "を", "に", "で"],
    answer: "が",
    explanation: "When a verb phrase is nominalized with の, mark it with が before 好き / 大好き."
  },
  {
    id: "p16",
    lesson: 9,
    sentenceBefore: "日本語[にほんご]の授業[じゅぎょう]は午前[ごぜん]九時[くじ]",
    sentenceAfter: "始[はじ]まります。",
    romaji: "Nihongo no jugyou wa gozen kuji ___ hajimarimasu.",
    en: "The Japanese class starts from 9:00 AM.",
    options: ["から", "まで", "を", "で"],
    answer: "から",
    explanation: "から marks the starting point of a time period or distance ('from...')."
  },
  {
    id: "p17",
    lesson: 10,
    sentenceBefore: "新幹線[しんかんせん]は高速[こうそく]バス",
    sentenceAfter: "ずっと速[はや]いです。",
    romaji: "Shinkansen wa kousoku basu ___ zutto hayai desu.",
    en: "The Shinkansen is much faster than an express bus.",
    options: ["より", "から", "まで", "だけ"],
    answer: "より",
    explanation: "より marks the standard of comparison ('than...')."
  },
  {
    id: "p18",
    lesson: 10,
    sentenceBefore: "日本[にほん]の料理[りょうり]の中[なか]",
    sentenceAfter: "お寿司[すし]が一番[いちばん]好[す]きです。",
    romaji: "Nihon no ryouri no naka ___ osushi ga ichiban suki desu.",
    en: "Among Japanese dishes, I like sushi the best.",
    options: ["で", "に", "を", "より"],
    answer: "で",
    explanation: "で sets the group or category scope for superlative comparisons ('among X, ... is number one')."
  },
  {
    id: "p19",
    lesson: 11,
    sentenceBefore: "休[やす]みの日[ひ]は小説[しょうせつ]",
    sentenceAfter: "雑誌[ざっし]などを読[よ]みます。",
    romaji: "Yasumi no hi wa shousetsu ___ zasshi nado o yomimasu.",
    en: "On days off I read things like novels and magazines.",
    options: ["や", "と", "を", "か"],
    answer: "や",
    explanation: "や lists representative examples ('such as A and B'), often paired with など."
  },
  {
    id: "p20",
    lesson: 12,
    sentenceBefore: "今[いま]雨[あめ]が降[ふ]っている",
    sentenceAfter: "、今日[きょう]は家[いえ]にいましょう。",
    romaji: "Ima ame ga futte iru ___, kyou wa ie ni imashou.",
    en: "Since it is raining right now, let us stay at home today.",
    options: ["ので", "のに", "ても", "なら"],
    answer: "ので",
    explanation: "ので connects a plain-form clause to state an objective, polite reason ('since / because')."
  },
  {
    id: "p21",
    lesson: 12,
    sentenceBefore: "財布[さいふ]の中[なか]に千円[せんえん]",
    sentenceAfter: "ありません。",
    romaji: "Saifu no naka ni sen-en ___ arimasen.",
    en: "I have only 1,000 yen in my wallet.",
    options: ["しか", "だけ", "も", "は"],
    answer: "しか",
    explanation: "しか always pairs with a negative verb (ありません) to mean 'only / nothing but.'"
  },
  {
    id: "p22",
    lesson: 13,
    sentenceBefore: "兄[あに]は英語[えいご]の翻訳[ほんやく]",
    sentenceAfter: "できます。",
    romaji: "Ani wa eigo no hon'yaku ___ dekimasu.",
    en: "My older brother can do English translation.",
    options: ["が", "を", "で", "に"],
    answer: "が",
    explanation: "With できる (potential of する), the skill or object takes が rather than を."
  },
  {
    id: "p23",
    lesson: 13,
    sentenceBefore: "この部屋[へや]は明[あか]るい",
    sentenceAfter: "、駅[えき]からも近[ちか]いです。",
    romaji: "Kono heya wa akarui ___, eki kara mo chikai desu.",
    en: "This room is bright, and it is also close to the station.",
    options: ["し", "から", "のに", "ても"],
    answer: "し",
    explanation: "し stacks multiple supporting reasons smoothly ('both A and B')."
  },
  {
    id: "p24",
    lesson: 14,
    sentenceBefore: "卒業[そつぎょう]のお祝[いわ]いに叔父[おじ]",
    sentenceAfter: "腕時計[うでどけい]をもらいました。",
    romaji: "Sotsugyou no oiwai ni oji ___ udedokei o moraimashita.",
    en: "I received a wristwatch from my uncle as a graduation gift.",
    options: ["に", "を", "で", "へ"],
    answer: "に",
    explanation: "With もらう ('to receive'), the giver is marked by に (or から)."
  },
  {
    id: "p25",
    lesson: 14,
    sentenceBefore: "私[わたし]は軽[かる]くて速[はや]いパソコン",
    sentenceAfter: "ほしいです。",
    romaji: "Watashi wa karukute hayai pasokon ___ hoshii desu.",
    en: "I want a light and fast laptop.",
    options: ["が", "を", "に", "で"],
    answer: "が",
    explanation: "The desired noun before ほしいです is marked with が."
  },
  {
    id: "p26",
    lesson: 15,
    sentenceBefore: "これは母[はは]",
    sentenceAfter: "焼[や]いてくれたケーキです。",
    romaji: "Kore wa haha ___ yaite kureta keeki desu.",
    en: "This is the cake that my mother baked for me.",
    options: ["が", "は", "を", "へ"],
    answer: "が",
    explanation: "Inside a noun-modifying clause, the subject uses が (or の) instead of は."
  },
  {
    id: "p27",
    lesson: 16,
    sentenceBefore: "難[むずか]しい漢字[かんじ]をクラスメート",
    sentenceAfter: "教[おし]えてもらいました。",
    romaji: "Muzukashii kanji o kurasumeeto ___ oshiete moraimashita.",
    en: "I had a classmate teach me the difficult kanji.",
    options: ["に", "を", "で", "へ"],
    answer: "に",
    explanation: "With 〜てもらう, the person who performs the favor for you is marked by に."
  },
  {
    id: "p28",
    lesson: 17,
    sentenceBefore: "来月[らいげつ]みんなで北海道[ほっかいどう]へ行[い]く",
    sentenceAfter: "本当[ほんとう]ですか。",
    romaji: "Raigetsu minna de Hokkaidou e iku ___ hontou desu ka.",
    en: "Is it true that everyone is going to Hokkaido next month?",
    options: ["って", "と", "ば", "のに"],
    answer: "って",
    explanation: "In casual conversation, って acts like 〜というのは / 〜ということは to quote or bring up heard info."
  },
  {
    id: "p29",
    lesson: 18,
    sentenceBefore: "強[つよ]い風[かぜ]で玄関[げんかん]のドア",
    sentenceAfter: "閉[し]まってしまいました。",
    romaji: "Tsuyoi kaze de genkan no doa ___ shimatte shimaimashita.",
    en: "The front door slammed shut because of the strong wind.",
    options: ["が", "を", "に", "へ"],
    answer: "が",
    explanation: "Intransitive verbs like 閉まる describe something happening on its own, taking が for the subject."
  },
  {
    id: "p30",
    lesson: 18,
    sentenceBefore: "この角[かど]を左[ひだり]へ曲[ま]がる",
    sentenceAfter: "、大[おお]きな病院[びょういん]が見[み]えます。",
    romaji: "Kono kado o hidari e magaru ___, ookina byouin ga miemasu.",
    en: "When you turn left at this corner, you will see a large hospital.",
    options: ["と", "のに", "ながら", "ても"],
    answer: "と",
    explanation: "と follows a non-past clause to express a natural or automatic consequence, ideal for directions."
  },
  {
    id: "p31",
    lesson: 19,
    sentenceBefore: "部長[ぶちょう]は午後[ごご]から大阪[おおさか]の本社[ほんしゃ]",
    sentenceAfter: "いらっしゃいます。",
    romaji: "Buchou wa gogo kara Oosaka no honsha ___ irasshaimasu.",
    en: "The department manager is going to the Osaka headquarters this afternoon.",
    options: ["に", "を", "で", "と"],
    answer: "に",
    explanation: "いらっしゃいます is the honorific verb for 'go/come/be' and marks its destination with に (or へ)."
  },
  {
    id: "p32",
    lesson: 20,
    sentenceBefore: "パーティーが何時[なんじ]に終[お]わる",
    sentenceAfter: "まだ分[わ]かりません。",
    romaji: "Paatii ga nanji ni owaru ___ mada wakarimasen.",
    en: "I still do not know what time the party will end.",
    options: ["か", "を", "に", "と"],
    answer: "か",
    explanation: "Embedded questions with a question word (何時) end with plain form + か."
  },
  {
    id: "p33",
    lesson: 21,
    sentenceBefore: "駅[えき]の前[まえ]で旅行者[りょこうしゃ]",
    sentenceAfter: "道[みち]を聞[き]かれました。",
    romaji: "Eki no mae de ryokousha ___ michi o kikaremashita.",
    en: "I was asked for directions by a traveler in front of the station.",
    options: ["に", "を", "で", "が"],
    answer: "に",
    explanation: "In a passive sentence, に marks the person who carried out the action."
  },
  {
    id: "p34",
    lesson: 21,
    sentenceBefore: "テーブルの上[うえ]にきれいなお皿[さら]",
    sentenceAfter: "並[なら]べてあります。",
    romaji: "Teeburu no ue ni kirei na osara ___ narabete arimasu.",
    en: "Pretty plates have been arranged on top of the table.",
    options: ["が", "を", "に", "へ"],
    answer: "が",
    explanation: "With 〜てある (resulting intentional state), the prepared object is marked by が."
  },
  {
    id: "p35",
    lesson: 22,
    sentenceBefore: "先生[せんせい]は学生[がくせい]",
    sentenceAfter: "難[むずか]しい新聞[しんぶん]の記事[きじ]を読[よ]ませました。",
    romaji: "Sensei wa gakusei ___ muzukashii shinbun no kiji o yomasemashita.",
    en: "The teacher had the students read a difficult newspaper article.",
    options: ["に", "を", "で", "へ"],
    answer: "に",
    explanation: "When using a transitive verb in the causative form, mark the causee with に because を is already used for the direct object."
  },
  {
    id: "p36",
    lesson: 22,
    sentenceBefore: "目覚[めざ]まし時計[どけい]をセットした",
    sentenceAfter: "、朝[あさ]起[お]きられませんでした。",
    romaji: "Mezamashi dokei o setto shita ___, asa okiraremasen deshita.",
    en: "Even though I set my alarm clock, I could not wake up in the morning.",
    options: ["のに", "ので", "から", "ば"],
    answer: "のに",
    explanation: "のに expresses surprise or frustration at an unexpected result ('even though...')."
  },
  {
    id: "p37",
    lesson: 23,
    sentenceBefore: "申込書[もうしこみしょ]は今週[こんしゅう]の金曜日[きんようび]",
    sentenceAfter: "出[だ]してください。",
    romaji: "Moushikomisho wa konshuu no kinyoubi ___ dashite kudasai.",
    en: "Please submit the application form by Friday of this week.",
    options: ["までに", "まで", "から", "より"],
    answer: "までに",
    explanation: "までに marks a deadline by which a one-time task must be completed ('by Friday')."
  },
  {
    id: "p38",
    lesson: 23,
    sentenceBefore: "この美術館[びじゅつかん]は夕方[ゆうがた]五時[ごじ]",
    sentenceAfter: "開[あ]いています。",
    romaji: "Kono bijutsukan wa yuugata goji ___ aite imasu.",
    en: "This art museum stays open until five o'clock in the evening.",
    options: ["まで", "までに", "より", "しか"],
    answer: "まで",
    explanation: "まで marks the ending point of a continuous state or action ('until 5:00')."
  }
];
