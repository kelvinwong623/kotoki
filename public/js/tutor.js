import { TRACK1_LESSONS } from "./data/curriculum-track1.js";
import { TRACK2_LESSONS } from "./data/curriculum-track2.js";
import { ROLEPLAY_SCENARIOS } from "./data/roleplay.js";
import {
  LOCAL_CONVERSATION_SCENARIOS,
  NATURAL_PHRASE_PACKS,
} from "./data/natural-japanese.js";
import {
  getState,
  subscribe,
  updateSettings,
  addXP,
  addCustomCard,
  getCustomCards,
} from "./state.js";
import {
  speakJapanese,
  stripFurigana,
  escapeHtml,
} from "./audio.js";
import {
  renderAlignedMessageHtml,
  bindAlignedHighlights,
} from "./phrase-aligner.js";
import { startAutoSync } from "./cloud-sync.js";

const ALL_LESSONS = [...TRACK1_LESSONS, ...TRACK2_LESSONS];
const FURIGANA_READING_PATTERN =
  /([\u4E00-\u9FFF々ヶヵ〇]+|[ぁ-んァ-ヶーa-zA-Z0-9０-９]+)\[([^\]]+)\]/g;

const PROVIDER_DEFAULT_MODELS = {
  gemini: "gemini-2.5-flash",
  openai: "gpt-4o-mini",
};

const LESSON_PACK_MAP = {
  1: "nat-greetings",
  2: "nat-konbini",
  3: "nat-dining",
  4: "nat-greetings",
  5: "nat-greetings",
  6: "nat-softening",
  7: "nat-contractions",
  8: "nat-friends",
  9: "nat-friends",
  10: "nat-dining",
  11: "nat-softening",
  12: "nat-softening",
  13: "nat-dining",
  14: "nat-konbini",
  15: "nat-contractions",
  16: "nat-softening",
  17: "nat-contractions",
  18: "nat-contractions",
  19: "nat-greetings",
  20: "nat-konbini",
  21: "nat-friends",
  22: "nat-softening",
  23: "nat-friends",
};

