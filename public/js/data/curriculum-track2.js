// KotoPad — Track II Curriculum (Elementary / JLPT N4 Progression, Lessons 13–23)
// 100% original explanations, examples, vocabulary, and drills.

export const TRACK2_LESSONS = [
  {
    id: 13,
    track: 2,
    title: "Potential Verbs & Reasons",
    japaneseTitle: "できることと理由",
    subtitle: "Talking about abilities, stacking reasons, visual impressions, and trying new things",
    canDo: [
      "Describe what you can or cannot do using potential verb forms",
      "Give multiple natural reasons for a choice or opinion with 〜し",
      "Express first impressions with 〜そう and suggest trying activities with 〜てみる"
    ],
    grammar: [
      {
        id: "g13-1",
        title: "Potential Verbs (Can / Be Able To)",
        pattern: "Ru-verb stem + られる / U-verb (-u → -e) + る",
        summary: "Express ability or circumstantial possibility; direct objects often shift from を to が.",
        explanation:
          "To form potential verbs: for Ru-verbs, drop る and add られる (食べる → 食べられる); for U-verbs, change the final -u sound to the matching -e sound and add る (話す → 話せる, 泳ぐ → 泳げる, 待つ → 待てる). Irregular verbs change uniquely: する becomes できる, and 来る becomes 来られる (こられる). Because potential verbs describe a state rather than an action, the object usually takes が instead of を.",
        tip: "In casual conversation, Ru-verbs often drop ら (e.g., 食べれる instead of 食べられる), known as ra-nuki kotoba. Stick to 〜られる in formal or written Japanese.",
        examples: [
          {
            jp: "妹[いもうと]は日本語[にほんご]が話[はな]せます。",
            romaji: "Imouto wa nihongo ga hanasemasu.",
            en: "My younger sister can speak Japanese."
          },
          {
            jp: "駅[えき]の近[ちか]くで安[やす]い自転車[じてんしゃ]が買[か]えます。",
            romaji: "Eki no chikaku de yasui jitensha ga kaemasu.",
            en: "You can buy an inexpensive bicycle near the station."
          }
        ]
      },
      {
        id: "g13-2",
        title: "Listing Multiple Reasons",
        pattern: "[Plain/Polite Clause] + し、[Clause] + し",
        summary: "Stack two or more reasons naturally while implying there may be others too.",
        explanation:
          "Attach し to the end of verbs, adjectives, or nouns + だ (or polite forms in polite speech) to list multiple reasons supporting a conclusion. Adding も on the final clause reinforces the sense of 'plus' or 'on top of that.' Unlike から, which highlights one direct cause, 〜し sounds softer and suggests the listed points are only part of the picture.",
        tip: "Remember to insert だ before し for nouns and na-adjectives in plain style: 静かだし (it's quiet, and...), 駅も近いし (the station is close too, so...).",
        examples: [
          {
            jp: "このカフェは静[しず]かだし、コーヒーもおいしいし、よく来[き]ます。",
            romaji: "Kono kafe wa shizuka da shi, koohii mo oishii shi, yoku kimasu.",
            en: "This cafe is quiet and the coffee is delicious too, so I come here often."
          },
          {
            jp: "時間[じかん]もないし、雨[あめ]も降[ふ]りそうだし、タクシーに乗[の]りましょう。",
            romaji: "Jikan mo nai shi, ame mo furisou da shi, takushii ni norimashou.",
            en: "We do not have much time, and it looks like it might rain, so let us take a taxi."
          }
        ]
      },
      {
        id: "g13-3",
        title: "Visual Impressions ('Looks Like...')",
        pattern: "Adj stem / Verb ます-stem + そうです",
        summary: "Describe how something appears at first glance or what seems about to happen.",
        explanation:
          "Attach そうです to an i-adjective without its final い (おいしい → おいしそうです), a na-adjective stem (元気 → 元気そうです), or a verb's ます-stem (降ります → 降りそうです). Notice the two special exceptions: いい becomes よさそうです, and ない becomes なさそうです. With verbs, 〜そうです often warns that an event is about to happen any moment.",
        tip: "Be careful not to confuse stem + そうです ('looks like') with plain form + そうです ('I heard that...'), which covers hearsay.",
        examples: [
          {
            jp: "テーブルの上[うえ]のケーキはとてもおいしそうですね。",
            romaji: "Teeburu no ue no keeki wa totemo oishisou desu ne.",
            en: "The cake on the table looks really delicious, doesn't it?"
          },
          {
            jp: "黒[くろ]い雲[くも]が出[で]てきました。今[いま]にも雨[あめ]が降[ふ]りそうです。",
            romaji: "Kuroi kumo ga dete kimashita. Ima ni mo ame ga furisou desu.",
            en: "Dark clouds have come out. It looks like it could rain at any moment."
          }
        ]
      },
      {
        id: "g13-4",
        title: "Trying Something Out",
        pattern: "Verb て-form + みる",
        summary: "Give something a try to experience it or see what happens.",
        explanation:
          "Combine a verb's te-form with みる (literally 'to see') to express 'try doing X (and see how it turns out).' Since みる conjugates like a regular Ru-verb, you can easily say てみました ('tried doing'), てみます ('will try'), or てみてください ('please try doing').",
        tip: "Use 〜てみる for sampling food, testing an app, or visiting a new place—anything where you want to discover the result.",
        examples: [
          {
            jp: "新[あたら]しいアプリをダウンロードして使[つか]ってみました。",
            romaji: "Atarashii apuri o daunroodo shite tsukatte mimashita.",
            en: "I downloaded the new app and tried using it."
          },
          {
            jp: "わからない時[とき]は、先生[せんせい]に聞[き]いてみてください。",
            romaji: "Wakaranai toki wa, sensei ni kiite mite kudasai.",
            en: "When you are unsure, please try asking the teacher."
          }
        ]
      },
      {
        id: "g13-5",
        title: "Topic Conditional ('If It Is X...')",
        pattern: "Noun / Na-adj / Plain Clause + なら",
        summary: "Pick up a topic from the conversation and give tailored advice or information.",
        explanation:
          "Attach なら directly after a noun, na-adjective stem, or plain-form verb/i-adjective to say 'If it's X you're talking about...' or 'In the case of X...' Speakers frequently use なら to respond to something the other person just mentioned and offer a recommendation.",
        tip: "Unlike 〜たら, the result clause with なら can happen BEFORE the condition, or simply give advice about a chosen topic: 'If you're going to Kyoto, buy a pass beforehand.'",
        examples: [
          {
            jp: "おいしいパン屋[や]さんなら、あそこの角[かど]にありますよ。",
            romaji: "Oishii pan-ya-san nara, asoko no kado ni arimasu yo.",
            en: "If it is a good bakery you are looking for, there is one on that corner."
          },
          {
            jp: "京都[きょうと]へ旅行[りょこう]するなら、秋[あき]が一番[いちばん]きれいだと思[おも]います。",
            romaji: "Kyouto e ryokou suru nara, aki ga ichiban kirei da to omoimasu.",
            en: "If you are traveling to Kyoto, I think autumn is the prettiest season."
          }
        ]
      }
    ],
    vocab: [
      { id: "v13-01", jp: "楽器", reading: "がっき", romaji: "gakki", en: "musical instrument", pos: "noun" },
      { id: "v13-02", jp: "弾く", reading: "ひく", romaji: "hiku", en: "to play (a stringed/keyboard instrument)", pos: "u-verb" },
      { id: "v13-03", jp: "泳ぐ", reading: "およぐ", romaji: "oyogu", en: "to swim", pos: "u-verb" },
      { id: "v13-04", jp: "運転する", reading: "うんてんする", romaji: "unten suru", en: "to drive", pos: "suru-verb" },
      { id: "v13-05", jp: "外国語", reading: "がいこくご", romaji: "gaikokugo", en: "foreign language", pos: "noun" },
      { id: "v13-06", jp: "味", reading: "あじ", romaji: "aji", en: "taste, flavor", pos: "noun" },
      { id: "v13-07", jp: "簡単", reading: "かんたん", romaji: "kantan", en: "simple, easy", pos: "na-adj" },
      { id: "v13-08", jp: "便利", reading: "べんり", romaji: "benri", en: "convenient", pos: "na-adj" },
      { id: "v13-09", jp: "天気予報", reading: "てんきよほう", romaji: "tenki yohou", en: "weather forecast", pos: "noun" },
      { id: "v13-10", jp: "景色", reading: "けしき", romaji: "keshiki", en: "scenery, view", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Choose the correct potential form of 泳ぐ (oyogu, 'to swim').",
        jpHint: "海[うみ]でよく＿＿＿ますか。",
        options: ["泳げ", "泳がれ", "泳ぎられ", "泳げら"],
        answer: "泳げ",
        explanation: "泳ぐ is a U-verb ending in -gu; changing -u to -e + る gives 泳げる (polite stem: 泳げます)."
      },
      {
        type: "mc",
        prompt: "Which phrase correctly means 'looks good / seems promising' using いい + そうです?",
        jpHint: "このプランはとても＿＿＿ですね。",
        options: ["よさそう", "いいそう", "いくそう", "よかったそう"],
        answer: "よさそう",
        explanation: "The i-adjective いい has an irregular stem transformation before 〜そう: いい → よさそう."
      },
      {
        type: "mc",
        prompt: "Complete the sentence to say 'Try tasting this soup.'",
        jpHint: "このスープを飲[の]んで＿＿＿ください。",
        options: ["みて", "して", "きて", "いって"],
        answer: "みて",
        explanation: "Verb te-form + みる expresses 'try doing X to see what it is like.' Here, 飲んでみてください."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I can play the guitar a little.'",
        tiles: ["ギターが", "ピアノを", "少し", "弾けます", "弾きます", "見られます"],
        answer: ["ギターが", "少し", "弾けます"],
        explanation: "Potential verbs like 弾けます (can play) typically mark the ability object with が: ギターが少し弾けます."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'If it is Japanese food, I recommend that restaurant.'",
        tiles: ["和食なら", "和食から", "あの店が", "おすすめです", "おいしそう", "食べます"],
        answer: ["和食なら", "あの店が", "おすすめです"],
        explanation: "Use Noun + なら ('If it's Japanese food you want...') followed by the recommendation あの店がおすすめです."
      }
    ]
  },

  {
    id: 14,
    track: 2,
    title: "Giving, Receiving & Possibility",
    japaneseTitle: "プレゼントと可能性",
    subtitle: "Expressing desires, polite uncertainty, gift directionality, and gentle advice",
    canDo: [
      "Say what items you want with 〜がほしい and talk about possibilities with 〜かもしれません",
      "Choose accurately between あげる, くれる, and もらう based on who gives to whom",
      "Give friendly, non-pushy advice using 〜たらどうですか"
    ],
    grammar: [
      {
        id: "g14-1",
        title: "Wanting Something (Nouns)",
        pattern: "Noun + が + ほしいです",
        summary: "Express your own desire to have or own an object.",
        explanation:
          "Use [Noun] + が + ほしいです to say 'I want [Noun].' ほしい behaves like an i-adjective: its negative is ほしくないです, and past tense is ほしかったです. Like 〜たい, ほしい is normally used only for the speaker's wishes (or in questions to 'you'). To describe what a third person wants, use Noun + をほしがっている.",
        tip: "Use 〜がほしい for nouns ('I want a new camera') and Verb stem + たい for actions ('I want to take photos').",
        examples: [
          {
            jp: "今年[ことし]の冬[ふゆ]は暖[あたた]かいコートがほしいです。",
            romaji: "Kotoshi no fuyu wa atatakai kooto ga hoshii desu.",
            en: "I want a warm coat for this winter."
          },
          {
            jp: "弟[おとうと]は新[あたら]しいゲーム機[き]をほしがっています。",
            romaji: "Otouto wa atarashii geemuki o hoshigatte imasu.",
            en: "My younger brother wants a new game console."
          }
        ]
      },
      {
        id: "g14-2",
        title: "Possibility ('Might / Maybe')",
        pattern: "Plain Form (no だ) + かもしれません",
        summary: "State that something is possible (roughly 40–50% certainty).",
        explanation:
          "Attach かもしれません (casual: かもしれない) to plain-form verbs, i-adjectives, na-adjective stems, or nouns. Notice that nouns and na-adjectives drop だ directly before かもしれません (明日[あした]は雨[あめ]かもしれません). It expresses polite uncertainty without committing fully.",
        tip: "In casual talk, you will often hear the shortened ending かも ('maybe'): 遅れるかも ('I might be late').",
        examples: [
          {
            jp: "電車[でんしゃ]が遅[おく]れているので、会議[かいぎ]に遅[おく]れるかもしれません。",
            romaji: "Densha ga okurete iru node, kaigi ni okureru kamoshiremasen.",
            en: "Because the train is delayed, I might be late for the meeting."
          },
          {
            jp: "この美術館[びじゅつかん]は月曜日[げつようび]が休[やす]みかもしれません。",
            romaji: "Kono bijutsukan wa getsuyoubi ga yasumi kamoshiremasen.",
            en: "This art museum might be closed on Mondays."
          }
        ]
      },
      {
        id: "g14-3",
        title: "Giving: Outward (あげる) vs. Inward (くれる)",
        pattern: "Giver は Receiver に Item を あげる / くれる",
        summary: "Choose あげる when giving outward, and くれる when someone gives to you or your family.",
        explanation:
          "Japanese splits 'to give' by perspective. Use あげる when you give to someone else, or when one outsider gives to another outsider. Use くれる specifically when someone gives something to YOU (the speaker) or to a member of your close in-group (such as your family). Never say 私が友達にくれる!",
        tip: "Use さしあげる when giving to someone of higher status, and くださる when a superior gives to you. Use やる for watering plants or feeding pets.",
        examples: [
          {
            jp: "母[はは]の日[ひ]に、母[はは]にピンクの花束[はなたば]をあげました。",
            romaji: "Haha no hi ni, haha ni pinku no hanataba o agemashita.",
            en: "On Mother's Day, I gave my mother a pink bouquet."
          },
          {
            jp: "北海道[ほっかいどう]の友達[ともだち]が私[わたし]にお菓子[かし]をくれました。",
            romaji: "Hokkaidou no tomodachi ga watashi ni okashi o kuremashita.",
            en: "My friend from Hokkaido gave me some sweets."
          }
        ]
      },
      {
        id: "g14-4",
        title: "Receiving (もらう)",
        pattern: "Receiver は Giver に／から Item を もらう",
        summary: "Describe receiving an item from someone's perspective.",
        explanation:
          "With もらう ('to receive'), the receiver is the subject (marked by は or が) and the giver is marked with に or から. You can receive from someone ('I got a watch from my aunt'), or describe someone else receiving ('Kenji got a book from Hana'). When receiving from an organization, school, or company, use から instead of に.",
        tip: "When someone gives something to you, you can say either 友達が私にくれました OR 私は友達にもらいました—the choice depends on whether you spotlight the giver or yourself.",
        examples: [
          {
            jp: "誕生日[たんじょうび]に姉[あね]から革[かわ]の財布[さいふ]をもらいました。",
            romaji: "Tanjoubi ni ane kara kawa no saifu o moraimashita.",
            en: "I received a leather wallet from my older sister for my birthday."
          },
          {
            jp: "卒業[そつぎょう]の時[とき]、大学[だいがく]から記念品[きねんひん]をもらえます。",
            romaji: "Sotsugyou no toki, daigaku kara kinenhin o moraemasu.",
            en: "At graduation, you can receive a commemorative gift from the university."
          }
        ]
      },
      {
        id: "g14-5",
        title: "Gentle Suggestions ('Why Don't You...?')",
        pattern: "Verb た-form + らどうですか",
        summary: "Offer friendly advice without sounding bossy.",
        explanation:
          "Attach らどうですか to a verb's plain past form (た-form) to ask 'Why don't you try doing X?' or 'How about doing X?' It is softer and more considerate than a direct command, making it ideal when responding to a friend's problem or question.",
        tip: "Notice how this is literally the 〜たら conditional ('if you did X') plus どうですか ('how would that be?').",
        examples: [
          {
            jp: "疲[つか]れているなら、少[すこ]し休[やす]んだらどうですか。",
            romaji: "Tsukarete iru nara, sukoshi yasundara dou desu ka.",
            en: "If you are tired, why don't you rest a little?"
          },
          {
            jp: "迷[まよ]っているなら、先輩[せんぱい]に相談[そうだん]してみたらどうですか。",
            romaji: "Mayotte iru nara, senpai ni soudan shite mitara dou desu ka.",
            en: "If you are unsure, why don't you try talking with a senior colleague?"
          }
        ]
      }
    ],
    vocab: [
      { id: "v14-01", jp: "贈り物", reading: "おくりもの", romaji: "okurimono", en: "gift, present", pos: "noun" },
      { id: "v14-02", jp: "花束", reading: "はなたば", romaji: "hanataba", en: "bouquet of flowers", pos: "noun" },
      { id: "v14-03", jp: "財布", reading: "さいふ", romaji: "saifu", en: "wallet", pos: "noun" },
      { id: "v14-04", jp: "指輪", reading: "ゆびわ", romaji: "yubiwa", en: "ring (finger)", pos: "noun" },
      { id: "v14-05", jp: "誕生日", reading: "たんじょうび", romaji: "tanjoubi", en: "birthday", pos: "noun" },
      { id: "v14-06", jp: "祝う", reading: "いわう", romaji: "iwau", en: "to celebrate", pos: "u-verb" },
      { id: "v14-07", jp: "卒業", reading: "そつぎょう", romaji: "sotsugyou", en: "graduation", pos: "noun" },
      { id: "v14-08", jp: "相談する", reading: "そうだんする", romaji: "soudan suru", en: "to consult, ask for advice", pos: "suru-verb" },
      { id: "v14-09", jp: "丁寧", reading: "ていねい", romaji: "teinei", en: "polite, careful", pos: "na-adj" },
      { id: "v14-10", jp: "記念品", reading: "きねんひん", romaji: "kinenhin", en: "souvenir, commemorative gift", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Select the correct giving/receiving verb: 'My coworker gave me an umbrella.'",
        jpHint: "同僚[どうりょう]が私[わたし]に傘[かさ]を＿＿＿ました。",
        options: ["くれ", "あげ", "もらい", "やり"],
        answer: "くれ",
        explanation: "Because someone else gave something TO the speaker (私に), くれる (くれましました → くれました) is required."
      },
      {
        type: "mc",
        prompt: "Choose the grammatical continuation for 'Maybe it will snow tomorrow.'",
        jpHint: "明日[あした]は雪[ゆき]が＿＿＿。",
        options: ["降るかもしれません", "降るだかもしれません", "降りかもしれません", "降るほしいです"],
        answer: "降るかもしれません",
        explanation: "かもしれません attaches directly to the plain form of verbs (降る + かもしれません)."
      },
      {
        type: "mc",
        prompt: "Which phrase gently suggests 'Why don't you drink warm tea?'",
        jpHint: "温[あたた]かいお茶[ちゃ]を＿＿＿。",
        options: ["飲んだらどうですか", "飲んでほしいですか", "飲みかもしれません", "飲もうどうですか"],
        answer: "飲んだらどうですか",
        explanation: "Past plain form (飲んだ) + らどうですか makes a friendly, non-pushy suggestion."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I want a quiet room.'",
        tiles: ["静かな", "部屋が", "部屋を", "ほしいです", "ほしがっています", "かもしれません"],
        answer: ["静かな", "部屋が", "ほしいです"],
        explanation: "With ほしいです for the speaker's own desire, mark the desired noun with が: 静かな部屋がほしいです."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I received a postcard from my grandmother.'",
        tiles: ["祖母から", "祖母へ", "絵葉書を", "もらいました", "くれました", "あげました"],
        answer: ["祖母から", "絵葉書を", "もらいました"],
        explanation: "When the speaker is the subject receiving something, mark the giver with から (or に) and end with もらいました."
      }
    ]
  },

  {
    id: 15,
    track: 2,
    title: "Volitional Form & Preparations",
    japaneseTitle: "予定と準備",
    subtitle: "Making casual invitations, stating intentions, preparing ahead, and describing nouns",
    canDo: [
      "Invite friends casually ('Let's...') using the volitional form 〜よう / 〜おう",
      "Express your plans and advance preparations with 〜ようと思う and 〜ておく",
      "Build natural Japanese sentences using noun-modifying clauses"
    ],
    grammar: [
      {
        id: "g15-1",
        title: "Volitional Form ('Let's...' / 'Shall We...?')",
        pattern: "Ru-verb stem + よう / U-verb (-u → -o) + う",
        summary: "Casual counterpart to 〜ましょう for inviting or proposing an action.",
        explanation:
          "To create the volitional form: for Ru-verbs, replace る with よう (食べる → 食べよう); for U-verbs, change the final -u sound to -o and add う (行く → 行こう, 話す → 話そう, 飲む → 飲もう); irregular verbs become しよう (する) and 来よう (こよう, 来る). Adding か at the end turns it into an offer or question: 手伝おうか ('Shall I help?').",
        tip: "Watch the pronunciation: -o + う is held as a long 'oo' sound (e.g., ikou sounds like ikoo).",
        examples: [
          {
            jp: "昼[ひる]ごはんの後[あと]で、一緒[いっしょ]に公園[こうえん]を散歩[さんぽ]しよう。",
            romaji: "Hirugohan no ato de, issho ni kouen o sanpo shiyou.",
            en: "Let us take a walk in the park together after lunch."
          },
          {
            jp: "荷物[にもつ]が重[おも]そうですね。駅[えき]まで持[も]とうか。",
            romaji: "Nimotsu ga omosou desu ne. Eki made motou ka.",
            en: "Your bag looks heavy. Shall I carry it to the station?"
          }
        ]
      },
      {
        id: "g15-2",
        title: "Expressing Plans & Intentions",
        pattern: "Volitional Form + と思う / と思っている",
        summary: "Share what you have decided to do or have been planning to do.",
        explanation:
          "Follow a volitional verb with と思います to express a newly made decision or personal intention ('I think I will...'). Use the progressive と思っています to describe an intention you have held for some time ('I have been planning to...'). Note that と思っています can also describe a third person's ongoing plan.",
        tip: "If you are talking about a decision you made right now at the table ('I think I'll order pasta'), use と思います; for long-term plans ('I'm planning to move next year'), use と思っています.",
        examples: [
          {
            jp: "今週末[こんしゅうまつ]は家[いえ]でゆっくり映画[えいが]を見[み]ようと思[おも]います。",
            romaji: "Konshuumatsu wa ie de yukkuri eiga o miyou to omoimasu.",
            en: "I think I will relax and watch a movie at home this weekend."
          },
          {
            jp: "来年[らいねん]の夏[なつ]、沖縄[おきなわ]へ行[い]こうと思[おも]っています。",
            romaji: "Rainen no natsu, Okinawa e ikou to omotte imasu.",
            en: "I am planning to go to Okinawa next summer."
          }
        ]
      },
      {
        id: "g15-3",
        title: "Doing Something in Advance",
        pattern: "Verb て-form + おく",
        summary: "Prepare something ahead of time or intentionally leave a state as-is.",
        explanation:
          "Attach おく to a verb's te-form to show that you do an action in preparation for a future event ('do X ahead of time'), or deliberately keep something in a ready state ('leave the window open'). In everyday speech, 〜ておく frequently contracts to 〜とく (書いておく → 書いとく) and 〜でおく to 〜どく (読んでおく → 読んどく).",
        tip: "Contrast 〜ておく (preparation for what comes next) with 〜てみる (testing to see what happens).",
        examples: [
          {
            jp: "旅行[りょこう]の前[まえ]に、新幹線[しんかんせん]の切符[きっぷ]を買[か]っておきます。",
            romaji: "Ryokou no mae ni, Shinkansen no kippu o katte okimasu.",
            en: "I will buy the Shinkansen tickets ahead of time before the trip."
          },
          {
            jp: "明日[あした]会議[かいぎ]があるので、資料[しりょう]をよく読[よ]んでおきました。",
            romaji: "Ashita kaigi ga aru node, shiryou o yoku yonde okimashita.",
            en: "Since there is a meeting tomorrow, I read the materials carefully in advance."
          }
        ]
      },
      {
        id: "g15-4",
        title: "Noun-Modifying Clauses (Relative Clauses)",
        pattern: "[Plain-Form Clause] + Noun",
        summary: "Describe any noun using a whole phrase placed right before it.",
        explanation:
          "In Japanese, descriptive clauses always come directly BEFORE the noun they modify, with no words like 'that,' 'which,' or 'who.' Every verb and adjective inside the modifying clause must be in plain form (for nouns/na-adjectives, use の or な instead of だ). Also, replace the topic marker は inside a modifying clause with が (or の).",
        tip: "Read from left to right up to the modified noun as one unit: [私[わたし]が昨日[きのう]撮[と]った] 写真[しゃしん] = 'the photo [that I took yesterday].'",
        examples: [
          {
            jp: "これは私[わたし]が昨日[きのう]撮[と]った富士[ふじ]山[さん]の写真[しゃしん]です。",
            romaji: "Kore wa watashi ga kinou totta Fujisan no shashin desu.",
            en: "This is a photo of Mt. Fuji that I took yesterday."
          },
          {
            jp: "眼鏡[めがね]をかけて、本[ほん]を読[よ]んでいる人[ひと]が田中[たなか]さんです。",
            romaji: "Megane o kakete, hon o yonde iru hito ga Tanaka-san desu.",
            en: "The person wearing glasses and reading a book is Tanaka-san."
          }
        ]
      }
    ],
    vocab: [
      { id: "v15-01", jp: "準備", reading: "じゅんび", romaji: "junbi", en: "preparation", pos: "noun" },
      { id: "v15-02", jp: "予定", reading: "よてい", romaji: "yotei", en: "plan, schedule", pos: "noun" },
      { id: "v15-03", jp: "予約する", reading: "よやくする", romaji: "yoyaku suru", en: "to reserve, book", pos: "suru-verb" },
      { id: "v15-04", jp: "調べる", reading: "しらべる", romaji: "shiraberu", en: "to look up, investigate", pos: "ru-verb" },
      { id: "v15-05", jp: "片付ける", reading: "かたづける", romaji: "katazukeru", en: "to tidy up, clean up", pos: "ru-verb" },
      { id: "v15-06", jp: "地図", reading: "ちず", romaji: "chizu", en: "map", pos: "noun" },
      { id: "v15-07", jp: "美術館", reading: "びじゅつかん", romaji: "bijutsukan", en: "art museum", pos: "noun" },
      { id: "v15-08", jp: "観光", reading: "かんこう", romaji: "kankou", en: "sightseeing", pos: "noun" },
      { id: "v15-09", jp: "近所", reading: "きんじょ", romaji: "kinjo", en: "neighborhood", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "What is the casual volitional form of 作る (tsukuru, 'to make')?",
        jpHint: "みんなで晩[ばん]ごはんを＿＿＿！",
        options: ["作ろう", "作よう", "作りよう", "作られ"],
        answer: "作ろう",
        explanation: "作る is a U-verb (ends in -ru after a 'u' vowel, not 'i'/'e'), so -u becomes -o + う → 作ろう."
      },
      {
        type: "mc",
        prompt: "Choose the correct helper verb to say 'Please reserve the restaurant in advance.'",
        jpHint: "レストランを予約[よやく]して＿＿＿ください。",
        options: ["おいて", "みて", "しまって", "くれて"],
        answer: "おいて",
        explanation: "〜ておく (te-form: 〜ておいて) expresses doing something ahead of time as preparation."
      },
      {
        type: "mc",
        prompt: "Which particle replaces は for the subject inside a noun-modifying clause?",
        jpHint: "母[はは]＿＿＿作[つく]った料理[りょうり]はおいしいです。",
        options: ["が", "は", "へ", "を"],
        answer: "が",
        explanation: "Inside a modifying clause (母が作った料理), the subject takes が (or の), never は."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I am thinking of studying abroad next year.'",
        tiles: ["来年", "留学しよう", "留学したい", "と思っています", "ておきます", "でしょう"],
        answer: ["来年", "留学しよう", "と思っています"],
        explanation: "Volitional form (留学しよう) + と思っています expresses an ongoing intention held by the speaker."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I am looking for a quiet cafe where I can work.'",
        tiles: ["仕事ができる", "仕事ができます", "静かなカフェを", "探しています", "準備します"],
        answer: ["仕事ができる", "静かなカフェを", "探しています"],
        explanation: "Modifying clauses before a noun must use plain form: 仕事ができる + 静かなカフェを探しています."
      }
    ]
  },

  {
    id: 16,
    track: 2,
    title: "Favors & Apologies",
    japaneseTitle: "お願いと感謝",
    subtitle: "Exchanging favors, making polite requests, hoping for good news, and apologizing",
    canDo: [
      "Describe favors given or received with 〜てあげる, 〜てくれる, and 〜てもらう",
      "Make polite requests with 〜ていただけませんか and offer wishes with 〜といいですね",
      "Distinguish present vs. past verbs before 時 and apologize with 〜てすみませんでした"
    ],
    grammar: [
      {
        id: "g16-1",
        title: "Doing & Receiving Favors",
        pattern: "Verb て-form + あげる / くれる / もらう",
        summary: "Express actions done as a favor, preserving the exact same directionality as gift verbs.",
        explanation:
          "Attach あげる, くれる, or もらう to a verb's te-form to indicate that the action is a kind favor. Use 〜てあげる when you do a favor for someone; 〜てくれる when someone kindly does something for you (or your family); and 〜てもらう when you receive someone's help (with the helper marked by に).",
        tip: "Avoid telling a superior or stranger 〜てあげます directly, as it can sound condescending. Use 〜ましょうか ('Shall I...?') to offer help politely.",
        examples: [
          {
            jp: "隣[となり]の席[せき]の人[ひと]が、重[おも]いスーツケースを降[お]ろしてくれました。",
            romaji: "Tonari no seki no hito ga, omoi suutsukeesu o oroshite kuremashita.",
            en: "The person in the next seat kindly took down my heavy suitcase for me."
          },
          {
            jp: "私[わたし]はクラスメートに漢字[かんじ]の書[か]き方[かた]を教[おし]えてもらいました。",
            romaji: "Watashi wa kurasumeeto ni kanji no kakikata o oshiete moraimashita.",
            en: "I had my classmate teach me how to write the kanji."
          }
        ]
      },
      {
        id: "g16-2",
        title: "Polite Requests ('Could You Possibly...?')",
        pattern: "Verb て-form + いただけませんか",
        summary: "Make polite, respectful requests to teachers, coworkers, or strangers.",
        explanation:
          "Combine a verb's te-form with いただけませんか (the potential negative question of humble いただく) to politely ask someone to do a favor for you. On a politeness scale from casual to formal: 〜てくれない？ < 〜てくれませんか < 〜てもらえませんか < 〜ていただけませんか.",
        tip: "If you want to sound even softer when asking a big favor, preface your request with すみませんが or 恐れ入りますが ('Excuse me, but...').",
        examples: [
          {
            jp: "すみませんが、もう一度[いちど]ゆっくり説明[せつめい]していただけませんか。",
            romaji: "Sumimasen ga, mou ichido yukkuri setsumei shite itadakemasen ka.",
            en: "Excuse me, could you please explain that slowly one more time?"
          },
          {
            jp: "ここで写真[しゃしん]を一枚[いちまい]撮[と]っていただけませんか。",
            romaji: "Koko de shashin o ichimai totte itadakemasen ka.",
            en: "Would you mind taking a photo of us here?"
          }
        ]
      },
      {
        id: "g16-3",
        title: "Hopes & Good Wishes",
        pattern: "Plain Non-Past + といいですね / といいんですが",
        summary: "Wish good luck to someone else or express a modest hope for yourself.",
        explanation:
          "Follow a plain-form verb, adjective, or noun + だ with といいですね when wishing something turns out well for the listener ('I hope... for you!'). When expressing a personal hope ('I hope I can...'), end with といいんですが (or といいな in casual speech) to leave a gentle, modest tone.",
        tip: "Literally, 〜といい means 'if X happens, it will be good.' Keep the verb before と in plain form (e.g., 晴れるといいですね, not 晴れますといい).",
        examples: [
          {
            jp: "明日[あした]の運動会[うんどうかい]、晴[は]れるといいですね。",
            romaji: "Ashita no undoukai, hareru to ii desu ne.",
            en: "I hope it is sunny for tomorrow's sports day!"
          },
          {
            jp: "早[はや]く仕事[しごと]が見[み]つかるといいんですが。",
            romaji: "Hayaku shigoto ga mitsukaru to ii n desu ga.",
            en: "I hope I can find a job soon."
          }
        ]
      },
      {
        id: "g16-4",
        title: "Time Clauses ('When...')",
        pattern: "Plain Clause / Adj / Noun の + 時[とき]",
        summary: "Specify when something happens; pay attention to present vs. past before 時.",
        explanation:
          "Connect a plain-form clause to 時 ('when'). With nouns, add の (子供の時); with na-adjectives, add な (暇な時). Crucially, a non-past verb before 時 means 'before / on the way to doing X,' whereas a past verb before 時 means 'after doing X / once X has occurred'—even if the main sentence is in the past!",
        tip: "Compare: 日本へ行く時、カメラを買いました ('I bought a camera BEFORE going to Japan') vs. 日本へ行った時、カメラを買いました ('I bought a camera AFTER arriving in Japan').",
        examples: [
          {
            jp: "部屋[へや]を出[で]る時[とき]、エアコンを消[け]すのを忘[わす]れないでください。",
            romaji: "Heya o deru toki, eakon o kesu no o wasurenaide kudasai.",
            en: "When leaving the room, please do not forget to turn off the air conditioner."
          },
          {
            jp: "京都[きょうと]へ行[い]った時[とき]、古[ふる]いお寺[てら]をたくさん見[み]ました。",
            romaji: "Kyouto e itta toki, furui otera o takusan mimashita.",
            en: "When I went to Kyoto, I visited many old temples."
          }
        ]
      },
      {
        id: "g16-5",
        title: "Apologizing for Specific Actions",
        pattern: "Verb て-form (or なくて) + すみませんでした",
        summary: "Apologize clearly for what you did or failed to do.",
        explanation:
          "Use a verb's te-form + すみませんでした to say 'I am sorry for doing X.' To apologize for NOT doing something you should have done (such as not replying or not bringing an item), replace ない with なくて: 連絡しなくてすみませんでした ('I am sorry for not contacting you').",
        tip: "In casual conversations with close friends, replace すみませんでした with ごめんね (e.g., 待たせてごめんね).",
        examples: [
          {
            jp: "昨日[きのう]の約束[やくそく]に遅[おく]れてすみませんでした。",
            romaji: "Kinou no yakusoku ni okurete sumimasen deshita.",
            en: "I am sorry for being late to yesterday's appointment."
          },
          {
            jp: "すぐ返事[へんじ]をしなくてすみませんでした。",
            romaji: "Sugu henji o shinakute sumimasen deshita.",
            en: "I am sorry for not replying right away."
          }
        ]
      }
    ],
    vocab: [
      { id: "v16-01", jp: "手伝う", reading: "てつだう", romaji: "tetsudau", en: "to help, assist", pos: "u-verb" },
      { id: "v16-02", jp: "貸す", reading: "かす", romaji: "kasu", en: "to lend", pos: "u-verb" },
      { id: "v16-03", jp: "説明する", reading: "せつめいする", romaji: "setsumei suru", en: "to explain", pos: "suru-verb" },
      { id: "v16-04", jp: "道", reading: "みち", romaji: "michi", en: "road, street, way", pos: "noun" },
      { id: "v16-05", jp: "迷う", reading: "まよう", romaji: "mayou", en: "to get lost, hesitate", pos: "u-verb" },
      { id: "v16-06", jp: "間に合う", reading: "まにあう", romaji: "ma ni au", en: "to be in time for", pos: "u-verb" },
      { id: "v16-07", jp: "起こす", reading: "おこす", romaji: "okosu", en: "to wake someone up", pos: "u-verb" },
      { id: "v16-08", jp: "直す", reading: "なおす", romaji: "naosu", en: "to fix, correct", pos: "u-verb" },
      { id: "v16-09", jp: "親切", reading: "しんせつ", romaji: "shinsetsu", en: "kind, helpful", pos: "na-adj" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Which request is the most polite for asking a stranger or professor to check an address?",
        jpHint: "この住所[じゅうしょ]を見[み]て＿＿＿。",
        options: ["いただけませんか", "くれない", "あげませんか", "ほしいですか"],
        answer: "いただけませんか",
        explanation: "〜ていただけませんか is the standard polite request pattern when asking favors of teachers or strangers."
      },
      {
        type: "mc",
        prompt: "Choose the verb form that means 'I bought a souvenir AFTER arriving in Osaka.'",
        jpHint: "大阪[おおさか]へ＿＿＿時[とき]、お土産[みやげ]を買[か]いました。",
        options: ["行った", "行く", "行こう", "行かない"],
        answer: "行った",
        explanation: "Past form (行った) + 時 places the second action after arriving at the destination."
      },
      {
        type: "mc",
        prompt: "Complete the apology: 'I am sorry for not bringing the textbook.'",
        jpHint: "教科書[きょうかしょ]を持[も]って＿＿＿すみませんでした。",
        options: ["こなくて", "こなくては", "こないで", "きたら"],
        answer: "こなくて",
        explanation: "Use 〜なくてすみませんでした to apologize for failing to do something."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I hope you pass the exam!'",
        tiles: ["試験に", "合格できる", "合格します", "といいですね", "といいですか", "かもしれません"],
        answer: ["試験に", "合格できる", "といいですね"],
        explanation: "Use plain form (合格できる) + といいですね to express good wishes for someone else."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'My friend lent me a notebook.'",
        tiles: ["友達が", "ノートを", "貸して", "くれました", "あげました", "もらいました"],
        answer: ["友達が", "ノートを", "貸して", "くれました"],
        explanation: "When someone does a favor for you, use the te-form + くれました."
      }
    ]
  },

  {
    id: 17,
    track: 2,
    title: "Hearsay & Conditionals",
    japaneseTitle: "伝聞と条件",
    subtitle: "Reporting news you heard, quoting casually, conditionals, and making guesses",
    canDo: [
      "Report information from news or other people using 〜そうです and casual 〜って",
      "Form flexible conditionals with 〜たら and say what is unnecessary with 〜なくてもいい",
      "Make educated guesses based on signs or appearance with 〜みたいです"
    ],
    grammar: [
      {
        id: "g17-1",
        title: "Hearsay ('I Heard That...')",
        pattern: "Plain Form (with だ for Noun/Na-adj) + そうです",
        summary: "Report second-hand information from news, friends, or readings.",
        explanation:
          "Attach そうです directly after a full plain-form sentence to say 'I heard that...' or 'They say that...' Unlike visual 〜そう (which drops い and だ), hearsay そうです keeps the full plain form—including だ for nouns and na-adjectives! You can introduce the source with [Source] + によると ('According to...').",
        tip: "Compare carefully: 明日[あした]は雨[あめ]だそうです ('I heard it will rain tomorrow' = hearsay) vs. 雨[あめ]が降[ふ]りそうです ('It looks like it's about to rain' = visual).",
        examples: [
          {
            jp: "天気予報[てんきよほう]によると、来週[らいしゅう]から暖[あたた]かくなるそうです。",
            romaji: "Tenki yohou ni yoru to, raishuu kara atatakaku naru sou desu.",
            en: "According to the weather forecast, I heard it will get warm starting next week."
          },
          {
            jp: "駅前[えきまえ]にできた新[あたら]しいラーメン屋[や]は、とても有名[ゆうめい]だそうです。",
            romaji: "Ekimae ni dekita atarashii raamen-ya wa, totemo yuumei da sou desu.",
            en: "I heard the new ramen shop in front of the station is very famous."
          }
        ]
      },
      {
        id: "g17-2",
        title: "Casual Quoting & Topic Marker (〜って)",
        pattern: "[Plain Clause] + って / [Noun] + って",
        summary: "Casual spoken substitute for 〜と言っていた, 〜そうです, or 〜というのは.",
        explanation:
          "In relaxed conversation, って serves two super common functions. First, after a plain clause, it replaces 〜と言っていた or 〜そうです ('[Someone] said...' / 'I heard...'). Second, after a noun or question word, it casually introduces a topic like 〜というのは ('Speaking of...').",
        tip: "Ending a sentence with ってば or just って？ ('You mean...?') is very common among friends, so reserve it for casual settings.",
        examples: [
          {
            jp: "さきほど先輩[せんぱい]から電話[でんわ]があって、今日[きょう]は行[い]けないって。",
            romaji: "Sakihodo senpai kara denwa ga atte, kyou wa ikenai tte.",
            en: "My senior called a little while ago and said they cannot make it today."
          },
          {
            jp: "「お土産[みやげ]」って、英語[えいご]で何[なん]と言[い]いますか。",
            romaji: "'Omiyage' tte, eigo de nan to iimasu ka.",
            en: "How do you say 'omiyage' in English?"
          }
        ]
      },
      {
        id: "g17-3",
        title: "Versatile Conditional ('If / When')",
        pattern: "Past Plain (〜た) + ら",
        summary: "Express 'if' or 'when' for future events, hypotheticals, or unexpected discoveries.",
        explanation:
          "Add ら to the plain past form of any verb (行ったら), i-adjective (安かったら), na-adjective (暇だったら), or noun (雨だったら). With future events, 〜たら often means 'when X finishes, I will do Y.' When both clauses are in the past, 〜たら can express an unexpected discovery ('When I opened the box, X was inside').",
        tip: "Unlike 〜と, 〜たら works smoothly with commands, requests, and invitations in the second half (家に着いたら電話してください).",
        examples: [
          {
            jp: "大学[だいがく]を卒業[そつぎょう]したら、海外[かいがい]で働[はたら]いてみたいです。",
            romaji: "Daigaku o sotsugyou shitara, kaigai de hataraite mitai desu.",
            en: "When I graduate from university, I want to try working abroad."
          },
          {
            jp: "安[やす]かったら、もう一足[いっそく]靴[くつ]を買[か]うつもりです。",
            romaji: "Yasukattara, mou issoku kutsu o kau tsumori desu.",
            en: "If they are inexpensive, I plan to buy one more pair of shoes."
          }
        ]
      },
      {
        id: "g17-4",
        title: "No Need To ('Don't Have To')",
        pattern: "Verb ない-stem + くてもいいです",
        summary: "Tell someone an action is optional or unnecessary.",
        explanation:
          "Drop い from the plain negative (ない-form) and add くてもいいです to mean 'You do not have to do X' (脱がない → 脱がなくてもいいです, 急がない → 急がなくてもいいです). With adjectives and nouns, use 〜くなくてもいいです (高くない → 高くなくてもいいです) or 〜じゃなくてもいいです.",
        tip: "Learners sometimes mix up 〜なくてもいい ('you don't have to') with 〜てはいけない ('you must not'). Remember: なくてもいい gives permission to skip something!",
        examples: [
          {
            jp: "室内[しつない]ですが、今日[きょう]は靴[くつ]を脱[ぬ]がなくてもいいですよ。",
            romaji: "Shitsunai desu ga, kyou wa kutsu o nuganakute mo ii desu yo.",
            en: "Even though we are indoors, you do not have to take off your shoes today."
          },
          {
            jp: "明日[あした]は日曜日[にちようび]だから、早[はや]く起[お]きなくてもいいです。",
            romaji: "Ashita wa nichiyoubi da kara, hayaku okinakute mo ii desu.",
            en: "Because tomorrow is Sunday, I do not have to wake up early."
          }
        ]
      },
      {
        id: "g17-5",
        title: "Supposition & Resemblance ('Seems Like...')",
        pattern: "Plain Form (no だ) + みたいです",
        summary: "Make a reasonable guess based on clues, or compare something's likeness.",
        explanation:
          "Attach みたいです directly to plain verbs, i-adjectives, na-adjective stems, or nouns (dropping だ!). It conveys 'it seems like / looks like' based on what you observe or sense (e.g., seeing wet umbrellas outside and inferring it rained). With nouns, it also expresses similarity ('acts like a child').",
        tip: "Note the grammar difference: 〜そうです (hearsay) keeps だ after nouns (先生だそうです), whereas 〜みたいです drops だ (先生みたいです).",
        examples: [
          {
            jp: "玄関[げんかん]の靴[くつ]が濡[ぬ]れています。外[そと]は雨[あめ]が降[ふ]っているみたいです。",
            romaji: "Genkan no kutsu ga nurete imasu. Soto wa ame ga futte iru mitai desu.",
            en: "The shoes at the entrance are wet. It seems like it is raining outside."
          },
          {
            jp: "この店[みせ]はもう閉[し]まったみたいですね。電気[でんき]が消[き]えています。",
            romaji: "Kono mise wa mou shimatta mitai desu ne. Denki ga kiete imasu.",
            en: "It seems like this shop has already closed. The lights are off."
          }
        ]
      }
    ],
    vocab: [
      { id: "v17-01", jp: "ニュース", reading: "にゅーす", romaji: "nyuusu", en: "news", pos: "noun" },
      { id: "v17-02", jp: "閉まる", reading: "しまる", romaji: "shimaru", en: "to close (intransitive)", pos: "u-verb" },
      { id: "v17-03", jp: "決まる", reading: "きまる", romaji: "kimaru", en: "to be decided", pos: "u-verb" },
      { id: "v17-04", jp: "靴", reading: "くつ", romaji: "kutsu", en: "shoes", pos: "noun" },
      { id: "v17-05", jp: "傘", reading: "かさ", romaji: "kasa", en: "umbrella", pos: "noun" },
      { id: "v17-06", jp: "海外", reading: "かいがい", romaji: "kaigai", en: "overseas, abroad", pos: "noun" },
      { id: "v17-07", jp: "引っ越し", reading: "ひっこし", romaji: "hikkoshi", en: "moving (house)", pos: "noun" },
      { id: "v17-08", jp: "混む", reading: "こむ", romaji: "komu", en: "to get crowded", pos: "u-verb" },
      { id: "v17-09", jp: "玄関", reading: "げんかん", romaji: "genkan", en: "entryway, foyer", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Which sentence correctly expresses hearsay: 'I heard that the park is very quiet'?",
        jpHint: "あの公園[こうえん]はとても静[しず]か＿＿＿。",
        options: ["だそうです", "そうです", "みたいです", "くてもいいです"],
        answer: "だそうです",
        explanation: "Hearsay 〜そうです requires だ after nouns and na-adjectives: 静か + だ + そうです."
      },
      {
        type: "mc",
        prompt: "Complete the sentence: 'You do not have to bring your passport tomorrow.'",
        jpHint: "明日[あした]はパスポートを持[も]って＿＿＿。",
        options: ["こなくてもいいです", "こてはいけません", "きたらどうですか", "きそうです"],
        answer: "こなくてもいいです",
        explanation: "来る in negative form is こない → こなくてもいいです ('do not have to bring')."
      },
      {
        type: "mc",
        prompt: "Choose the correct 〜たら form for a na-adjective: 'If you are free tonight, let's call.'",
        jpHint: "今夜[こんや]、暇[ひま]＿＿＿電話[でんわ]しましょう。",
        options: ["だったら", "ならたら", "あったら", "くたら"],
        answer: "だったら",
        explanation: "Na-adjectives take past plain だった + ら → 暇だったら."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'When I get home, I will take a shower.'",
        tiles: ["家に", "帰ったら", "帰るなら", "シャワーを", "浴びます", "みたいです"],
        answer: ["家に", "帰ったら", "シャワーを", "浴びます"],
        explanation: "Use past plain + ら (帰ったら) for 'when I get home (in the future),' followed by シャワーを浴びます."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'It seems like the train is very crowded.'",
        tiles: ["電車は", "とても", "混んでいる", "混んでいます", "みたいです", "だそうです"],
        answer: ["電車は", "とても", "混んでいる", "みたいです"],
        explanation: "Attach みたいです to the plain form 混んでいる to express a clue-based inference."
      }
    ]
  },

  {
    id: 18,
    track: 2,
    title: "Transitive Verbs & Completion",
    japaneseTitle: "自動詞と他動詞",
    subtitle: "Distinguishing caused vs. self-occurring events, completion, simultaneous tasks, and regrets",
    canDo: [
      "Pair transitive (を) and intransitive (が) verbs accurately in daily situations",
      "Express completed actions or accidental mishaps with 〜てしまう",
      "Describe natural consequences with 〜と, simultaneous actions with 〜ながら, and regrets with 〜ばよかった"
    ],
    grammar: [
      {
        id: "g18-1",
        title: "Transitive vs. Intransitive Verb Pairs",
        pattern: "[Object] を + Transitive / [Subject] が + Intransitive",
        summary: "Distinguish between someone performing an action and something changing state on its own.",
        explanation:
          "Japanese has many related verb pairs. Transitive verbs (他動詞) take an object with を and emphasize someone causing the action (ドアを開ける 'open the door', 電気を消す 'turn off the light'). Intransitive verbs (自動詞) take が and describe what happens by itself or the resulting state (ドアが開く 'the door opens', 電気が消える 'the light goes out').",
        tip: "A helpful pattern clue: verbs ending in -asu (出す, 消す, 壊す, 落とす) are almost always transitive, while verbs ending in -aru (閉まる, 決まる) or -eru paired with -asu (消える, 壊れる) are often intransitive!",
        examples: [
          {
            jp: "風[かぜ]が強[つよ]くて、窓[まど]が勝手[かって]に開[あ]いてしまいました。",
            romaji: "Kaze ga tsuyokute, mado ga katte ni aite shimaimashita.",
            en: "The wind was strong, and the window opened by itself."
          },
          {
            jp: "暑[あつ]いので、風[かぜ]を入[い]れるために窓[まど]を開[あ]けました。",
            romaji: "Atsui node, kaze o ireru tame ni mado o akemashita.",
            en: "Because it was hot, I opened the window to let the breeze in."
          }
        ]
      },
      {
        id: "g18-2",
        title: "Completion & Regret (〜てしまう)",
        pattern: "Verb て-form + しまう (Casual: 〜ちゃう / 〜じゃう)",
        summary: "Show that an action is completely finished or happened unintentionally/regrettably.",
        explanation:
          "Attach しまう to a verb's te-form for two distinct nuances: (1) complete, thorough finish ('read the whole novel in one day'), or (2) an accidental, irreversible, or regrettable outcome ('forgot my umbrella on the train'). In casual speech, 〜てしまう contracts to 〜ちゃう and 〜でしまう contracts to 〜じゃう.",
        tip: "When combining intransitive verbs with 〜てしまう (壊れてしまった 'it broke on me!'), it naturally conveys mild surprise or dismay.",
        examples: [
          {
            jp: "おもしろかったので、この小説[しょうせつ]を一日[いちにち]で読[よ]んでしまいました。",
            romaji: "Omoshirokatta node, kono shousetsu o ichinichi de yonde shimaimashita.",
            en: "Because it was interesting, I finished reading this novel in a single day."
          },
          {
            jp: "うっかり家[いえ]の鍵[かぎ]を会社[かいしゃ]に忘[わす]れてしまいました。",
            romaji: "Ukkari ie no kagi o kaisha ni wasurete shimaimashita.",
            en: "I carelessly left my house key at the office."
          }
        ]
      },
      {
        id: "g18-3",
        title: "Natural & Automatic Consequence (〜と)",
        pattern: "Plain Non-Past Clause + と、[Result]",
        summary: "Describe inevitable outcomes, machine operations, habits, and street directions.",
        explanation:
          "Connect a plain non-past verb or adjective clause with と to show that whenever condition A occurs, result B automatically and naturally follows. It is ideal for giving directions ('turn right and you'll see the bank'), explaining nature ('when spring comes, blossoms bloom'), and operating devices.",
        tip: "Strict rule: the second clause after 〜と CANNOT be a request, command, invitation, or expression of intention (use 〜たら instead for those!).",
        examples: [
          {
            jp: "この信号[しんごう]を右[みぎ]に曲[ま]がると、郵便局[ゆうびんきょく]が見[み]えます。",
            romaji: "Kono shingou o migi ni magaru to, yuubinkyoku ga miemasu.",
            en: "When you turn right at this traffic light, you will see the post office."
          },
          {
            jp: "このボタンを押[お]すと、自動的[じどうてき]にお湯[ゆ]が出[で]ます。",
            romaji: "Kono botan o osu to, jidouteki ni oyu ga demasu.",
            en: "When you press this button, hot water comes out automatically."
          }
        ]
      },
      {
        id: "g18-4",
        title: "Simultaneous Actions ('While...')",
        pattern: "Verb1 ます-stem + ながら + Verb2",
        summary: "Express one person doing two actions at the exact same time.",
        explanation:
          "Attach ながら to the ます-stem of the background verb, followed by the primary action verb. Both actions must be performed by the SAME subject. The second verb represents the main focus of the sentence (e.g., studying while listening to music places 'studying' second).",
        tip: "If two DIFFERENT people are doing actions at the same time (e.g., 'while the baby slept, I cooked'), use 〜あいだに rather than 〜ながら.",
        examples: [
          {
            jp: "朝[あさ]はいつもラジオを聞[き]きながら朝[あさ]ごはんを作[つく]ります。",
            romaji: "Asa wa itsumo rajio o kikinagara asagohan o tsukurimasu.",
            en: "In the morning, I always make breakfast while listening to the radio."
          },
          {
            jp: "歩[ある]きながらスマートフォンを見[み]るのは危[あぶ]ないですよ。",
            romaji: "Arukinagara sumaatofon o miru no wa abunai desu yo.",
            en: "Looking at your smartphone while walking is dangerous."
          }
        ]
      },
      {
        id: "g18-5",
        title: "Expressing Regret ('I Wish I Had...')",
        pattern: "Verb Conditional (〜ば) + よかった",
        summary: "Look back and wish you had (or had not) done something differently.",
        explanation:
          "Form the conditional 〜ば (Ru-verbs: 食べれば; U-verbs: 買えば; Negative: 行かなければ) and follow it with よかった (or よかったのに to sharpen the feeling of regret). It means 'I wish I had done X' or 'It would have been better if I hadn't done Y.'",
        tip: "Adding です at the end (行けばよかったです) makes it polite, while ending with よかったな sounds like natural self-reflection.",
        examples: [
          {
            jp: "傘[かさ]を持[も]ってくればよかったです。ずぶ濡[ぬ]れになりました。",
            romaji: "Kasa o motte kureba yokatta desu. Zubunure ni narimashita.",
            en: "I wish I had brought an umbrella. I got soaked."
          },
          {
            jp: "昨日[きのう]あんなに遅[おそ]くまで起[お]きていなければよかった。",
            romaji: "Kinou anna ni osoku made okite inakereba yokatta.",
            en: "I wish I hadn't stayed up so late yesterday."
          }
        ]
      }
    ],
    vocab: [
      { id: "v18-01", jp: "開く", reading: "あく", romaji: "aku", en: "to open (intransitive)", pos: "u-verb" },
      { id: "v18-02", jp: "開ける", reading: "あける", romaji: "akeru", en: "to open (transitive)", pos: "ru-verb" },
      { id: "v18-03", jp: "消える", reading: "きえる", romaji: "kieru", en: "to go out, disappear (intransitive)", pos: "ru-verb" },
      { id: "v18-04", jp: "消す", reading: "けす", romaji: "kesu", en: "to turn off, erase (transitive)", pos: "u-verb" },
      { id: "v18-05", jp: "壊れる", reading: "こわれる", romaji: "kowareru", en: "to break (intransitive)", pos: "ru-verb" },
      { id: "v18-06", jp: "壊す", reading: "こわす", romaji: "kowasu", en: "to break (transitive)", pos: "u-verb" },
      { id: "v18-07", jp: "落ちる", reading: "おちる", romaji: "ochiru", en: "to fall, drop (intransitive)", pos: "ru-verb" },
      { id: "v18-08", jp: "落とす", reading: "おとす", romaji: "otosu", en: "to drop something (transitive)", pos: "u-verb" },
      { id: "v18-09", jp: "鍵", reading: "かぎ", romaji: "kagi", en: "key, lock", pos: "noun" },
      { id: "v18-10", jp: "慌てる", reading: "あわてる", romaji: "awateru", en: "to panic, rush", pos: "ru-verb" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Select the correct intransitive verb: 'My phone fell onto the floor and broke.'",
        jpHint: "スマートフォンが床[ゆか]に落[お]ちて、＿＿＿しまいました。",
        options: ["壊れて", "壊して", "開けて", "消して"],
        answer: "壊れて",
        explanation: "Because スマートフォンが is the subject changing state on its own, use the intransitive verb 壊れる (壊れてしまいました)."
      },
      {
        type: "mc",
        prompt: "Which ending completes 'I take notes while listening to the lecture'?",
        jpHint: "講義[こうぎ]を＿＿＿メモを取[と]ります。",
        options: ["聞きながら", "聞くと", "聞いてしまい", "聞けば"],
        answer: "聞きながら",
        explanation: "Verb ます-stem (聞き) + ながら connects two simultaneous actions by the same person."
      },
      {
        type: "mc",
        prompt: "Choose the correct expression of regret: 'I wish I had checked the timetable earlier.'",
        jpHint: "もっと早[はや]く時刻表[じこくひょう]を＿＿＿。",
        options: ["調べればよかったです", "調べるとよかったです", "調べながらよかったです", "調べてしまいました"],
        answer: "調べればよかったです",
        explanation: "Conditional 〜ば (調べれば) + よかったです expresses regret over something you didn't do."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I accidentally drank all the juice.'",
        tiles: ["ジュースを", "全部", "飲んで", "しまいました", "おきました", "みました"],
        answer: ["ジュースを", "全部", "飲んで", "しまいました"],
        explanation: "〜てしまいました conveys complete finishing (sometimes with mild surprise or regret)."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'When winter comes, this lake freezes.'",
        tiles: ["冬に", "なると", "なったら", "この湖は", "凍ります", "凍ってください"],
        answer: ["冬に", "なると", "この湖は", "凍ります"],
        explanation: "Use 〜と for inevitable natural consequences: 冬になると、この湖は凍ります."
      }
    ]
  },

  {
    id: 19,
    track: 2,
    title: "Honorific Language (Sonkeigo)",
    japaneseTitle: "尊敬語と感謝",
    subtitle: "Showing respect for others' actions, thanking warmly, expressing relief, and expectations",
    canDo: [
      "Use core Sonkeigo verbs and お〜になる to elevate a superior's or guest's actions",
      "Thank people warmly with 〜てくれてありがとう and 〜てくださってありがとうございます",
      "Express relief with 〜てよかった and strong expectations with 〜はずです"
    ],
    grammar: [
      {
        id: "g19-1",
        title: "Special Honorific Verbs (Sonkeigo)",
        pattern: "いらっしゃる / おっしゃる / なさる / くださる / 召し上がる",
        summary: "Elevate the actions of superiors, teachers, customers, or respected third parties.",
        explanation:
          "Sonkeigo (respectful language) raises the listener's or another respected person's actions—NEVER use Sonkeigo for yourself or your own family when speaking to outsiders! Memorize the core irregular equivalents: 行く・来る・いる → いらっしゃる; 言う → おっしゃる; する → なさる; 食べる・飲む → 召し上がる; 見る → ご覧になる; くれる → くださる.",
        tip: "Watch the polite ます-stems of the '-ru' honorific verbs (っしゃる / なさる / くださる): their stem drops 'r' and turns to い before ます → いらっしゃいます, おっしゃいます, なさいます, くださいます!",
        examples: [
          {
            jp: "先生[せんせい]は来週[らいしゅう]の学会[がっかい]にいらっしゃいますか。",
            romaji: "Sensei wa raishuu no gakkai ni irasshaimasu ka.",
            en: "Professor, will you attend next week's academic conference?"
          },
          {
            jp: "部長[ぶちょう]は「この企画[きかく]はとても良[よ]い」とおっしゃいました。",
            romaji: "Buchou wa 'kono kikaku wa totemo yoi' to osshaimashita.",
            en: "The department manager said, 'This proposal is very good.'"
          }
        ]
      },
      {
        id: "g19-2",
        title: "Regular Honorific Pattern (お〜になる)",
        pattern: "お + Verb ます-stem + になる",
        summary: "Turn almost any regular verb into an honorific expression.",
        explanation:
          "When a verb does not have a special honorific word (like 読む, 帰る, 待つ, 書く), wrap its ます-stem in お〜になる (読む → お読みになる, 待つ → お待ちになる). For compound Kango suru-verbs (like 利用する, 連絡する), use ご + Noun + になる or ご + Noun + なさる. Also, 〜ていらっしゃる politely replaces 〜ている.",
        tip: "Remember to avoid お〜になる on single-syllable ます-stems like 見ます or 寝ます (use ご覧になる or お休みになる instead).",
        examples: [
          {
            jp: "お客様[きゃくさま]、ロビーのソファで少[すこ]しお待[ま]ちになりますか。",
            romaji: "Okyakusama, robii no sofaa de sukoshi omachi ni narimasu ka.",
            en: "Dear guest, would you like to wait briefly on the lobby sofa?"
          },
          {
            jp: "社長[しゃちょう]はもうお帰[かえ]りになりましたか。",
            romaji: "Shachou wa mou okaeri ni narimashita ka.",
            en: "Has the company president already gone home?"
          }
        ]
      },
      {
        id: "g19-3",
        title: "Thanking Someone for a Specific Action",
        pattern: "Verb て-form + くれてありがとう / くださってありがとうございます",
        summary: "Say 'Thank you for doing X for me' naturally across casual and polite levels.",
        explanation:
          "Follow a verb's te-form with くれてありがとう when thanking a friend or peer, and くれてありがとうございます for polite everyday gratitude. When thanking a professor, manager, or client, elevate くれる to its honorific counterpart くださる: 〜てくださってありがとうございます.",
        tip: "Notice the te-form of くださる is くださって (not くださて).",
        examples: [
          {
            jp: "引[ひ]っ越[こ]しを手伝[てつだ]ってくれて本当[ほんとう]にありがとう。",
            romaji: "Hikkoshi o tetsudatte kurete hontou ni arigatou.",
            en: "Thank you so much for helping me move."
          },
          {
            jp: "お忙[いそが]しい中[なか]、お返事[へんじ]をくださってありがとうございます。",
            romaji: "Oisogashii naka, ohenji o kudasatte arigatou gozaimasu.",
            en: "Thank you very much for replying despite your busy schedule."
          }
        ]
      },
      {
        id: "g19-4",
        title: "Expressing Relief & Gladness (〜てよかった)",
        pattern: "Verb て-form (or なくて) + よかった",
        summary: "Express gratitude or relief about how something turned out.",
        explanation:
          "Combine a verb's te-form (or negative なくて) with よかった ('was good') to say 'I am glad I did X' or 'Thank goodness that happened.' You can also use adjective te-forms (安くてよかった 'I'm glad it was cheap'). Unlike 〜ばよかった (regret), 〜てよかった celebrates what ACTUALLY happened.",
        tip: "Keep this contrast sharp: 持ってきてよかった ('I'm glad I brought it!') vs. 持ってくればよかった ('I wish I had brought it...').",
        examples: [
          {
            jp: "天気[てんき]が良[よ]くて、本当[ほんとう]によかったですね。",
            romaji: "Tenki ga yokute, hontou ni yokatta desu ne.",
            en: "I am really glad the weather turned out so nice."
          },
          {
            jp: "早[はや]く駅[えき]に出[で]ておいてよかったです。電車[でんしゃ]に間[ま]に合[あ]いました。",
            romaji: "Hayaku eki ni dete oite yokatta desu. Densha ni ma ni aimashita.",
            en: "I am glad I headed to the station early. I caught the train in time."
          }
        ]
      },
      {
        id: "g19-5",
        title: "Strong Logical Expectation (〜はずです)",
        pattern: "Plain Form (な for Na-adj / の for Noun) + はずです",
        summary: "State that something should be true based on schedules, knowledge, or evidence.",
        explanation:
          "Attach はずです to a plain verb or i-adjective (届くはずです, 安いはずです), a na-adjective + な (静かなはずです), or a noun + の (休みの日はずです). It expresses confident expectation ('is supposed to be / ought to be'). To express 'there's no way X is true,' use はずがありません / はずがない.",
        tip: "Do not use はずです simply for personal wishes—use it only when you have an objective reason to expect the outcome.",
        examples: [
          {
            jp: "昨日[きのう]メールを送[おく]ったので、もう届[とど]いているはずです。",
            romaji: "Kinou meeru o okutta node, mou todoite iru hazu desu.",
            en: "Since I sent the email yesterday, it ought to have arrived by now."
          },
          {
            jp: "田中[たなか]さんは毎日[まいにち]練習[れんしゅう]しているから、上手[じょうず]なはずです。",
            romaji: "Tanaka-san wa mainichi renshuu shite iru kara, jouzu na hazu desu.",
            en: "Because Tanaka-san practices every day, she should be skilled."
          }
        ]
      }
    ],
    vocab: [
      { id: "v19-01", jp: "いらっしゃる", reading: "いらっしゃる", romaji: "irassharu", en: "to go, come, be (honorific)", pos: "u-verb" },
      { id: "v19-02", jp: "おっしゃる", reading: "おっしゃる", romaji: "ossharu", en: "to say (honorific)", pos: "u-verb" },
      { id: "v19-03", jp: "なさる", reading: "なさる", romaji: "nasaru", en: "to do (honorific)", pos: "u-verb" },
      { id: "v19-04", jp: "くださる", reading: "くださる", romaji: "kudasaru", en: "to give to me (honorific)", pos: "u-verb" },
      { id: "v19-05", jp: "召し上がる", reading: "めしあがる", romaji: "meshiagaru", en: "to eat, drink (honorific)", pos: "u-verb" },
      { id: "v19-06", jp: "ご覧になる", reading: "ごらんになる", romaji: "goran ni naru", en: "to see, look (honorific)", pos: "u-verb" },
      { id: "v19-07", jp: "部長", reading: "ぶちょう", romaji: "buchou", en: "department manager", pos: "noun" },
      { id: "v19-08", jp: "お客様", reading: "おきゃくさま", romaji: "okyakusama", en: "guest, customer (honorific)", pos: "noun" },
      { id: "v19-09", jp: "ご予定", reading: "ごよてい", romaji: "goyotei", en: "your schedule/plans (honorific)", pos: "noun" },
      { id: "v19-10", jp: "お名前", reading: "おなまえ", romaji: "onamae", en: "your name (polite/honorific)", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Choose the honorific verb for asking a guest: 'Would you like to drink green tea?'",
        jpHint: "緑茶[りょくちゃ]を＿＿＿ませんか。",
        options: ["召し上がり", "おっしゃり", "いらっしゃい", "くださり"],
        answer: "召し上がり",
        explanation: "召し上がる is the honorific verb for both eating and drinking (polite negative invitation: 召し上がりませんか)."
      },
      {
        type: "mc",
        prompt: "Which form correctly applies お〜になる to 読む ('to read')?",
        jpHint: "先生[せんせい]はこの本[ほん]をもう＿＿＿ましたか。",
        options: ["お読みになり", "お読みし", "お読まれになり", "読みに"],
        answer: "お読みになり",
        explanation: "Regular honorifics follow お + ます-stem + になる: お読みになります."
      },
      {
        type: "mc",
        prompt: "Select the correct phrasing for 'I am glad I studied Japanese.'",
        jpHint: "日本語[にほんご]を勉強[べんきょう]して＿＿＿。",
        options: ["よかったです", "ほしかったです", "もらいたいです", "かもしれません"],
        answer: "よかったです",
        explanation: "Verb te-form + よかったです expresses relief or gladness about a choice you actually made."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'Thank you very much for teaching me politely.'",
        tiles: ["丁寧に", "教えてくださって", "教えてあげて", "ありがとうございます", "すみません"],
        answer: ["丁寧に", "教えてくださって", "ありがとうございます"],
        explanation: "Combine 丁寧に + 教えてくださって + ありがとうございます to thank a respected person warmly for their help."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'The train ought to arrive at five o'clock.'",
        tiles: ["電車は", "五時に", "着く", "着いた", "はずです", "ようです"],
        answer: ["電車は", "五時に", "着く", "はずです"],
        explanation: "Plain non-past (着く) + はずです indicates a scheduled or logically expected arrival."
      }
    ]
  },

  {
    id: 20,
    track: 2,
    title: "Humble Expressions (Kenjougo)",
    japaneseTitle: "謙譲語と表現",
    subtitle: "Speaking humbly about your own actions, embedded questions, and ease or difficulty",
    canDo: [
      "Lower your own actions politely with special Kenjougo verbs and お〜する / いたす",
      "Explain doing one action without doing another using 〜ないで",
      "Embed questions with 〜か / 〜かどうか and describe ease or difficulty with 〜やすい / 〜にくい"
    ],
    grammar: [
      {
        id: "g20-1",
        title: "Special Humble Verbs (Kenjougo)",
        pattern: "参る / おる / いただく / 申す / いたす / 拝見する / 伺う",
        summary: "Politely lower your own actions when speaking to superiors, clients, or hosts.",
        explanation:
          "While Sonkeigo elevates the listener's actions, Kenjougo (humble language) lowers YOUR OWN actions (or your company's/family's actions) out of respect for the listener. Key humble verbs: 行く・来る → 参る (まいる); いる → おる; 食べる・飲む・もらう → いただく; 言う → 申す / 申し上げる; する → いたす; 見る → 拝見する (はいけんする); 聞く・訪問する → 伺う (うかがう).",
        tip: "When introducing yourself in a formal setting or job interview, use 〜と申します ('My name is...') rather than 〜とおっしゃいます!",
        examples: [
          {
            jp: "明日[あした]の午後[ごご]、御社[おんしゃ]へ伺[うかが]います。",
            romaji: "Ashita no gogo, onsha e ukagaimasu.",
            en: "I will visit your company tomorrow afternoon."
          },
          {
            jp: "先[さき]ほどお送[おく]りいただいたメールを拝見[はいけん]いたしました。",
            romaji: "Sakihodo ookuri itadaita meeru o haiken itashimashita.",
            en: "I have read the email that you kindly sent earlier."
          }
        ]
      },
      {
        id: "g20-2",
        title: "Regular Humble Pattern (お〜する / お〜いたす)",
        pattern: "お + Verb ます-stem + する / いたす",
        summary: "Turn everyday actions you perform for someone else into polite humble language.",
        explanation:
          "Wrap a regular verb's ます-stem in お〜します (or even more politely, お〜いたします) when you are doing something directed toward or on behalf of the listener (持ちます → お持ちします, 送ります → お送りいたします). For Kango suru-verbs, use ご + Noun + します/いたします (ご案内いたします 'I will guide you').",
        tip: "Quick check: お待ちになります (YOU wait = Sonkeigo) vs. お待ちします (I wait = Kenjougo). Never confuse になる with する!",
        examples: [
          {
            jp: "重[おも]い荷物[にもつ]ですね。お持[も]ちしましょうか。",
            romaji: "Omoi nimotsu desu ne. Omochi shimashou ka.",
            en: "That is a heavy bag. Shall I carry it for you?"
          },
          {
            jp: "受付[うけつけ]から会場[かいじょう]までご案内[あんない]いたします。",
            romaji: "Uketsuke kara kaijou made goannai itashimasu.",
            en: "I will guide you from the reception desk to the venue."
          }
        ]
      },
      {
        id: "g20-3",
        title: "Doing X Without Doing Y (〜ないで)",
        pattern: "Verb ない-form + で、[Main Action]",
        summary: "Say that someone performs an action without doing something else.",
        explanation:
          "Attach で to a verb's plain negative (ない-form) to mean 'without doing X, do Y' (辞書を見ないで読む 'read without looking at the dictionary', 朝ごはんを食べないで出かける 'go out without eating breakfast'). In writing or slightly formal speech, 〜ずに (e.g., 見ずに, 食べずに) has the exact same meaning.",
        tip: "Contrast 〜ないで (method/circumstance: 'without doing X') with 〜なくて (cause/reason: 'because I couldn't/didn't do X').",
        examples: [
          {
            jp: "今日[きょう]は傘[かさ]を持[も]たないで出[で]かけてしまいました。",
            romaji: "Kyou wa kasa o motanaide dekakete shimaimashita.",
            en: "Today I went out without taking an umbrella."
          },
          {
            jp: "辞書[じしょ]を使[つか]わないで、この記事[きじ]を読[よ]むことができますか。",
            romaji: "Jisho o tsukawanaide, kono kiji o yomu koto ga dekimasu ka.",
            en: "Can you read this article without using a dictionary?"
          }
        ]
      },
      {
        id: "g20-4",
        title: "Embedded Questions (〜か / 〜かどうか)",
        pattern: "[Question Clause] + か / [Yes-No Clause] + かどうか",
        summary: "Place an indirect question inside a larger sentence like 'I don't know...' or 'Let's check...'",
        explanation:
          "To embed a question with a question word (何, どこ, いつ, だれ), put the clause in plain form and add か (何時に始まるか分かりません). For yes/no questions ('whether or not...'), use plain form + かどうか (間に合うかどうか確かめます). Always omit だ after nouns and na-adjectives before か / かどうか!",
        tip: "Treat the embedded question clause like a noun phrase—mark it with が or を depending on the outer verb (知っている, 分かる, 覚えている, 調べる).",
        examples: [
          {
            jp: "電車[でんしゃ]が何時[なんじ]に出発[しゅっぱつ]するか、アプリで調[しら]べてみます。",
            romaji: "Densha ga nanji ni shuppatsu suru ka, apuri de shirabete mimasu.",
            en: "I will check on the app what time the train departs."
          },
          {
            jp: "週末[しゅうまつ]に時間[じかん]があるかどうか、まだ分[わ]かりません。",
            romaji: "Shuumatsu ni jikan ga aru ka dou ka, mada wakarimasen.",
            en: "I do not know yet whether or not I will have time on the weekend."
          }
        ]
      },
      {
        id: "g20-5",
        title: "Easy / Hard to Do (〜やすい / 〜にくい)",
        pattern: "Verb ます-stem + やすい / にくい",
        summary: "Describe whether something is easy or difficult to use, read, eat, or break.",
        explanation:
          "Attach やすい ('easy to do' / 'tends to') or にくい ('hard to do') directly to a verb's ます-stem (使う → 使いやすい, 読む → 読みにくい, 覚える → 覚えやすい). Both endings turn the combination into a standard i-adjective (使いやすくて, 読みにくかった).",
        tip: "〜やすい can also mean 'prone to / likely to' with natural phenomena or mistakes: このグラスは割れやすい ('This glass breaks easily').",
        examples: [
          {
            jp: "このペンの文字[もじ]は大[おお]きくてとても読[よ]みやすいです。",
            romaji: "Kono pen no moji wa ookikute totemo yomiyasui desu.",
            en: "The writing from this pen is large and very easy to read."
          },
          {
            jp: "雨[あめ]が降[ふ]った後[あと]の道[みち]は、滑[すべ]りにくそうでも気[き]をつけてください。",
            romaji: "Ame ga futta ato no michi wa, suberinikusou demo ki o tsukete kudasai.",
            en: "Even if the road after rain looks hard to slip on, please be careful."
          }
        ]
      }
    ],
    vocab: [
      { id: "v20-01", jp: "参る", reading: "まいる", romaji: "mairu", en: "to go, come (humble)", pos: "u-verb" },
      { id: "v20-02", jp: "おる", reading: "おる", romaji: "oru", en: "to be (humble)", pos: "u-verb" },
      { id: "v20-03", jp: "いただく", reading: "いただく", romaji: "itadaku", en: "to eat, drink, receive (humble)", pos: "u-verb" },
      { id: "v20-04", jp: "申す", reading: "もうす", romaji: "mousu", en: "to say, be called (humble)", pos: "u-verb" },
      { id: "v20-05", jp: "いたす", reading: "いたす", romaji: "itasu", en: "to do (humble)", pos: "u-verb" },
      { id: "v20-06", jp: "拝見する", reading: "はいけんする", romaji: "haiken suru", en: "to look at, read (humble)", pos: "suru-verb" },
      { id: "v20-07", jp: "伺う", reading: "うかがう", romaji: "ukagau", en: "to ask, visit (humble)", pos: "u-verb" },
      { id: "v20-08", jp: "資料", reading: "しりょう", romaji: "shiryou", en: "documents, materials", pos: "noun" },
      { id: "v20-09", jp: "荷物", reading: "にもつ", romaji: "nimotsu", en: "luggage, parcel", pos: "noun" },
      { id: "v20-10", jp: "文字", reading: "もじ", romaji: "moji", en: "letter, character", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Which humble sentence correctly means 'My name is Sato' in a business introduction?",
        jpHint: "私[わたし]は佐藤[さとう]と＿＿＿。",
        options: ["申します", "おっしゃいます", "なさいます", "いらっしゃいます"],
        answer: "申します",
        explanation: "Use humble 申します for your own name/words; おっしゃいます is honorific for someone else."
      },
      {
        type: "mc",
        prompt: "Choose the humble pattern to offer: 'I will check the documents right away.'",
        jpHint: "すぐ資料[しりょう]を＿＿＿いたします。",
        options: ["拝見", "ご覧", "召し上がり", "おっしゃり"],
        answer: "拝見",
        explanation: "拝見 (haiken) is the humble word for looking at or reading something: 拝見いたします."
      },
      {
        type: "mc",
        prompt: "Complete the embedded question: 'I don't know whether this train stops at Shinjuku.'",
        jpHint: "この電車[でんしゃ]が新宿[しんじゅく]に止[と]まる＿＿＿知[し]りません。",
        options: ["かどうか", "ないで", "やすいか", "ながら"],
        answer: "かどうか",
        explanation: "Embed a yes/no question ('whether or not...') using plain form + かどうか."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I drank coffee without adding sugar.'",
        tiles: ["砂糖を", "入れないで", "入れなくて", "コーヒーを", "飲みました", "飲みやすいです"],
        answer: ["砂糖を", "入れないで", "コーヒーを", "飲みました"],
        explanation: "Verb ない-form + で (入れないで) describes doing the main action without doing the first."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'This smartphone is lightweight and easy to hold.'",
        tiles: ["このスマホは", "軽くて", "持ちやすいです", "持ちにくいです", "持つかどうか"],
        answer: ["このスマホは", "軽くて", "持ちやすいです"],
        explanation: "Attach やすい to the ます-stem of 持つ (持ち) to say 'easy to hold.'"
      }
    ]
  },

  {
    id: 21,
    track: 2,
    title: "Passive Voice & States",
    japaneseTitle: "受身形と状態",
    subtitle: "Passive expressions, adversity passives, prepared states, time spans, and wishes for others",
    canDo: [
      "Conjugate and use passive verbs for both direct passive and 'suffering' passive sentences",
      "Describe intentionally prepared states using 〜てある",
      "Specify events during a span with 〜あいだに and express wishes for others with 〜てほしい"
    ],
    grammar: [
      {
        id: "g21-1",
        title: "Passive Form & Direct Passive",
        pattern: "Ru-verb stem + られる / U-verb (-a) + れる",
        summary: "Focus on the person or thing affected by an action; mark the doer with に.",
        explanation:
          "To form the passive: Ru-verbs drop る and add られる (褒める → 褒められる); U-verbs change -u to -a and add れる (読む → 読まれる, 待つ → 待たれる; note -u after a vowel becomes -wa: 使う → 使われる). Irregular verbs: する → される, 来る → 来られる. Mark the agent/doer with に (or によって for books, inventions, and buildings).",
        tip: "Even though Ru-verb passive looks identical to potential (食べられる), context and particles clarify which is meant: ケーキが食べられた (passive: the cake was eaten).",
        examples: [
          {
            jp: "先生[せんせい]に発音[はつおん]を褒[ほ]められて、とてもうれしかったです。",
            romaji: "Sensei ni hatsuon o homerarete, totemo ureshikatta desu.",
            en: "I was praised by my teacher for my pronunciation, and I was very happy."
          },
          {
            jp: "この小説[しょうせつ]は世界中[せかいじゅう]のたくさんの人[ひと]に読[よ]まれています。",
            romaji: "Kono shousetsu wa sekaijuu no takusan no hito ni yomarete imasu.",
            en: "This novel is read by many people around the world."
          }
        ]
      },
      {
        id: "g21-2",
        title: "Indirect ('Suffering') Passive",
        pattern: "[Victim] は [Doer] に ([Object] を) + Verb られる",
        summary: "Express annoyance or inconvenience caused by someone else's action or weather.",
        explanation:
          "Unique to Japanese, the indirect passive works even with intransitive verbs (like 降る 'rain' or 泣く 'cry') or when someone touches your belongings! It spotlights how the speaker was negatively affected: 電車で足を踏まれた ('I had my foot stepped on in the train'), 雨に降られた ('I got caught in the rain').",
        tip: "Notice that in 足を踏まれた, the body part or belonging still keeps を while the affected person becomes the topic with は!",
        examples: [
          {
            jp: "満員電車[まんいんでんしゃ]で隣[となり]の人[ひと]に足[あし]を踏[ふ]まれました。",
            romaji: "Man'in densha de tonari no hito ni ashi o fumaremashita.",
            en: "I got my foot stepped on by the person next to me on the crowded train."
          },
          {
            jp: "駅[えき]からの帰[かえ]り道[みち]で急[きゅう]に雨[あめ]に降[ふ]られてしまいました。",
            romaji: "Eki kara no kaerimichi de kyuu ni ame ni furarete shimaimashita.",
            en: "On my way home from the station, I unexpectedly got caught in the rain."
          }
        ]
      },
      {
        id: "g21-3",
        title: "Prepared Resulting State (〜てある)",
        pattern: "[Object] が + Transitive Verb て-form + ある",
        summary: "Describe a state that someone deliberately set up ahead of time.",
        explanation:
          "Combine a transitive verb's te-form with ある to highlight the visible result of someone's intentional preparation (テーブルに花が飾ってある 'Flowers have been arranged on the table'). Because the focus shifts to the resulting state of the object, the object is typically marked with が rather than を.",
        tip: "Compare ドアが開いている ('The door is open' — just an observation) vs. ドアが開けてある ('The door has been left open on purpose' — intentional).",
        examples: [
          {
            jp: "冷蔵庫[れいぞうこ]に冷[つめ]たいお茶[ちゃ]がたくさん入[い]れてありますよ。",
            romaji: "Reizouko ni tsumetai ocha ga takusan irete arimasu yo.",
            en: "Plenty of cold tea has been put in the fridge (for us)."
          },
          {
            jp: "会議室[かいぎしつ]のホワイトボードに今日[きょう]の予定[よてい]が書[か]いてあります。",
            romaji: "Kaigishitsu no howaitoboodo ni kyou no yotei ga kaite arimasu.",
            en: "Today's schedule is written on the conference room whiteboard."
          }
        ]
      },
      {
        id: "g21-4",
        title: "Time Spans: 〜あいだに vs. 〜あいだ",
        pattern: "Clause (〜ている) / Noun の + あいだ(に)",
        summary: "Distinguish an event happening briefly within a time span from one lasting the whole span.",
        explanation:
          "Use 〜あいだに ('while / during') when a single event takes place at some point inside a period (赤ちゃんが寝ているあいだに買い物をした 'I shopped while the baby was sleeping'). Omit に (〜あいだ) when the second activity continues across the ENTIRE period (夏休みのあいだ、毎日泳いだ).",
        tip: "Quick test: single/punctual action → あいだに; continuous state/repeated habit across the whole time → あいだ (no に).",
        examples: [
          {
            jp: "私[わたし]が留守[るす]のあいだに、宅配便[たくはいびん]が届[とど]いていたようです。",
            romaji: "Watashi ga rusu no aida ni, takuhaibin ga todoite ita you desu.",
            en: "It seems a delivery arrived while I was away from home."
          },
          {
            jp: "両親[りょうしん]が日本[にほん]にいるあいだ、ずっと京都[きょうと]を案内[あんない]しました。",
            romaji: "Ryoushin ga Nihon ni iru aida, zutto Kyouto o annai shimashita.",
            en: "The entire time my parents were in Japan, I showed them around Kyoto."
          }
        ]
      },
      {
        id: "g21-5",
        title: "Wanting Someone Else to Act (〜てほしい)",
        pattern: "[Person] に + Verb て-form (or ないで) + ほしいです",
        summary: "Express what you want another person to do (or not do).",
        explanation:
          "Use [Person] に + [Verb て-form] + ほしいです to say 'I want [Person] to do X.' To ask someone NOT to do something, attach ほしい to ないで: 忘れないでほしい ('I want you not to forget'). Since 〜てほしい states a personal desire rather directly, reserve it for friends, family, or general wishes.",
        tip: "For superiors or clients, replace 〜てほしいです with polite requests like 〜ていただきたいです or 〜ていただけますか.",
        examples: [
          {
            jp: "忙[いそが]しくても、家族[かぞく]には健康[けんこう]に気[き]をつけてほしいです。",
            romaji: "Isogashikute mo, kazoku ni wa kenkou ni ki o tsukete hoshii desu.",
            en: "Even when they are busy, I want my family to take care of their health."
          },
          {
            jp: "友達[ともだち]には無理[むり]をしないでほしいと思[おも]います。",
            romaji: "Tomodachi ni wa muri o shinaide hoshii to omoimasu.",
            en: "I hope my friends will not overwork themselves."
          }
        ]
      }
    ],
    vocab: [
      { id: "v21-01", jp: "褒める", reading: "ほめる", romaji: "homeru", en: "to praise", pos: "ru-verb" },
      { id: "v21-02", jp: "叱る", reading: "しかる", romaji: "shikaru", en: "to scold", pos: "u-verb" },
      { id: "v21-03", jp: "踏む", reading: "ふむ", romaji: "fumu", en: "to step on", pos: "u-verb" },
      { id: "v21-04", jp: "盗む", reading: "ぬすむ", romaji: "nusumu", en: "to steal", pos: "u-verb" },
      { id: "v21-05", jp: "飾る", reading: "かざる", romaji: "kazaru", en: "to decorate, display", pos: "u-verb" },
      { id: "v21-06", jp: "貼る", reading: "はる", romaji: "haru", en: "to stick, post", pos: "u-verb" },
      { id: "v21-07", jp: "会議", reading: "かいぎ", romaji: "kaigi", en: "meeting, conference", pos: "noun" },
      { id: "v21-08", jp: "留守", reading: "るす", romaji: "rusu", en: "absence from home", pos: "noun" },
      { id: "v21-09", jp: "壁", reading: "かべ", romaji: "kabe", en: "wall", pos: "noun" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Select the passive form of 盗む (nusumu, 'to steal'): 'My bicycle was stolen.'",
        jpHint: "自転車[じてんしゃ]を＿＿＿ました。",
        options: ["盗まれ", "盗みられ", "盗められ", "盗まされ"],
        answer: "盗まれ",
        explanation: "盗む is a U-verb; change -u to -a + れる → 盗まれる (polite past: 盗まれました)."
      },
      {
        type: "mc",
        prompt: "Which ending expresses an intentionally prepared state: 'A poster has been put up on the wall'?",
        jpHint: "壁[かべ]にポスターが貼[は]って＿＿＿。",
        options: ["あります", "います", "おきます", "ほしいです"],
        answer: "あります",
        explanation: "Transitive verb te-form (貼って) + あります describes a state deliberately arranged by someone."
      },
      {
        type: "mc",
        prompt: "Choose the correct phrase: 'Someone called while I was taking a shower.'",
        jpHint: "シャワーを浴[あ]びている＿＿＿、電話[でんわ]がかかってきました。",
        options: ["あいだに", "あいだ", "ながら", "ば"],
        answer: "あいだに",
        explanation: "Use あいだに when a brief event (a phone call) occurs during an ongoing activity."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I got scolded by my older brother.'",
        tiles: ["兄に", "兄を", "叱られました", "叱りました", "褒めました"],
        answer: ["兄に", "叱られました"],
        explanation: "In passive sentences, the person who performs the action is marked with に."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I want everyone to come to the party.'",
        tiles: ["みんなに", "パーティーへ", "来て", "ほしいです", "ほしがっています", "あります"],
        answer: ["みんなに", "パーティーへ", "来て", "ほしいです"],
        explanation: "Use [Person] に + te-form + ほしいです to express wanting someone else to do something."
      }
    ]
  },

  {
    id: 22,
    track: 2,
    title: "Causative Form & Contrast",
    japaneseTitle: "使役形と逆接",
    subtitle: "Making or letting others act, hypothetical conditions, unexpected contrast, and comparisons",
    canDo: [
      "Form the causative to express either making or letting someone do something",
      "Ask for permission politely with 〜させてください and state conditions with 〜ば",
      "Highlight unexpected outcomes with 〜のに and make comparisons with 〜のような / 〜のように"
    ],
    grammar: [
      {
        id: "g22-1",
        title: "Causative Form (Make / Let Someone Do)",
        pattern: "Ru-verb stem + させる / U-verb (-a) + せる",
        summary: "Express either forcing/assigning someone to act OR giving someone permission to act.",
        explanation:
          "To build the causative: Ru-verbs drop る and add させる (食べる → 食べさせる); U-verbs change -u to -a and add せる (行く → 行かせる, 待つ → 待たせる, 買う → 買わせる). Irregular: する → させる, 来る → 来させる (こさせる). Depending on context, it means either 'make someone do' or 'let someone do.' Mark the causee with に for transitive verbs (so を remains free for the direct object!).",
        tip: "With intransitive verbs (like 行く or 笑う), you can mark the causee with either を (for 'making') or に (often softer, 'letting'). With transitive verbs, always use に for the person.",
        examples: [
          {
            jp: "先生[せんせい]は学生[がくせい]に毎週[まいしゅう]漢字[かんじ]の作文[さくぶん]を書[か]かせます。",
            romaji: "Sensei wa gakusei ni maishuu kanji no sakubun o kakasemasu.",
            en: "The teacher has the students write a kanji essay every week."
          },
          {
            jp: "母[はは]は私[わたし]に好[す]きな大学[だいがく]を自由[じゆう]に選[えら]ばせてくれました。",
            romaji: "Haha wa watashi ni suki na daigaku o jiyuu ni erabasete kuremashita.",
            en: "My mother kindly let me freely choose whichever university I liked."
          }
        ]
      },
      {
        id: "g22-2",
        title: "Asking Permission Politely (〜させてください)",
        pattern: "Causative て-form + ください / いただけませんか",
        summary: "Politely ask someone to allow you to do something ('Please let me...').",
        explanation:
          "Combine a causative verb's te-form with ください ('Please let me do X') or, for extra politeness in workplaces and interviews, 〜させていただけませんか ('Could you allow me to...?'). It is one of the most natural ways to volunteer or request permission.",
        tip: "When speaking humbly to a customer or manager, 〜させていただけますか / 〜させていただきます ('Allow me to...') sounds courteous and professional.",
        examples: [
          {
            jp: "すみませんが、明日[あした]の会議[かいぎ]に参加[さんか]させてください。",
            romaji: "Sumimasen ga, ashita no kaigi ni sanka sasete kudasai.",
            en: "Excuse me, please let me participate in tomorrow's meeting."
          },
          {
            jp: "少[すこ]し考[かんが]えさせていただいてから、お返事[へんじ]してもいいですか。",
            romaji: "Sukoshi kangaesasete itadaite kara, ohenji shite mo ii desu ka.",
            en: "May I reply after taking a little time to think it over?"
          }
        ]
      },
      {
        id: "g22-3",
        title: "Hypothetical Conditional (〜ば)",
        pattern: "Verb (-e) + ば / i-Adj (-い → ければ)",
        summary: "State 'if condition A holds, result B follows,' especially for general truths or advice.",
        explanation:
          "Change any U-verb or Ru-verb's final -u sound to -e and add ば (読む → 読めば, 食べる → 食べれば, する → すれば, 来る → 来れば). I-adjectives drop い and add ければ (安ければ, 良ければ); negative forms become 〜なければ. Unlike 〜たら, 〜ば highlights the condition itself ('if only A is met').",
        tip: "If the verb before 〜ば is an action verb, avoid putting a direct command or personal wish in the second half unless the verb describes a state (お金があれば買いたいです).",
        examples: [
          {
            jp: "毎日[まいにち]声[こえ]に出[だ]して読[よ]めば、発音[はつおん]がもっと自然[しぜん]になります。",
            romaji: "Mainichi koe ni dashite yomeba, hatsuon ga motto shizen ni narimasu.",
            en: "If you read aloud every day, your pronunciation will become more natural."
          },
          {
            jp: "駅[えき]から近[ちか]ければ、少々[しょうしょう]狭[せま]くてもこの部屋[へや]を借[か]ります。",
            romaji: "Eki kara chikakereba, shoushou semakute mo kono heya o karimasu.",
            en: "As long as it is close to the station, I will rent this room even if it is a bit small."
          }
        ]
      },
      {
        id: "g22-4",
        title: "Unexpected Contrast ('Despite / Even Though')",
        pattern: "Plain Clause (な for Noun / Na-adj) + のに",
        summary: "Express surprise, disappointment, or frustration when reality contradicts expectations.",
        explanation:
          "Connect a plain-form clause to のに to say 'even though A, B happened.' Remember to insert な between nouns or na-adjective stems and のに (日曜日なのに 'even though it is Sunday', 静かなのに 'even though it is quiet'). 〜のに carries a strong emotional tone of surprise or complaint.",
        tip: "Because 〜のに expresses frustration or surprise, never follow it with commands, requests, or invitations (use 〜ても or 〜けれど instead).",
        examples: [
          {
            jp: "一生懸命[いっしょうけんめい]練習[れんしゅう]したのに、試合[しあい]に負[ま]けてしまいました。",
            romaji: "Isshoukenmei renshuu shita noni, shiai ni makete shimaimashita.",
            en: "Even though we practiced as hard as we could, we ended up losing the match."
          },
          {
            jp: "今日[きょう]は春[はる]なのに、冬[ふゆ]のようにとても寒[さむ]いです。",
            romaji: "Kyou wa haru na noni, fuyu no you ni totemo samui desu.",
            en: "Even though it is spring today, it is very cold like winter."
          }
        ]
      },
      {
        id: "g22-5",
        title: "Comparisons & Examples ('Like / Such As')",
        pattern: "Noun + のような + Noun / Noun + のように + Verb/Adj",
        summary: "Compare qualities to a well-known reference or cite concrete examples.",
        explanation:
          "Use Noun + のような before another noun ('a [Noun] like X'), and Noun + のように before a verb or adjective ('act/appear like X'). This structure works both for vivid metaphors ('sing like a professional singer') and for introducing examples ('fruits like apples and oranges').",
        tip: "Pay attention to what follows: modifying a NOUN takes のような (夢のような時間), while modifying a VERB or ADJECTIVE takes のように (夢のように楽しい).",
        examples: [
          {
            jp: "妹[いもうと]はプロの歌手[かしゅ]のように上手[じょうず]に歌[うた]えます。",
            romaji: "Imouto wa puro no kashu no you ni jouzu ni utaemasu.",
            en: "My younger sister can sing skillfully like a professional singer."
          },
          {
            jp: "沖縄[おきなわ]のような暖[あたた]かい海[うみ]の近[ちか]くに住[す]んでみたいです。",
            romaji: "Okinawa no you na atatakai umi no chikaku ni sunde mitai desu.",
            en: "I want to try living near a warm ocean like Okinawa."
          }
        ]
      }
    ],
    vocab: [
      { id: "v22-01", jp: "自由", reading: "じゆう", romaji: "jiyuu", en: "freedom, free", pos: "na-adj" },
      { id: "v22-02", jp: "選ぶ", reading: "えらぶ", romaji: "erabu", en: "to choose, select", pos: "u-verb" },
      { id: "v22-03", jp: "約束", reading: "やくそく", romaji: "yakusoku", en: "promise, appointment", pos: "noun" },
      { id: "v22-04", jp: "参加する", reading: "さんかする", romaji: "sanka suru", en: "to participate", pos: "suru-verb" },
      { id: "v22-05", jp: "続ける", reading: "つづける", romaji: "tsuzukeru", en: "to continue", pos: "ru-verb" },
      { id: "v22-06", jp: "失敗", reading: "しっぱい", romaji: "shippai", en: "failure, mistake", pos: "noun" },
      { id: "v22-07", jp: "一生懸命", reading: "いっしょうけんめい", romaji: "isshoukenmei", en: "with all one's effort", pos: "adverb" },
      { id: "v22-08", jp: "歌手", reading: "かしゅ", romaji: "kashu", en: "singer", pos: "noun" },
      { id: "v22-09", jp: "咲く", reading: "さく", romaji: "saku", en: "to bloom", pos: "u-verb" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Select the causative form of 待つ (matsu, 'to wait'): 'Sorry for keeping you waiting.'",
        jpHint: "お＿＿＿してすみません。",
        options: ["待たせ", "待たれ", "待てば", "待たされ"],
        answer: "待たせ",
        explanation: "待つ is a U-verb whose -a stem is 待た + せる → 待たせる (polite humble phrase: お待たせしてすみません)."
      },
      {
        type: "mc",
        prompt: "Which particle links a noun before のに: 'Even though it is a holiday, I must work'?",
        jpHint: "休[やす]み＿＿＿、仕事[しごと]をしなければなりません。",
        options: ["なのに", "だのに", "ののに", "ように"],
        answer: "なのに",
        explanation: "Both nouns and na-adjectives insert な between the word and のに: 休みなのに."
      },
      {
        type: "mc",
        prompt: "Choose the correct form of のよう before the verb 咲く ('to bloom').",
        jpHint: "雪[ゆき]＿＿＿白[しろ]く咲[さ]く花[はな]です。",
        options: ["のように", "のような", "のようで", "のようだ"],
        answer: "のように",
        explanation: "Because 白く咲く is an adverbial/verb phrase rather than a noun, use のように."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'Please let me explain one more time.'",
        tiles: ["もう一度", "説明させて", "説明されて", "ください", "みました", "ほしいです"],
        answer: ["もう一度", "説明させて", "ください"],
        explanation: "Causative te-form (説明させて) + ください politely asks for permission to do something."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'If it is inexpensive, I will buy two.'",
        tiles: ["値段が", "安ければ", "安いのに", "二つ", "買います", "買わせます"],
        answer: ["値段が", "安ければ", "二つ", "買います"],
        explanation: "I-adjective stem + ければ forms the 〜ば conditional: 安ければ."
      }
    ]
  },

  {
    id: 23,
    track: 2,
    title: "Causative-Passive & Decisions",
    japaneseTitle: "使役受身と習慣",
    subtitle: "Expressing forced actions, concessions, personal decisions, deadlines, and methods",
    canDo: [
      "Express having been made to do something reluctantly using 〜させられる",
      "State concessions with 〜ても and personal decisions/habits with 〜ことにする / 〜ことにしている",
      "Distinguish 〜まで vs. 〜までに and build 'way of doing' nouns with 〜かた"
    ],
    grammar: [
      {
        id: "g23-1",
        title: "Causative-Passive ('Made to Do...')",
        pattern: "Ru-verb stem + させられる / U-verb (-a) + せられる (or される)",
        summary: "Describe being forced or pressured by someone to do something against your will.",
        explanation:
          "Combine the causative and passive forms to say 'was made to do X': Ru-verbs take させられる (食べる → 食べさせられる); irregular verbs become させられる (する) and 来させられる (来る). For most U-verbs, the full form (-a + せられる) often shortens in speech to -a + される (待つ → 待たせられる → 待たされる, 飲む → 飲まされる). However, U-verbs ending in す keep the full form (話す → 話させられる).",
        tip: "Mark the person who made you do the action with に (上司に残業させられた 'My boss made me work overtime').",
        examples: [
          {
            jp: "子供[こども]の頃[ころ]、嫌[きら]いな野菜[やさい]を毎日[まいにち]食[た]べさせられました。",
            romaji: "Kodomo no koro, kirai na yasai o mainichi tabesaseraremashita.",
            en: "When I was a child, I was made to eat vegetables I disliked every day."
          },
          {
            jp: "部長[ぶちょう]に頼[たの]まれて、金曜日[きんようび]まで残業[ざんぎょう]させられました。",
            romaji: "Buchou ni tanomarete, kinyoubi made zangyou saseraremashita.",
            en: "Asked by the department manager, I was made to work overtime until Friday."
          }
        ]
      },
      {
        id: "g23-2",
        title: "Concession ('Even If / Even Though')",
        pattern: "Verb / Adj て-form + も / Noun + でも",
        summary: "Show that an outcome stays the same regardless of a condition or obstacle.",
        explanation:
          "Attach も to any verb te-form (走っても), i-adjective (高くても), or negative (分からなくても). With nouns and na-adjectives, use でも (雨でも 'even if it rains', 便利でも 'even if it is convenient'). Placing words like いくら ('no matter how much') or どんなに ('no matter how') earlier strengthens the concession.",
        tip: "Unlike 〜のに (which always complains about an actual past/present reality), 〜ても works freely for hypothetical futures as well as advice and requests.",
        examples: [
          {
            jp: "いくら練習[れんしゅう]しても、なかなかピアノが上手[じょうず]になりません。",
            romaji: "Ikura renshuu shite mo, nakanaka piano ga jouzu ni narimasen.",
            en: "No matter how much I practice, I do not easily get good at the piano."
          },
          {
            jp: "明日[あした]が雨[あめ]でも、サッカーの試合[しあい]は行[おこな]われます。",
            romaji: "Ashita ga ame de mo, sakkaa no shiai wa okonawaremasu.",
            en: "Even if it rains tomorrow, the soccer match will be held."
          }
        ]
      },
      {
        id: "g23-3",
        title: "Decisions & Personal Habits",
        pattern: "Verb Plain (or ない) + ことにする / ことにしている",
        summary: "State a personal decision or a daily rule/habit you follow.",
        explanation:
          "Follow a plain non-past verb (or negative ない-form) with ことにする to express a conscious personal decision ('I have decided to do / not to do X'). When you change it to ことにしている, it describes an ongoing personal rule or habit ('I make it a point to...').",
        tip: "Contrast ことにする (YOU decide) with ことになる (a decision made externally by a school, company, or circumstance, such as being transferred).",
        examples: [
          {
            jp: "健康[けんこう]のために、今日[きょう]から毎日[まいにち]三十分[さんじゅっぷん]歩[ある]くことにしました。",
            romaji: "Kenkou no tame ni, kyou kara mainichi sanjuppun aruku koto ni shimashita.",
            en: "For my health, I have decided to walk for thirty minutes every day starting today."
          },
          {
            jp: "夜[よる]十時[じゅうじ]以降[いこう]は、スマートフォンを見[み]ないことにしています。",
            romaji: "Yoru juuji ikou wa, sumaatofon o minai koto ni shite imasu.",
            en: "I make it a rule not to look at my smartphone after ten o'clock at night."
          }
        ]
      },
      {
        id: "g23-4",
        title: "'Until' (まで) vs. 'By' (までに)",
        pattern: "Time / Clause + まで vs. Time + までに",
        summary: "Distinguish an ongoing activity lasting up to a time from a one-time deadline.",
        explanation:
          "Use まで ('until') when an action or state continues uninterrupted up until a certain point (五時まで働く 'work until 5:00'). Use までに ('by') when a one-time task must be completed before a deadline (金曜日までに提出する 'submit by Friday'). This distinction is essential for schedules and assignments.",
        tip: "Remember: までに always includes に because it pinpoints a deadline moment by which the completion must occur!",
        examples: [
          {
            jp: "この図書館[としょかん]は夜[よる]の九時[くじ]まで開[あ]いています。",
            romaji: "Kono toshokan wa yoru no kuji made aite imasu.",
            en: "This library stays open until nine o'clock at night."
          },
          {
            jp: "レポートは来週[らいしゅう]の水曜日[すいようび]までに提出[ていしゅつ]してください。",
            romaji: "Repooto wa raishuu no suiyoubi made ni teishutsu shite kudasai.",
            en: "Please submit the report by Wednesday of next week."
          }
        ]
      },
      {
        id: "g23-5",
        title: "'Way of Doing...' (〜かた)",
        pattern: "Verb ます-stem + 方[かた]",
        summary: "Turn any action verb into a noun meaning 'how to do X' or 'manner of doing X.'",
        explanation:
          "Attach 方 (かた) directly to a verb's ます-stem to form a noun meaning 'the way of doing X' (読む → 読み方 'how to read', 作る → 作り方 'how to make', 使う → 使い方 'how to use'). When the original verb took an object with を, change that を to の before the 〜かた noun (漢字の書き方 'how to write kanji').",
        tip: "Because 〜かた forms a noun, you can mark it with particles like を, が, or に: 電車の乗り方を教えてください ('Please teach me how to ride the train').",
        examples: [
          {
            jp: "この洗濯機[せんたくき]の使[つか]い方[かた]がまだよく分[わ]かりません。",
            romaji: "Kono sentakuki no tsukaikata ga mada yoku wakarimasen.",
            en: "I still do not really understand how to use this washing machine."
          },
          {
            jp: "先輩[せんぱい]は丁寧[ていねい]な話[はな]し方[かた]を教[おし]えてくれました。",
            romaji: "Senpai wa teinei na hanashikata o oshiete kuremashita.",
            en: "My senior colleague taught me a polite way of speaking."
          }
        ]
      }
    ],
    vocab: [
      { id: "v23-01", jp: "残業", reading: "ざんぎょう", romaji: "zangyou", en: "overtime work", pos: "noun" },
      { id: "v23-02", jp: "習慣", reading: "しゅうかん", romaji: "shuukan", en: "habit, custom", pos: "noun" },
      { id: "v23-03", jp: "締切", reading: "しめきり", romaji: "shimekiri", en: "deadline", pos: "noun" },
      { id: "v23-04", jp: "提出する", reading: "ていしゅつする", romaji: "teishutsu suru", en: "to submit, hand in", pos: "suru-verb" },
      { id: "v23-05", jp: "運動する", reading: "うんどうする", romaji: "undou suru", en: "to exercise", pos: "suru-verb" },
      { id: "v23-06", jp: "健康", reading: "けんこう", romaji: "kenkou", en: "health", pos: "noun" },
      { id: "v23-07", jp: "野菜", reading: "やさい", romaji: "yasai", en: "vegetable", pos: "noun" },
      { id: "v23-08", jp: "嫌い", reading: "きらい", romaji: "kirai", en: "disliked, hated", pos: "na-adj" },
      { id: "v23-09", jp: "規則", reading: "きそく", romaji: "kisoku", en: "rule, regulation", pos: "noun" },
      { id: "v23-10", jp: "慣れる", reading: "なれる", romaji: "nareru", en: "to get used to", pos: "ru-verb" }
    ],
    quiz: [
      {
        type: "mc",
        prompt: "Choose the causative-passive form of 待つ (matsu): 'I was made to wait for an hour.'",
        jpHint: "一時間[いちじかん]も＿＿＿ました。",
        options: ["待たされ", "待たせ", "待たれ", "待てさせられ"],
        answer: "待たされ",
        explanation: "U-verb causative-passive shortens 待たせられる to 待たされる (polite past: 待たされました)."
      },
      {
        type: "mc",
        prompt: "Select the correct deadline particle: 'Please return the book by Monday.'",
        jpHint: "月曜日[げつようび]＿＿＿本[ほん]を返[かえ]してください。",
        options: ["までに", "まで", "ても", "かた"],
        answer: "までに",
        explanation: "A one-time completion deadline ('by Monday') requires までに rather than まで."
      },
      {
        type: "mc",
        prompt: "Which phrase means 'how to make Japanese curry'?",
        jpHint: "カレーの＿＿＿を調[しら]べました。",
        options: ["作り方", "作る方", "作れ方", "作って方"],
        answer: "作り方",
        explanation: "Attach 方 to the verb's ます-stem (作り) to form 作り方 ('way of making')."
      },
      {
        type: "build",
        prompt: "Build the sentence: 'Even if it is difficult, I will try my best.'",
        tiles: ["難しくても", "難しいのに", "最後まで", "頑張ります", "頑張らせます", "しました"],
        answer: ["難しくても", "最後まで", "頑張ります"],
        explanation: "Use i-adj te-form + も (難しくても) for 'even if it is difficult.'"
      },
      {
        type: "build",
        prompt: "Build the sentence: 'I make it a rule to eat breakfast every morning.'",
        tiles: ["毎朝", "朝ごはんを", "食べる", "食べた", "ことにしています", "ことになりました"],
        answer: ["毎朝", "朝ごはんを", "食べる", "ことにしています"],
        explanation: "Plain non-past (食べる) + ことにしています expresses an ongoing personal habit or rule."
      }
    ]
  }
];
