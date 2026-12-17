// KotoPad — Natural Conversational Japanese ("How Locals Actually Talk")
// 100% original phrase comparisons (6 packs x 6 = 36 phrases) and 6 multi-turn local conversation scenarios (24 turns).

export const NATURAL_PHRASE_PACKS = [
  {
    id: "nat-greetings",
    title: "Everyday Greetings & Aizuchi Reactions",
    subtitle: "Sound engaged in real-time chats—how locals greet teammates, react naturally, and keep conversations flowing",
    badge: "Aizuchi & Flow",
    phrases: [
      {
        id: "nat-01",
        situation: "Greeting a coworker, classmate, or teammate you already know—or heading out for the day",
        textbookJp: "こんにちは。今日[きょう]の仕事[しごと]はどうでしたか。",
        textbookRomaji: "Konnichiwa. Kyou no shigoto wa dou deshita ka.",
        naturalJp: "おつかれさまです！",
        naturalRomaji: "Otsukaresama desu!",
        en: "Hey / Thanks for your hard work today! (all-purpose greeting)",
        register: "Polite Everyday",
        whyLocalsSayIt: "In Japan, こんにちは feels surprisingly distant between colleagues or classmates you already know. おつかれさまです doubles as 'hey there', 'good work', and 'catch you tomorrow' in one warm phrase.",
        watchOut: "Use おつかれさまです with coworkers, teammates, and classmates; in formal corporate settings, avoid saying ご苦労様 (gokurousama) to superiors."
      },
      {
        id: "nat-02",
        situation: "Reacting actively while someone explains something instead of sitting silently",
        textbookJp: "そうですか。私[わたし]はそれを理解[りかい]しました。",
        textbookRomaji: "Sou desu ka. Watashi wa sore o rikai shimashita.",
        naturalJp: "へえ〜、そうなんですね！なるほど。",
        naturalRomaji: "Hee~, sou nan desu ne! Naruhodo.",
        en: "Oh really! That makes total sense.",
        register: "Polite Everyday",
        whyLocalsSayIt: "Japanese conversations thrive on aizuchi (active listening cues). Saying 理解しました sounds robotic; へえ〜 (mild curiosity) and なるほど ('I see!') show warmth and engagement.",
        watchOut: "In formal meetings with clients or bosses, なるほど can sound slightly evaluative—stick to そうなんですね or かしこまりました with seniors."
      },
      {
        id: "nat-03",
        situation: "Agreeing warmly when someone makes a solid point",
        textbookJp: "あなたの意見[いけん]は正[ただ]しいと思[おも]います。",
        textbookRomaji: "Anata no iken wa tadashii to omoimasu.",
        naturalJp: "あ、たしかに！それはそうですね。",
        naturalRomaji: "A, tashika ni! Sore wa sou desu ne.",
        en: "Oh, true! / Fair point, you're right.",
        register: "Polite Everyday",
        whyLocalsSayIt: "Saying 'your opinion is correct' feels stiff and debate-like. Locals drop たしかに! ('Definitely / Good point!') as a friendly reflex to validate what someone just said.",
        watchOut: "With close friends, plain たしかに！ works great on its own; in polite company, follow it with そうですね so it feels soft."
      },
      {
        id: "nat-04",
        situation: "Enthusiastically saying food is amazing or something is super fun",
        textbookJp: "このラーメンはとてもおいしいです。",
        textbookRomaji: "Kono raamen wa totemo oishii desu.",
        naturalJp: "このラーメン、めっちゃおいしいですね！",
        naturalRomaji: "Kono raamen, meccha oishii desu ne!",
        en: "This ramen is super good!",
        register: "Friendly",
        whyLocalsSayIt: "とても often sounds textbook-formal in casual speech. Across Japan, everyday speakers reach for めっちゃ (originally Kansai, now nationwide) or すごく when genuinely excited.",
        watchOut: "Keep めっちゃ out of job interviews, presentations, and formal emails—swap in とても or 大変 (taihen) in strict business settings."
      },
      {
        id: "nat-05",
        situation: "Saying a meetup time, portion size, or temperature is just right",
        textbookJp: "この時間[じかん]は私[わたし]にとって適切[てきせつ]です。",
        textbookRomaji: "Kono jikan wa watashi ni totte tekisetsu desu.",
        naturalJp: "あ、その時間[じかん]、ちょうどいいです！",
        naturalRomaji: "A, sono jikan, choudo ii desu!",
        en: "Oh, that time works perfectly!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Words like 適切 (appropriate) belong in written essays. Whether picking a meeting hour, trying on shoes, or adjusting A/C, locals simply say ちょうどいい ('just right').",
        watchOut: "Skip translating 'for me' (私にとって)—Japanese drops obvious pronouns whenever context already makes the speaker clear."
      },
      {
        id: "nat-06",
        situation: "Politely saying 'I'm good / No thanks / Don't worry about it'",
        textbookJp: "いいえ、私[わたし]は必要[ひつよう]ありません。",
        textbookRomaji: "Iie, watashi wa hitsuyou arimasen.",
        naturalJp: "あ、大丈夫[だいじょうぶ]です！ありがとうございます。",
        naturalRomaji: "A, daijoubu desu! Arigatou gozaimasu.",
        en: "Oh, I'm all good, thanks!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Everyday 大丈夫です does triple duty: 'I'm fine', 'No thank you' (declining a receipt or extra bag), and 'No problem'. Saying 必要ありません sounds oddly cold to cashiers and friends alike.",
        watchOut: "Because 大丈夫です can mean either 'Yes, it's okay' or 'No, I don't need it', pair it with a small hand wave or いらないです when clarity at a register matters."
      }
    ]
  },

  {
    id: "nat-konbini",
    title: "Konbini, Café & Ordering Like a Local",
    subtitle: "Handle rapid-fire register questions and café counters smoothly without freezing up",
    badge: "Daily Errands",
    phrases: [
      {
        id: "nat-07",
        situation: "Answering a convenience store clerk who asks if you want a plastic shopping bag",
        textbookJp: "いいえ、私[わたし]はレジ袋[ぶくろ]を買[か]いません。",
        textbookRomaji: "Iie, watashi wa rejibukuro o kaimasen.",
        naturalJp: "袋[ふくろ]はいらないです。大丈夫[だいじょうぶ]です。",
        naturalRomaji: "Fukuro wa iranai desu. Daijoubu desu.",
        en: "No bag needed—I'm good!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Expect the classic question レジ袋はご利用ですか？ Pairing casual-polite いらないです with 大丈夫です is crisp, friendly, and 100% standard at every Japanese convenience store.",
        watchOut: "Saying いいえ、いりません alone can feel abrupt—adding 大丈夫です or a slight nod keeps the checkout vibe warm."
      },
      {
        id: "nat-08",
        situation: "Asking the clerk to microwave your bento box or onigiri",
        textbookJp: "すみません、このお弁当[べんとう]を温[あたた]めてください。",
        textbookRomaji: "Sumimasen, kono obentou o atatamete kudasai.",
        naturalJp: "あ、温[あたた]めお願[ねが]いします。",
        naturalRomaji: "A, atatame onegaishimasu.",
        en: "Yes, please warm it up.",
        register: "Polite Everyday",
        whyLocalsSayIt: "Clerks usually ask お温めしますか？ Instead of repeating a full verb sentence, locals simply use the noun stem 温め + お願いします (or はい、お願いします!).",
        watchOut: "Notice 温め ends in め (not める) when used as a noun here—avoid saying 温めるお願いします."
      },
      {
        id: "nat-09",
        situation: "Telling a café barista whether your order is for dine-in or takeaway",
        textbookJp: "私[わたし]はこのカフェの中[なか]で食事[しょくじ]をします。",
        textbookRomaji: "Watashi wa kono kafe no naka de shokuji o shimasu.",
        naturalJp: "ここで食[た]べていきます。／ テイクアウトで！",
        naturalRomaji: "Koko de tabete ikimasu. / Teikuauto de!",
        en: "For here, please. / To go, please!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Because dine-in and takeout have different tax rates in Japan, every café asks 店内でお召し上がりですか？ Locals reply ここで食べていきます (or 店内[てんない]で) vs. テイクアウトで / 持[も]ち帰[かえ]りで.",
        watchOut: "If you are only ordering a drink with no food, 店内[てんない]で ('inside the shop') sounds even cleaner than 食べていきます."
      },
      {
        id: "nat-10",
        situation: "Ordering an iced coffee at a counter without sounding demanding",
        textbookJp: "私[わたし]にアイスコーヒーを一[ひと]つください。",
        textbookRomaji: "Watashi ni aisu koohii o hitotsu kudasai.",
        naturalJp: "アイスコーヒー、M[エム]サイズでお願[ねが]いします。",
        naturalRomaji: "Aisu koohii, emu saizu de onegaishimasu.",
        en: "One medium iced coffee, please.",
        register: "Polite Everyday",
        whyLocalsSayIt: "Adding 私に and ending with ください can sound blunt when ordering multiple items. Pairing your drink and size with でお願いします sounds polite, quick, and natural.",
        watchOut: "In Japan, M size is pronounced エム (emu) and L size is エル (eru)—some cafés use Short / Tall / Grande instead."
      },
      {
        id: "nat-11",
        situation: "Ordering your first drink while still browsing the food menu",
        textbookJp: "まず最初[さいしょ]に、ウーロン茶[ちゃ]を注文[ちゅうもん]したいです。",
        textbookRomaji: "Mazu saisho ni, uuroncha o chuumon shitai desu.",
        naturalJp: "とりあえず、ウーロン茶[ちゃ]でお願[ねが]いします！",
        naturalRomaji: "Toriaezu, uuroncha de onegaishimasu!",
        en: "To start, I'll just go with an oolong tea!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Servers expect you to order starter drinks right away before choosing food. Starting with とりあえず〜で ('for now, let's do...') sounds natural, whereas 注文したいです feels stiff.",
        watchOut: "Among friends at izakaya you'll hear とりあえず生 (nama—draft beer first!), but keep お願いします at the end when talking to staff."
      },
      {
        id: "nat-12",
        situation: "Telling the cashier you don't have the store's loyalty card or app",
        textbookJp: "いいえ、私[わたし]はそのポイントカードを持[も]っていません。",
        textbookRomaji: "Iie, watashi wa sono pointo kaado o motte imasen.",
        naturalJp: "ポイントカードは持[も]ってないです。",
        naturalRomaji: "Pointo kaado wa motte nai desu.",
        en: "I don't have a point card.",
        register: "Polite Everyday",
        whyLocalsSayIt: "Cashiers almost always ask ポイントカードはお持ちですか？ Contracting 持っていません to 持ってないです (or simply saying 大丈夫です) keeps the line moving smoothly.",
        watchOut: "Using 〜ないです instead of 〜ません is completely normal in spoken polite Japanese, though keep 〜ていません in formal writing."
      }
    ]
  },

  {
    id: "nat-contractions",
    title: "Everyday Speech Contractions",
    subtitle: "Understand what locals actually say at natural speed—and stop sounding like a recording",
    badge: "Real Speed",
    phrases: [
      {
        id: "nat-13",
        situation: "Telling someone what you're doing right now (〜ている -> 〜てる)",
        textbookJp: "今[いま]、駅[えき]に向[む]かって歩[ある]いています。",
        textbookRomaji: "Ima, eki ni mukatte aruite imasu.",
        naturalJp: "今[いま]、駅[えき]に向[む]かって歩[ある]いてるよ！",
        naturalRomaji: "Ima, eki ni mukatte aruiteru yo!",
        en: "I'm walking toward the station right now!",
        register: "Casual",
        whyLocalsSayIt: "In real conversation, the い in 〜ている / 〜ています almost always drops out: 歩いてる (casual) or 歩いてます (polite everyday). Even office workers and TV hosts drop the い naturally.",
        watchOut: "Put the い back in when writing formal emails, essays, or business reports (〜ています)."
      },
      {
        id: "nat-14",
        situation: "Admitting you accidentally ate all the snacks (〜てしまう -> 〜ちゃう)",
        textbookJp: "すみません、ケーキを全部[ぜんぶ]食[た]べてしまいました。",
        textbookRomaji: "Sumimasen, keeki o zenbu tabete shimaimashita.",
        naturalJp: "ごめん、ケーキ全部[ぜんぶ]食[た]べちゃった！",
        naturalRomaji: "Gomen, keeki zenbu tabechatta!",
        en: "Sorry, I ended up eating the whole cake!",
        register: "Casual",
        whyLocalsSayIt: "〜てしまう is a mouthful at normal speaking speed. Locals smoothly fuse 〜て + しまう into 〜ちゃう (and 〜で + しまう into 〜じゃう, as in 飲んじゃった).",
        watchOut: "With coworkers or friendly acquaintances you can say 食べちゃいました, but skip 〜ちゃう in serious formal apologies."
      },
      {
        id: "nat-15",
        situation: "Saying you have to head out soon (〜なければ -> 〜なきゃ)",
        textbookJp: "もうすぐ家[いえ]に帰[かえ]らなければなりません。",
        textbookRomaji: "Mou sugu ie ni kaeranakereba narimasen.",
        naturalJp: "そろそろ帰[かえ]らなきゃ！",
        naturalRomaji: "Sorosoro kaeranakya!",
        en: "I gotta head home soon!",
        register: "Casual",
        whyLocalsSayIt: "Saying 〜なければなりません out loud with friends takes far too many syllables. Everyone trims 〜なければ down to 〜なきゃ and usually drops the trailing ならない / いけない completely.",
        watchOut: "In polite company, finish the thought with いけないんです (帰らなきゃいけないんです) rather than ending abruptly on 〜なきゃ."
      },
      {
        id: "nat-16",
        situation: "Offering to buy or prep something in advance (〜ておく -> 〜とく)",
        textbookJp: "先[さき]にチケットを買[か]っておきますね。",
        textbookRomaji: "Saki ni chiketto o katte okimasu ne.",
        naturalJp: "先[さき]にチケット買[か]っとくね！",
        naturalRomaji: "Saki ni chiketto kattoku ne!",
        en: "I'll go ahead and grab the tickets in advance!",
        register: "Casual",
        whyLocalsSayIt: "〜ておく ('do ahead of time') naturally contracts to 〜とく (and 〜でおく to 〜どく, like 読んどく). Even in polite speech, 買っときます sounds relaxed and helpful.",
        watchOut: "Notice particles like を often disappear in quick casual speech, though you can keep them when speaking more carefully."
      },
      {
        id: "nat-17",
        situation: "Checking if someone agrees with your impression (〜ではないですか -> 〜じゃない？)",
        textbookJp: "このアプリはとても便利[べんり]ではないですか。",
        textbookRomaji: "Kono apuri wa totemo benri de wa nai desu ka.",
        naturalJp: "このアプリ、めっちゃ便利[べんり]じゃない？",
        naturalRomaji: "Kono apuri, meccha benri ja nai?",
        en: "Isn't this app super handy?",
        register: "Friendly",
        whyLocalsSayIt: "In spoken Japanese, では almost always becomes じゃ. Ending with a rising じゃない？ (or polite じゃないですか？) invites the other person to agree without sounding stiff.",
        watchOut: "Watch your pitch! Rising intonation at the end means 'isn't it? / right?', whereas falling intonation means 'it is NOT'."
      },
      {
        id: "nat-18",
        situation: "Naming a café, quoting a friend, or asking what a word means (〜という -> 〜って)",
        textbookJp: "「もみじ」というカフェを知[し]っていますか。",
        textbookRomaji: "'Momiji' to iu kafe o shitte imasu ka.",
        naturalJp: "「もみじ」ってカフェ、知[し]ってる？",
        naturalRomaji: "'Momiji' tte kafe, shitteru?",
        en: "Do you know a café called 'Momiji'?",
        register: "Friendly",
        whyLocalsSayIt: "In everyday talk, という ('called / that says') collapses into って. Locals use it constantly to name places, quote people (来[く]るって言[い]ってた), and ask meanings (〜って何[なに]？).",
        watchOut: "Use って for speech and casual texting; switch back to という in essays, presentations, and formal messages."
      }
    ]
  },

  {
    id: "nat-softening",
    title: "Sounding Polite & Natural (Not Blunt)",
    subtitle: "Master Japanese softeners—turn down invites gracefully, give context, and ask favors warmly",
    badge: "Social Nuance",
    phrases: [
      {
        id: "nat-19",
        situation: "Politely declining an invitation or request without saying a harsh 'No'",
        textbookJp: "いいえ、今週[こんしゅう]の土曜日[どようび]は行[い]くことができません。",
        textbookRomaji: "Iie, konshuu no doyoubi wa iku koto ga dekimasen.",
        naturalJp: "あ、今週[こんしゅう]の土曜[どよう]はちょっと…すみません！",
        naturalRomaji: "A, konshuu no doyou wa chotto... sumimasen!",
        en: "Ah, this Saturday is a little tough for me... sorry!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Flatly saying できません or 無理 (muri) can feel jarring. Trailing off with ちょっと… ('it's a bit...') lets the other person read your polite refusal without bruising the mood.",
        watchOut: "When a local tells YOU 〜はちょっと…, treat it as a gentle but firm 'no'—never keep pushing for details."
      },
      {
        id: "nat-20",
        situation: "Sharing your background or reason softly before making a request",
        textbookJp: "明日[あした]、早[はや]く帰[かえ]りたいです。",
        textbookRomaji: "Ashita, hayaku kaeritai desu.",
        naturalJp: "実[じつ]は明日[あした]、ちょっと早[はや]く帰[かえ]りたいんですよね。",
        naturalRomaji: "Jitsu wa ashita, chotto hayaku kaeritai n desu yo ne.",
        en: "Actually, I'm hoping to head out a little early tomorrow (just so you know).",
        register: "Polite Everyday",
        whyLocalsSayIt: "Stating a bare desire like 帰りたいです can sound demanding. Wrapping it in 〜んですよね shares context gently and invites empathy before you even ask for permission.",
        watchOut: "With friends, drop です to make 〜んだよね; avoid overusing 〜んですよね in formal written communication."
      },
      {
        id: "nat-21",
        situation: "Floating a meal idea or plan without sounding bossy",
        textbookJp: "駅[えき]の近[ちか]くで昼[ひる]ごはんを食[た]べましょう。",
        textbookRomaji: "Eki no chikaku de hirugohan o tabemashou.",
        naturalJp: "駅[えき]の近[ちか]くでランチにしようかなと思[おも]って。",
        naturalRomaji: "Eki no chikaku de ranchi ni shiyou ka na to omotte.",
        en: "I was thinking maybe we could grab lunch near the station?",
        register: "Friendly",
        whyLocalsSayIt: "Direct 〜ましょう can sound pushy if someone hasn't weighed in yet. Finishing with 〜かなと思って ('I was thinking maybe...') leaves room for them to agree or suggest another spot.",
        watchOut: "Leaving 思って in the て-form at the end of the sentence is completely standard in spoken Japanese—you don't need います."
      },
      {
        id: "nat-22",
        situation: "Checking if someone has a moment before interrupting them",
        textbookJp: "今[いま]、私[わたし]はあなたに質問[しつもん]をしたいです。",
        textbookRomaji: "Ima, watashi wa anata ni shitsumon o shitai desu.",
        naturalJp: "すみません、今[いま]いいですか？",
        naturalRomaji: "Sumimasen, ima ii desu ka?",
        en: "Excuse me, do you have a quick second?",
        register: "Polite Everyday",
        whyLocalsSayIt: "Never use あなた or dive straight into a question when someone is busy. Asking すみません、今いいですか？ shows instant consideration for their schedule.",
        watchOut: "With managers, clients, or professors, upgrade 今いいですか to 今[いま]よろしいでしょうか for extra respect."
      },
      {
        id: "nat-23",
        situation: "Offering snacks, a seat, or an invite with zero pressure",
        textbookJp: "このお菓子[かし]をどうぞ食[た]べてください。",
        textbookRomaji: "Kono okashi o douzo tabete kudasai.",
        naturalJp: "これ、もしよかったらどうぞ！",
        naturalRomaji: "Kore, moshi yokattara douzo!",
        en: "Here, feel free to have some if you'd like!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Saying 食べてください can make a polite guest feel obligated. Adding もしよかったら ('if it's alright with you') gives them a gracious, zero-pressure choice.",
        watchOut: "In formal business emails or with honored guests, switch よかったら to よろしければ."
      },
      {
        id: "nat-24",
        situation: "Thanking someone sincerely when they help you out in a practical way",
        textbookJp: "手伝[てつだ]ってくれて、どうもありがとうございます。",
        textbookRomaji: "Tetsudatte kurete, doumo arigatou gozaimasu.",
        naturalJp: "わあ、すごく助[たす]かります！ありがとうございます。",
        naturalRomaji: "Waa, sugoku tasukarimasu! Arigatou gozaimasu.",
        en: "Oh, that's a huge help! Thank you so much.",
        register: "Polite Everyday",
        whyLocalsSayIt: "When someone holds the elevator, lends a charger, or gives clear directions, locals say 助かります ('that really saves me'). It feels warmer and more specific than plain thanks alone.",
        watchOut: "With superiors or after the help is already finished, use 大変[たいへん]助[たす]かりました."
      }
    ]
  },

  {
    id: "nat-friends",
    title: "Hanging Out & Texting Friends",
    subtitle: "Drop stiff textbook pronouns and chat naturally in LINE messages and weekend hangouts",
    badge: "Friends & LINE",
    phrases: [
      {
        id: "nat-25",
        situation: "Reacting with real surprise when a friend shares wild news",
        textbookJp: "それは本当[ほんとう]ですか。驚[おどろ]きました。",
        textbookRomaji: "Sore wa hontou desu ka. Odorokimashita.",
        naturalJp: "えっ、マジで？！ほんとに？",
        naturalRomaji: "E', maji de?! Honto ni?",
        en: "Wait, seriously?! For real?",
        register: "Casual",
        whyLocalsSayIt: "Nobody tells a friend 驚きました ('I was surprised')! Real reactions start with えっ followed by ほんとに？ or casual マジで？ ('No way / Seriously?').",
        watchOut: "Keep マジで strictly for close friends and peers—around coworkers, teachers, or strangers, stick to 本当[ほんとう]ですか？"
      },
      {
        id: "nat-26",
        situation: "Hype-reacting to a friend's photo, idea, or hangout suggestion",
        textbookJp: "あなたの計画[けいかく]はとても良[よ]いと思[おも]います。",
        textbookRomaji: "Anata no keikaku wa totemo yoi to omoimasu.",
        naturalJp: "それ、めっちゃいいね！行[い]こう行[い]こう！",
        naturalRomaji: "Sore, meccha ii ne! Ikou ikou!",
        en: "Ooh, I love that! Let's totally go!",
        register: "Casual",
        whyLocalsSayIt: "いいね！ is Japan's go-to upbeat reaction in speech and online (it's literally the 'Like' button). Doubling a short verb like 行こう行こう shows genuine excitement.",
        watchOut: "Avoid saying いいね！ to bosses or professors, since talking down in plain form can sound patronizing—use 素敵[すてき]ですね instead."
      },
      {
        id: "nat-27",
        situation: "Suggesting to a friend that it's time to leave or go somewhere",
        textbookJp: "さあ、そろそろ一緒[いっしょ]に行[い]きましょうか。",
        textbookRomaji: "Saa, sorosoro issho ni ikimashou ka.",
        naturalJp: "そろそろ行[い]こっか！",
        naturalRomaji: "Sorosoro ikokka!",
        en: "Shall we head out?",
        register: "Casual",
        whyLocalsSayIt: "Friends turn the volitional 行こう + か into crisp 行こっか (dropping the long う and inserting a small っ). It feels breezy, warm, and completely natural.",
        watchOut: "This pattern works for other casual verbs too—食[た]べよっか ('shall we eat?') or 帰[かえ]ろっか ('head home?')—just save it for friends."
      },
      {
        id: "nat-28",
        situation: "Wrapping up a quick chat and promising to text later",
        textbookJp: "後[あと]ほど、メッセージを送[おく]ります。",
        textbookRomaji: "Atohodo, messeeji o okurimasu.",
        naturalJp: "またあとで連絡[れんらく]するね！",
        naturalRomaji: "Mata ato de renraku suru ne!",
        en: "I'll text / hit you up later!",
        register: "Friendly",
        whyLocalsSayIt: "Locals rarely say メッセージを送ります casually; they say 連絡する ('reach out / text') or LINEするね! Pairing また ('again/later') with ね makes parting friendly.",
        watchOut: "In work settings, swap するね for します or ご連絡[れんらく]いたします."
      },
      {
        id: "nat-29",
        situation: "Asking a friend what to do next or where to eat",
        textbookJp: "次[つぎ]に、私[わたし]たちは何[なに]をしましょうか。",
        textbookRomaji: "Tsugi ni, watashitachi wa nani o shimashou ka.",
        naturalJp: "次[つぎ]、どうする？お腹[なか]すいた？",
        naturalRomaji: "Tsugi, dou suru? Onaka suita?",
        en: "What do you wanna do next? Hungry?",
        register: "Casual",
        whyLocalsSayIt: "Saying 私たちは sounds stiff when both of you are standing right there. Simply asking どうする？ ('What's the move?') is how friends plan on the fly.",
        watchOut: "For polite situations with coworkers or acquaintances, upgrade to どうしますか？ or どうしましょうか？"
      },
      {
        id: "nat-30",
        situation: "Saying goodbye when leaving a hangout, class, or part-time shift",
        textbookJp: "それでは、さようなら。明日[あした]また会[あ]いましょう。",
        textbookRomaji: "Sore de wa, sayounara. Ashita mata aimashou.",
        naturalJp: "お先[さき]に失礼[しつれい]します！／ じゃあね、また明日[あした]！",
        naturalRomaji: "Osaki ni shitsurei shimasu! / Jaa ne, mata ashita!",
        en: "Heading out first, see ya! / Bye, see you tomorrow!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Surprise: locals almost never say さようなら in daily life—it sounds dramatic or final! Friends use じゃあね or またね, while coworkers/clubmates leaving early say お先に失礼します.",
        watchOut: "Match the room: じゃあね is strictly for close friends/family; use お先に失礼します when leaving work, class, or club practice."
      }
    ]
  },

  {
    id: "nat-dining",
    title: "Izakaya, Ramen & Getting Around",
    subtitle: "Order like a regular at ramen counters and izakaya, and ask for directions smoothly",
    badge: "Out & About",
    phrases: [
      {
        id: "nat-31",
        situation: "Asking the server or chef what's best on today's menu",
        textbookJp: "このレストランで一番[いちばん]おいしい料理[りょうり]は何[なん]ですか。",
        textbookRomaji: "Kono resutoran de ichiban oishii ryouri wa nan desu ka.",
        naturalJp: "今日[きょう]のおすすめってありますか？",
        naturalRomaji: "Kyou no osusume tte arimasu ka?",
        en: "Do you have any recommendations today?",
        register: "Polite Everyday",
        whyLocalsSayIt: "Asking 'what is the #1 tastiest dish?' puts chefs in an awkward spot. Asking 今日のおすすめ ('today's recommendation') with soft って always unlocks the best seasonal picks.",
        watchOut: "Look out for signs reading 本日[ほんじつ]のおすすめ ('today's specials') or 日替[ひが]わり ('daily set') on chalkboards too."
      },
      {
        id: "nat-32",
        situation: "Asking for the check when your table is finished eating",
        textbookJp: "すみません、勘定[かんじょう]の紙[かみ]を持[も]ってきてください。",
        textbookRomaji: "Sumimasen, kanjou no kami o motte kite kudasai.",
        naturalJp: "すみません、お会計[かいけい]お願[ねが]いします！",
        naturalRomaji: "Sumimasen, okaikei onegaishimasu!",
        en: "Excuse me, check please!",
        register: "Polite Everyday",
        whyLocalsSayIt: "At izakaya and restaurants, お会計お願いします is the universal gold-standard phrase. (If the room is loud, crossing your index fingers in a small X is a classic local gesture too!)",
        watchOut: "At many ramen shops and casual eateries, there is no table check—you simply walk up to the register near the exit when you finish."
      },
      {
        id: "nat-33",
        situation: "Asking a station attendant or passerby which way an exit or train line is",
        textbookJp: "すみません、山手線[やまのてせん]のホームはどこにありますか。",
        textbookRomaji: "Sumimasen, Yamanote-sen no hoomu wa doko ni arimasu ka.",
        naturalJp: "すみません、山手線[やまのてせん]ってどっちですか？",
        naturalRomaji: "Sumimasen, Yamanote-sen tte docchi desu ka?",
        en: "Excuse me, which way is the Yamanote Line?",
        register: "Polite Everyday",
        whyLocalsSayIt: "In fast-moving stations, locals keep questions ultra-short. Asking [Place/Line] ってどっちですか？ ('Which way is...?') gets an immediate point and clear direction.",
        watchOut: "Always open with a quick すみません before asking so you don't startle hurried commuters."
      },
      {
        id: "nat-34",
        situation: "Thanking the chef or host warmly right after finishing a meal",
        textbookJp: "料理[りょうり]がとてもおいしかったです。ありがとうございました。",
        textbookRomaji: "Ryouri ga totemo oishikatta desu. Arigatou gozaimashita.",
        naturalJp: "ごちそうさまでした！おいしかったです！",
        naturalRomaji: "Gochisousama deshita! Oishikatta desu!",
        en: "Thanks for the meal! It was delicious!",
        register: "Polite Everyday",
        whyLocalsSayIt: "Calling out ごちそうさまでした as you stand up to leave a ramen counter, café, or izakaya is a cherished everyday habit in Japan—staff will always beam back ありがとうございました!",
        watchOut: "Say ごちそうさまでした AFTER eating; before eating, say いただきます! Never mix up the two."
      },
      {
        id: "nat-35",
        situation: "Asking if an open seat next to someone at a counter or café is available",
        textbookJp: "この席[せき]には誰[だれ]か座[すわ]っていますか。",
        textbookRomaji: "Kono seki ni wa dareka suwatte imasu ka.",
        naturalJp: "すみません、ここ座[すわ]ってもいいですか？",
        naturalRomaji: "Sumimasen, koko suwatte mo ii desu ka?",
        en: "Excuse me, is it okay if I sit here?",
        register: "Polite Everyday",
        whyLocalsSayIt: "Instead of asking 'Is anyone sitting here?', locals gesture lightly toward the chair and ask ここ座ってもいいですか？ (or ここ、空[あ]いてますか？ 'Is this spot open?').",
        watchOut: "If a bag, scarf, or phone is resting on a seat in a Japanese café, that seat is already claimed—check before sitting!"
      },
      {
        id: "nat-36",
        situation: "Ordering another glass of water or a second round of drinks",
        textbookJp: "すみません、同[おな]じ飲[の]み物[もの]をもう一[ひと]つ持[も]ってきてください。",
        textbookRomaji: "Sumimasen, onaji nomimono o mou hitotsu motte kite kudasai.",
        naturalJp: "すみません、もう一杯[いっぱい]お願[ねが]いします！",
        naturalRomaji: "Sumimasen, mou ippai onegaishimasu!",
        en: "Excuse me, one more round, please!",
        register: "Polite Everyday",
        whyLocalsSayIt: "At izakaya and restaurants, holding up your nearly empty glass and saying すみません、もう一杯お願いします (or 同[おな]じのもう一杯！) is instant pro-level ordering.",
        watchOut: "一杯 is pronounced いっぱい (not いちはい) due to sound fusion; for extra ramen noodles, ask for 替[か]え玉[だま] instead."
      }
    ]
  }
];