// Curated Teach-Through-Conversation turns for lessons without a standalone roleplay scenario
const OFFLINE_LESSON_TURNS = {
  7: [
    {
      jp: "今[いま]、毎日[まいにち]どんなことをしていますか。仕事[しごと]や勉強[べんきょう]はどうですか。",
      romaji: "Ima, mainichi donna koto o shite imasu ka. Shigoto ya benkyou wa dou desu ka.",
      en: "What are you doing these days? How are work and studies going?",
      expectedKeywords: ["imasu", "います", "てい", "てる", "benkyou", "べんきょう", "勉強", "hataraite", "はたらいて", "働", "sunde", "すんで", "住"],
      quickReplies: [
        { jp: "今、毎日日本語を勉強しています。", romaji: "Ima, mainichi nihongo o benkyou shite imasu.", en: "Right now, I'm studying Japanese every day." },
        { jp: "東京の会社で働いています。", romaji: "Toukyou no kaisha de hataraite imasu.", en: "I'm working at a company in Tokyo." },
        { jp: "最近は家で料理を作っています。", romaji: "Saikin wa ie de ryouri o tsukutte imasu.", en: "Lately I've been cooking at home." },
      ],
      feedbackGood: "Great use of the て-form + います to describe your ongoing routine!",
      feedbackCoach: "Try answering with Verb て-form + います (e.g., 日本語を勉強しています).",
    },
    {
      jp: "いいですね！ところで、あなたの町[まち]や住[す]んでいるところはどんな場所[ばしょ]ですか。",
      romaji: "Ii desu ne! Tokorode, anata no machi ya sunde iru tokoro wa donna basho desu ka.",
      en: "Nice! By the way, what is your town or neighborhood like?",
      expectedKeywords: ["ga", "が", "desu", "です", "oishii", "おいしい", "kirei", "きれい", "ooi", "おおい", "多", "benri", "べんり", "便利", "shizuka", "しずか", "静", "hiroi", "ひろい", "広"],
      quickReplies: [
        { jp: "私の町は公園が広いです。", romaji: "Watashi no machi wa kouen ga hiroi desu.", en: "My town has spacious parks." },
        { jp: "ここは電車が便利で、カフェが多いです。", romaji: "Koko wa densha ga benri de, kafe ga ooi desu.", en: "Trains are convenient here, and there are many cafes." },
        { jp: "京都は古いお寺がきれいです。", romaji: "Kyouto wa furui otera ga kirei desu.", en: "Kyoto has beautiful old temples." },
      ],
      feedbackGood: "Spot on! Using X は Y が [Adjective] です highlights specific features smoothly.",
      feedbackCoach: "Use '[Place] は [Feature] が [Adjective] です', such as 電車が便利です.",
    },
    {
      jp: "すてきなところですね！週末[しゅうまつ]、友達[ともだち]に会[あ]いにどこかへ行[い]きますか。",
      romaji: "Suteki na tokoro desu ne! Shuumatsu, tomodachi ni ai ni dokoka e ikimasu ka.",
      en: "Sounds lovely! This weekend, are you going anywhere to meet friends or relax?",
      expectedKeywords: ["ni", "に", "ikimasu", "いきます", "行", "kimasu", "きます", "来", "tabeni", "たべに", "食べに", "kaini", "かいに", "買いに", "aini", "あいに", "会いに", "mini", "みに", "見に"],
      quickReplies: [
        { jp: "カフェへコーヒーを飲みに行きます。", romaji: "Kafe e koohii o nomi ni ikimasu.", en: "I'm going to a cafe to drink coffee." },
        { jp: "渋谷へ友達に会いに行きます。", romaji: "Shibuya e tomodachi ni ai ni ikimasu.", en: "I'm going to Shibuya to meet a friend." },
        { jp: "スーパーへ晩ごはんを買いに行きます。", romaji: "Suupaa e bangohan o kai ni ikimasu.", en: "I'm going to the supermarket to buy dinner." },
      ],
      feedbackGood: "Awesome! Pairing [Place] へ + [Verb ます-stem] に 行く expresses purpose clearly.",
      feedbackCoach: "Remember the pattern: [Place] へ [Verb stem] に 行きます (e.g., 飲みに行きます).",
    },
  ],
  9: [
    {
      jp: "昨日[きのう]の夜[よる]はどうでしたか。面白[おもしろ]い映画[えいが]や本[ほん]を見[み]た？",
      romaji: "Kinou no yoru wa dou deshita ka. Omoshiroi eiga ya hon o mita?",
      en: "How was last night? Did you watch an interesting movie or read a book?",
      expectedKeywords: ["ta", "た", "da", "だ", "katta", "かった", "mita", "みた", "見", "yonda", "よんだ", "読", "tabeta", "たべた", "食", "nakatta", "なかった"],
      quickReplies: [
        { jp: "うん、日本の映画を見たよ。すごく面白かった！", romaji: "Un, nihon no eiga o mita yo. Sugoku omoshirokatta!", en: "Yeah, I watched a Japanese movie. It was super interesting!" },
        { jp: "昨日は忙しかったから、見なかった。", romaji: "Kinou wa isogashikatta kara, minakatta.", en: "I was busy yesterday, so I didn't watch one." },
        { jp: "カフェで新しい本を読んだんです。", romaji: "Kafe de atarashii hon o yonda n desu.", en: "I read a new book at a cafe." },
      ],
      feedbackGood: "Clean past short forms! Your た-form and 〜かった endings sound completely natural.",
      feedbackCoach: "Try using a past short form like 見た (watched), 読んだ (read), or 面白かった (was fun).",
    },
    {
      jp: "今日[きょう]はどんな物[もの]を持[も]っていますか。最近[さいきん]買[か]ったお気[き]に入[い]りはありますか。",
      romaji: "Kyou wa donna mono o motte imasu ka. Saikin katta okiniiri wa arimasu ka.",
      en: "What kind of things do you have with you today? Anything favorite you bought recently?",
      expectedKeywords: ["katta", "かった", "買", "tsukutta", "つくった", "作", "moratta", "もらった", "desu", "です", "kaban", "かばん", "nooto", "ノート", "pen", "ペン", "koohii", "コーヒー"],
      quickReplies: [
        { jp: "これは先週京都で買ったノートです。", romaji: "Kore wa senshuu Kyouto de katta nooto desu.", en: "This is a notebook I bought in Kyoto last week." },
        { jp: "友達がくれたペンを持っています。", romaji: "Tomodachi ga kureta pen o motte imasu.", en: "I have a pen that my friend gave me." },
        { jp: "朝、自分で作ったサンドイッチです。", romaji: "Asa, jibun de tsukutta sandoicchi desu.", en: "It's a sandwich I made myself this morning." },
      ],
      feedbackGood: "Nice noun modification! Putting a past short clause right before the noun sounds fluent.",
      feedbackCoach: "Put a plain past verb directly before a noun, like 昨日買った本 (the book I bought yesterday).",
    },
    {
      jp: "今週[こんしゅう]の練習[れんしゅう]や宿題[しゅくだい]はもう終[お]わりましたか。",
      romaji: "Konshuu no renshuu ya shukudai wa mou owarimashita ka.",
      en: "Have you already finished this week's practice or homework?",
      expectedKeywords: ["mou", "もう", "mada", "まだ", "owari", "おわり", "終", "teimasen", "ていません", "tenai", "てない", "shimashita", "しました"],
      quickReplies: [
        { jp: "はい、もう全部終わりました！", romaji: "Hai, mou zenbu owarimashita!", en: "Yes, I already finished everything!" },
        { jp: "いいえ、まだ終わっていません。", romaji: "Iie, mada owatte imasen.", en: "No, I haven't finished yet." },
        { jp: "半分だけ終わりました。あと少しです。", romaji: "Hanbun dake owarimashita. Ato sukoshi desu.", en: "I finished half. Just a little more to go." },
      ],
      feedbackGood: "Accurate! Pairing もう with 〜ました and まだ with 〜ていません is super clear.",
      feedbackCoach: "Answer with もう〜ました (already did) or まだ〜ていません / まだ〜てないです (not yet).",
    },
  ],
  10: [
    {
      jp: "日本[にほん]の電車[でんしゃ]とバスと、どちらがよく使[つか]いやすいと思[おも]いますか。",
      romaji: "Nihon no densha to basu to, dochira ga yoku tsukaiyasui to omoimasu ka.",
      en: "Between trains and buses in Japan, which do you think is easier to use?",
      expectedKeywords: ["yori", "より", "hou ga", "ほうが", "方が", "densha", "でんしゃ", "電車", "basu", "バス", "shinkansen", "しんかんせん", "新幹線", "benri", "べんり", "便利", "hayai", "はやい", "速"],
      quickReplies: [
        { jp: "電車のほうがバスより速くて便利です。", romaji: "Densha no hou ga basu yori hayakute benri desu.", en: "Trains are faster and more convenient than buses." },
        { jp: "新幹線より飛行機のほうが早いと思います。", romaji: "Shinkansen yori hikouki no hou ga hayai to omoimasu.", en: "I think airplanes are faster than the Shinkansen." },
        { jp: "どちらも便利ですが、電車がいちばん好きです。", romaji: "Dochira mo benri desu ga, densha ga ichiban suki desu.", en: "Both are convenient, but I like trains the best." },
      ],
      feedbackGood: "Great comparison using 〜のほうが〜より!",
      feedbackCoach: "Compare the two using '[Choice] のほうが [Other] より [Adj] です'.",
    },
    {
      jp: "日本[にほん]の季節[きせつ]の中[なか]で、いつがいちばん旅行[りょこう]にいいですか。",
      romaji: "Nihon no kisetsu no naka de, itsu ga ichiban ryokou ni ii desu ka.",
      en: "Among Japan's seasons, when is the best time for traveling?",
      expectedKeywords: ["naka de", "なかで", "中で", "ichiban", "いちばん", "一番", "haru", "はる", "春", "natsu", "なつ", "夏", "aki", "あき", "秋", "fuyu", "ふゆ", "冬", "suki", "すき", "好", "ii", "いい"],
      quickReplies: [
        { jp: "季節の中で、秋がいちばんいいと思います。", romaji: "Kisetsu no naka de, aki ga ichiban ii to omoimasu.", en: "Among the seasons, I think autumn is the best." },
        { jp: "春がいちばんきれいです。桜が見たいです。", romaji: "Haru ga ichiban kirei desu. Sakura ga mitai desu.", en: "Spring is the prettiest. I want to see cherry blossoms." },
        { jp: "冬がいちばん好きです。温泉に入りたいから。", romaji: "Fuyu ga ichiban suki desu. Onsen ni hairitai kara.", en: "I like winter best, because I want to soak in an onsen." },
      ],
      feedbackGood: "Awesome superlative phrasing with 〜の中で〜がいちばん!",
      feedbackCoach: "Try answering with '[Season] がいちばん [Adj] です' to express 'the most'.",
    },
    {
      jp: "次[つぎ]の休[やす]みはどこかへ行[い]くつもりですか。",
      romaji: "Tsugi no yasumi wa dokoka e iku tsumori desu ka.",
      en: "Do you plan to go somewhere on your next vacation?",
      expectedKeywords: ["tsumori", "つもり", "dokoka", "どこか", "dokomo", "どこも", "ikimasu", "いきます", "行", "ryokou", "りょこう", "旅行", "kyouto", "きょうと", "京都", "hokkaidou", "ほっかいどう", "北海道"],
      quickReplies: [
        { jp: "はい、京都へ旅行に行くつもりです。", romaji: "Hai, Kyouto e ryokou ni iku tsumori desu.", en: "Yes, I plan to travel to Kyoto." },
        { jp: "いえ、次の休みはどこも行きません。家で休みます。", romaji: "Ie, tsugi no yasumi wa doko mo ikimasen. Ie de yasumimasu.", en: "No, I'm not going anywhere next break. I'll rest at home." },
        { jp: "北海道へおいしいものを食べに行くつもりです。", romaji: "Hokkaidou e oishii mono o tabe ni iku tsumori desu.", en: "I plan to go to Hokkaido to eat delicious food." },
      ],
      feedbackGood: "Nice! Both つもりです (plans) and どこも〜ません (nowhere) are crystal clear.",
      feedbackCoach: "Use '[Plain Verb] + つもりです' for plans, or 'どこも行きません' if staying local.",
    },
  ],
  12: [
    {
      jp: "ちょっと元気[げんき]がなさそうですね。どうしたんですか。",
      romaji: "Chotto genki ga nasasou desu ne. Dou shita n desu ka.",
      en: "You look a little tired/down. What happened?",
      expectedKeywords: ["n desu", "んです", "node", "ので", "nemui", "ねむい", "眠", "tsukare", "つかれ", "疲", "isogashi", "いそがし", "忙", "atama", "あたま", "頭", "sugite", "すぎて", "すぎ"],
      quickReplies: [
        { jp: "昨日、遅くまで勉強しすぎたんです。", romaji: "Kinou, osoku made benkyou shisugita n desu.", en: "The thing is, I studied too late last night." },
        { jp: "仕事が忙しくて、ちょっと疲れているんです。", romaji: "Shigoto ga isogashikute, chotto tsukarete iru n desu.", en: "Work has been busy, so I'm a bit tired." },
        { jp: "朝ごはんを食べすぎたので、おなかがいっぱいです。", romaji: "Asagohan o tabesugita node, onaka ga ippai desu.", en: "Since I ate too much breakfast, I'm stuffed." },
      ],
      feedbackGood: "Natural explanation! Using 〜んです and 〜すぎる expresses context warmly.",
      feedbackCoach: "Give context using '[Plain Form] + んです' or describe excess with '〜すぎました'.",
    },
    {
      jp: "それは大変[たいへん]ですね！今日[きょう]はどんなことに気[き]をつけたほうがいいですか。",
      romaji: "Sore wa taihen desu ne! Kyou wa donna koto ni ki o tsuketa hou ga ii desu ka.",
      en: "That sounds rough! What should we be careful to do today?",
      expectedKeywords: ["hou ga ii", "ほうがいい", "nakereba", "なければ", "nakya", "なきゃ", "yasunda", "やすんだ", "休", "neta", "ねた", "寝", "nonda", "のんだ", "飲"],
      quickReplies: [
        { jp: "今日は早く寝たほうがいいと思います。", romaji: "Kyou wa hayaku neta hou ga ii to omoimasu.", en: "I think it's better to go to sleep early today." },
        { jp: "無理をしないで、少し休んだほうがいいですよ。", romaji: "Muri o shinaide, sukoshi yasunda hou ga ii desu yo.", en: "You shouldn't push yourself—better to rest a bit." },
        { jp: "水をたくさん飲まなければいけませんね。", romaji: "Mizu o takusan nomanakereba ikemasen ne.", en: "I must drink plenty of water, right?" },
      ],
      feedbackGood: "Thoughtful advice! 〜たほうがいいです and 〜なければいけません fit perfectly.",
      feedbackCoach: "Offer friendly advice with '[Verb た-form] + ほうがいいです' or '[ない-form] + ほうがいいです'.",
    },
    {
      jp: "明日[あした]の天気[てんき]や予定[よてい]はどうなるでしょうか。",
      romaji: "Ashita no tenki ya yotei wa dou naru deshou ka.",
      en: "How do you think tomorrow's weather or plans will turn out?",
      expectedKeywords: ["deshou", "でしょう", "hare", "はれ", "晴", "ame", "あめ", "雨", "daijoubu", "だいじょうぶ", "大丈夫", "isogashii", "いそがしい", "忙", "yotei", "よてい", "予定"],
      quickReplies: [
        { jp: "明日はたぶん晴れるでしょう。", romaji: "Ashita wa tabun hareru deshou.", en: "It will probably be sunny tomorrow." },
        { jp: "午後は少し寒くなるでしょう。", romaji: "Gogo wa sukoshi samuku naru deshou.", en: "It will probably get a bit cold in the afternoon." },
        { jp: "ちょっと忙しいですが、大丈夫でしょう。", romaji: "Chotto isogashii desu ga, daijoubu deshou.", en: "It'll be a little busy, but it should be fine." },
      ],
      feedbackGood: "Nice probability guess with 〜でしょう!",
      feedbackCoach: "Make a gentle prediction using '[Plain Form] + でしょう'.",
    },
  ],
  13: [
    {
      jp: "今[いま]、日本語[にほんご]でどんなことができますか。楽器[がっき]やスポーツはどうですか。",
      romaji: "Ima, nihongo de donna koto ga dekimasu ka. Gakki ya supootsu wa dou desu ka.",
      en: "What can you do in Japanese right now? What about instruments or sports?",
      expectedKeywords: ["dekimasu", "できます", "dekiru", "できる", "hanasemasu", "はなせます", "話", "yomemasu", "よめます", "読", "kakemasu", "かけます", "書", "hikemasu", "ひけます", "弾", "oyogemasu", "およげます", "泳", "ga", "が"],
      quickReplies: [
        { jp: "ひらがなとカタカナが読めます！", romaji: "Hiragana to katakana ga yomemasu!", en: "I can read hiragana and katakana!" },
        { jp: "日本語が少し話せます。ギターも弾けます。", romaji: "Nihongo ga sukoshi hanasemasu. Gitaa mo hikemasu.", en: "I can speak a little Japanese. I can play guitar too." },
        { jp: "簡単な料理なら作れますよ。", romaji: "Kantan na ryouri nara tsukuremasu yo.", en: "If it's simple dishes, I can cook them!" },
      ],
      feedbackGood: "Awesome potential verb + が particle! You expressed abilities smoothly.",
      feedbackCoach: "Use a potential verb (話せます / 読めます / 弾けます / できます) and mark the object with が.",
    },
    {
      jp: "よく行[い]くカフェやお店[みせ]はありますか。どうしてその店[みせ]が好きなんですか。",
      romaji: "Yoku iku kafe ya omise wa arimasu ka. Doushite sono mise ga suki nan desu ka.",
      en: "Is there a cafe or shop you visit often? Why do you like that place?",
      expectedKeywords: ["shi", "し", "mo", "も", "oishii", "おいしい", "shizuka", "しずか", "静", "yasui", "やすい", "安", "chikai", "ちかい", "近", "benri", "べんり", "便利"],
      quickReplies: [
        { jp: "静かだし、コーヒーもおいしいし、よく行きます。", romaji: "Shizuka da shi, koohii mo oishii shi, yoku ikimasu.", en: "It's quiet and the coffee is good too, so I go often." },
        { jp: "駅から近いし、値段も安いからです。", romaji: "Eki kara chikai shi, nedan mo yasui kara desu.", en: "Because it's close to the station and affordable too." },
        { jp: "店員さんが親切だし、雰囲気もよさそうです。", romaji: "Ten'in-san ga shinsetsu da shi, fun'iki mo yosasou desu.", en: "The staff are kind and the vibe looks great too." },
      ],
      feedbackGood: "Smooth reason-stacking with 〜し、〜も〜し!",
      feedbackCoach: "Stack two reasons using '[Clause] し、[Clause] も〜し' (remember だ before し for nouns/na-adj).",
    },
    {
      jp: "テーブルの写真[しゃしん]を見[み]てください。この抹茶[まっちゃ]ケーキ、どう見[み]えますか。食[た]べてみたい？",
      romaji: "Teeburu no shashin o mite kudasai. Kono matcha keeki, dou miemasu ka. Tabete mitai?",
      en: "Look at this table photo. How does this matcha cake look? Wanna try eating it?",
      expectedKeywords: ["sou", "そう", "oishisou", "おいしそう", "yosasou", "よさそう", "temitai", "てみたい", "te mimasu", "てみます", "mite", "みて"],
      quickReplies: [
        { jp: "わあ、とてもおいしそうですね！ぜひ食べてみたいです。", romaji: "Waa, totemo oishisou desu ne! Zehi tabete mitai desu.", en: "Whoa, it looks super delicious! I'd love to try it." },
        { jp: "甘そうでよさそうですね。作ってみます！", romaji: "Amasou de yosasou desu ne. Tsukutte mimasu!", en: "It looks sweet and promising! I'll try making it." },
        { jp: "京都なら、抹茶スイーツがおすすめです。", romaji: "Kyouto nara, matcha suiitsu ga osusume desu.", en: "If it's Kyoto, matcha sweets are my recommendation." },
      ],
      feedbackGood: "Great combination of 〜そう ('looks like') and 〜てみる ('try doing')!",
      feedbackCoach: "Drop い on adjectives for 〜そう (おいしそう) and pair te-form + みる (食べてみたい).",
    },
  ],
  14: [
    {
      jp: "今[いま]、何[なに]か新[あたら]しく買[か]いたい物[もの]やほしいものはありますか。",
      romaji: "Ima, nanika atarashiku kaitai mono ya hoshii mono wa arimasu ka.",
      en: "Right now, is there anything new you want to buy or wish you had?",
      expectedKeywords: ["hoshii", "ほしい", "欲", "ga", "が", "kamoshire", "かもしれ", "kamo", "かも"],
      quickReplies: [
        { jp: "新しいカメラがほしいです！", romaji: "Atarashii kamera ga hoshii desu!", en: "I want a new camera!" },
        { jp: "日本の漢字の辞書がほしいなと思っています。", romaji: "Nihon no kanji no jisho ga hoshii na to omotte imasu.", en: "I'm thinking I want a Japanese kanji dictionary." },
        { jp: "来月、安いパソコンを買うかもしれません。", romaji: "Raigetsu, yasui pasokon o kau kamoshiremasen.", en: "I might buy an affordable laptop next month." },
      ],
      feedbackGood: "Great! [Noun] がほしいです and 〜かもしれません express desires and possibilities clearly.",
      feedbackCoach: "Use '[Noun] がほしいです' for things you want, or add 'かもしれません' for maybe.",
    },
    {
      jp: "最近[さいきん]、誰[だれ]かにプレゼントをあげたり、もらったりしましたか。",
      romaji: "Saikin, dareka ni purezento o agetari, morattari shimashita ka.",
      en: "Recently, did you give a gift to someone or receive one?",
      expectedKeywords: ["agemashita", "あげました", "ageru", "あげる", "kuremashita", "くれました", "kureru", "くれる", "moraimashita", "もらいました", "morau", "もらう"],
      quickReplies: [
        { jp: "友達が誕生日にお菓子をくれました！", romaji: "Tomodachi ga tanjoubi ni okashi o kuremashita!", en: "My friend gave me sweets for my birthday!" },
        { jp: "母の日に母に花をあげました。", romaji: "Haha no hi ni haha ni hana o agemashita.", en: "I gave flowers to my mom on Mother's Day." },
        { jp: "先輩から日本の本をもらいました。", romaji: "Senpai kara nihon no hon o moraimashita.", en: "I received a Japanese book from my senior." },
      ],
      feedbackGood: "Spot-on perspective! Remembering あげる (outward) vs. くれる (to me) vs. もらう (received) is huge.",
      feedbackCoach: "Choose あげました (I gave), くれました (someone gave to me), or もらいました (I received).",
    },
    {
      jp: "ちょっと最近[さいきん]忙[いそが]しくて疲[つか]れているんですが、何[なに]かアドバイスはありますか。",
      romaji: "Chotto saikin isogashikute tsukarete iru n desu ga, nanika adobaisu wa arimasu ka.",
      en: "I've been pretty busy and tired lately—do you have any gentle advice?",
      expectedKeywords: ["tara dou", "たらどう", "dara dou", "だらどう", "hou ga ii", "ほうがいい", "yasun", "やすん", "休", "nondara", "のんだら", "ittara", "いったら"],
      quickReplies: [
        { jp: "疲れているなら、少し休んだらどうですか。", romaji: "Tsukarete iru nara, sukoshi yasundara dou desu ka.", en: "If you're tired, why don't you rest a little?" },
        { jp: "温かいお茶を飲んだらどうですか。", romaji: "Atatakai ocha o nondara dou desu ka.", en: "Why don't you drink some warm tea?" },
        { jp: "週末に温泉に行ったらどうですか。リラックスできるかも！", romaji: "Shuumatsu ni onsen ni ittara dou desu ka. Rirakkusu dekiru kamo!", en: "How about going to a hot spring this weekend? You might relax!" },
      ],
      feedbackGood: "Warm, non-pushy advice with 〜たらどうですか!",
      feedbackCoach: "Offer a friendly suggestion using '[Past Plain Verb] + らどうですか' (e.g., 休んだらどうですか).",
    },
  ],
  15: [
    {
      jp: "今週末[こんしゅうまつ]はどんなことをしようと思[おも]っていますか。",
      romaji: "Konshuumatsu wa donna koto o shiyou to omotte imasu ka.",
      en: "What are you thinking of doing this weekend?",
      expectedKeywords: ["you to", "ようと", "ou to", "おうと", "omotte", "おもって", "思", "omoimasu", "おもいます", "shiyou", "しよう", "ikou", "いこう", "tabeyou", "たべよう"],
      quickReplies: [
        { jp: "家で映画を見ようと思っています。", romaji: "Ie de eiga o miyou to omotte imasu.", en: "I'm thinking of watching a movie at home." },
        { jp: "友達とカフェに行こうと思います。", romaji: "Tomodachi to kafe ni ikou to omoimasu.", en: "I think I'll go to a cafe with a friend." },
        { jp: "新しいレシピを作ってみようと思っています！", romaji: "Atarashii reshipi o tsukutte miyou to omotte imasu!", en: "I'm thinking of trying out a new recipe!" },
      ],
      feedbackGood: "Awesome volitional + と思っています! That shows clear personal intention.",
      feedbackCoach: "Pair the volitional form (見よう / 行こう / しよう) with と思っています.",
    },
    {
      jp: "旅行[りょこう]やイベントの前[まえ]に、何[なに]か前[まえ]もって準備[じゅんび]しておきますか。",
      romaji: "Ryokou ya ibento no mae ni, nanika maemotte junbi shite okimasu ka.",
      en: "Before a trip or event, is there anything you prepare in advance?",
      expectedKeywords: ["te okimasu", "ておきます", "te oku", "ておく", "toku", "とく", "toite", "といて", "katte", "かって", "買", "shirabete", "しらべて", "調", "yoyaku", "よやく", "予約"],
      quickReplies: [
        { jp: "旅行の前にホテルを予約しておきます。", romaji: "Ryokou no mae ni hoteru o yoyaku shite okimasu.", en: "I book the hotel ahead of time before the trip." },
        { jp: "新幹線の切符を先に買っておきます！", romaji: "Shinkansen no kippu o saki ni katte okimasu!", en: "I buy the Shinkansen tickets in advance!" },
        { jp: "行く場所をスマホで調べておきます。", romaji: "Iku basho o sumaho de shirabete okimasu.", en: "I look up places to visit on my phone beforehand." },
      ],
      feedbackGood: "Smooth use of 〜ておく (or casual 〜とく) for doing things ahead of time!",
      feedbackCoach: "Use '[Verb て-form] + おきます' (or '〜ときます') to show preparation in advance.",
    },
    {
      jp: "最近[さいきん]、あなたが撮[と]った写真[しゃしん]や行[い]った場所[ばしょ]について教[おし]えてください！",
      romaji: "Saikin, anata ga totta shashin ya itta basho ni tsuite oshiete kudasai!",
      en: "Tell me about a photo you took recently or a place you visited!",
      expectedKeywords: ["totta", "とった", "撮", "itta", "いった", "行", "katta", "かった", "買", "shashin", "しゃしん", "写真", "basho", "ばしょ", "場所", "mise", "みせ", "店", "desu", "です"],
      quickReplies: [
        { jp: "これは先月東京で撮った写真です。", romaji: "Kore wa sengetsu Toukyou de totta shashin desu.", en: "This is a photo I took in Tokyo last month." },
        { jp: "昨日行ったラーメン屋さんが最高でした！", romaji: "Kinou itta raamen-ya-san ga saikou deshita!", en: "The ramen shop I went to yesterday was awesome!" },
        { jp: "友達が紹介してくれたカフェです。", romaji: "Tomodachi ga shoukai shite kureta kafe desu.", en: "It's a cafe my friend introduced me to." },
      ],
      feedbackGood: "Great relative clause modification! Note how が marks the subject inside the clause.",
      feedbackCoach: "Modify a noun directly with a plain clause, like 昨日撮った写真 (a photo I took yesterday).",
    },
  ],
  16: [
    {
      jp: "最近[さいきん]、誰[だれ]かがあなたのために何[なに]か手伝[てつだ]ってくれましたか。",
      romaji: "Saikin, dareka ga anata no tame ni nanika tetsudatte kuremashita ka.",
      en: "Recently, did someone kindly do something to help you out?",
      expectedKeywords: ["kurema", "くれま", "kureta", "くれた", "morai", "もらい", "moratta", "もらった", "agema", "あげま", "oshiete", "おしえて", "教", "tetsudatte", "てつだって", "手伝"],
      quickReplies: [
        { jp: "友達が難しい漢字を教えてくれました！", romaji: "Tomodachi ga muzukashii kanji o oshiete kuremashita!", en: "My friend kindly taught me difficult kanji!" },
        { jp: "先輩にレポートを見てもらいました。", romaji: "Senpai ni repooto o mite moraimashita.", en: "I had my senior check my report for me." },
        { jp: "道に迷った時、親切な人が案内してくれました。", romaji: "Michi ni mayotta toki, shinsetsu na hito ga annai shite kuremashita.", en: "When I got lost, a kind person guided me." },
      ],
      feedbackGood: "Warm and accurate! 〜てくれる and 〜てもらう convey gratitude naturally.",
      feedbackCoach: "Use '[Verb て-form] + くれました' (someone did for me) or '〜てもらいました' (I received a favor).",
    },
    {
      jp: "もし日本語[にほんご]が難[むずか]しかったら、私[わたし]にどんなふうにお願[ねが]いしますか。",
      romaji: "Moshi nihongo ga muzukashikattara, watashi ni donna fuu ni onegai shimasu ka.",
      en: "If my Japanese is ever too fast or tricky, how can you politely ask me to adjust?",
      expectedKeywords: ["itadake", "いただけ", "kurema", "くれま", "morae", "もらえ", "kudasai", "ください", "yukkuri", "ゆっくり", "setsumei", "せつめい", "説明", "mou ichido", "もういちど"],
      quickReplies: [
        { jp: "すみませんが、もう少しゆっくり話していただけませんか。", romaji: "Sumimasen ga, mou sukoshi yukkuri hanashite itadakemasen ka.", en: "Excuse me, could you please speak a little more slowly?" },
        { jp: "もう一度わかりやすく説明していただけませんか。", romaji: "Mou ichido wakariyasuku setsumei shite itadakemasen ka.", en: "Could you explain it clearly one more time?" },
        { jp: "この漢字の読み方を教えてもらえますか。", romaji: "Kono kanji no yomikata o oshiete moraemasu ka.", en: "Could you tell me how to read this kanji?" },
      ],
      feedbackGood: "Super polite and natural! 〜ていただけませんか is a gold-standard polite request.",
      feedbackCoach: "Try asking with '[Verb て-form] + いただけませんか' or '〜てもらえますか'.",
    },
    {
      jp: "日本[にほん]へ旅行[りょこう]する時[とき]、天気[てんき]や予定[よてい]がどうなるといいと思[おも]いますか。",
      romaji: "Nihon e ryokou suru toki, tenki ya yotei ga dou naru to ii to omoimasu ka.",
      en: "When traveling to Japan, what do you hope turns out well?",
      expectedKeywords: ["to ii", "といい", "toki", "とき", "時", "sumimasen", "すみません", "hareru", "はれる", "晴", "tanoshii", "たのしい", "楽"],
      quickReplies: [
        { jp: "桜の季節に行けるといいですね！", romaji: "Sakura no kisetsu ni ikeru to ii desu ne!", en: "I hope we can go during cherry blossom season!" },
        { jp: "旅行する時、毎日晴れるといいです。", romaji: "Ryokou suru toki, mainichi hareru to ii desu.", en: "When traveling, I hope it's sunny every day." },
        { jp: "日本人の友達とたくさん話せるといいんですが。", romaji: "Nihonjin no tomodachi to takusan hanaseru to ii n desu ga.", en: "I hope I can talk a lot with Japanese friends." },
      ],
      feedbackGood: "Lovely hope expression with 〜といいですね / 〜といいんですが!",
      feedbackCoach: "Express a wish using '[Plain Non-Past] + といいですね' (or 〜といいんですが).",
    },
  ],
  17: [
    {
      jp: "最近[さいきん]の天気予報[てんきよほう]やニュースで、何[なに]か聞[き]いたことはありますか。",
      romaji: "Saikin no tenki yohou ya nyuusu de, nanika kiita koto wa arimasu ka.",
      en: "Did you hear anything in recent weather forecasts or news?",
      expectedKeywords: ["sou desu", "そうです", "tte", "って", "mitai", "みたい", "tenki", "てんき", "天気", "ame", "あめ", "雨", "atatakaku", "あたたかく", "samuku", "さむく"],
      quickReplies: [
        { jp: "天気予報によると、明日は暖かくなるそうです。", romaji: "Tenki yohou ni yoru to, ashita wa atatakaku naru sou desu.", en: "According to the forecast, I heard tomorrow will get warm." },
        { jp: "週末は雨が降るみたいですね。", romaji: "Shuumatsu wa ame ga furu mitai desu ne.", en: "It seems like it might rain this weekend." },
        { jp: "友達から、駅前に新しい店ができたって聞きました。", romaji: "Tomodachi kara, ekimae ni atarashii mise ga dekita tte kikimashita.", en: "I heard from a friend that a new shop opened by the station." },
      ],
      feedbackGood: "Great distinction! Plain form + そうです reports hearsay cleanly (and 〜みたい shows supposition).",
      feedbackCoach: "Share hearsay using '[Plain Form] + そうです' (include だ after nouns/na-adj) or casual '〜って'.",
    },
    {
      jp: "もし日本語[にほんご]がペラペラになったら、いちばん最初[さいしょ]に何[なに]をしてみたいですか。",
      romaji: "Moshi nihongo ga perapera ni nattara, ichiban saisho ni nani o shite mitai desu ka.",
      en: "If you became fluent in Japanese, what would you try doing first?",
      expectedKeywords: ["tara", "たら", "dara", "だら", "nattara", "なったら", "ittara", "いったら", "mitai", "みたい", "hanashitai", "はなしたい", "話", "ryokou", "りょこう"],
      quickReplies: [
        { jp: "ペラペラになったら、日本中を一人旅してみたいです！", romaji: "Perapera ni nattara, nihonjuu o hitoritabi shite mitai desu!", en: "If I become fluent, I want to try solo traveling all over Japan!" },
        { jp: "日本のドラマを字幕なしで見たら楽しそうです。", romaji: "Nihon no dorama o jimaku nashi de mitara tanoshisou desu.", en: "If I watch Japanese dramas without subtitles, it sounds fun!" },
        { jp: "京都に住んだら、地元の人とたくさん話したいです。", romaji: "Kyouto ni sundara, jimoto no hito to takusan hanashitai desu.", en: "If I live in Kyoto, I want to talk lots with locals." },
      ],
      feedbackGood: "Smooth 〜たら conditional! It handles both 'if' and 'when' naturally.",
      feedbackCoach: "Use '[Past Plain Verb] + ら' (e.g., なったら / 行ったら) to set up your conditional.",
    },
    {
      jp: "今日[きょう]はテストがない日[ひ]ですね。わざわざ徹夜[てつや]する必要[ひつよう]はありますか。",
      romaji: "Kyou wa tesuto ga nai hi desu ne. Wazawaza tetsuya suru hitsuyou wa arimasu ka.",
      en: "Today is a day with no test, right? Is there any need to stay up all night?",
      expectedKeywords: ["nakutemo", "なくても", "kute mo ii", "くてもいい", "muri", "むり", "無理", "shinakute", "しなくて"],
      quickReplies: [
        { jp: "いいえ、無理をしなくてもいいですよ。", romaji: "Iie, muri o shinakute mo ii desu yo.", en: "No, you don't have to push yourself." },
        { jp: "今日は宿題を出さなくてもいいんです！", romaji: "Kyou wa shukudai o dasanakute mo ii n desu!", en: "We don't have to turn in homework today!" },
        { jp: "急いで帰らなくてもいいから、ゆっくりお茶しましょう。", romaji: "Isoide kaeranakute mo ii kara, yukkuri ocha shimashou.", en: "Since we don't have to rush home, let's have tea calmly." },
      ],
      feedbackGood: "Exact right structure! 〜なくてもいいです gently removes obligation.",
      feedbackCoach: "Use '[Verb ない-stem] + くてもいいです' to say 'don't have to...'.",
    },
  ],
  18: [
    {
      jp: "あら、朝[あさ]出[で]かけた時[とき]、何[なに]かうっかりやってしまったことはありますか。",
      romaji: "Ara, asa dekaketa toki, nanika ukkari yatte shimatta koto wa arimasu ka.",
      en: "Oh, when you went out in the morning, did you ever accidentally do something?",
      expectedKeywords: ["te shimai", "てしまい", "te shimat", "てしまっ", "chatta", "ちゃった", "jatta", "じゃった", "chau", "ちゃう", "wasure", "わすれ", "忘", "akete", "あけて", "shimatte", "しまって"],
      quickReplies: [
        { jp: "傘を電車に忘れてしまいました…", romaji: "Kasa o densha ni wasurete shimaimashita...", en: "I accidentally left my umbrella on the train..." },
        { jp: "朝寝坊して、急いで出かけてしまいました。", romaji: "Asanebou shite, isoide dekakete shimaimashita.", en: "I overslept and ended up rushing out." },
        { jp: "昨日買ったケーキ、全部食べちゃいました！", romaji: "Kinou katta keeki, zenbu tabechaimashita!", en: "I ended up eating the whole cake I bought yesterday!" },
      ],
      feedbackGood: "Spot on! 〜てしまいました (or casual 〜ちゃった) captures accidental or complete actions vividly.",
      feedbackCoach: "Use '[Verb て-form] + しまいました' (or casual '〜ちゃった') for 'ended up doing / did completely'.",
    },
    {
      jp: "道案内[みちあんない]クイズ！駅[えき]を出て、すぐの角[かど]を右[みぎ]に曲[ま]がると何[なに]が見[み]えますか。",
      romaji: "Michi annai kuizu! Eki o dete, sugu no kado o migi ni magaru to nani ga miemasu ka.",
      en: "Directions quiz! When you exit the station and turn right at the next corner, what do you see?",
      expectedKeywords: ["to", "と", "nagara", "ながら", "magaru to", "まがると", "曲", "aruku to", "あるくと", "歩", "miemasu", "みえます", "見", "arimasu", "あります"],
      quickReplies: [
        { jp: "まっすぐ行くと、左側に郵便局があります。", romaji: "Massugu iku to, hidarigawa ni yuubinkyoku ga arimasu.", en: "When you go straight, there is a post office on the left." },
        { jp: "角を曲がると、おいしいパン屋が見えますよ。", romaji: "Kado o magaru to, oishii pan-ya ga miemasu yo.", en: "When you turn the corner, you'll see a delicious bakery." },
        { jp: "いつも音楽を聴きながら駅まで歩きます。", romaji: "Itsumo ongaku o kikinagara eki made arukimasu.", en: "I always walk to the station while listening to music." },
      ],
      feedbackGood: "Awesome! Both 〜と (natural consequence) and 〜ながら (while doing) are crystal clear.",
      feedbackCoach: "Try '[Plain Non-Past Verb] + と、[Result]' for directions, or '[Verb ます-stem] + ながら' for simultaneous actions.",
    },
    {
      jp: "もし戻[もど]れるなら、「あの時[とき]こうすればよかった！」と思[おも]うことはありますか。",
      romaji: "Moshi modoreru nara, 'ano toki kou sureba yokatta!' to omou koto wa arimasu ka.",
      en: "If you could go back, is there anything where you think 'I wish I had done X!'?",
      expectedKeywords: ["ba yokatta", "ばよかった", "yokatta", "よかった", "motte kureba", "もってくれば", "yoyaku", "よやく", "benkyou", "べんきょう"],
      quickReplies: [
        { jp: "もっと早く日本語を勉強すればよかったです！", romaji: "Motto hayaku nihongo o benkyou sureba yokatta desu!", en: "I wish I had started studying Japanese earlier!" },
        { jp: "雨が降ったので、傘を持ってくればよかったです。", romaji: "Ame ga futta node, kasa o motte kureba yokatta desu.", en: "Since it rained, I wish I had brought an umbrella." },
        { jp: "人気のレストランだから、予約しておけばよかったです。", romaji: "Ninki no resutoran da kara, yoyaku shite okeba yokatta desu.", en: "Because it's popular, I wish I had booked ahead." },
      ],
      feedbackGood: "Very natural! Verb ば-conditional + よかった expresses hindsight and regret gracefully.",
      feedbackCoach: "Use '[Verb -eba form] + よかったです' (e.g., 持ってくればよかったです).",
    },
  ],
  19: [
    {
      jp: "先生[せんせい]や上司[じょうし]に「明日[あした]のパーティーに来[き]ますか」と丁寧[ていねい]に聞[き]くとしたら、何[なん]と言[い]いますか。",
      romaji: "Sensei ya joushi ni 'ashita no paatii ni kimasu ka' to teinei ni kiku to shitara, nan to iimasu ka.",
      en: "If you politely ask a teacher or manager 'Will you come to tomorrow's party?', what do you say?",
      expectedKeywords: ["irasshai", "いらっしゃい", "osshai", "おっしゃい", "nasai", "なさい", "meshiagari", "めしあがり", "召し上", "o", "お", "ni naru", "になる", "ni narimasu", "になります"],
      quickReplies: [
        { jp: "先生は明日のパーティーにいらっしゃいますか。", romaji: "Sensei wa ashita no paatii ni irasshaimasu ka.", en: "Professor, will you attend tomorrow's party?" },
        { jp: "部長はもうお帰りになりましたか。", romaji: "Buchou wa mou okaeri ni narimashita ka.", en: "Has the department manager already returned home?" },
        { jp: "どうぞ、温かいお茶を召し上がってください。", romaji: "Douzo, atatakai ocha o meshiagatte kudasai.", en: "Please, go ahead and enjoy some warm tea." },
      ],
      feedbackGood: "Impressive honorifics! いらっしゃる and お〜になる elevate respect smoothly.",
      feedbackCoach: "Try using sonkeigo like いらっしゃいますか (come/go/be), 召し上がる (eat/drink), or お + stem + になります.",
    },
    {
      jp: "友達[ともだち]や先生[せんせい]が助[たす]けてくれた時[とき]、「ありがとう」と具体的に伝[つた]えてみましょう。",
      romaji: "Tomodachi ya sensei ga tasukete kureta toki, 'arigatou' to gutaiteki ni tsutaete mimashou.",
      en: "When a friend or teacher helps you out, let's express specific thanks for what they did.",
      expectedKeywords: ["kurete", "くれて", "kudasatte", "くださって", "arigatou", "ありがとう", "yokatta", "よかった", "hontou ni", "ほんとうに"],
      quickReplies: [
        { jp: "忙しいのに手伝ってくれてありがとう！", romaji: "Isogashii noni tetsudatte kurete arigatou!", en: "Thanks for helping me even though you're busy!" },
        { jp: "先生、丁寧に教えてくださってありがとうございます。", romaji: "Sensei, teinei ni oshiete kudasatte arigatou gozaimasu.", en: "Teacher, thank you very much for kindly teaching me." },
        { jp: "雨が止んで、本当によかったです！", romaji: "Ame ga yande, hontou ni yokatta desu!", en: "I'm really glad the rain stopped!" },
      ],
      feedbackGood: "Heartfelt and accurate! Pairing 〜てくれて / 〜てくださって with thanks sounds genuine.",
      feedbackCoach: "Say '[Verb て-form] + くれてありがとう' (to friends) or '〜てくださってありがとうございます' (to seniors).",
    },
    {
      jp: "昨日[きのう]荷[に]物を送[おく]りましたが、もう相手[あいて]に届[とど]いたでしょうか。",
      romaji: "Kinou nimotsu o okurimashita ga, mou aite ni todoita deshou ka.",
      en: "I sent a package yesterday—do you expect it has arrived by now?",
      expectedKeywords: ["hazu", "はず", "todoite", "とどいて", "届", "kite", "きて", "来", "daijoubu", "だいじょうぶ"],
      quickReplies: [
        { jp: "昨日送ったので、もう届いているはずです。", romaji: "Kinou okutta node, mou todoite iru hazu desu.", en: "Since it was sent yesterday, it ought to have arrived by now." },
        { jp: "午前中に着くはずですよ。", romaji: "Gozenchuu ni tsuku hazu desu yo.", en: "It should arrive during the morning." },
        { jp: "もうすぐメールの返事が来るはずです。", romaji: "Mou sugu meeru no henji ga kuru hazu desu.", en: "The email reply ought to come soon." },
      ],
      feedbackGood: "Logical and clear! 〜はずです communicates strong reasoned expectation.",
      feedbackCoach: "Express strong expectation with '[Plain Form] + はずです' (remember の for nouns, な for na-adj).",
    },
  ],
  20: [
    {
      jp: "クライアントの会社[かいしゃ]へ訪問[ほうもん]します。「明日[あした]行[い]きます」を謙譲語[けんじょうご]（Kenjougo）で言[い]ってみましょう。",
      romaji: "Kuraianto no kaisha e houmon shimasu. 'Ashita ikimasu' o kenjougo de itte mimashou.",
      en: "You're visiting a client's company. Try saying 'I will go tomorrow' using humble language (Kenjougo).",
      expectedKeywords: ["ukagai", "うかが", "伺", "mairi", "まいり", "参", "itashi", "いたし", "moushi", "もうし", "申", "o", "お", "shimasu", "します"],
      quickReplies: [
        { jp: "明日の午後、御社へ伺います。", romaji: "Ashita no gogo, onsha e ukagaimasu.", en: "I will visit your company tomorrow afternoon." },
        { jp: "二時ごろ、そちらへ参ります。", romaji: "Niji goro, sochira e mairimasu.", en: "I will come over there around two o'clock." },
        { jp: "重いお荷物ですね。お持ちしましょうか。", romaji: "Omoi onimotsu desu ne. Omochi shimashou ka.", en: "That looks like heavy luggage. Shall I carry it for you?" },
      ],
      feedbackGood: "Pro-level keigo! 伺います, 参ります, and お〜します lower your own action respectfully.",
      feedbackCoach: "Use humble verbs like 伺います (visit/ask), 参ります (go/come), or お + stem + します.",
    },
    {
      jp: "今朝[けさ]、急[いそ]いでいて何[なに]かを忘[わす]れたまま出[で]かけたことはありますか。",
      romaji: "Kesa, isoide ite nanika o wasureta mama dekaketa koto wa arimasu ka.",
      en: "This morning, did you ever head out without doing or bringing something?",
      expectedKeywords: ["naide", "ないで", "motanaide", "もたないで", "tabenaide", "たべないで", "kasa", "かさ", "傘", "asagohan", "あさごはん"],
      quickReplies: [
        { jp: "今日は傘を持たないで出かけてしまいました。", romaji: "Kyou wa kasa o motanaide dekakete shimaimashita.", en: "Today I went out without taking an umbrella." },
        { jp: "急いでいたので、朝ごはんを食べないで来ました。", romaji: "Isoide ita node, asagohan o tabenaide kimashita.", en: "Because I was in a rush, I came without eating breakfast." },
        { jp: "辞書を使わないで読んでみました。", romaji: "Jisho o tsukawanaide yonde mimashita.", en: "I tried reading without using a dictionary." },
      ],
      feedbackGood: "Clean! Verb ない-form + で neatly means 'without doing Y'.",
      feedbackCoach: "Combine '[Verb ない-form] + で、[Main Action]' (e.g., 傘を持たないで出かけました).",
    },
    {
      jp: "この日本[にほん]の漢字[かんじ]アプリは使[つか]いやすいですか。それとも使[つか]いにくいですか。",
      romaji: "Kono Nihon no kanji apuri wa tsukaiyasui desu ka. Soretomo tsukainikui desu ka.",
      en: "Is this Japanese kanji app easy to use, or hard to use?",
      expectedKeywords: ["yasui", "やすい", "nikui", "にくい", "ka dou ka", "かどうか", "yomiyasui", "よみやすい", "tsukaiyasui", "つかいやすい"],
      quickReplies: [
        { jp: "文字が大きくて、とても読みやすいです！", romaji: "Moji ga ookikute, totemo yomiyasui desu!", en: "The text is large and very easy to read!" },
        { jp: "使いやすくて、毎日楽しく勉強できます。", romaji: "Tsukaiyasukute, mainichi tanoshiku benkyou dekimasu.", en: "It's easy to use, so I can study happily every day." },
        { jp: "この単語が正しいかどうか、調べてみます。", romaji: "Kono tango ga tadashii ka dou ka, shirabete mimasu.", en: "I'll check whether this word is right or not." },
      ],
      feedbackGood: "Great! 〜やすい / 〜にくい attach right onto verb ます-stems cleanly.",
      feedbackCoach: "Use '[Verb ます-stem] + やすい' (easy to...) or 'にくい' (hard to...).",
    },
  ],
  21: [
    {
      jp: "最近[さいきん]、誰[だれ]かに褒[ほ]められたり、反対[はんたい]に満員電車[まんいんでんしゃ]などで困[こま]ったりしたことはありますか。",
      romaji: "Saikin, dareka ni homeraretari, hantai ni man'in densha nado de komattari shita koto wa arimasu ka.",
      en: "Recently, were you praised by someone—or on the flip side, inconvenienced on a crowded train?",
      expectedKeywords: ["rare", "られ", "are", "まれ", "sare", "され", "homera", "ほめら", "褒", "fumare", "ふまれ", "踏", "yobare", "よばれ", "ni", "に"],
      quickReplies: [
        { jp: "先生に発音を褒められて、うれしかったです！", romaji: "Sensei ni hatsuon o homerarete, ureshikatta desu!", en: "I was praised by my teacher for my pronunciation and felt happy!" },
        { jp: "朝の電車で足を踏まれて大変でした。", romaji: "Asa no densha de ashi o fumarete taihen deshita.", en: "On the morning train I had my foot stepped on—it was rough." },
        { jp: "友達にパーティーに招待されました。", romaji: "Tomodachi ni paatii ni shoutai saremashita.", en: "I was invited to a party by a friend." },
      ],
      feedbackGood: "Accurate passive voice! Remember [Doer] に marks who performed the action.",
      feedbackCoach: "Use passive forms (褒められる / 踏まれる / 招待される) with '[Doer] に'.",
    },
    {
      jp: "お客[きゃく]さんが来[く]る前[まえ]に、部屋[へや]や冷蔵庫[れいぞうこ]の中[なか]はどんな状態[じょうたい]にしてありますか。",
      romaji: "Okyakusan ga kuru mae ni, heya ya reizouko no naka wa donna joutai ni shite arimasu ka.",
      en: "Before guests arrive, what state has been prepared in the room or fridge?",
      expectedKeywords: ["te ari", "てあり", "te aru", "てある", "de ari", "であり", "aida", "あいだ", "oite", "おいて", "irete", "いれて", "narabete", "ならべて"],
      quickReplies: [
        { jp: "冷蔵庫に冷たいお茶が入れてありますよ。", romaji: "Reizouko ni tsumetai ocha ga irete arimasu yo.", en: "Cold tea has been put in the fridge (ready for us)." },
        { jp: "テーブルにお菓子が並べてあります。", romaji: "Teeburu ni okashi ga narabete arimasu.", en: "Sweets have been arranged on the table." },
        { jp: "留守のあいだに、宅配便が届いていました。", romaji: "Rusu no aida ni, takuhaibin ga todoite imashita.", en: "While I was out, a delivery arrived." },
      ],
      feedbackGood: "Great distinction! [Object] が + [Transitive て-form] + ある shows an intentional prepared state.",
      feedbackCoach: "Use '[Object] が + [Transitive て-form] + あります' (e.g., お茶が入れてあります).",
    },
    {
      jp: "これから日本語[にほんご]の勉強[べんきょう]や会話[かいわ]で、私[わたし]にどんなことをしてほしいですか。",
      romaji: "Korekara nihongo no benkyou ya kaiwa de, watashi ni donna koto o shite hoshii desu ka.",
      en: "In our Japanese practice from here on, what would you like me to do for you?",
      expectedKeywords: ["te hoshii", "てほしい", "naide hoshii", "ないでほしい", "oshiete", "おしえて", "hanashite", "はなして", "shite", "して"],
      quickReplies: [
        { jp: "先生には自然な日本語を教えてほしいです！", romaji: "Sensei ni wa shizen na nihongo o oshiete hoshii desu!", en: "I want you, Sensei, to teach me natural Japanese!" },
        { jp: "間違いがあったら、やさしく直してほしいです。", romaji: "Machigai ga attara, yasashiku naoshite hoshii desu.", en: "If I make a mistake, I want you to correct it gently." },
        { jp: "あまり難しすぎる漢字は使わないでほしいです。", romaji: "Amari muzukashisugiru kanji wa tsukawanaide hoshii desu.", en: "I'd prefer you not to use overly hard kanji." },
      ],
      feedbackGood: "Clean 〜てほしい! Remember [Person] に marks who you want to act.",
      feedbackCoach: "Say '[Person] に + [Verb て-form / ないで] + ほしいです'.",
    },
  ],
  22: [
    {
      jp: "会議[かいぎ]やイベントに参加[さんか]したい時[とき]、「私[わたし]にさせてください」と丁寧[ていねい]にお願[ねが]いしてみましょう。",
      romaji: "Kaigi ya ibento ni sanka shitai toki, 'watashi ni sasete kudasai' to teinei ni onegai shite mimashou.",
      en: "When you want to join a meeting or project, let's politely ask 'Please let me do it!'",
      expectedKeywords: ["sasete", "させて", "asete", "かせて", "kudasai", "ください", "itadake", "いただけ", "sanka", "さんか", "参加", "yasuma", "やすま"],
      quickReplies: [
        { jp: "ぜひ私にもそのプロジェクトに参加させてください！", romaji: "Zehi watashi ni mo sono purojekuto ni sanka sasete kudasai!", en: "Please definitely let me participate in that project too!" },
        { jp: "すみませんが、今日は少し早退させていただけませんか。", romaji: "Sumimasen ga, kyou wa sukoshi soutai sasete itadakemasen ka.", en: "Excuse me, could you please let me leave a bit early today?" },
        { jp: "先生、私にこの文を読ませてください。", romaji: "Sensei, watashi ni kono bun o yomasete kudasai.", en: "Teacher, please let me read this sentence." },
      ],
      feedbackGood: "Polite and natural! Causative て-form + ください / いただけませんか gracefully asks permission.",
      feedbackCoach: "Use '[Causative て-form] + ください / いただけませんか' (e.g., 参加させてください).",
    },
    {
      jp: "日本語[にほんご]がもっと上手[じょうず]になるには、どうすればいいと思[おも]いますか。",
      romaji: "Nihongo ga motto jouzu ni naru ni wa, dou sureba ii to omoimasu ka.",
      en: "To get even better at Japanese, what do you think you should do?",
      expectedKeywords: ["ba", "ば", "eba", "えば", "kereba", "ければ", "yomeba", "よめば", "hanaseba", "はなせば", "renshuu sureba", "れんしゅうすれば"],
      quickReplies: [
        { jp: "毎日声に出して読めば、発音が良くなります。", romaji: "Mainichi koe ni dashite yomeba, hatsuon ga yoku narimasu.", en: "If you read aloud every day, your pronunciation gets better." },
        { jp: "少しでも毎日話せば、自信がつくと思います。", romaji: "Sukoshi demo mainichi hanaseba, jishin ga tsuku to omoimasu.", en: "If you speak even a little every day, I think you gain confidence." },
        { jp: "難しくなければ、ニュースも読んでみたいです。", romaji: "Muzukashikunakereba, nyuusu mo yonde mitai desu.", en: "If it isn't too hard, I want to try reading news too." },
      ],
      feedbackGood: "Great hypothetical conditional with 〜ば / 〜ければ!",
      feedbackCoach: "Change the verb ending to -e + ば (読めば / 話せば / すれば) to express 'if'.",
    },
    {
      jp: "一生懸命[いっしょうけんめい]準備[じゅんび]したのに、予想[よそう]と違[ちが]う結果[けっか]になったことはありますか。",
      romaji: "Isshoukenmei junbi shita noni, yosou to chigau kekka ni natta koto wa arimasu ka.",
      en: "Have you ever experienced a surprising contrast—'even though I prepared hard, ...'?",
      expectedKeywords: ["noni", "のに", "you na", "ような", "you ni", "ように", "shita noni", "したのに"],
      quickReplies: [
        { jp: "たくさん練習したのに、本番では緊張してしまいました。", romaji: "Takusan renshuu shita noni, honban de wa kinchou shite shimaimashita.", en: "Even though I practiced a lot, I got nervous during the real thing." },
        { jp: "天気予報を見たのに、急に雨が降ってきました。", romaji: "Tenki yohou o mita noni, kyuu ni ame ga futte kimashita.", en: "Even though I checked the forecast, it suddenly started raining." },
        { jp: "ネイティブのように話せるようになりたいです。", romaji: "Neitibu no you ni hanaseru you ni naritai desu.", en: "I want to become able to speak like a native speaker." },
      ],
      feedbackGood: "Expressive! 〜のに captures frustration or surprise cleanly, and 〜のように compares smoothly.",
      feedbackCoach: "Connect unexpected contrast with '[Plain Clause] + のに' (use な before のに for nouns/na-adj).",
    },
  ],
  23: [
    {
      jp: "子供[こども]の頃[ころ]、親[おや]や先生[せんせい]に何か嫌[いや]なことをさせられた思い出[おもいで]はありますか。",
      romaji: "Kodomo no koro, oya ya sensei ni nanika iya na koto o saserareta omoide wa arimasu ka.",
      en: "When you were a child, do you remember anything you were made to do by parents or teachers?",
      expectedKeywords: ["serare", "せられ", "sare", "され", "saserare", "させられ", "tabesase", "たべさせ", "kakasare", "かかされ", "temo", "ても", "demo", "でも"],
      quickReplies: [
        { jp: "子供の頃、苦手な野菜を毎日食べさせられました。", romaji: "Kodomo no koro, nigate na yasai o mainichi tabesaseraremashita.", en: "When I was a kid, I was made to eat veggies I disliked every day." },
        { jp: "学校で長い漢字テストを何度も書かされました。", romaji: "Gakkou de nagai kanji tesuto o nando mo kakasaremashita.", en: "At school, I was made to write long kanji tests over and over." },
        { jp: "どんなに忙しくても、ピアノを練習させられました。", romaji: "Donna ni isogashikutemo, piano o renshuu saseraremashita.", en: "No matter how busy I was, I was made to practice piano." },
      ],
      feedbackGood: "Mastery unlocked! Causative-passive (〜させられる / 〜される) is tricky and you nailed it.",
      feedbackCoach: "Use causative-passive like 食べさせられました or 書かされました ('was made to...').",
    },
    {
      jp: "これから健康[けんこう]や日本語[にほんご]のために、毎日[まいにち]どんな習慣[しゅうかん]を続[つづ]けることにしましたか。",
      romaji: "Korekara kenkou ya nihongo no tame ni, mainichi donna shuukan o tsuzukeru koto ni shimashita ka.",
      en: "From now on, for your health or Japanese, what daily habit have you decided to keep?",
      expectedKeywords: ["koto ni", "ことに", "shimashita", "しました", "shite imasu", "しています", "shiteru", "してる", "made ni", "までに", "made", "まで"],
      quickReplies: [
        { jp: "毎日15分、日本語で話すことにしています！", romaji: "Mainichi juugofun, nihongo de hanasu koto ni shite imasu!", en: "I've made it a habit to speak Japanese for 15 minutes every day!" },
        { jp: "健康のために、夜11時までに寝ることにしました。", romaji: "Kenkou no tame ni, yoru juuichiji made ni neru koto ni shimashita.", en: "For my health, I decided to go to bed by 11 PM." },
        { jp: "いくら難しくても、毎日復習するつもりです。", romaji: "Ikura muzukashikutemo, mainichi fukushuu suru tsumori desu.", en: "No matter how hard it gets, I intend to review every day." },
      ],
      feedbackGood: "Awesome! 〜ことにする (decision), 〜ことにしている (ongoing habit), and までに ('by a deadline') shine here.",
      feedbackCoach: "Share a decision or habit using '[Plain Verb] + ことにしました / ことにしています'.",
    },
    {
      jp: "最後[さいご]に、日本語[にほんご]の勉強[べんきょう]の仕方[かた]やアプリの使い方[かた]でおすすめはありますか。",
      romaji: "Saigo ni, nihongo no benkyou no shikata ya apuri no tsukaikata de osusume wa arimasu ka.",
      en: "Finally, do you have any recommendations on ways of studying Japanese or using apps?",
      expectedKeywords: ["kata", "かた", "方", "tsukaikata", "つかいかた", "使い方", "yomikata", "よみかた", "読み方", "benkyou", "べんきょう", "made", "まで"],
      quickReplies: [
        { jp: "声に出して読む勉強の仕方がいちばん効果的です！", romaji: "Koe ni dashite yomu benkyou no shikata ga ichiban koukateki desu!", en: "Studying by reading aloud is the most effective method!" },
        { jp: "この漢字の書き方と読み方がやっと分かりました。", romaji: "Kono kanji no kakikata to yomikata ga yatto wakarimashita.", en: "I finally understood how to write and read this kanji." },
        { jp: "夜九時まで、コトキで会話の練習を続けます！", romaji: "Yoru kuji made, Kotoki de kaiwa no renshuu o tsuzukemasu!", en: "I'll keep practicing conversation on Kotoki until 9 PM!" },
      ],
      feedbackGood: "Bravo! 〜方[かた] ('way of doing') and まで ('until') wrap up all 23 lessons cleanly!",
      feedbackCoach: "Try '[Verb ます-stem] + 方[かた]' (such as 勉強の仕方 or 使い方) or '〜まで' (until).",
    },
  ],
};

// State container
const tutorState = {
  lessonId: 1,
  teachingStyle: "polite", // 'polite' | 'natural'
  mode: "offline", // 'offline' | 'ai'
  showRomaji: false,
  showTranslation: false,
  autoAdvance: true,
  completedLessons: new Set(),
  msgRomajiOverrides: new Map(),
  msgEnOverrides: new Map(),
  pendingPin: null,
  autoAdvanceLessonId: null,
  autoAdvanceSeconds: 0,
  draft: "",
  isListening: false,
  aiLoading: false,
  aiError: "",
  lastAutoSpokenId: null,
  keyDetailsOpen: false,
  showApiKeyPlain: false,
  // Per-session histories keyed by `${mode}|${lessonId}|${teachingStyle}`
  sessions: {},
};

let msgSeq = 0;
let aiRequestSeq = 0;
let activeRecognition = null;
let lastKnownSettings = null;
let lastSyncedSnapshotKey = "";
let autoAdvanceInterval = null;
let autoAdvanceTimeout = null;

function clearAutoAdvanceTimers() {
  if (autoAdvanceInterval !== null) {
    window.clearInterval(autoAdvanceInterval);
    autoAdvanceInterval = null;
  }
  if (autoAdvanceTimeout !== null) {
    window.clearTimeout(autoAdvanceTimeout);
    autoAdvanceTimeout = null;
  }
  tutorState.autoAdvanceLessonId = null;
  tutorState.autoAdvanceSeconds = 0;
}