export const LOCAL_CONVERSATION_SCENARIOS = [
  {
    id: "local-01",
    lesson: 2,
    style: "local",
    title: "Konbini Checkout",
    level: "Local Talk",
    persona: "Clerk Ren at Sakurano Mart (24h Konbini)",
    setting: "A bright convenience store counter late at night with your bento ready to scan.",
    turns: [
      {
        botJp: "いらっしゃいませ！こちらのお弁当[べんとう]、お温[あたた]めしますか。",
        botRomaji: "Irasshaimase! Kochira no obentou, oatatame shimasu ka.",
        botEn: "Welcome! Would you like me to warm up this bento for you?",
        expectedKeywords: ["atatame", "あたため", "温", "onegaishimasu", "おねがい", "お願", "hai", "はい", "daijoubu", "だいじょうぶ", "大丈夫", "sono mama", "そのまま"],
        grammarTip: "When clerks ask お温めしますか？, locals answer briskly with 温めお願いします or そのままで大丈夫です.",
        quickReplies: [
          {
            jp: "あ、温めお願いします！",
            romaji: "A, atatame onegaishimasu!",
            en: "Oh, please warm it up!"
          },
          {
            jp: "はい、お願いします。",
            romaji: "Hai, onegaishimasu.",
            en: "Yes, please."
          },
          {
            jp: "あ、そのままで大丈夫です。",
            romaji: "A, sono mama de daijoubu desu.",
            en: "Oh, it's fine just as it is."
          }
        ],
        feedbackGood: "Super crisp! 温めお願いします or そのままで大丈夫です sounds completely natural at any konbini.",
        feedbackCoach: "Try answering with 温めお願いします (warm it up) or 大丈夫です (no need)."
      },
      {
        botJp: "かしこまりました。レジ袋[ぶくろ]はご利用[りよう]になりますか。",
        botRomaji: "Kashikomarimashita. Rejibukuro wa goriyou ni narimasu ka.",
        botEn: "Certainly. Will you be needing a plastic shopping bag?",
        expectedKeywords: ["iranai", "いらない", "daijoubu", "だいじょうぶ", "大丈夫", "fukuro", "ふくろ", "袋", "kudasai", "ください", "onegaishimasu", "おねがい", "お願", "hai", "はい", "mai", "まい", "枚"],
        grammarTip: "Decline a bag politely like a local with 袋はいらないです or 大丈夫です (or ask for one with 一枚お願いします).",
        quickReplies: [
          {
            jp: "袋はいらないです。大丈夫です。",
            romaji: "Fukuro wa iranai desu. Daijoubu desu.",
            en: "No bag needed, I'm good."
          },
          {
            jp: "あ、大丈夫です！マイバッグあるので。",
            romaji: "A, daijoubu desu! Maibaggu aru no de.",
            en: "Oh, I'm good! I have my own bag."
          },
          {
            jp: "すみません、小さいの一枚お願いします。",
            romaji: "Sumimasen, chiisai no ichimai onegaishimasu.",
            en: "Excuse me, one small bag please."
          }
        ],
        feedbackGood: "Spot on! 袋はいらないです and 大丈夫です keep the checkout line moving naturally.",
        feedbackCoach: "Reply using 袋はいらないです / 大丈夫です (no bag) or 一枚お願いします (one bag)."
      },
      {
        botJp: "承知[しょうち]しました。ポイントカードはお持[も]ちですか。",
        botRomaji: "Shouchi shimashita. Pointo kaado wa omochi desu ka.",
        botEn: "Got it. Do you have a point card with you?",
        expectedKeywords: ["motte", "もって", "持", "nai", "ない", "daijoubu", "だいじょうぶ", "大丈夫", "hai", "はい", "arimasu", "あります", "apuri", "アプリ", "onegaishimasu", "おねがい", "お願"],
        grammarTip: "Say you don't have a store card casually-politely with 持ってないです (instead of stiff 持っていません).",
        quickReplies: [
          {
            jp: "あ、持ってないです。",
            romaji: "A, motte nai desu.",
            en: "Oh, I don't have one."
          },
          {
            jp: "ポイントカードは大丈夫です。",
            romaji: "Pointo kaado wa daijoubu desu.",
            en: "No point card needed, thanks."
          },
          {
            jp: "はい、アプリあります！お願いします。",
            romaji: "Hai, apuri arimasu! Onegaishimasu.",
            en: "Yes, I have the app! Here you go."
          }
        ],
        feedbackGood: "Nice! 持ってないです is the exact phrasing locals use every single day at checkout.",
        feedbackCoach: "Answer with 持ってないです / 大丈夫です, or say アプリあります if you have one."
      },
      {
        botJp: "お会計[かいけい]六百八十円[ろっぴゃくはちじゅうえん]になります。レシートはご入用[にゅうよう]ですか。",
        botRomaji: "Okaikei roppyaku-hachijuu-en ni narimasu. Reshiito wa gonyuuyou desu ka.",
        botEn: "Your total comes to 680 yen. Would you like your receipt?",
        expectedKeywords: ["daijoubu", "だいじょうぶ", "大丈夫", "iranai", "いらない", "onegaishimasu", "おねがい", "お願", "kudasai", "ください", "arigatou", "ありがとう", "suica", "スイカ", "kaado", "カード", "genkin", "げんきん", "現金", "hai", "はい"],
        grammarTip: "Even when clerks use keigo like ご入用ですか, answer naturally with レシートは大丈夫です or はい、お願いします.",
        quickReplies: [
          {
            jp: "レシートは大丈夫です。Suicaでお願いします！",
            romaji: "Reshiito wa daijoubu desu. Suica de onegaishimasu!",
            en: "No receipt needed. Paying with Suica, please!"
          },
          {
            jp: "はい、お願いします。ありがとうございます。",
            romaji: "Hai, onegaishimasu. Arigatou gozaimasu.",
            en: "Yes, please. Thank you!"
          },
          {
            jp: "レシートはいらないです。カードで払えますか？",
            romaji: "Reshiito wa iranai desu. Kaado de haraemasu ka?",
            en: "I don't need the receipt. Can I pay by card?"
          }
        ],
        feedbackGood: "Checkout complete like a Tokyo regular! You handled all four rapid-fire konbini questions effortlessly.",
        feedbackCoach: "Let Ren know whether you want the receipt (大丈夫です / お願いします) and how you're paying."
      }
    ]
  },

  {
    id: "local-02",
    lesson: 3,
    style: "local",
    title: "Local Ramen Shop",
    level: "Local Talk",
    persona: "Master Kenta at Menya Kaze",
    setting: "A warm 10-seat neighborhood ramen counter where regulars call out noodle firmness and toppings.",
    turns: [
      {
        botJp: "いらっしゃい！お一人[ひとり]ですか。奥[おく]のカウンター、空[あ]いてますよ。",
        botRomaji: "Irasshai! Ohitori desu ka. Oku no kauntaa, aitemasu yo.",
        botEn: "Welcome in! Just one? There's an open seat at the back of the counter.",
        expectedKeywords: ["suwatte", "すわって", "座", "ii desu", "いいです", "onegaishimasu", "おねがい", "お願", "hai", "はい", "arigatou", "ありがとう", "hitori", "ひとり", "一人", "koko", "ここ", "kauntaa", "カウンター"],
        grammarTip: "Confirm an open counter seat naturally with ここ座ってもいいですか？ or はい、お願いします！",
        quickReplies: [
          {
            jp: "はい、一人です。ここ座ってもいいですか？",
            romaji: "Hai, hitori desu. Koko suwatte mo ii desu ka?",
            en: "Yes, just one. Is it okay if I sit here?"
          },
          {
            jp: "ありがとうございます！ここお願いします。",
            romaji: "Arigatou gozaimasu! Koko onegaishimasu.",
            en: "Thank you! I'll take this seat."
          },
          {
            jp: "あ、奥のカウンターでお願いします！",
            romaji: "A, oku no kauntaa de onegaishimasu!",
            en: "Oh, the back counter works great, thanks!"
          }
        ],
        feedbackGood: "Smooth start! Asking ここ座ってもいいですか？ or confirming with お願いします fits right in.",
        feedbackCoach: "Reply that you're one person or check if you can sit there using ここ座ってもいいですか？"
      },
      {
        botJp: "どうぞどうぞ！今日[きょう]は醤油[しょうゆ]ラーメンですね。麺[めん]の硬[かた]さやトッピングはどうしますか。",
        botRomaji: "Douzo douzo! Kyou wa shouyu raamen desu ne. Men no katasa ya toppingu wa dou shimasu ka.",
        botEn: "Go right ahead! Today's the soy sauce ramen, right? How would you like your noodle firmness or toppings?",
        expectedKeywords: ["katame", "かため", "硬め", "futsuu", "ふつう", "普通", "yawarakame", "やわらかめ", "柔らかめ", "ajitama", "あじたま", "味玉", "chaashuu", "チャーシュー", "negi", "ねぎ", "ネギ", "onegaishimasu", "おねがい", "お願", "osusume", "おすすめ"],
        grammarTip: "Use short customization words + でお願いします: 硬め (firm), 普通 (regular), or 味玉 (seasoned egg).",
        quickReplies: [
          {
            jp: "麺は硬めで、味玉トッピングお願いします！",
            romaji: "Men wa katame de, ajitama toppingu onegaishimasu!",
            en: "Firm noodles, and please add a seasoned egg!"
          },
          {
            jp: "全部普通でお願いします。",
            romaji: "Zenbu futsuu de onegaishimasu.",
            en: "Regular for everything, please."
          },
          {
            jp: "おすすめはありますか？麺は硬めがいいです。",
            romaji: "Osusume wa arimasu ka? Men wa katame ga ii desu.",
            en: "Any recommendations? I'd like firm noodles."
          }
        ],
        feedbackGood: "Pro move! Ordering 硬めで and 味玉トッピングお願いします sounds just like a regular.",
        feedbackCoach: "Choose noodle firmness like 硬め (firm) or 普通 (regular), or add a topping like 味玉 with お願いします."
      },
      {
        botJp: "お待[ま]たせ！硬[かた]め、味玉[あじたま]入[い]りです。お水[みず]のおかわりや、別[べつ]の追加[ついか]はいりますか。",
        botRomaji: "Omatase! Katame, ajitama iri desu. Omizu no okawari ya, betsu no tsuika wa irimasu ka.",
        botEn: "Sorry for the wait! Firm noodles with seasoned egg. Need a water refill or any extras?",
        expectedKeywords: ["mizu", "みず", "水", "ippai", "いっぱい", "一杯", "kaedama", "かえだま", "替玉", "替え玉", "gyouza", "ぎょうざ", "餃子", "daijoubu", "だいじょうぶ", "大丈夫", "onegaishimasu", "おねがい", "お願", "oishisou", "おいしそう"],
        grammarTip: "Ask for a refill with お水もう一杯お願いします, extra noodles with 替え玉, or politely pass with 大丈夫です.",
        quickReplies: [
          {
            jp: "あ、お水もう一杯お願いします！",
            romaji: "A, omizu mou ippai onegaishimasu!",
            en: "Oh, could I get one more glass of water, please!"
          },
          {
            jp: "おいしそう！今は大丈夫です。あとで替え玉お願いするかも！",
            romaji: "Oishisou! Ima wa daijoubu desu. Ato de kaedama onegai suru kamo!",
            en: "Looks delicious! Good for now—might ask for extra noodles later!"
          },
          {
            jp: "すみません、餃子も一皿追加でお願いします。",
            romaji: "Sumimasen, gyouza mo hitosara tsuika de onegaishimasu.",
            en: "Excuse me, could I add a plate of gyoza too?"
          }
        ],
        feedbackGood: "Awesome! もう一杯お願いします and 〜するかも ('might do...') are super natural conversational touches.",
        feedbackCoach: "Ask for another glass (お水もう一杯お願いします), add a side (餃子/替え玉), or say 大丈夫です."
      },
      {
        botJp: "お味[あじ]、いかがでしたか。お会計[かいけい]は入口[いりぐち]のレジで大丈夫[だいじょうぶ]ですよ！",
        botRomaji: "Oaji, ikaga deshita ka. Okaikei wa iriguchi no reji de daijoubu desu yo!",
        botEn: "How was the flavor? You can pay right at the register by the entrance!",
        expectedKeywords: ["gochisousama", "ごちそうさま", "oishikatta", "おいしかった", "meccha", "めっちゃ", "arigatou", "ありがとう", "kaikei", "かいけい", "会計", "mata", "また"],
        grammarTip: "Always thank the chef when leaving with ごちそうさまでした！ (often paired with めっちゃおいしかったです！).",
        quickReplies: [
          {
            jp: "ごちそうさまでした！めっちゃおいしかったです！",
            romaji: "Gochisousama deshita! Meccha oishikatta desu!",
            en: "Thank you for the meal! It was super delicious!"
          },
          {
            jp: "最高においしかったです。ごちそうさまでした！",
            romaji: "Saikou ni oishikatta desu. Gochisousama deshita!",
            en: "It was unbelievably good. Thanks for the meal!"
          },
          {
            jp: "お会計お願いします！また来ます、ごちそうさまでした。",
            romaji: "Okaikei onegaishimasu! Mata kimasu, gochisousama deshita.",
            en: "Check please! I'll come again—thanks for the meal!"
          }
        ],
        feedbackGood: "Heartwarming finish! Every ramen master beams when they hear ごちそうさまでした！おいしかったです！",
        feedbackCoach: "Wrap up warmly with ごちそうさまでした and tell Kenta it was delicious (おいしかったです)."
      }
    ]
  },

  {
    id: "local-03",
    lesson: 6,
    style: "local",
    title: "Tokyo Station Directions & IC Card",
    level: "Local Talk",
    persona: "Station Staff Mika at Tokyo Station North Gate",
    setting: "Standing beside the ticket gates as commuters stream toward the Yamanote Line platforms.",
    turns: [
      {
        botJp: "こんにちは！何[なに]かお困[こま]りですか？どちらまで行[い]かれますか。",
        botRomaji: "Konnichiwa! Nanika okomari desu ka? Dochira made ikaremasu ka.",
        botEn: "Hello! Need any help? Where are you heading?",
        expectedKeywords: ["docchi", "どっち", "doko", "どこ", "yamanote", "やまのて", "山手", "shibuya", "しぶや", "渋谷", "shinjuku", "しんじゅく", "新宿", "hoomu", "ホーム", "noriba", "のりば", "乗り場", "tte", "って", "sumimasen", "すみません"],
        grammarTip: "Instead of stiff 〜はどこにありますか, locals ask commuters and station staff [Destination] ってどっちですか？",
        quickReplies: [
          {
            jp: "すみません、山手線のホームってどっちですか？",
            romaji: "Sumimasen, Yamanote-sen no hoomu tte docchi desu ka?",
            en: "Excuse me, which way is the Yamanote Line platform?"
          },
          {
            jp: "渋谷に行きたいんですけど、乗り場ってどっちですか？",
            romaji: "Shibuya ni ikitai n desu kedo, noriba tte docchi desu ka?",
            en: "I want to go to Shibuya—which way is the platform?"
          },
          {
            jp: "新宿方面の電車って、ここまっすぐですか？",
            romaji: "Shinjuku houmen no densha tte, koko massugu desu ka?",
            en: "Is the train toward Shinjuku straight ahead here?"
          }
        ],
        feedbackGood: "Natural and crisp! Using ってどっちですか？ and 〜んですけど gets quick, friendly help in busy stations.",
        feedbackCoach: "Ask which way your train or platform is using 〜ってどっちですか？"
      },
      {
        botJp: "山手線[やまのてせん]はあっちの緑[みどり]の案内[あんない]を右[みぎ]ですよ！改札[かいさつ]を通[とお]る前[まえ]に、他[ほか]に大丈夫[だいじょうぶ]ですか。",
        botRomaji: "Yamanote-sen wa acchi no midori no annai o migi desu yo! Kaisatsu o tooru mae ni, hoka ni daijoubu desu ka.",
        botEn: "The Yamanote Line is right past that green sign over there! Before going through the gates, all set with everything else?",
        expectedKeywords: ["chaaji", "チャージ", "suica", "スイカ", "pasmo", "パスモ", "kenbaiki", "けんばいき", "券売機", "doko", "どこ", "dou", "どう", "oshiete", "おしえて", "教えて", "tarinai", "たりない", "足りない"],
        grammarTip: "Adding money to an IC transit card (Suica/PASMO) is called チャージ. Ask チャージってどこでできますか？",
        quickReplies: [
          {
            jp: "あ、Suicaのチャージってどこでできますか？",
            romaji: "A, Suica no chaaji tte doko de dekimasu ka?",
            en: "Oh, where can I top up my Suica?"
          },
          {
            jp: "残高が足りないみたいで…チャージのやり方、教えてもらえますか？",
            romaji: "Zandaka ga tarinai mitai de... chaaji no yarikata, oshiete moraemasu ka?",
            en: "Looks like my balance is low... could you show me how to top it up?"
          },
          {
            jp: "PASMOにチャージしたいんですけど、あの券売機でいいですか？",
            romaji: "PASMO ni chaaji shitai n desu kedo, ano kenbaiki de ii desu ka?",
            en: "I want to top up my PASMO—is that ticket machine okay?"
          }
        ],
        feedbackGood: "Great local vocab! Saying チャージってどこでできますか？ is exactly what commuters ask.",
        feedbackCoach: "Ask about topping up your Suica/PASMO using チャージ and どこでできますか or やり方."
      },
      {
        botJp: "すぐ左手[ひだりて]のピンクの券売機[けんばいき]でチャージできますよ。あ、現金[げんきん]はお持[も]ちですか。スマホのモバイルSuicaですか。",
        botRomaji: "Sugu hidarite no pinku no kenbaiki de chaaji dekimasu yo. A, genkin wa omochi desu ka. Sumaho no Mobairu Suica desu ka.",
        botEn: "You can top up at the pink ticket machine right on your left! Do you have cash on you, or Mobile Suica on your phone?",
        expectedKeywords: ["genkin", "げんきん", "現金", "motte", "もって", "持", "kaado", "カード", "mobairu", "モバイル", "sumaho", "スマホ", "daijoubu", "だいじょうぶ", "大丈夫", "wakarimashita", "わかりました", "分かりました", "arimasu", "あります"],
        grammarTip: "Physical IC top-up machines mostly take cash (現金). Confirm casually-politely with 現金持ってます or 分かりました.",
        quickReplies: [
          {
            jp: "あ、現金持ってます！ピンクの機械ですね。",
            romaji: "A, genkin mottemasu! Pinku no kikai desu ne.",
            en: "Oh, I have cash! The pink machine, got it."
          },
          {
            jp: "カードのSuicaで、現金あるので大丈夫です！",
            romaji: "Kaado no Suica de, genkin aru no de daijoubu desu!",
            en: "It's a physical Suica card. I have cash so I'm good!"
          },
          {
            jp: "分かりました、今すぐやってみます！",
            romaji: "Wakarimashita, ima sugu yatte mimasu!",
            en: "Got it, I'll go try it right now!"
          }
        ],
        feedbackGood: "Nice contraction with 持ってます (dropping the い in 持っています) and super natural confirmation!",
        feedbackCoach: "Tell Mika if you have cash (現金あります/持ってます) or confirm you understood (分かりました)."
      },
      {
        botJp: "千円札[せんえんさつ]を入[い]れて「チャージ」を押[お]すだけなので簡単[かんたん]ですよ！気[き]をつけていってらっしゃい。",
        botRomaji: "Senen-satsu o irete 'Chaaji' o osu dake na no de kantan desu yo! Ki o tsukete itterasshai.",
        botEn: "You just insert a 1,000-yen bill and tap 'Charge', so it's super easy! Have a safe trip.",
        expectedKeywords: ["tasukari", "たすかり", "助", "arigatou", "ありがとう", "ittekimasu", "いってきます", "行ってきます", "wakariyasui", "わかりやすい", "分かりやすい", "sumimasen", "すみません"],
        grammarTip: "When someone helps you out in public, 助かりました！ ('That was a huge help!') feels extra warm alongside ありがとうございます.",
        quickReplies: [
          {
            jp: "わあ、すごく助かりました！ありがとうございます！",
            romaji: "Waa, sugoku tasukarimashita! Arigatou gozaimasu!",
            en: "Whoa, that helped so much! Thank you!"
          },
          {
            jp: "分かりやすいです！ありがとうございます、行ってきます！",
            romaji: "Wakariyasui desu! Arigatou gozaimasu, ittekimasu!",
            en: "Super easy to follow! Thank you, I'm off!"
          },
          {
            jp: "すみません、本当に助かりました！",
            romaji: "Sumimasen, hontou ni tasukarimashita!",
            en: "Excuse me—that really saved me, thank you!"
          }
        ],
        feedbackGood: "Awesome! 助かりました is a true local favorite for thanking anyone who went out of their way to help.",
        feedbackCoach: "Thank Mika warmly using 助かりました or ありがとうございます (or reply 行ってきます to いってらっしゃい)."
      }
    ]
  },

  {
    id: "local-04",
    lesson: 8,
    style: "local",
    title: "Making Weekend Plans with a Friend",
    level: "Local Talk",
    persona: "Close Friend Sora (via LINE Chat)",
    setting: "Thursday evening chat planning where to hang out this coming Saturday.",
    turns: [
      {
        botJp: "おつかれ〜！今週末[こんしゅうまつ]さ、天気[てんき]めっちゃいいらしいよ。どこ行[い]く？",
        botRomaji: "Otsukare~! Konshuumatsu sa, tenki meccha ii rashii yo. Doko iku?",
        botEn: "Hey, good work today! Looks like the weather's gonna be awesome this weekend. Where should we go?",
        expectedKeywords: ["ikokka", "いこっか", "行こっか", "ikou", "いこう", "行こう", "ii ne", "いいね", "doko", "どこ", "shimokita", "しもきた", "下北", "kafe", "カフェ", "kooen", "こうえん", "公園", "dou suru", "どうする", "omotte", "おもって", "思って"],
        grammarTip: "With friends, skip ます/か completely: suggest plans with 〜行こっか？ ('Shall we go?') or 〜かなと思って.",
        quickReplies: [
          {
            jp: "おつかれ！下北沢のカフェとか行こっか？",
            romaji: "Otsukare! Shimokitazawa no kafe toka ikokka?",
            en: "Hey! Wanna hit up a café in Shimokitazawa or something?"
          },
          {
            jp: "いいね！公園でピクニックどうする？",
            romaji: "Ii ne! Kouen de pikunikku dou suru?",
            en: "Nice! What do you think about a park picnic?"
          },
          {
            jp: "んー、どうする？海の方に行こうかなと思って！",
            romaji: "Nn, dou suru? Umi no hou ni ikou ka na to omotte!",
            en: "Hmm, what should we do? I was thinking maybe heading toward the beach!"
          }
        ],
        feedbackGood: "Super natural friend banter! 〜行こっか？ and 〜かなと思って sound just like real LINE messages.",
        feedbackCoach: "Suggest a weekend spot casually using 〜行こっか, どうする？, or 〜かなと思って."
      },
      {
        botJp: "おお、めっちゃいいね！ちょうどそのあたり、行[い]ってみたいパン屋[や]さんがあるんだよね。最近[さいきん]パン食[た]べてる？",
        botRomaji: "Oo, meccha ii ne! Choudo sono atari, itte mitai pan'ya-san ga aru n da yo ne. Saikin pan tabeteru?",
        botEn: "Ooh, I love that! Right around there, there's actually a bakery I've been wanting to try. Have you been eating much bread lately?",
        expectedKeywords: ["teru", "てる", "maji", "マジ", "honto", "ほんと", "本当", "tabete", "たべて", "食べ", "shitte", "しって", "知", "ikitai", "いきたい", "行きたい", "ii ne", "いいね", "hamatte", "はまって", "ハマって"],
        grammarTip: "Notice how 〜ている contracts to 〜てる in casual chat: 食べてる ('eating'), 知ってる ('I know it'), ハマってる ('hooked on').",
        quickReplies: [
          {
            jp: "マジで？最近めっちゃパン食べてるよ！そこ行こっか！",
            romaji: "Maji de? Saikin meccha pan tabeteru yo! Soko ikokka!",
            en: "Seriously? I've been eating so much bread lately! Let's go there!"
          },
          {
            jp: "あ、そのお店知ってるかも！友達も行ってるって言ってた！",
            romaji: "A, sono omise shitteru kamo! Tomodachi mo itteru tte itteta!",
            en: "Oh, I might know that place! My friend said they go there too!"
          },
          {
            jp: "いいね！最近クロワッサンにハマってるんだよね。",
            romaji: "Ii ne! Saikin kurowassan ni hamatteru n da yo ne.",
            en: "Nice! I've been super into croissants lately."
          }
        ],
        feedbackGood: "Love the contractions! 食べてる, 知ってる, and 〜って言ってた ('said that...') flow just like native speech.",
        feedbackCoach: "React with マジで？ / いいね！ and try a 〜てる contraction like 食べてる, 知ってる, or 行ってる."
      },
      {
        botJp: "わあ、人気[にんき]のお店[みせ]だから、昼[ひる]すぎには売[う]り切[き]れちゃうかも！午前中[ごぜんちゅう]に集[あつ]まる？",
        botRomaji: "Waa, ninki no omise da kara, hirusugi ni wa urikirechau kamo! Gozenchuu ni atsumaru?",
        botEn: "Whoa, it's a popular spot, so they might sell out past noon! Wanna meet up in the morning?",
        expectedKeywords: ["chau", "ちゃう", "chatta", "ちゃった", "nakya", "なきゃ", "toku", "とく", "toite", "といて", "okiru", "おきる", "起きる", "okite", "おきて", "起き", "ii yo", "いいよ", "ryoukai", "りょうかい", "了解", "juuji", "じゅうじ", "十時"],
        grammarTip: "Mix in spoken contractions: 〜ちゃう (might end up happening), 〜なきゃ (gotta do), or 〜とく (do ahead of time).",
        quickReplies: [
          {
            jp: "了解！じゃあ十時前に起きなきゃだね。場所調べとくね！",
            romaji: "Ryoukai! Jaa juu-ji mae ni okinakya da ne. Basho shirabetoku ne!",
            en: "Got it! Guess I gotta wake up before 10 then. I'll look up the location ahead of time!"
          },
          {
            jp: "売り切れちゃうのやだね！早めに行こっか。",
            romaji: "Urikirechau no ya da ne! Hayame ni ikokka.",
            en: "Selling out would stink! Let's go on the earlier side."
          },
          {
            jp: "いいよ！朝ごはん食べすぎないようにしとく！",
            romaji: "Ii yo! Asagohan tabesuginai you ni shitoku!",
            en: "Sounds good! I'll make sure not to eat too big a breakfast beforehand!"
          }
        ],
        feedbackGood: "Pro-tier contractions! 起きなきゃ and 調べとく ('look it up ahead of time') sound super authentic.",
        feedbackCoach: "Reply about meeting in the morning using 〜なきゃ (gotta), 〜とく (in advance), or 〜ちゃう."
      },
      {
        botJp: "さんきゅー！じゃあ土曜[どよう]の朝[あさ]十時[じゅうじ]、改札[かいさつ]の前[まえ]ね。また近[ちか]づいたら連絡[れんらく]するね！",
        botRomaji: "Sankyuu! Jaa doyou no asa juu-ji, kaisatsu no mae ne. Mata chikazuitara renraku suru ne!",
        botEn: "Thanks! So Saturday at 10 AM in front of the ticket gates, right? I'll message you again when it's closer!",
        expectedKeywords: ["renraku", "れんらく", "連絡", "jaa ne", "じゃあね", "mata", "また", "tanoshimi", "たのしみ", "楽しみ", "ryoukai", "りょうかい", "了解", "ok", "オッケー", "おっけー", "arigato", "ありがと"],
        grammarTip: "Friends end LINE chats casually with 了解！, またあとで連絡するね, and じゃあね！ (never さようなら).",
        quickReplies: [
          {
            jp: "了解！またあとで連絡するね。じゃあね！",
            romaji: "Ryoukai! Mata ato de renraku suru ne. Jaa ne!",
            en: "Got it! I'll text you later. Catch ya!"
          },
          {
            jp: "オッケー、楽しみ！また土曜日ね！",
            romaji: "Okkee, tanoshimi! Mata doyoubi ne!",
            en: "Okay, can't wait! See you Saturday!"
          },
          {
            jp: "はーい、じゃあまた連絡するね！おやすみ〜。",
            romaji: "Haai, jaa mata renraku suru ne! Oyasumi~.",
            en: "Yep, I'll message you later! Night~"
          }
        ],
        feedbackGood: "Zero textbook stiffness! You texted and made plans like a genuine friend in Japan.",
        feedbackCoach: "Wrap up casually with 了解 / オッケー, 連絡するね, or じゃあね / またね."
      }
    ]
  },

  {
    id: "local-05",
    lesson: 10,
    style: "local",
    title: "Izakaya Group Order",
    level: "Local Talk",
    persona: "Energetic Server Daiki at Toriyoshi Izakaya",
    setting: "A lively lantern-lit izakaya table with friends ready to order drinks and share small plates.",
    turns: [
      {
        botJp: "いらっしゃいませ！四名様[よんめいさま]ですね。お飲[の]み物[もの]はお決[き]まりですか。",
        botRomaji: "Irasshaimase! Yonmei-sama desu ne. Onomimono wa okimari desu ka.",
        botEn: "Welcome! Party of four, right? Have you decided on your drinks?",
        expectedKeywords: ["toriaezu", "とりあえず", "nama", "なま", "生", "biiru", "ビール", "uuroncha", "ウーロン茶", "ocha", "おちゃ", "お茶", "haibooru", "ハイボール", "onegaishimasu", "おねがい", "お願", "hitotsu", "ひとつ", "一つ", "futatsu", "ふたつ", "二つ"],
        grammarTip: "At izakaya, groups order drinks first before browsing food using とりあえず〜でお願いします.",
        quickReplies: [
          {
            jp: "とりあえず生ビール二つと、ウーロン茶二つでお願いします！",
            romaji: "Toriaezu nama biiru futatsu to, uuroncha futatsu de onegaishimasu!",
            en: "To start, two draft beers and two oolong teas, please!"
          },
          {
            jp: "とりあえず、ハイボールと緑茶をお願いします！",
            romaji: "Toriaezu, haibooru to ryokucha o onegaishimasu!",
            en: "For starters, a highball and a green tea, please!"
          },
          {
            jp: "まずとりあえず、人数分のソフトドリンクでお願いします。",
            romaji: "Mazu toriaezu, ninzuubun no sofuto dorinku de onegaishimasu.",
            en: "First off, let's do soft drinks for everyone, please."
          }
        ],
        feedbackGood: "Classic izakaya opening! とりあえず + drinks + でお願いします sets the night rolling.",
        feedbackCoach: "Order starter drinks using とりあえず + [drink] + でお願いします."
      },
      {
        botJp: "かしこまりました！お通[とお]しの後[あと]、お料理[りょうり]もご一緒[いっしょ]にいかがですか。",
        botRomaji: "Kashikomarimashita! Otooshi no ato, oryouri mo goissho ni ikaga desu ka.",
        botEn: "Got it! Along with the table appetizer, would you like to order some dishes too?",
        expectedKeywords: ["osusume", "おすすめ", "edamame", "えだまめ", "枝豆", "karaage", "からあげ", "唐揚", "yakitori", "やきとり", "焼き鳥", "onegaishimasu", "おねがい", "お願", "sarada", "サラダ", "poteto", "ポテト", "hitosara", "ひとさら", "一皿"],
        grammarTip: "Izakaya plates are meant for sharing! Ask 今日のおすすめってありますか？ or order classics like 枝豆 and 唐揚げ.",
        quickReplies: [
          {
            jp: "今日のおすすめってありますか？あと、枝豆と唐揚げお願いします！",
            romaji: "Kyou no osusume tte arimasu ka? Ato, edamame to karaage onegaishimasu!",
            en: "Do you have any specials today? Also, edamame and fried chicken please!"
          },
          {
            jp: "焼き鳥の盛り合わせと、ポテトサラダ一つお願いします。",
            romaji: "Yakitori no moriawase to, poteto sarada hitotsu onegaishimasu.",
            en: "One assorted yakitori platter and one potato salad, please."
          },
          {
            jp: "唐揚げとサラダをみんなで分けようと思います。おすすめもありますか？",
            romaji: "Karaage to sarada o minna de wakeyou to omoimasu. Osusume mo arimasu ka?",
            en: "We're gonna share karaage and salad. Any other recommendations?"
          }
        ],
        feedbackGood: "Spot on! Ordering shareable plates like 枝豆 and 唐揚げ while asking おすすめ is completely natural dining.",
        feedbackCoach: "Ask about today's recommendations (おすすめ) or order shareable plates like 枝豆 / 唐揚げ / 焼き鳥."
      },
      {
        botJp: "おすすめは炙[あぶ]りサーモンですよ！あ、グラスが空[あ]きそうですね。追加[ついか]のお飲[の]み物[もの]はいかがですか。",
        botRomaji: "Osusume wa aburi saamon desu yo! A, gurasu ga akisou desu ne. Tsuika no onomimono wa ikaga desu ka.",
        botEn: "Our top recommendation is seared salmon! Oh, looks like your glasses are getting empty. Another round of drinks?",
        expectedKeywords: ["mou ippai", "もういっぱい", "もう一杯", "onaji", "おなじ", "同じ", "okawari", "おかわり", "daijoubu", "だいじょうぶ", "大丈夫", "onegaishimasu", "おねがい", "お願", "saamon", "サーモン", "kudasai", "ください"],
        grammarTip: "Order another round smoothly with すみません、同じのもう一杯お願いします ('One more of the same!').",
        quickReplies: [
          {
            jp: "すみません、同じのもう一杯お願いします！あと炙りサーモンも！",
            romaji: "Sumimasen, onaji no mou ippai onegaishimasu! Ato aburi saamon mo!",
            en: "Excuse me, one more of the same please! And seared salmon too!"
          },
          {
            jp: "あ、ウーロン茶もう一杯お願いします！",
            romaji: "A, uuroncha mou ippai onegaishimasu!",
            en: "Oh, one more oolong tea, please!"
          },
          {
            jp: "飲み物は今大丈夫です！サーモンだけ追加でお願いします。",
            romaji: "Nomimono wa ima daijoubu desu! Saamon dake tsuika de onegaishimasu.",
            en: "We're good on drinks for now! Just add the salmon, please."
          }
        ],
        feedbackGood: "Smooth ordering! 同じのもう一杯 sounds effortless at any Japanese table.",
        feedbackCoach: "Order another drink with もう一杯お願いします (or 同じのもう一杯), or pass politely with 大丈夫です."
      },
      {
        botJp: "お料理[りょうり]は以上[いじょう]でよろしいでしょうか。他[ほか]にご注文[ちゅうもん]はありますか。",
        botRomaji: "Oryouri wa ijou de yoroshii deshou ka. Hoka ni gochuumon wa arimasu ka.",
        botEn: "Will that be everything for food? Would you like to order anything else?",
        expectedKeywords: ["kaikei", "かいけい", "会計", "betsu", "べつ", "別", "issho", "いっしょ", "一緒", "warikan", "わりかん", "割り勘", "gochisousama", "ごちそうさま", "onegaishimasu", "おねがい", "お願", "daijoubu", "だいじょうぶ", "大丈夫"],
        grammarTip: "Finish with お会計お願いします！ You can also ask 別々でできますか？ ('Can we pay separately?') or mention 割り勘 (splitting evenly).",
        quickReplies: [
          {
            jp: "大丈夫です！すみません、お会計お願いします。別々でできますか？",
            romaji: "Daijoubu desu! Sumimasen, okaikei onegaishimasu. Betsubetsu de dekimasu ka?",
            en: "We're good! Excuse me, check please. Can we pay separately?"
          },
          {
            jp: "はい、大丈夫です。お会計お願いします！みんなで割り勘にします。",
            romaji: "Hai, daijoubu desu. Okaikei onegaishimasu! Minna de warikan ni shimasu.",
            en: "Yes, we're all set. Check please! We'll split it evenly."
          },
          {
            jp: "全部おいしかったです！お会計お願いします、ごちそうさまでした！",
            romaji: "Zenbu oishikatta desu! Okaikei onegaishimasu, gochisousama deshita!",
            en: "Everything was delicious! Check please—thanks for the meal!"
          }
        ],
        feedbackGood: "Outstanding! You hosted an entire izakaya round from とりあえず to お会計 and 割り勘.",
        feedbackCoach: "Wrap up by asking for the check with お会計お願いします (and optionally asking about 別々 / 割り勘)."
      }
    ]
  },

  {
    id: "local-06",
    lesson: 12,
    style: "local",
    title: "Checking In & Politely Declining a Sales Pitch",
    level: "Local Talk",
    persona: "Friendly Store Promoter Rina at a Mobile Kiosk",
    setting: "Near a busy shopping arcade entrance where a cheerful promoter asks if you have a minute for a promo plan.",
    turns: [
      {
        botJp: "すみません、今[いま]お時間[じかん]いいですか？新[あたら]しいスマホプランのご案内[あんない]をしているんですが…",
        botRomaji: "Sumimasen, ima ojikan ii desu ka? Atarashii sumaho puran no goannai o shite iru n desu ga...",
        botEn: "Excuse me, do you have a minute right now? We're sharing info about a new smartphone plan...",
        expectedKeywords: ["chotto", "ちょっと", "sumimasen", "すみません", "isogashii", "いそがしい", "忙しい", "isoidete", "いそいでて", "急いでて", "jikan", "じかん", "時間", "daijoubu", "だいじょうぶ", "大丈夫", "kekk", "けっこ", "結構", "n desu", "んです"],
        grammarTip: "When declining a street pitch, locals avoid a blunt 'No'—soften it with 〜はちょっと…すみません or give quick context using 〜んですよね.",
        quickReplies: [
          {
            jp: "あ、すみません、今ちょっと急いでて…すみません！",
            romaji: "A, sumimasen, ima chotto isoidete... sumimasen!",
            en: "Oh, sorry, I'm actually in a bit of a hurry right now... sorry!"
          },
          {
            jp: "すみません、スマホのプランはちょっと大丈夫です。",
            romaji: "Sumimasen, sumaho no puran wa chotto daijoubu desu.",
            en: "Sorry, I'm all good on phone plans."
          },
          {
            jp: "あ、今ちょうど待ち合わせがあるんですよね…すみません！",
            romaji: "A, ima choudo machiawase ga aru n desu yo ne... sumimasen!",
            en: "Oh, I actually have someone waiting to meet me right now... sorry!"
          }
        ],
        feedbackGood: "Graceful dodge! Trailing off with ちょっと… or giving light context with 〜んですよね keeps everything polite.",
        feedbackCoach: "Decline softly without sounding harsh using ちょっと… + すみません or 大丈夫です."
      },
      {
        botJp: "あ、お急[いそ]ぎのところすみません！パンフレットだけでも、もしよかったらお持[も]ちになりませんか。",
        botRomaji: "A, oisogi no tokoro sumimasen! Panfuretto dake demo, moshi yokattara omochi ni narimasen ka.",
        botEn: "Oh, sorry to bother you when you're in a hurry! If you'd like, would you care to take just a brochure?",
        expectedKeywords: ["chotto", "ちょっと", "daijoubu", "だいじょうぶ", "大丈夫", "sumimasen", "すみません", "tasukari", "たすかり", "助", "arigatou", "ありがとう", "kekk", "けっこ", "結構", "onegaishimasu", "おねがい", "お願"],
        grammarTip: "Decline politely again with ちょっと大丈夫です, or accept gracefully with ありがとうございます / 助かります.",
        quickReplies: [
          {
            jp: "あ、すみません、それもちょっと大丈夫です！",
            romaji: "A, sumimasen, sore mo chotto daijoubu desu!",
            en: "Oh, sorry, I'm good on that too!"
          },
          {
            jp: "パンフレットだけなら大丈夫です。ありがとうございます！",
            romaji: "Panfuretto dake nara daijoubu desu. Arigatou gozaimasu!",
            en: "Just the brochure is fine. Thank you!"
          },
          {
            jp: "気を使ってくれて助かりますが、今は大丈夫です。すみません！",
            romaji: "Ki o tsukatte kurete tasukarimasu ga, ima wa daijoubu desu. Sumimasen!",
            en: "I appreciate the thought, but I'm okay for now. Sorry!"
          }
        ],
        feedbackGood: "Super polished! Balancing 助かります ('I appreciate it') or ちょっと大丈夫です sounds thoughtful and natural.",
        feedbackCoach: "Respond gently to the brochure offer with ちょっと大丈夫です (no thanks) or ありがとうございます."
      },
      {
        botJp: "承知[しょうち]しました！お気[き]になさらず。あ、駅[えき]の工事[こうじ]で東口[ひがしぐち]が混[こ]み合[あ]っているので、西口[にしぐち]を使[つか]うといいみたいですよ。",
        botRomaji: "Shouchi shimashita! Oki ni nasarazu. A, eki no kouji de higashiguchi ga komiatte iru no de, nishiguchi o tsukau to ii mitai desu yo.",
        botEn: "Understood! Please don't worry at all. Oh, by the way, the East Exit is crowded from station construction, so using the West Exit seems like a good idea.",
        expectedKeywords: ["tasukari", "たすかり", "助", "maji", "マジ", "honto", "ほんと", "hontou", "ほんとう", "本当", "sou nan", "そうなん", "oshiete", "おしえて", "教えて", "arigatou", "ありがとう", "naruhodo", "なるほど"],
        grammarTip: "When someone gives a helpful local tip, respond warmly with そうなんですか！すごく助かります ('Oh really! That's a huge help').",
        quickReplies: [
          {
            jp: "え、そうなんですか！教えてくれてすごく助かります！",
            romaji: "E, sou nan desu ka! Oshiete kurete sugoku tasukarimasu!",
            en: "Oh really?! Telling me that helps out so much!"
          },
          {
            jp: "ほんとですか？わあ、助かりました！西口から行ってみます。",
            romaji: "Honto desu ka? Waa, tasukarimashita! Nishiguchi kara itte mimasu.",
            en: "For real? Wow, huge help! I'll try going from the West Exit."
          },
          {
            jp: "なるほど、ありがとうございます！助かります。",
            romaji: "Naruhodo, arigatou gozaimasu! Tasukarimasu.",
            en: "Oh I see, thank you! That really helps."
          }
        ],
        feedbackGood: "Warm and genuine! Combining そうなんですか with 助かります feels effortlessly polite.",
        feedbackCoach: "React to the tip using そうなんですか / ほんとですか and thank Rina with 助かります."
      },
      {
        botJp: "いえいえ、お役[やく]に立[た]ててよかったです！それでは、今日[きょう]もよい一日[いちにち]を。お気[き]をつけて！",
        botRomaji: "Ieie, oyaku ni tatete yokatta desu! Sore de wa, kyou mo yoi ichinichi o. Oki o tsukete!",
        botEn: "Not at all, glad I could help! Well then, have a great day today. Take care!",
        expectedKeywords: ["arigatou", "ありがとう", "otsukare", "おつかれ", "お疲", "shitsurei", "しつれい", "失礼", "sumimasen", "すみません", "ganbatte", "がんばって", "頑張", "tasukari", "たすかり", "助"],
        grammarTip: "Close brief street or shop interactions cleanly with ありがとうございます、失礼します or warm お疲れさまです！",
        quickReplies: [
          {
            jp: "ありがとうございます！お仕事頑張ってくださいね。失礼します！",
            romaji: "Arigatou gozaimasu! Oshigoto ganbatte kudasai ne. Shitsurei shimasu!",
            en: "Thank you! Keep up the great work. Excuse me!"
          },
          {
            jp: "ほんとうに助かりました！では、失礼します。",
            romaji: "Hontou ni tasukarimashita! De wa, shitsurei shimasu.",
            en: "That really helped! Well then, excuse me."
          },
          {
            jp: "ありがとうございます、そちらもお疲れさまです！",
            romaji: "Arigatou gozaimasu, sochira mo otsukaresama desu!",
            en: "Thank you—good work out here to you too!"
          }
        ],
        feedbackGood: "Masterclass in Japanese social grace! You turned down a pitch politely, caught a local tip, and parted warmly.",
        feedbackCoach: "Close politely with ありがとうございます and 失礼します or お疲れさまです."
      }
    ]
  }
];