function isMsgRomajiOpen(id) {
  return tutorState.msgRomajiOverrides.has(id)
    ? Boolean(tutorState.msgRomajiOverrides.get(id))
    : Boolean(tutorState.showRomaji);
}

function isMsgEnOpen(id) {
  return tutorState.msgEnOverrides.has(id)
    ? Boolean(tutorState.msgEnOverrides.get(id))
    : Boolean(tutorState.showTranslation);
}

function renderPreservingScroll({ scrollFeedToBottom = false } = {}) {
  const feed = document.querySelector("#tutor-chat-messages");
  const prevFeedScroll = feed ? feed.scrollTop : 0;
  const prevWinY = typeof window !== "undefined" ? window.scrollY : 0;
  render({ scrollFeedToBottom });
  if (!scrollFeedToBottom) {
    const nextFeed = document.querySelector("#tutor-chat-messages");
    if (nextFeed) nextFeed.scrollTop = prevFeedScroll;
    if (typeof window !== "undefined") window.scrollTo(0, prevWinY);
  }
}

function toggleTutorRomaji() {
  tutorState.showRomaji = !tutorState.showRomaji;
  tutorState.msgRomajiOverrides.clear();
  syncHeaderUI(getState());
  renderPreservingScroll({ scrollFeedToBottom: false });
}

function nextId(prefix = "tmsg") {
  msgSeq += 1;
  return `${prefix}-${msgSeq}`;
}

function getLessonById(id) {
  const num = Number(id) || 1;
  return ALL_LESSONS.find((l) => Number(l.id) === num) || ALL_LESSONS[0];
}

function getPackForLesson(lessonId) {
  const packId = LESSON_PACK_MAP[Number(lessonId)] || "nat-greetings";
  return (
    NATURAL_PHRASE_PACKS.find((p) => p.id === packId) ||
    NATURAL_PHRASE_PACKS[0]
  );
}

function extractKanaReading(text) {
  if (text === null || text === undefined) return "";
  return String(text).replace(FURIGANA_READING_PATTERN, "$2").trim();
}

function isPhraseSavedInDeck(jpText, customCards) {
  const target = stripFurigana(jpText || "").trim();
  if (!target) return false;
  return (Array.isArray(customCards) ? customCards : []).some(
    (c) => stripFurigana(c?.jp || "").trim() === target
  );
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
  const compact = hira.replace(/[\s。、！？.,!?'"「」『』()（）〜~]/g, "");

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

function looksLikeJapaneseOrRomaji(text) {
  const raw = String(text || "").trim();
  if (!raw) return false;
  if (/[\u3040-\u30FF\u4E00-\u9FFF]/.test(raw)) return true;
  const lower = raw.toLowerCase();
  const romajiTokens = [
    "desu",
    "masu",
    "mashita",
    "masen",
    "imasu",
    "arimasu",
    "kudasai",
    "onegaishimasu",
    "arigatou",
    "sumimasen",
    "hai",
    "iie",
    "watashi",
    "boku",
    "kore",
    "sore",
    "are",
    "kono",
    "sono",
    "ano",
    "teru",
    "chau",
    "nakya",
    "toku",
    "kamo",
    "daijoubu",
    "oishii",
    "meccha",
    "hontou",
    "sou",
    "naruhodo",
    "ikimasu",
    "tabemasu",
    "nomimasu",
    "shimasu",
    "nara",
    "hazu",
    "hou ga",
    "tsumori",
    "yori",
    "ichiban",
    "mitai",
    "hoshii",
    "you ni",
    "noni",
    "made",
    "kata",
  ];
  return romajiTokens.some((tok) => lower.includes(tok));
}

function getSpeechRecognitionCtor() {
  if (typeof window === "undefined") return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function stopActiveRecognition() {
  if (activeRecognition) {
    try {
      activeRecognition.onresult = null;
      activeRecognition.onerror = null;
      activeRecognition.onend = null;
      activeRecognition.abort();
    } catch (_) {
      // Ignore browser abort errors
    }
    activeRecognition = null;
  }
  tutorState.isListening = false;
}

function showToast(message, type = "info") {
  const toastRoot = document.getElementById("toast-root");
  if (!toastRoot || !message) return;

  while (toastRoot.children.length >= 3) {
    toastRoot.firstElementChild?.remove();
  }

  const toast = document.createElement("div");
  const normalizedType =
    type === "success" || type === "warning" || type === "error" || type === "danger"
      ? type
      : "";
  toast.className = `toast${normalizedType ? ` toast--${normalizedType}` : ""}`;
  toast.textContent = String(message);
  toastRoot.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 2600);
}

// Build multi-turn Teach-Through-Conversation steps for ANY Lesson (L1–L23) & Style
function buildOfflineSteps(lessonId, teachingStyle) {
  const lesson = getLessonById(lessonId);
  const grammarList = Array.isArray(lesson.grammar) ? lesson.grammar : [];
  const isNatural = teachingStyle === "natural";
  const pack = getPackForLesson(lesson.id);
  const packPhrases = Array.isArray(pack?.phrases) ? pack.phrases : [];

  const politeScenario = ROLEPLAY_SCENARIOS.find(
    (s) => Number(s.lesson) === Number(lesson.id)
  );
  const localScenario = LOCAL_CONVERSATION_SCENARIOS.find(
    (s) => Number(s.lesson) === Number(lesson.id)
  );

  // Case 1: Natural Local Tokyo with a dedicated Local Conversation Scenario (L2, L3, L6, L8, L10, L12)
  if (isNatural && localScenario && Array.isArray(localScenario.turns)) {
    return localScenario.turns.map((turn, idx) => {
      const g = grammarList[idx % Math.max(1, grammarList.length)] || null;
      const phrase = packPhrases[idx % Math.max(1, packPhrases.length)] || null;
      const tipParts = [turn.grammarTip];
      if (phrase) {
        tipParts.push(
          `Tokyo Contrast: Instead of "${stripFurigana(phrase.textbookJp)}", locals say "${stripFurigana(phrase.naturalJp)}" — ${phrase.whyLocalsSayIt}`
        );
      }
      return {
        stepNum: idx + 1,
        speaker: localScenario.persona,
        scenarioTitle: localScenario.title,
        jp: turn.botJp,
        romaji: turn.botRomaji,
        en: turn.botEn,
        example: phrase
          ? {
              label: `🗣️ Local Phrase Upgrade (${phrase.register})`,
              jp: phrase.naturalJp,
              romaji: phrase.naturalRomaji,
              en: phrase.en,
            }
          : g?.examples?.[0]
          ? {
              label: `Pattern: ${g.pattern}`,
              jp: g.examples[0].jp,
              romaji: g.examples[0].romaji,
              en: g.examples[0].en,
            }
          : null,
        tipTitle: g ? `L${lesson.id} Local Focus · ${g.title}` : `Local Tokyo Tip`,
        tip: tipParts.filter(Boolean).join(" "),
        expectedKeywords: turn.expectedKeywords || [],
        quickReplies: turn.quickReplies || [],
        feedbackGood: turn.feedbackGood,
        feedbackCoach: turn.feedbackCoach,
      };
    });
  }

  // Case 2: Polite Textbook with a dedicated Roleplay Scenario (L1, L2, L3, L4, L5, L6, L8, L11)
  if (!isNatural && politeScenario && Array.isArray(politeScenario.turns)) {
    return politeScenario.turns.map((turn, idx) => {
      const g = grammarList[idx % Math.max(1, grammarList.length)] || null;
      const ex = g?.examples?.[0] || null;
      return {
        stepNum: idx + 1,
        speaker: politeScenario.persona,
        scenarioTitle: politeScenario.title,
        jp: turn.botJp,
        romaji: turn.botRomaji,
        en: turn.botEn,
        example: ex
          ? {
              label: `📘 Key Pattern: ${g.pattern}`,
              jp: ex.jp,
              romaji: ex.romaji,
              en: ex.en,
            }
          : null,
        tipTitle: g ? `${g.title} (${g.pattern})` : `Lesson ${lesson.id} Tip`,
        tip: [turn.grammarTip, g?.tip || g?.summary].filter(Boolean).join(" "),
        expectedKeywords: turn.expectedKeywords || [],
        quickReplies: turn.quickReplies || [],
        feedbackGood: turn.feedbackGood,
        feedbackCoach: turn.feedbackCoach,
      };
    });
  }

  // Case 3: Curated multi-turn grammar coaching (L7, L9, L10 polite, L12 polite, L13–L23, and Natural Local Tokyo twists)
  const curatedTurns = OFFLINE_LESSON_TURNS[Number(lesson.id)];
  const stepSource =
    Array.isArray(curatedTurns) && curatedTurns.length > 0
      ? curatedTurns
      : (politeScenario?.turns || []).map((t) => ({
          jp: t.botJp,
          romaji: t.botRomaji,
          en: t.botEn,
          expectedKeywords: t.expectedKeywords,
          quickReplies: t.quickReplies,
          feedbackGood: t.feedbackGood,
          feedbackCoach: t.feedbackCoach,
        }));

  return stepSource.map((turn, idx) => {
    const g = grammarList[idx % Math.max(1, grammarList.length)] || null;
    const ex = g?.examples?.[0] || null;
    const phrase = isNatural
      ? packPhrases[idx % Math.max(1, packPhrases.length)] || null
      : null;

    let quickReplies = Array.isArray(turn.quickReplies) ? [...turn.quickReplies] : [];
    let expectedKeywords = Array.isArray(turn.expectedKeywords)
      ? [...turn.expectedKeywords]
      : [];

    if (isNatural && phrase) {
      // Blend natural local expression keywords & optional local starter chip
      const localClean = stripFurigana(phrase.naturalJp).trim();
      expectedKeywords = [
        ...expectedKeywords,
        "てる",
        "ちゃう",
        "なきゃ",
        "とく",
        "って",
        "めっちゃ",
        "大丈夫",
        "たしかに",
        "なるほど",
        "かなと",
        "んですよね",
        "teru",
        "chau",
        "nakya",
        "toku",
        "meccha",
        "daijoubu",
        "n desu",
      ];
      if (quickReplies.length > 0) {
        // Keep 2 lesson-specific replies + add local flavor on tip
        quickReplies = quickReplies.slice(0, 3);
      } else {
        quickReplies = [
          {
            jp: localClean,
            romaji: phrase.naturalRomaji || "",
            en: phrase.en || "",
          },
        ];
      }
    }

    const exampleBox = isNatural && phrase
      ? {
          label: `🗣️ Local Tokyo Upgrade (vs. "${stripFurigana(phrase.textbookJp)}")`,
          jp: phrase.naturalJp,
          romaji: phrase.naturalRomaji,
          en: phrase.en,
        }
      : ex
      ? {
          label: `📘 Pattern Example: ${g.pattern}`,
          jp: ex.jp,
          romaji: ex.romaji,
          en: ex.en,
        }
      : null;

    const tipBody = isNatural && phrase
      ? `${g ? `${g.summary} ` : ""}Local Tokyo Twist: ${phrase.whyLocalsSayIt} (${phrase.watchOut})`
      : g
      ? `${g.summary}${g.tip ? ` Tip: ${g.tip}` : ""}`
      : `Practice using Lesson ${lesson.id} vocabulary and grammar in your reply.`;

    return {
      stepNum: idx + 1,
      speaker: isNatural
        ? `Kotoki Sensei (Tokyo Local)`
        : `Kotoki Sensei`,
      scenarioTitle: `Lesson ${lesson.id}: ${lesson.title}`,
      jp: turn.jp,
      romaji: turn.romaji,
      en: turn.en,
      example: exampleBox,
      tipTitle: g ? `${g.title} (${g.pattern})` : `Lesson ${lesson.id} Coaching`,
      tip: tipBody,
      expectedKeywords,
      quickReplies,
      feedbackGood: turn.feedbackGood,
      feedbackCoach: turn.feedbackCoach,
    };
  });
}

function getSessionKey(mode = tutorState.mode, lessonId = tutorState.lessonId, style = tutorState.teachingStyle) {
  return `${mode}|${Number(lessonId)}|${style}`;
}

function createInitialOfflineSession(lessonId, style) {
  const lesson = getLessonById(lessonId);
  const steps = buildOfflineSteps(lessonId, style);
  const firstStep = steps[0] || null;
  const isNatural = style === "natural";

  const messages = firstStep
    ? [
        {
          id: nextId("off"),
          role: "sensei",
          lessonId: lesson.id,
          style,
          stepLabel: `Step 1 of ${steps.length}`,
          speaker: firstStep.speaker,
          jp: firstStep.jp,
          romaji: firstStep.romaji,
          en: firstStep.en,
          example: firstStep.example,
          tipTitle: firstStep.tipTitle,
          tip: firstStep.tip,
          quickReplies: firstStep.quickReplies,
        },
      ]
    : [];

  return {
    type: "offline",
    lessonId: lesson.id,
    style,
    steps,
    stepIndex: 0,
    completed: steps.length === 0,
    completionXpAwarded: false,
    introNote: isNatural
      ? `Practicing Lesson ${lesson.id} (${lesson.title}) with Natural Local Tokyo phrasing & contractions.`
      : `Step-by-step guided conversation for Lesson ${lesson.id}: ${lesson.title}.`,
    messages,
  };
}

function createInitialAiSession(lessonId, style) {
  const lesson = getLessonById(lessonId);
  const isNatural = style === "natural";
  const firstGrammar = lesson.grammar?.[0] || null;
  const firstExample = firstGrammar?.examples?.[0] || null;
  const pack = getPackForLesson(lesson.id);
  const localPhrase = pack?.phrases?.[0] || null;
  const offlineSteps = buildOfflineSteps(lessonId, style);
  const starterSuggestions = (offlineSteps[0]?.quickReplies || []).slice(0, 3);

  const welcomeJp = isNatural
    ? `おつかれさま！コトキ先生[せんせい]だよ。今日[きょう]はLesson ${lesson.id}「${lesson.title}」を自然[しぜん]な東京[とうきょう]の日本語[にほんご]で一緒[いっしょ]に練習[れんしゅう]しよう！まず最近[さいきん]、調子[ちょうし]はどう？`
    : `こんにちは！コトキ先生[せんせい]です。今日[きょう]はLesson ${lesson.id}「${lesson.title}」をステップごとに一緒[いっしょ]に練習[れんしゅう]しましょう！まず、お名前[なまえ]や今日[きょう]の気分[きぶん]を日本語[にほんご]で教[おし]えてください。`;

  const welcomeRomaji = isNatural
    ? `Otsukaresama! Kotoki-sensei da yo. Kyou wa Lesson ${lesson.id} "${lesson.title}" o shizen na Toukyou no nihongo de issho ni renshuu shiyou! Mazu saikin, choushi wa dou?`
    : `Konnichiwa! Kotoki-sensei desu. Kyou wa Lesson ${lesson.id} "${lesson.title}" o suteppu goto ni issho ni renshuu shimashou! Mazu, onamae ya kyou no kibun o nihongo de oshiete kudasai.`;

  const welcomeEn = isNatural
    ? `Hey! I'm Kotoki Sensei. Let's practice Lesson ${lesson.id} ("${lesson.title}") together in natural everyday Tokyo Japanese! First off, how have things been going lately?`
    : `Hello! I'm Kotoki Sensei. Let's practice Lesson ${lesson.id} ("${lesson.title}") together step-by-step! First, tell me your name or how you're feeling today in Japanese.`;

  const tipTitle = firstGrammar
    ? `Step 1 Focus · ${firstGrammar.title} (${firstGrammar.pattern})`
    : `Lesson ${lesson.id} Focus`;

  const tipText = isNatural && localPhrase
    ? `${firstGrammar ? `${firstGrammar.summary} ` : ""}Local Vibe: Locals love "${stripFurigana(localPhrase.naturalJp)}" (${localPhrase.en}). Reply below or tap a starter chip and I'll coach you step-by-step!`
    : `${firstGrammar ? firstGrammar.summary : lesson.subtitle} Type, tap a starter chip, or speak (🎤 ja-JP) — I'll gently coach your reply and teach the next step!`;

  return {
    type: "ai",
    lessonId: lesson.id,
    style,
    messages: [
      {
        id: nextId("ai-welcome"),
        role: "sensei",
        isWelcome: true,
        lessonId: lesson.id,
        style,
        stepLabel: `Live AI Step-by-Step`,
        speaker: "Kotoki Sensei コトキ先生",
        jp: welcomeJp,
        romaji: welcomeRomaji,
        en: welcomeEn,
        example: firstExample
          ? {
              label: `📘 Key Lesson Pattern: ${firstGrammar.pattern}`,
              jp: firstExample.jp,
              romaji: firstExample.romaji,
              en: firstExample.en,
            }
          : null,
        tipTitle,
        tip: tipText,
        suggestions:
          starterSuggestions.length > 0
            ? starterSuggestions
            : [
                {
                  jp: isNatural
                    ? "おつかれさまです！今日、自然な日本語で練習したいです。"
                    : "こんにちは！このレッスンをステップごとに教えてください。",
                  romaji: isNatural
                    ? "Otsukaresama desu! Kyou, shizen na nihongo de renshuu shitai desu."
                    : "Konnichiwa! Kono ressun o suteppu goto ni oshiete kudasai.",
                  en: isNatural
                    ? "Hey! I want to practice natural Japanese today."
                    : "Hello! Please teach me this lesson step-by-step.",
                },
              ],
      },
    ],
  };
}

function ensureActiveSession() {
  const key = getSessionKey();
  if (!tutorState.sessions[key]) {
    tutorState.sessions[key] =
      tutorState.mode === "ai"
        ? createInitialAiSession(tutorState.lessonId, tutorState.teachingStyle)
        : createInitialOfflineSession(tutorState.lessonId, tutorState.teachingStyle);
  }
  return tutorState.sessions[key];
}

function resetActiveSession() {
  const key = getSessionKey();
  delete tutorState.sessions[key];
  return ensureActiveSession();
}

function buildLessonSystemPrompt(lessonId, teachingStyle) {
  const lesson = getLessonById(lessonId);
  const isNatural = teachingStyle === "natural";
  const pack = getPackForLesson(lesson.id);

  const grammarSummary = (lesson.grammar || [])
    .map(
      (g, i) =>
        `${i + 1}. ${g.title} [${g.pattern}]: ${g.summary}${
          g.examples?.[0]
            ? ` (Example: ${stripFurigana(g.examples[0].jp)} — ${g.examples[0].en})`
            : ""
        }`
    )
    .join("\n");

  const vocabList = (lesson.vocab || [])
    .slice(0, 10)
    .map((v) => `${v.jp}[${v.reading}] (${v.en})`)
    .join(", ");

  const localExamples = isNatural
    ? (pack?.phrases || [])
        .slice(0, 4)
        .map(
          (p) =>
            `"${stripFurigana(p.naturalJp)}" instead of textbook "${stripFurigana(p.textbookJp)}" (${p.en})`
        )
        .join("; ")
    : "";

  const styleRules = isNatural
    ? [
        "Teaching Style: Natural Local Tokyo Japanese.",
        "Speak like an approachable, authentic Tokyo native tutor/friend.",
        "Weave in natural aizuchi reactions (へえ〜、たしかに、なるほど、めっちゃ), everyday spoken contractions (〜てる, 〜ちゃう, 〜なきゃ, 〜とく, 〜って), and friendly softeners (〜んですよね, 〜かなと思って, ちょっと…).",
        localExamples ? `Relevant Local Tokyo Phrasing: ${localExamples}.` : "",
      ]
        .filter(Boolean)
        .join(" ")
    : [
        "Teaching Style: Polite Textbook (Desu/Masu).",
        "Respond in clear, warm, level-appropriate polite Japanese (です・ます) anchored in this lesson.",
      ].join(" ");

  return [
    "You are Kotoki Sensei (コトキ先生), a warm, encouraging Japanese tutor who teaches step-by-step through real conversation.",
    `Target Lesson: Lesson ${lesson.id} — "${lesson.title}" (${lesson.japaneseTitle || ""}). ${lesson.subtitle || ""}`,
    grammarSummary ? `Lesson Grammar Syllabus:\n${grammarSummary}` : "",
    vocabList ? `Target Vocabulary: ${vocabList}` : "",
    styleRules,
    "Step-by-Step Teaching Rules:",
    "1. Check the learner's latest Japanese or romaji reply gently: praise what they got right, and if there is a particle, conjugation, or phrasing error, correct it kindly and clearly inside `tip` (with a crisp model).",
    "2. Teach ONE useful grammar point or local phrasing tip from this lesson per turn inside `tipTitle` and `tip`.",
    "3. Keep the conversation moving naturally in Japanese (`jp`), ending with 1 clear follow-up question in Japanese that nudges the learner to practice the lesson pattern.",
    "4. Annotate kanji in `jp` with inline furigana brackets like 漢字[かんじ] (e.g., 私[わたし]は学生[がくせい]です).",
    "5. Provide 2–3 helpful suggested learner replies in `suggestions` (plain Japanese without furigana brackets, romaji, and concise English).",
    "6. Optionally include a `segments` array of sequential phrase chunks matching `jp` (covering every word and punctuation mark in order) for interactive word-by-word highlighting.",
    "Return ONLY valid JSON with these exact keys:",
    '{ "jp": "<Japanese reply with 漢字[かんじ] furigana>", "romaji": "<natural romaji>", "en": "<natural English translation>", "segments": [{ "jp": "<Japanese chunk with furigana>", "romaji": "<romaji>", "en": "<English gloss>" }], "tipTitle": "<short 3-6 word tip title>", "tip": "<1-3 concise sentences of gentle error coaching + 1 grammar/phrase tip>", "feedback": "<optional short praise/correction summary>", "suggestions": [{ "jp": "<suggested Japanese reply>", "romaji": "<romaji>", "en": "<English meaning>" }] }',
  ]
    .filter(Boolean)
    .join("\n\n");
}

function normalizeComparableJp(text) {
  return stripFurigana(String(text || ""))
    .replace(/\s+/g, "")
    .trim();
}

function validateAiSegments(rawSegments, jpText) {
  if (!Array.isArray(rawSegments) || rawSegments.length === 0) return null;
  const cleaned = [];
  for (const seg of rawSegments) {
    if (!seg || typeof seg !== "object" || typeof seg.jp !== "string") {
      return null;
    }
    const jp = seg.jp.trim();
    if (!jp) return null;
    cleaned.push({
      jp,
      romaji: String(seg.romaji || "").trim(),
      en: String(seg.en || seg.english || "").trim(),
    });
  }
  const targetNorm = normalizeComparableJp(jpText);
  const joinedNorm = normalizeComparableJp(cleaned.map((s) => s.jp).join(""));
  if (!targetNorm || joinedNorm !== targetNorm) {
    return null;
  }
  return cleaned;
}

function parseTutorAiReply(rawText, fallbackLessonId, fallbackStyle) {
  const text = String(rawText || "").trim();
  const lesson = getLessonById(fallbackLessonId);
  const fallbackTips = lesson.grammar?.[0]?.summary || "Keep practicing step by step!";

  if (!text) {
    return {
      jp: "すみません、もう一度[いちど]言[い]ってください。",
      romaji: "Sumimasen, mou ichido itte kudasai.",
      en: "Sorry, could you please say that once more?",
      segments: null,
      tipTitle: "Connection Note",
      tip: "Received an empty response. Try sending your reply again!",
      feedback: "",
      suggestions: [],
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
        const jp = String(parsed.jp || parsed.japanese || "").trim();
        const rawSuggestions = Array.isArray(parsed.suggestions)
          ? parsed.suggestions
          : [];
        const suggestions = rawSuggestions
          .filter((s) => s && (s.jp || s.text))
          .slice(0, 3)
          .map((s) => ({
            jp: stripFurigana(String(s.jp || s.text || "")).trim(),
            romaji: String(s.romaji || "").trim(),
            en: String(s.en || s.english || "").trim(),
          }));

        return {
          jp,
          romaji: String(parsed.romaji || "").trim(),
          en: String(parsed.en || parsed.english || "").trim(),
          segments: validateAiSegments(parsed.segments, jp),
          tipTitle: String(parsed.tipTitle || parsed.tip_title || "Kotoki Sensei Tip").trim(),
          tip: String(parsed.tip || parsed.coaching || parsed.feedback || fallbackTips).trim(),
          feedback: String(parsed.feedback || "").trim(),
          suggestions,
        };
      }
    }
  } catch (_) {
    // Fall back to plain text display below
  }

  return {
    jp: text,
    romaji: "",
    en: "",
    segments: null,
    tipTitle: fallbackStyle === "natural" ? "Local Tokyo Note" : `Lesson ${lesson.id} Tip`,
    tip: fallbackTips,
    feedback: "",
    suggestions: [],
  };
}

async function callTutorAiProvider({
  provider,
  apiKey,
  model,
  lessonId,
  teachingStyle,
  history,
}) {
  const systemPrompt = buildLessonSystemPrompt(lessonId, teachingStyle);
  const apiMessages = history.filter((m) => !m.isWelcome);

  if (provider === "openai") {
    const messages = [
      { role: "system", content: systemPrompt },
      ...apiMessages.map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.role === "user" ? m.text : m.raw || m.jp,
      })),
    ];

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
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
    return {
      raw: content,
      ...parseTutorAiReply(content, lessonId, teachingStyle),
    };
  }

  // Default: Google Gemini
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [];
  for (const m of apiMessages) {
    const role = m.role === "user" ? "user" : "model";
    const text = m.role === "user" ? m.text : m.raw || m.jp;
    if (!text) continue;
    if (contents.length === 0 && role !== "user") {
      contents.push({
        role: "user",
        parts: [
          {
            text: `Begin teaching Lesson ${lessonId} step-by-step in ${
              teachingStyle === "natural"
                ? "natural local Tokyo style"
                : "polite textbook style"
            }.`,
          },
        ],
      });
    }
    contents.push({ role, parts: [{ text }] });
  }

  if (contents.length === 0) {
    contents.push({
      role: "user",
      parts: [
        {
          text: `Hello Kotoki Sensei! Please start teaching me Lesson ${lessonId} step-by-step.`,
        },
      ],
    });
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

  return {
    raw: text,
    ...parseTutorAiReply(text, lessonId, teachingStyle),
  };
}

function evaluateOfflineAttempt(userText, step, style) {
  const matched = matchesExpectedKeywords(userText, step.expectedKeywords);
  const hasJpOrRomaji = looksLikeJapaneseOrRomaji(userText);

  if (matched) {
    const usedLocalMarker =
      style === "natural" &&
      /(てる|ちゃう|じゃう|なきゃ|とく|といて|って|めっちゃ|大丈夫|たしかに|なるほど|んです|かなと|teru|chau|nakya|toku|meccha|daijoubu)/i.test(
        userText
      );
    return {
      good: true,
      xpEarned: 10,
      text: usedLocalMarker
        ? `${step.feedbackGood} (Bonus: love the natural Tokyo phrasing!)`
        : step.feedbackGood,
    };
  }

  if (!hasJpOrRomaji) {
    const sample = step.quickReplies?.[0];
    const sampleHint = sample
      ? ` Try Japanese or romaji like: "${sample.jp}" (${sample.romaji}).`
      : "";
    return {
      good: false,
      xpEarned: 5,
      text: `${step.feedbackCoach}${sampleHint}`,
    };
  }

  return {
    good: false,
    xpEarned: 5,
    text: step.feedbackCoach,
  };
}

function syncHeaderUI(state) {
  const settings = state?.settings || {};
  const stats = state?.stats || {};
  const showFurigana = settings.showFurigana !== false;
  const showRomaji = Boolean(tutorState.showRomaji);
  const autoSpeak = Boolean(settings.autoSpeak);
  const theme = settings.theme === "dark" ? "dark" : "light";

  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.furigana = String(showFurigana);
  document.documentElement.dataset.romaji = String(showRomaji);

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "dark" ? "#13161C" : "#2B4C7E");
  }

  const furiBtn = document.getElementById("tutor-furigana");
  if (furiBtn) {
    furiBtn.classList.toggle("active", showFurigana);
    furiBtn.setAttribute("aria-pressed", String(showFurigana));
  }

  const romajiBtn = document.getElementById("tutor-romaji");
  if (romajiBtn) {
    romajiBtn.classList.toggle("active", showRomaji);
    romajiBtn.setAttribute("aria-pressed", String(showRomaji));
  }

  const autoBtn = document.getElementById("tutor-autospeak");
  if (autoBtn) {
    autoBtn.classList.toggle("active", autoSpeak);
    autoBtn.setAttribute("aria-pressed", String(autoSpeak));
  }

  const themeBtn = document.getElementById("tutor-theme");
  if (themeBtn) {
    const isDark = theme === "dark";
    themeBtn.classList.toggle("active", isDark);
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.textContent = isDark ? "☀ Light" : "🌙 Dark";
  }

  const xpBadge = document.getElementById("tutor-xp");
  if (xpBadge) {
    const xp = Math.max(0, Number(stats.xp) || 0);
    xpBadge.textContent = `★ ${xp} XP`;
  }
}

function getLatestSuggestions(session, lessonId, style) {
  if (session.type === "offline") {
    if (session.completed) return [];
    const activeStep = session.steps[session.stepIndex];
    return Array.isArray(activeStep?.quickReplies) ? activeStep.quickReplies : [];
  }

  const senseiMsgs = (session.messages || []).filter((m) => m.role === "sensei");
  const latest = senseiMsgs[senseiMsgs.length - 1];
  if (Array.isArray(latest?.suggestions) && latest.suggestions.length > 0) {
    return latest.suggestions;
  }

  // Fallback starter chips so learners are never stuck in Live AI mode
  const lesson = getLessonById(lessonId);
  const ex = lesson.grammar?.[0]?.examples?.[0];
  return [
    {
      jp:
        style === "natural"
          ? "なるほど！次の表現も自然な東京の言い方で教えてください。"
          : "わかりました！次のステップも教えてください。",
      romaji:
        style === "natural"
          ? "Naruhodo! Tsugi no hyougen mo shizen na Toukyou no iikata de oshiete kudasai."
          : "Wakarimashita! Tsugi no suteppu mo oshiete kudasai.",
      en: "Got it! Please teach me the next step too.",
    },
    ...(ex
      ? [
          {
            jp: stripFurigana(ex.jp),
            romaji: ex.romaji,
            en: `Try pattern: ${ex.en}`,
          },
        ]
      : []),
  ];
}

function renderSenseiBubbleHtml(msg, { showFurigana, customCards }) {
  const isSaved = isPhraseSavedInDeck(msg.jp, customCards);
  const styleBadge =
    msg.style === "natural" ? "🗣️ Local Tokyo" : "📘 Polite Textbook";
  const msgRomajiOpen = isMsgRomajiOpen(msg.id);
  const msgEnOpen = isMsgEnOpen(msg.id);
  const exId = `${msg.id}-ex`;
  const exRomajiOpen = tutorState.msgRomajiOverrides.has(exId)
    ? Boolean(tutorState.msgRomajiOverrides.get(exId))
    : msgRomajiOpen;
  const exEnOpen = tutorState.msgEnOverrides.has(exId)
    ? Boolean(tutorState.msgEnOverrides.get(exId))
    : msgEnOpen;

  const feedbackBannerHtml = msg.priorFeedback
    ? `
      <div class="tutor-feedback-banner ${
        msg.priorFeedback.good
          ? "tutor-feedback-banner--good"
          : "tutor-feedback-banner--coach"
      }">
        <strong>${msg.priorFeedback.good ? "✓ Great response!" : "💡 Sensei Coaching:"}</strong>
        <span>${escapeHtml(msg.priorFeedback.text)}</span>
      </div>
    `
    : "";

  const alignedMainHtml = renderAlignedMessageHtml({
    id: msg.id,
    jp: msg.jp,
    romaji: msg.romaji || "",
    en: msg.en || "",
    segments: msg.segments || null,
    showFurigana,
    showRomaji: msgRomajiOpen,
    showEn: msgEnOpen,
    extraJpClass: "jp-md",
  });

  const exampleHtml = msg.example
    ? `
      <div class="tutor-example-box">
        <div class="row-between" style="gap: 6px;">
          <span class="text-muted" style="font-size: 0.78rem; font-weight: 700;">${escapeHtml(
            msg.example.label || "Pattern Example"
          )}</span>
          <button
            type="button"
            class="btn btn-sm"
            data-speak-example="${escapeHtml(msg.id)}"
            style="min-height: 36px; padding: 4px 10px; font-size: 0.8rem;"
          >
            🔊 Hear Example
          </button>
        </div>
        ${renderAlignedMessageHtml({
          id: exId,
          jp: msg.example.jp,
          romaji: msg.example.romaji || "",
          en: msg.example.en || "",
          showFurigana,
          showRomaji: exRomajiOpen,
          showEn: exEnOpen,
          extraJpClass: "jp",
        })}
      </div>
    `
    : "";

  const tipHtml =
    msg.tip || msg.feedback
      ? `
      <div class="tutor-tip-box">
        <strong>💡 ${escapeHtml(msg.tipTitle || "Teaching Tip")}:</strong>
        <span>${escapeHtml(msg.tip || msg.feedback)}</span>
      </div>
    `
      : "";

  const revealBarHtml =
    msg.romaji || msg.en
      ? `
      <div class="sensei-reveal-bar">
        ${
          msg.romaji
            ? `<button type="button" class="sensei-reveal-pill ${
                msgRomajiOpen ? "active" : ""
              }" data-toggle-msg-romaji="${escapeHtml(
                msg.id
              )}" aria-pressed="${msgRomajiOpen}">${
                msgRomajiOpen ? "Hide Aa Romaji" : "Aa Romaji"
              }</button>`
            : ""
        }
        ${
          msg.en
            ? `<button type="button" class="sensei-reveal-pill ${
                msgEnOpen ? "active" : ""
              }" data-toggle-msg-en="${escapeHtml(
                msg.id
              )}" aria-pressed="${msgEnOpen}">${
                msgEnOpen ? "Hide EN English" : "EN English"
              }</button>`
            : ""
        }
      </div>
    `
      : "";

  return `
    <div class="msg-row msg-row--bot">
      <div class="msg-bubble msg-bubble--bot tutor-bubble-sensei stack-sm">
        <div class="row-between" style="gap: 8px;">
          <div class="row-wrap" style="gap: 6px;">
            <span class="dialogue-speaker">${escapeHtml(
              msg.speaker || "Kotoki Sensei"
            )}</span>
            ${
              msg.stepLabel
                ? `<span class="badge badge-primary">${escapeHtml(msg.stepLabel)}</span>`
                : ""
            }
            <span class="badge ${
              msg.style === "natural" ? "badge-accent" : ""
            }">${escapeHtml(styleBadge)}</span>
          </div>
          <div class="row" style="gap: 6px;">
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-speak-msg="${escapeHtml(msg.id)}"
              data-rate="1.0"
              aria-label="Listen to Sensei at normal speed"
              style="padding: 6px 12px;"
            >
              🔊 1.0x
            </button>
            <button
              type="button"
              class="btn btn-sm"
              data-speak-msg="${escapeHtml(msg.id)}"
              data-rate="0.7"
              aria-label="Listen to Sensei slowly"
              style="padding: 6px 12px;"
            >
              🐢 0.7x
            </button>
          </div>
        </div>

        ${feedbackBannerHtml}

        ${alignedMainHtml}

        ${exampleHtml}
        ${tipHtml}
        ${revealBarHtml}

        <div class="tutor-bubble-footer">
          <button
            type="button"
            class="btn btn-sm ${isSaved ? "btn-success" : "btn-secondary"}"
            data-save-msg="${escapeHtml(msg.id)}"
            aria-pressed="${isSaved}"
          >
            ${isSaved ? "✓ Saved in My Deck" : "+ Save Phrase"}
          </button>
        </div>
      </div>
    </div>
  `;
}

function render({ scrollFeedToBottom = false } = {}) {
  const mainEl = document.getElementById("tutor-main");
  if (!mainEl) return;

  const state = getState();
  const settings = state.settings || {};
  const showFurigana = settings.showFurigana !== false;
  const showRomaji = Boolean(tutorState.showRomaji);
  const autoSpeak = Boolean(settings.autoSpeak);
  const apiProvider = settings.apiProvider === "openai" ? "openai" : "gemini";
  const apiModel =
    (settings.apiModel || "").trim() || PROVIDER_DEFAULT_MODELS[apiProvider];
  const apiKey = (settings.apiKey || "").trim();

  if (!apiKey && tutorState.mode === "ai") {
    clearAutoAdvanceTimers();
    tutorState.mode = "offline";
  }

  const lesson = getLessonById(tutorState.lessonId);
  const session = ensureActiveSession();
  const customCards = getCustomCards();
  const isAiActive = tutorState.mode === "ai" && Boolean(apiKey);

  // Auto-speak newest Sensei message once when autoSpeak is enabled
  const senseiMsgs = (session.messages || []).filter((m) => m.role === "sensei");
  const latestSensei = senseiMsgs[senseiMsgs.length - 1];
  if (
    autoSpeak &&
    latestSensei &&
    !latestSensei.isWelcome &&
    tutorState.lastAutoSpokenId !== latestSensei.id
  ) {
    tutorState.lastAutoSpokenId = latestSensei.id;
    speakJapanese(latestSensei.jp, { rate: 1.0 });
  }

  const lessonOptionsHtml = ALL_LESSONS.map((l) => {
    const selected = Number(l.id) === Number(lesson.id) ? " selected" : "";
    const hasLocalScene = LOCAL_CONVERSATION_SCENARIOS.some(
      (sc) => Number(sc.lesson) === Number(l.id)
    );
    const localSuffix =
      tutorState.teachingStyle === "natural" && hasLocalScene
        ? " (🗣️ Local Talk)"
        : "";
    const doneSuffix = tutorState.completedLessons.has(Number(l.id))
      ? " ✓"
      : "";
    return `<option value="${escapeHtml(l.id)}"${selected}>Lesson ${escapeHtml(
      l.id
    )}: ${escapeHtml(l.title)}${escapeHtml(localSuffix)}${escapeHtml(
      doneSuffix
    )}</option>`;
  }).join("");

  const messagesHtml = (session.messages || [])
    .map((m) => {
      if (m.role === "user") {
        return `
          <div class="msg-row msg-row--user">
            <div class="msg-bubble msg-bubble--user stack-sm" style="gap: 4px;">
              <div class="jp-md">${escapeHtml(m.text)}</div>
              ${
                showRomaji && m.romaji
                  ? `<div class="sensei-romaji">${escapeHtml(m.romaji)}</div>`
                  : ""
              }
            </div>
          </div>
        `;
      }
      return renderSenseiBubbleHtml(m, { showFurigana, customCards });
    })
    .join("");

  const nextLessonId = Number(lesson.id) + 1;
  const nextLesson = Number(lesson.id) < 23 ? getLessonById(nextLessonId) : null;
  const isAutoAdvancing =
    tutorState.autoAdvanceLessonId === Number(lesson.id) &&
    Number(lesson.id) < 23;
  const autoAdvancePct = Math.min(
    100,
    Math.max(0, ((3 - (Number(tutorState.autoAdvanceSeconds) || 0)) / 3) * 100)
  );

  const completionActionsHtml =
    isAutoAdvancing && nextLesson
      ? `
      <div class="auto-advance-banner">
        <div class="auto-advance-header">
          <div style="font-size: 0.9rem;">
            Auto-advancing to <strong>Lesson ${escapeHtml(
              nextLesson.id
            )}: ${escapeHtml(nextLesson.title)}</strong> in <span id="tutor-auto-advance-countdown">${escapeHtml(
              tutorState.autoAdvanceSeconds
            )}</span>s…
          </div>
          <div class="auto-advance-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-tutor-cancel-advance">Stay &amp; Review</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-tutor-replay">Replay This Lesson</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-tutor-next-lesson" data-next-lesson="${escapeHtml(
              nextLesson.id
            )}">Continue to Lesson ${escapeHtml(nextLesson.id)} →</button>
          </div>
        </div>
        <div class="auto-advance-progress">
          <div class="auto-advance-fill" id="tutor-auto-advance-fill" style="width: ${autoAdvancePct}%;"></div>
        </div>
      </div>
    `
      : `
      <div class="row-wrap">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-tutor-replay">Replay This Lesson</button>
        ${
          nextLesson
            ? `<button type="button" class="btn btn-primary btn-sm" id="btn-tutor-next-lesson" data-next-lesson="${escapeHtml(
                nextLesson.id
              )}">Continue to Lesson ${escapeHtml(nextLesson.id)} →</button>`
            : ""
        }
      </div>
    `;

  const completionCardHtml =
    session.type === "offline" && session.completed
      ? `
      <div class="card-muted stack-sm" style="border: 1.5px solid var(--success); background: var(--success-soft);">
        <div class="row-between">
          <strong style="color: var(--success); font-size: 1.02rem;">🎉 Lesson ${escapeHtml(
            lesson.id
          )} Conversation Complete! (+25 XP)</strong>
          <span class="badge badge-success">Otsukaresama!</span>
        </div>
        <p style="margin: 0; font-size: 0.92rem;">
          You practiced all ${escapeHtml(
            session.steps.length
          )} conversational steps for <strong>${escapeHtml(lesson.title)}</strong>.
        </p>
        ${completionActionsHtml}
      </div>
    `
      : "";

  const suggestions = getLatestSuggestions(session, lesson.id, tutorState.teachingStyle);
  const suggestionsHtml =
    suggestions.length > 0 && !(session.type === "offline" && session.completed)
      ? `
      <div class="stack-sm" style="gap: 6px;">
        <span class="text-muted" style="font-size: 0.8rem; font-weight: 600;">
          ${
            isAiActive
              ? "Suggested Starters & Replies (tap to send, or type/speak your own):"
              : "Quick-Reply Helpers (tap to send, or type/speak your own):"
          }
        </span>
        <div class="quick-chips">
          ${suggestions
            .map(
              (qr, idx) => `
            <button
              type="button"
              class="quick-chip tutor-chip-btn"
              data-suggestion-idx="${idx}"
              ${tutorState.showTranslation && qr.en ? `title="${escapeHtml(qr.en)}"` : ""}
              ${tutorState.aiLoading ? "disabled" : ""}
            >
              <span class="jp" style="font-size: 0.92rem;">${escapeHtml(qr.jp)}</span>
              ${
                showRomaji && qr.romaji
                  ? `<span class="sensei-romaji" style="font-size: 0.74rem;">${escapeHtml(
                      qr.romaji
                    )}</span>`
                  : ""
              }
              ${
                tutorState.showTranslation && qr.en
                  ? `<span class="text-muted" style="font-size: 0.74rem; font-weight: 500;">${escapeHtml(
                      qr.en
                    )}</span>`
                  : ""
              }
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `
      : "";

  const modeBadgeHtml = isAiActive
    ? `<span class="badge badge-success">✨ Live AI Tutor (${
        apiProvider === "openai" ? "OpenAI" : "Gemini"
      } · ${escapeHtml(apiModel)})</span>`
    : `<span class="badge badge-primary">🧭 Interactive Offline Tutor Coach (100% Free &amp; Offline)</span>`;

  const modeSwitcherHtml = apiKey
    ? `
      <div class="seg-tabs" role="tablist" aria-label="Tutor Engine">
        <button
          type="button"
          role="tab"
          class="seg-tab ${tutorState.mode === "ai" ? "active" : ""}"
          data-tutor-mode="ai"
          aria-selected="${tutorState.mode === "ai"}"
        >
          ✨ Live AI Tutor
        </button>
        <button
          type="button"
          role="tab"
          class="seg-tab ${tutorState.mode === "offline" ? "active" : ""}"
          data-tutor-mode="offline"
          aria-selected="${tutorState.mode === "offline"}"
        >
          🧭 Offline Coach
        </button>
      </div>
    `
    : "";

  const nextLessonHint =
    session.type === "offline" && !session.completed
      ? `Step ${Math.min(session.stepIndex + 1, session.steps.length)} of ${
          session.steps.length
        }`
      : isAiActive
      ? "Step-by-Step AI Coaching"
      : "Complete";

  mainEl.innerHTML = `
    <div class="tutor-workspace">
      <!-- Top Controls Card -->
      <section class="card stack-sm">
        <div class="row-between">
          <div class="row-wrap" style="gap: 8px;">
            ${modeBadgeHtml}
            <span class="badge">${escapeHtml(nextLessonHint)}</span>
          </div>

          <div class="row-wrap" style="gap: 8px;">
            ${modeSwitcherHtml}
            <button
              type="button"
              class="pill-btn ${tutorState.showRomaji ? "active" : ""}"
              id="btn-tutor-toggle-romaji"
              aria-pressed="${tutorState.showRomaji}"
            >
              ${tutorState.showRomaji ? "Aa Hide Romaji" : "Aa Show Romaji"}
            </button>
            <button
              type="button"
              class="pill-btn ${tutorState.showTranslation ? "active" : ""}"
              id="btn-tutor-toggle-en"
              aria-pressed="${tutorState.showTranslation}"
            >
              ${tutorState.showTranslation ? "EN Hide English" : "EN Show English"}
            </button>
            <button
              type="button"
              class="pill-btn ${tutorState.autoAdvance ? "active" : ""}"
              id="btn-tutor-autonext"
              aria-pressed="${tutorState.autoAdvance}"
            >
              ${tutorState.autoAdvance ? "⏭ Auto-Next: ON" : "⏸ Auto-Next: OFF"}
            </button>
            <button type="button" class="btn btn-sm" id="btn-tutor-restart">Restart</button>
          </div>
        </div>

        <div class="tutor-controls-grid">
          <div class="form-group">
            <label class="form-label" for="tutor-lesson-select">Target Lesson (L1–L23)</label>
            <select id="tutor-lesson-select" class="form-select">
              ${lessonOptionsHtml}
            </select>
          </div>

          <div class="form-group">
            <span class="form-label" id="tutor-style-label">Teaching Style</span>
            <div class="seg-tabs" role="tablist" aria-labelledby="tutor-style-label" style="width: 100%;">
              <button
                type="button"
                role="tab"
                class="seg-tab ${tutorState.teachingStyle === "polite" ? "active" : ""}"
                data-teaching-style="polite"
                aria-selected="${tutorState.teachingStyle === "polite"}"
                style="flex: 1;"
              >
                🤖 Polite Textbook
              </button>
              <button
                type="button"
                role="tab"
                class="seg-tab ${tutorState.teachingStyle === "natural" ? "active" : ""}"
                data-teaching-style="natural"
                aria-selected="${tutorState.teachingStyle === "natural"}"
                style="flex: 1;"
              >
                🗣️ Natural Local Tokyo
              </button>
            </div>
          </div>
        </div>

        <!-- Collapsible Connect Gemini / OpenAI API Key bar -->
        <details id="tutor-key-details" class="tutor-key-details"${
          tutorState.keyDetailsOpen ? " open" : ""
        }>
          <summary class="tutor-key-summary">
            <span>
              🔑 ${
                apiKey
                  ? `Connected: ${
                      apiProvider === "openai" ? "OpenAI" : "Google Gemini"
                    } (${escapeHtml(apiModel)}) — Edit or Switch Key`
                  : "Connect Gemini / OpenAI API Key (Optional — Free Google AI Studio Gemini keys work!)"
              }
            </span>
            <span class="tutor-key-chevron" aria-hidden="true">▼</span>
          </summary>

          <form id="tutor-key-form" class="stack-sm" style="padding-top: 12px;">
            <p class="text-muted" style="margin: 0; font-size: 0.85rem;">
              Free Gemini API keys from <strong>Google AI Studio</strong> work seamlessly here. Your key stays strictly in your browser's <code>localStorage</code> and syncs automatically with Kotoki Settings.
            </p>
            <div class="grid-3" style="gap: 10px;">
              <div class="form-group">
                <label class="form-label" for="tutor-api-provider">Provider</label>
                <select id="tutor-api-provider" class="form-select">
                  <option value="gemini"${
                    apiProvider === "gemini" ? " selected" : ""
                  }>Google Gemini (Free Tier OK)</option>
                  <option value="openai"${
                    apiProvider === "openai" ? " selected" : ""
                  }>OpenAI</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="tutor-api-model">Model</label>
                <input
                  id="tutor-api-model"
                  type="text"
                  class="form-input"
                  value="${escapeHtml(apiModel)}"
                  placeholder="${escapeHtml(PROVIDER_DEFAULT_MODELS[apiProvider])}"
                />
              </div>
              <div class="form-group">
                <label class="form-label" for="tutor-api-key">API Key</label>
                <div class="row" style="gap: 6px;">
                  <input
                    id="tutor-api-key"
                    type="${tutorState.showApiKeyPlain ? "text" : "password"}"
                    class="form-input"
                    autocomplete="off"
                    placeholder="Paste Gemini or OpenAI key..."
                    value="${escapeHtml(apiKey)}"
                  />
                  <button
                    type="button"
                    class="btn btn-sm"
                    id="btn-tutor-toggle-key"
                    aria-label="Toggle API key visibility"
                  >
                    ${tutorState.showApiKeyPlain ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
            </div>
            <div class="row-wrap">
              <button type="submit" class="btn btn-primary btn-sm">Save Key &amp; Use Live AI Tutor</button>
              ${
                apiKey
                  ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-tutor-clear-key">Disconnect Key</button>`
                  : ""
              }
            </div>
          </form>
        </details>
      </section>

      <!-- Conversation Card -->
      <section class="card stack-sm">
        <div class="row-between">
          <div>
            <h2 class="card-title">
              Lesson ${escapeHtml(lesson.id)}: ${escapeHtml(lesson.title)}
              ${
                lesson.japaneseTitle
                  ? `<span class="jp text-muted" style="font-weight: 500; font-size: 0.95rem; margin-left: 6px;">(${escapeHtml(
                      lesson.japaneseTitle
                    )})</span>`
                  : ""
              }
            </h2>
            <p class="card-subtitle">${escapeHtml(lesson.subtitle || "")}</p>
          </div>
          ${
            isAiActive && (session.messages || []).length <= 1
              ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-ai-begin-step" ${
                  tutorState.aiLoading ? "disabled" : ""
                }>👋 Ask Sensei to Teach Step 1</button>`
              : ""
          }
        </div>

        <div class="tutor-chat-layout">
          <div class="chat-messages" id="tutor-chat-messages">
            ${messagesHtml}
            ${completionCardHtml}
            ${
              tutorState.aiLoading
                ? `<div class="msg-row msg-row--bot"><div class="msg-bubble msg-bubble--bot">Kotoki Sensei is preparing your next coaching step…</div></div>`
                : ""
            }
            ${
              tutorState.aiError
                ? `
              <div class="card-muted stack-sm" style="border-left: 4px solid var(--danger); background: var(--danger-soft);">
                <div style="color: var(--danger); font-weight: 600;">${escapeHtml(
                  tutorState.aiError
                )}</div>
                <div class="row-wrap">
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-err-use-offline">Switch to Offline Tutor Coach</button>
                </div>
              </div>
            `
                : ""
            }
          </div>

          <div class="tutor-composer-wrap">
            ${suggestionsHtml}

            ${
              !(session.type === "offline" && session.completed)
                ? `
              <form id="tutor-chat-form" class="chat-input-bar" style="flex-wrap: wrap;">
                <label class="sr-only" for="tutor-input">Reply to Kotoki Sensei in Japanese or romaji</label>
                <input
                  id="tutor-input"
                  type="text"
                  class="form-input"
                  style="flex: 1 1 210px; min-width: 0;"
                  placeholder="${
                    tutorState.teachingStyle === "natural"
                      ? "Reply in natural Japanese or romaji..."
                      : "Reply in Japanese or romaji..."
                  }"
                  value="${escapeHtml(tutorState.draft)}"
                  ${tutorState.aiLoading ? "disabled" : ""}
                />
                <button
                  type="button"
                  class="btn ${
                    tutorState.isListening ? "btn-accent" : "btn-secondary"
                  }"
                  id="btn-tutor-speak"
                  aria-pressed="${tutorState.isListening}"
                  aria-label="Speak Japanese (ja-JP)"
                  ${tutorState.aiLoading ? "disabled" : ""}
                >
                  ${tutorState.isListening ? "🔴 Listening…" : "🎤 Speak (ja-JP)"}
                </button>
                <button
                  type="submit"
                  class="btn btn-primary"
                  id="btn-tutor-send"
                  ${tutorState.aiLoading ? "disabled" : ""}
                >
                  ${tutorState.aiLoading ? "Sending..." : "Send"}
                </button>
              </form>
            `
                : ""
            }
          </div>
        </div>
      </section>
    </div>
  `;

  if (scrollFeedToBottom) {
    const feed = mainEl.querySelector("#tutor-chat-messages");
    if (feed) {
      feed.scrollTop = feed.scrollHeight;
    }
  }

  bindMainHandlers(mainEl, {
    state,
    session,
    lesson,
    apiKey,
    apiProvider,
    apiModel,
    suggestions,
  });

  const initialPin = tutorState.pendingPin;
  tutorState.pendingPin = null;
  bindAlignedHighlights(mainEl, {
    initialPin,
    onRequestReveal: (msgId, layer, segId) => {
      if (!msgId) return;
      if (layer === "romaji") {
        tutorState.msgRomajiOverrides.set(msgId, true);
      } else if (layer === "en") {
        tutorState.msgEnOverrides.set(msgId, true);
      } else {
        return;
      }
      if (segId !== null && segId !== undefined && segId !== "") {
        tutorState.pendingPin = { msgId, segId };
      }
      renderPreservingScroll({ scrollFeedToBottom: false });
    },
  });
}

function bindMainHandlers(
  mainEl,
  { session, lesson, apiKey, apiProvider, apiModel, suggestions }
) {
  const keyDetails = mainEl.querySelector("#tutor-key-details");
  keyDetails?.addEventListener("toggle", () => {
    tutorState.keyDetailsOpen = keyDetails.open;
  });

  mainEl.querySelector("#tutor-lesson-select")?.addEventListener("change", (e) => {
    clearAutoAdvanceTimers();
    stopActiveRecognition();
    aiRequestSeq += 1;
    tutorState.aiLoading = false;
    tutorState.aiError = "";
    tutorState.lessonId = Number(e.target.value) || 1;
    render({ scrollFeedToBottom: true });
  });

  mainEl.querySelectorAll("[data-teaching-style]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextStyle =
        btn.dataset.teachingStyle === "natural" ? "natural" : "polite";
      if (nextStyle === tutorState.teachingStyle) return;
      clearAutoAdvanceTimers();
      stopActiveRecognition();
      aiRequestSeq += 1;
      tutorState.aiLoading = false;
      tutorState.aiError = "";
      tutorState.teachingStyle = nextStyle;
      render({ scrollFeedToBottom: true });
    });
  });

  mainEl.querySelectorAll("[data-tutor-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextMode = btn.dataset.tutorMode === "ai" ? "ai" : "offline";
      if (nextMode === tutorState.mode) return;
      clearAutoAdvanceTimers();
      stopActiveRecognition();
      aiRequestSeq += 1;
      tutorState.aiLoading = false;
      tutorState.aiError = "";
      tutorState.mode = nextMode;
      render({ scrollFeedToBottom: true });
    });
  });

  mainEl
    .querySelector("#btn-tutor-toggle-romaji")
    ?.addEventListener("click", () => {
      toggleTutorRomaji();
    });

  mainEl.querySelector("#btn-tutor-toggle-en")?.addEventListener("click", () => {
    tutorState.showTranslation = !tutorState.showTranslation;
    tutorState.msgEnOverrides.clear();
    renderPreservingScroll({ scrollFeedToBottom: false });
  });

  mainEl
    .querySelector("#btn-tutor-autonext")
    ?.addEventListener("click", () => {
      tutorState.autoAdvance = !tutorState.autoAdvance;
      if (!tutorState.autoAdvance) {
        clearAutoAdvanceTimers();
      }
      renderPreservingScroll({ scrollFeedToBottom: false });
      showToast(
        tutorState.autoAdvance ? "Auto-Next enabled." : "Auto-Next paused.",
        "info"
      );
    });

  mainEl.querySelector("#btn-tutor-restart")?.addEventListener("click", () => {
    clearAutoAdvanceTimers();
    stopActiveRecognition();
    aiRequestSeq += 1;
    tutorState.aiLoading = false;
    tutorState.aiError = "";
    tutorState.draft = "";
    resetActiveSession();
    render({ scrollFeedToBottom: true });
  });

  mainEl.querySelector("#btn-tutor-replay")?.addEventListener("click", () => {
    clearAutoAdvanceTimers();
    stopActiveRecognition();
    tutorState.draft = "";
    resetActiveSession();
    render({ scrollFeedToBottom: true });
  });

  mainEl
    .querySelector("#btn-tutor-cancel-advance")
    ?.addEventListener("click", () => {
      clearAutoAdvanceTimers();
      renderPreservingScroll({ scrollFeedToBottom: false });
      showToast("Auto-advance paused — take your time reviewing!", "info");
    });

  mainEl
    .querySelector("#btn-tutor-next-lesson")
    ?.addEventListener("click", (e) => {
      clearAutoAdvanceTimers();
      const nextId = Number(e.currentTarget.dataset.nextLesson);
      if (nextId >= 1 && nextId <= 23) {
        stopActiveRecognition();
        tutorState.lessonId = nextId;
        tutorState.draft = "";
        render({ scrollFeedToBottom: true });
      }
    });

  mainEl.querySelector("#btn-err-use-offline")?.addEventListener("click", () => {
    clearAutoAdvanceTimers();
    tutorState.mode = "offline";
    tutorState.aiError = "";
    render({ scrollFeedToBottom: true });
  });

  mainEl.querySelectorAll("[data-toggle-msg-romaji]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msgId = btn.dataset.toggleMsgRomaji;
      if (!msgId) return;
      const nextVal = !isMsgRomajiOpen(msgId);
      tutorState.msgRomajiOverrides.set(msgId, nextVal);
      tutorState.msgRomajiOverrides.delete(`${msgId}-ex`);
      renderPreservingScroll({ scrollFeedToBottom: false });
    });
  });

  mainEl.querySelectorAll("[data-toggle-msg-en]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msgId = btn.dataset.toggleMsgEn;
      if (!msgId) return;
      const nextVal = !isMsgEnOpen(msgId);
      tutorState.msgEnOverrides.set(msgId, nextVal);
      tutorState.msgEnOverrides.delete(`${msgId}-ex`);
      renderPreservingScroll({ scrollFeedToBottom: false });
    });
  });

  // API Key form controls
  const providerEl = mainEl.querySelector("#tutor-api-provider");
  const modelEl = mainEl.querySelector("#tutor-api-model");
  const keyInputEl = mainEl.querySelector("#tutor-api-key");

  if (providerEl && modelEl) {
    providerEl.addEventListener("change", () => {
      const nextProv = providerEl.value === "openai" ? "openai" : "gemini";
      const currModel = modelEl.value.trim();
      if (
        !currModel ||
        currModel === PROVIDER_DEFAULT_MODELS.gemini ||
        currModel === PROVIDER_DEFAULT_MODELS.openai
      ) {
        modelEl.value = PROVIDER_DEFAULT_MODELS[nextProv];
      }
      modelEl.placeholder = PROVIDER_DEFAULT_MODELS[nextProv];
    });
  }

  mainEl
    .querySelector("#btn-tutor-toggle-key")
    ?.addEventListener("click", () => {
      tutorState.showApiKeyPlain = !tutorState.showApiKeyPlain;
      if (keyInputEl) {
        keyInputEl.type = tutorState.showApiKeyPlain ? "text" : "password";
      }
      const btn = mainEl.querySelector("#btn-tutor-toggle-key");
      if (btn) btn.textContent = tutorState.showApiKeyPlain ? "Hide" : "Show";
    });

  mainEl.querySelector("#tutor-key-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nextProv = providerEl?.value === "openai" ? "openai" : "gemini";
    const nextModel =
      modelEl?.value.trim() || PROVIDER_DEFAULT_MODELS[nextProv];
    const nextKey = keyInputEl?.value.trim() || "";
    if (!nextKey) {
      showToast("Please paste a Gemini or OpenAI API key first.", "warning");
      keyInputEl?.focus();
      return;
    }
    clearAutoAdvanceTimers();
    tutorState.mode = "ai";
    tutorState.keyDetailsOpen = false;
    tutorState.aiError = "";
    updateSettings({
      apiProvider: nextProv,
      apiModel: nextModel,
      apiKey: nextKey,
    });
    showToast("API key saved locally! Live AI Tutor is active.", "success");
    render({ scrollFeedToBottom: true });
  });

  mainEl
    .querySelector("#btn-tutor-clear-key")
    ?.addEventListener("click", () => {
      clearAutoAdvanceTimers();
      updateSettings({ apiKey: "" });
      tutorState.mode = "offline";
      tutorState.aiError = "";
      showToast("API key removed. Using Interactive Offline Coach.", "info");
      render({ scrollFeedToBottom: true });
    });

  // Audio playback buttons inside messages
  mainEl.querySelectorAll("[data-speak-msg]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = (session.messages || []).find(
        (m) => m.id === btn.dataset.speakMsg
      );
      const rate = Number(btn.dataset.rate) || 1.0;
      if (msg) {
        const ok = speakJapanese(msg.jp, { rate });
        if (!ok) {
          showToast("Speech synthesis is unavailable in this browser.", "warning");
        }
      }
    });
  });

  mainEl.querySelectorAll("[data-speak-example]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = (session.messages || []).find(
        (m) => m.id === btn.dataset.speakExample
      );
      if (msg?.example?.jp) {
        const ok = speakJapanese(msg.example.jp, { rate: 1.0 });
        if (!ok) {
          showToast("Speech synthesis is unavailable in this browser.", "warning");
        }
      }
    });
  });

  // Save Phrase (+5 XP, duplicate-guarded)
  mainEl.querySelectorAll("[data-save-msg]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = (session.messages || []).find(
        (m) => m.id === btn.dataset.saveMsg
      );
      if (!msg) return;

      const existingCards = getCustomCards();
      if (isPhraseSavedInDeck(msg.jp, existingCards)) {
        showToast("Already saved in My Deck!", "info");
        return;
      }

      const cleanJp = stripFurigana(msg.jp).trim();
      const reading = extractKanaReading(msg.jp);
      addCustomCard({
        jp: cleanJp,
        reading: reading && reading !== cleanJp ? reading : "",
        romaji: msg.romaji || "",
        en: msg.en || "",
        lesson: String(msg.lessonId || lesson.id),
        notes: msg.tip
          ? `${msg.tipTitle ? `${msg.tipTitle}: ` : ""}${msg.tip}`
          : `Saved from Kotoki Sensei (Lesson ${lesson.id})`,
      });
      addXP(5, "tutor-save-phrase");
      showToast("Saved phrase to My Deck! (+5 XP)", "success");
      renderPreservingScroll({ scrollFeedToBottom: false });
    });
  });

  // Turn submission for both Offline Coach & Live AI Tutor
  const submitTurn = async (rawText, romajiHint = "") => {
    const cleaned = String(rawText || "").trim();
    if (!cleaned || tutorState.aiLoading) return;

    if (session.type === "offline") {
      if (session.completed) return;
      const currentStep = session.steps[session.stepIndex];
      if (!currentStep) return;

      tutorState.draft = "";
      session.messages.push({
        id: nextId("u"),
        role: "user",
        text: cleaned,
        romaji: romajiHint,
      });

      const evaluation = evaluateOfflineAttempt(
        cleaned,
        currentStep,
        tutorState.teachingStyle
      );
      addXP(evaluation.xpEarned, "tutor-offline-turn");

      session.stepIndex += 1;
      if (session.stepIndex < session.steps.length) {
        const nextStep = session.steps[session.stepIndex];
        session.messages.push({
          id: nextId("off"),
          role: "sensei",
          lessonId: lesson.id,
          style: tutorState.teachingStyle,
          stepLabel: `Step ${session.stepIndex + 1} of ${session.steps.length}`,
          speaker: nextStep.speaker,
          priorFeedback: {
            good: evaluation.good,
            text: evaluation.text,
          },
          jp: nextStep.jp,
          romaji: nextStep.romaji,
          en: nextStep.en,
          example: nextStep.example,
          tipTitle: nextStep.tipTitle,
          tip: nextStep.tip,
          quickReplies: nextStep.quickReplies,
        });
      } else {
        const completedLessonId = Number(lesson.id);
        session.completed = true;
        tutorState.completedLessons.add(completedLessonId);
        // Final coaching wrap-up bubble + completion XP bonus
        const wrapJp =
          tutorState.teachingStyle === "natural"
            ? `おつかれさま！Lesson ${lesson.id}の会話[かいわ]、すごく自然[しぜん]に話[はな]せたね！`
            : `おつかれさまでした！Lesson ${lesson.id}の会話[かいわ]練習[れんしゅう]、とてもよくできました！`;
        const wrapRomaji =
          tutorState.teachingStyle === "natural"
            ? `Otsukaresama! Lesson ${lesson.id} no kaiwa, sugoku shizen ni hanaseta ne!`
            : `Otsukaresama deshita! Lesson ${lesson.id} no kaiwa renshuu, totemo yoku dekimashita!`;
        const wrapEn =
          tutorState.teachingStyle === "natural"
            ? `Nice work! You spoke through Lesson ${lesson.id} really naturally!`
            : `Great job! You completed the Lesson ${lesson.id} conversational coaching very well!`;

        session.messages.push({
          id: nextId("off-done"),
          role: "sensei",
          lessonId: lesson.id,
          style: tutorState.teachingStyle,
          stepLabel: "Complete ✓",
          speaker: currentStep.speaker,
          priorFeedback: {
            good: evaluation.good,
            text: evaluation.text,
          },
          jp: wrapJp,
          romaji: wrapRomaji,
          en: wrapEn,
          tipTitle: `Lesson ${lesson.id} Summary`,
          tip: `Replay anytime, switch to ${
            tutorState.teachingStyle === "natural"
              ? "Polite Textbook"
              : "Natural Local Tokyo"
          } style, or advance to the next lesson!`,
        });

        if (!session.completionXpAwarded) {
          session.completionXpAwarded = true;
          addXP(25, "tutor-offline-complete");
          showToast("Lesson conversation complete! +25 XP bonus!", "success");
        }

        clearAutoAdvanceTimers();
        if (tutorState.autoAdvance && completedLessonId < 23) {
          tutorState.autoAdvanceLessonId = completedLessonId;
          tutorState.autoAdvanceSeconds = 3;

          autoAdvanceInterval = window.setInterval(() => {
            if (
              tutorState.lessonId !== completedLessonId ||
              tutorState.mode !== "offline" ||
              !tutorState.autoAdvance ||
              tutorState.autoAdvanceLessonId !== completedLessonId
            ) {
              clearAutoAdvanceTimers();
              return;
            }
            tutorState.autoAdvanceSeconds = Math.max(
              0,
              tutorState.autoAdvanceSeconds - 1
            );
            const root = document.getElementById("tutor-main");
            const countEl = root?.querySelector("#tutor-auto-advance-countdown");
            const fillEl = root?.querySelector("#tutor-auto-advance-fill");
            if (countEl) {
              countEl.textContent = String(tutorState.autoAdvanceSeconds);
            }
            if (fillEl) {
              const pct = Math.min(
                100,
                Math.max(0, ((3 - tutorState.autoAdvanceSeconds) / 3) * 100)
              );
              fillEl.style.width = `${pct}%`;
            }
          }, 1000);

          autoAdvanceTimeout = window.setTimeout(() => {
            if (
              tutorState.lessonId !== completedLessonId ||
              tutorState.mode !== "offline" ||
              !tutorState.autoAdvance ||
              tutorState.autoAdvanceLessonId !== completedLessonId
            ) {
              clearAutoAdvanceTimers();
              return;
            }
            clearAutoAdvanceTimers();
            const nextId = completedLessonId + 1;
            stopActiveRecognition();
            tutorState.lessonId = nextId;
            tutorState.draft = "";
            render({ scrollFeedToBottom: true });
            showToast(
              `Auto-advanced to Lesson ${nextId}: ${getLessonById(nextId).title}`,
              "info"
            );
          }, 3000);
        }
      }

      render({ scrollFeedToBottom: true });
      return;
    }

    // Live AI Tutor turn
    if (!apiKey) {
      tutorState.mode = "offline";
      render({ scrollFeedToBottom: true });
      return;
    }

    const reqToken = ++aiRequestSeq;
    const activeLessonId = tutorState.lessonId;
    const activeStyle = tutorState.teachingStyle;

    tutorState.draft = "";
    tutorState.aiError = "";
    session.messages.push({
      id: nextId("u"),
      role: "user",
      text: cleaned,
      romaji: romajiHint,
    });
    tutorState.aiLoading = true;
    render({ scrollFeedToBottom: true });

    try {
      const reply = await callTutorAiProvider({
        provider: apiProvider,
        apiKey,
        model: apiModel,
        lessonId: activeLessonId,
        teachingStyle: activeStyle,
        history: session.messages,
      });

      if (reqToken !== aiRequestSeq) return;

      addXP(10, "tutor-ai-turn");
      session.messages.push({
        id: nextId("ai"),
        role: "sensei",
        lessonId: activeLessonId,
        style: activeStyle,
        stepLabel: "Live AI Coach",
        speaker: "Kotoki Sensei コトキ先生",
        raw: reply.raw,
        jp: reply.jp,
        romaji: reply.romaji,
        en: reply.en,
        segments: reply.segments || null,
        tipTitle: reply.tipTitle,
        tip: reply.tip,
        feedback: reply.feedback,
        suggestions: reply.suggestions,
      });
    } catch (err) {
      if (reqToken !== aiRequestSeq) return;
      tutorState.aiError =
        err?.message ||
        "Could not reach the AI provider. Check your API key, model name, or switch to Offline Coach.";
      showToast("Live AI request failed.", "error");
    } finally {
      if (reqToken === aiRequestSeq) {
        tutorState.aiLoading = false;
        render({ scrollFeedToBottom: true });
      }
    }
  };

  mainEl.querySelector("#btn-ai-begin-step")?.addEventListener("click", () => {
    const starter =
      tutorState.teachingStyle === "natural"
        ? `おつかれさまです！Lesson ${lesson.id}の自然な会話をステップごとに教えてください！`
        : `こんにちは！Lesson ${lesson.id}の文法と会話をステップごとに教えてください。`;
    submitTurn(starter);
  });

  mainEl.querySelectorAll("[data-suggestion-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopActiveRecognition();
      const idx = Number(btn.dataset.suggestionIdx);
      const chip = suggestions[idx];
      if (chip?.jp) {
        submitTurn(chip.jp, chip.romaji || "");
      }
    });
  });

  const inputEl = mainEl.querySelector("#tutor-input");
  inputEl?.addEventListener("input", () => {
    tutorState.draft = inputEl.value;
  });

  mainEl.querySelector("#btn-tutor-speak")?.addEventListener("click", () => {
    if (tutorState.isListening) {
      stopActiveRecognition();
      render({ scrollFeedToBottom: false });
      return;
    }

    const SpeechRecognitionCtor = getSpeechRecognitionCtor();
    if (!SpeechRecognitionCtor) {
      showToast(
        "Voice input requires Chrome or Safari Speech Recognition; use typing or chips anytime!",
        "warning"
      );
      return;
    }

    try {
      window.speechSynthesis?.cancel?.();
      stopActiveRecognition();

      const targetSessionKey = getSessionKey();
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = "ja-JP";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      activeRecognition = recognition;
      tutorState.isListening = true;
      render({ scrollFeedToBottom: false });

      recognition.onresult = (event) => {
        const transcript = String(
          event?.results?.[0]?.[0]?.transcript || ""
        ).trim();
        activeRecognition = null;
        tutorState.isListening = false;

        if (getSessionKey() !== targetSessionKey) return;

        if (!transcript) {
          showToast(
            "Didn't catch Japanese speech—try again or use typing/chips.",
            "warning"
          );
          render({ scrollFeedToBottom: false });
          return;
        }

        tutorState.draft = transcript;
        submitTurn(transcript);
      };

      recognition.onerror = (event) => {
        activeRecognition = null;
        tutorState.isListening = false;
        const code = event?.error || "";
        if (code === "not-allowed" || code === "service-not-allowed") {
          showToast(
            "Microphone permission denied. Enable mic access or use typing/chips.",
            "warning"
          );
        } else if (code === "no-speech") {
          showToast(
            "No Japanese speech detected. Tap Speak (ja-JP) and try again!",
            "warning"
          );
        } else if (code !== "aborted") {
          showToast(
            "Voice input unavailable right now; use typing or chips anytime!",
            "warning"
          );
        }
        render({ scrollFeedToBottom: false });
      };

      recognition.onend = () => {
        if (activeRecognition === recognition) {
          activeRecognition = null;
          tutorState.isListening = false;
          render({ scrollFeedToBottom: false });
        }
      };

      recognition.start();
    } catch (_) {
      stopActiveRecognition();
      showToast(
        "Voice input requires Chrome or Safari Speech Recognition; use typing or chips anytime!",
        "warning"
      );
      render({ scrollFeedToBottom: false });
    }
  });

  mainEl.querySelector("#tutor-chat-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    stopActiveRecognition();
    const val = inputEl?.value.trim() || "";
    if (!val) {
      showToast("Type a reply in Japanese/romaji or tap a chip.", "warning");
      inputEl?.focus();
      return;
    }
    submitTurn(val);
  });
}

function applyInitialQueryParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    const lessonParam = Number(params.get("lesson"));
    if (lessonParam >= 1 && lessonParam <= 23) {
      tutorState.lessonId = lessonParam;
    }
    const styleParam = params.get("style");
    if (styleParam === "natural" || styleParam === "polite") {
      tutorState.teachingStyle = styleParam;
    }
  } catch (_) {
    // Ignore malformed query strings
  }
}

function initHeaderControls() {
  document.getElementById("tutor-furigana")?.addEventListener("click", () => {
    const curr = getState().settings?.showFurigana !== false;
    updateSettings({ showFurigana: !curr });
  });

  document.getElementById("tutor-romaji")?.addEventListener("click", () => {
    toggleTutorRomaji();
  });

  document.getElementById("tutor-autospeak")?.addEventListener("click", () => {
    const curr = Boolean(getState().settings?.autoSpeak);
    updateSettings({ autoSpeak: !curr });
    showToast(!curr ? "Auto-Speak enabled." : "Auto-Speak disabled.", "info");
  });

  document.getElementById("tutor-theme")?.addEventListener("click", () => {
    const curr = getState().settings?.theme === "dark" ? "dark" : "light";
    updateSettings({ theme: curr === "dark" ? "light" : "dark" });
  });
}

async function registerServiceWorkerSafely() {
  try {
    if ("serviceWorker" in navigator) {
      await navigator.serviceWorker.register("/sw.js");
    }
  } catch (_) {
    // Ignore registration errors in local dev or unsupported contexts
  }
}

function initTutor() {
  applyInitialQueryParams();

  const initialState = getState();
  const initialKey = (initialState.settings?.apiKey || "").trim();
  tutorState.mode = initialKey ? "ai" : "offline";
  lastKnownSettings = {
    showFurigana: initialState.settings?.showFurigana !== false,
    showRomaji: Boolean(initialState.settings?.showRomaji),
    autoSpeak: Boolean(initialState.settings?.autoSpeak),
    theme: initialState.settings?.theme === "dark" ? "dark" : "light",
    apiKey: initialKey,
  };

  syncHeaderUI(initialState);
  initHeaderControls();
  render({ scrollFeedToBottom: false });
  registerServiceWorkerSafely();

  subscribe((nextState) => {
    syncHeaderUI(nextState);

    const nextKey = (nextState.settings?.apiKey || "").trim();
    const nextSettings = {
      showFurigana: nextState.settings?.showFurigana !== false,
      showRomaji: Boolean(nextState.settings?.showRomaji),
      autoSpeak: Boolean(nextState.settings?.autoSpeak),
      theme: nextState.settings?.theme === "dark" ? "dark" : "light",
      apiKey: nextKey,
    };

    const visualChanged =
      nextSettings.showFurigana !== lastKnownSettings.showFurigana ||
      nextSettings.theme !== lastKnownSettings.theme ||
      nextSettings.apiKey !== lastKnownSettings.apiKey;

    if (!nextKey && tutorState.mode === "ai") {
      clearAutoAdvanceTimers();
      tutorState.mode = "offline";
    } else if (nextKey && !lastKnownSettings.apiKey) {
      clearAutoAdvanceTimers();
      tutorState.mode = "ai";
    }

    lastKnownSettings = nextSettings;

    if (visualChanged) {
      const activeId = document.activeElement?.id;
      if (activeId !== "tutor-api-key" && activeId !== "tutor-api-model") {
        renderPreservingScroll({ scrollFeedToBottom: false });
      }
    }
  });

  try {
    Promise.resolve(
      startAutoSync((status) => {
        const latest = getState();
        syncHeaderUI(latest);
        const snapKey = `${status?.mode || ""}|${status?.connected ? 1 : 0}|${
          status?.lastSyncedAt || ""
        }`;
        if (snapKey !== lastSyncedSnapshotKey) {
          lastSyncedSnapshotKey = snapKey;
        }
      })
    ).catch(() => {});
  } catch (_) {
    // Cloud sync optional; continue cleanly offline
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTutor);
} else {
  initTutor();
}
