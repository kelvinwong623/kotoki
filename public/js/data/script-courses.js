/**
 * KotoPad — Structured Script Courses
 * 100% original Hiragana, Katakana, and Kanji mastery courses across 20 sub-lessons.
 */

export const SCRIPT_COURSES = [
  {
    id: "script-hiragana",
    scriptKey: "hiragana",
    title: "Hiragana Mastery",
    japaneseTitle: "ひらがな",
    badge: "7 Sub-Lessons · Core Script",
    description:
      "Build a rock-solid reading and writing foundation across all 46 basic hiragana, 25 voiced sounds, and natural syllable combinations, pauses, and long vowels.",
    subLessons: [
      {
        id: "hira-1",
        order: 1,
        title: "Vowels & K-Row",
        japaneseTitle: "あ行・か行",
        summary:
          "Start with the five pure Japanese vowels (a, i, u, e, o) and pair them with the crisp K-row (ka, ki, ku, ke, ko).",
        tips: [
          "Japanese has only five pure vowels—every vowel stays steady from start to finish without gliding like English.",
          "Notice how き (4 strokes) has two crossbars while さ (later in S-row) has only one—keep the bottom cradle open or hooked gently.",
          "Trace each stroke from left to right and top to bottom so your handwriting flows naturally into the next character."
        ],
        items: [
          {
            char: "あ",
            reading: "あ",
            romaji: "a",
            meaning: "Vowel \"a\" · An apple hanging from a branch with a curly peel underneath.",
            strokes: 3,
            strokeTip: "Start with the short top crossbar, then pull the vertical stem down with a slight curve, and finish with the sweeping loop.",
            example: { jp: "あさ", reading: "asa", en: "morning" }
          },
          {
            char: "い",
            reading: "い",
            romaji: "i",
            meaning: "Vowel \"i\" · Two eels swimming side by side—one flicks its tail upward.",
            strokes: 2,
            strokeTip: "Draw the left curved stroke downward with a crisp upward hook, then add a shorter matching stroke on the right.",
            example: { jp: "いぬ", reading: "inu", en: "dog" }
          },
          {
            char: "う",
            reading: "う",
            romaji: "u",
            meaning: "Vowel \"u\" · A sideways letter U topped with a tiny hat.",
            strokes: 2,
            strokeTip: "Place the slanted top dash first, then sweep up and curve smoothly downward to the left.",
            example: { jp: "うみ", reading: "umi", en: "ocean" }
          },
          {
            char: "え",
            reading: "え",
            romaji: "e",
            meaning: "Vowel \"e\" · An energetic dancer leaning forward with one leg kicked back.",
            strokes: 2,
            strokeTip: "Drop the short top dash first, then draw the zigzagging sweep in a single continuous motion.",
            example: { jp: "えき", reading: "eki", en: "train station" }
          },
          {
            char: "お",
            reading: "お",
            romaji: "o",
            meaning: "Vowel \"o\" · A golfer swinging a club—with a little ball floating near the tee.",
            strokes: 3,
            strokeTip: "Crossbar first, then drop down, loop left, and sweep up-right; finish with the floating dot at the upper right.",
            example: { jp: "おちゃ", reading: "ocha", en: "green tea" }
          },
          {
            char: "か",
            reading: "か",
            romaji: "ka",
            meaning: "K-row \"ka\" · A sharp blade cutting through a stick, sending a chip flying off.",
            strokes: 3,
            strokeTip: "Curve the bent horizontal-vertical hook first, slice straight down through it diagonally, and end with the short right tick.",
            example: { jp: "かさ", reading: "kasa", en: "umbrella" }
          },
          {
            char: "き",
            reading: "き",
            romaji: "ki",
            meaning: "K-row \"ki\" · An old-fashioned skeleton key with two teeth on the shaft.",
            strokes: 4,
            strokeTip: "Draw two slightly tilted horizontal bars, cross them with a slanted stem, and curve the bottom cradle cleanly.",
            example: { jp: "きって", reading: "kitte", en: "postage stamp" }
          },
          {
            char: "く",
            reading: "く",
            romaji: "ku",
            meaning: "K-row \"ku\" · A cuckoo bird opening its beak wide to sing.",
            strokes: 1,
            strokeTip: "One clean stroke: angle down-left to a crisp corner, then glide down-right.",
            example: { jp: "くつ", reading: "kutsu", en: "shoes" }
          },
          {
            char: "け",
            reading: "け",
            romaji: "ke",
            meaning: "K-row \"ke\" · A wooden keg seen from the side with a curved stave on the right.",
            strokes: 3,
            strokeTip: "Vertical left stroke ending in a gentle flick, short crossbar on the right, then vertical stroke curving left.",
            example: { jp: "けさ", reading: "kesa", en: "this morning" }
          },
          {
            char: "こ",
            reading: "こ",
            romaji: "ko",
            meaning: "K-row \"ko\" · Two cozy koi fish stacked horizontally, facing each other.",
            strokes: 2,
            strokeTip: "Draw a gentle top arc ending in a small inward tick, then mirror it with a wider bottom arc.",
            example: { jp: "こども", reading: "kodomo", en: "child" }
          }
        ],
        quiz: [
          {
            prompt: "Which romaji sound matches this vowel?",
            display: "え",
            options: ["a", "i", "e", "o"],
            answer: "e",
            explanation: "え is pronounced \"e\" (like the \"e\" in \"met\"), as in えき (eki, train station)."
          },
          {
            prompt: "Choose the hiragana character for the sound \"ki\".",
            display: "ki",
            options: ["か", "き", "け", "こ"],
            answer: "き",
            explanation: "き (ki) has two crossbars like a skeleton key, whereas け is \"ke\" and こ is \"ko\"."
          },
          {
            prompt: "How many strokes are used to write the character く?",
            display: "く",
            options: ["1 stroke", "2 strokes", "3 strokes", "4 strokes"],
            answer: "1 stroke",
            explanation: "く (ku) is drawn in a single unbroken stroke angled sharply like a bird’s open beak."
          },
          {
            prompt: "Read this two-character word aloud.",
            display: "あさ",
            options: ["aka", "asa", "ika", "kasa"],
            answer: "asa",
            explanation: "あ (a) + さ (sa) reads \"asa\", which means morning."
          },
          {
            prompt: "Which hiragana has a small floating dot at the upper right?",
            display: "o",
            options: ["あ", "お", "か", "け"],
            answer: "お",
            explanation: "お (o) finishes with a floating dot at the upper right, distinguishing it clearly from あ (a)."
          }
        ]
      },
      {
        id: "hira-2",
        order: 2,
        title: "S-Row & T-Row",
        japaneseTitle: "さ行・た行",
        summary:
          "Learn the S-row (sa, shi, su, se, so) and T-row (ta, chi, tsu, te, to), including key sound shifts like shi, chi, and tsu.",
        tips: [
          "Watch the three consonant shifts in these rows: s + i becomes \"shi\" (し), t + i becomes \"chi\" (ち), and t + u becomes \"tsu\" (つ).",
          "Keep し, そ, つ, and て to a single continuous stroke each—smooth rhythm beats slow hesitation.",
          "Compare さ (1 crossbar, \"sa\") and き (2 crossbars, \"ki\") side by side so you never confuse them."
        ],
        items: [
          {
            char: "さ",
            reading: "さ",
            romaji: "sa",
            meaning: "S-row \"sa\" · A smiling face winking—just like き but missing one crossbar.",
            strokes: 3,
            strokeTip: "Draw the crossbar, slice diagonally through it, then trace the rounded bottom smile from left to right.",
            example: { jp: "さかな", reading: "sakana", en: "fish" }
          },
          {
            char: "し",
            reading: "し",
            romaji: "shi",
            meaning: "S-row \"shi\" · A curved fishing hook waiting to catch a shinobi fish.",
            strokes: 1,
            strokeTip: "One fluid stroke straight down before curving gracefully upward to the right.",
            example: { jp: "しろ", reading: "shiro", en: "white" }
          },
          {
            char: "す",
            reading: "す",
            romaji: "su",
            meaning: "S-row \"su\" · A spiral curly straw hanging down from a cup rim.",
            strokes: 2,
            strokeTip: "Crossbar left-to-right first, then drop down through the center, loop left, and trail downward.",
            example: { jp: "すし", reading: "sushi", en: "sushi" }
          },
          {
            char: "せ",
            reading: "せ",
            romaji: "se",
            meaning: "S-row \"se\" · A friendly face saying \"hey!\" with teeth clenched in the middle.",
            strokes: 3,
            strokeTip: "Long crossbar first, short hooked vertical on the right, then taller left vertical turning sharply right.",
            example: { jp: "せかい", reading: "sekai", en: "world" }
          },
          {
            char: "そ",
            reading: "そ",
            romaji: "so",
            meaning: "S-row \"so\" · A sewing needle stitching a zig-zag down into a curved hem.",
            strokes: 1,
            strokeTip: "Keep the pen down for one continuous Z-zig at the top flowing directly into a rounded C-curve below.",
            example: { jp: "そら", reading: "sora", en: "sky" }
          },
          {
            char: "た",
            reading: "た",
            romaji: "ta",
            meaning: "T-row \"ta\" · Literally spells \"t\" and \"a\" side by side—ta-da!",
            strokes: 4,
            strokeTip: "Draw the \"t\" cross (horizontal then slanted vertical), then finish with two small stacked curves like a lowercase \"こ\".",
            example: { jp: "たまご", reading: "tamago", en: "egg" }
          },
          {
            char: "ち",
            reading: "ち",
            romaji: "chi",
            meaning: "T-row \"chi\" · Looks just like the number 5—think of five cheering players.",
            strokes: 2,
            strokeTip: "Short horizontal bar first, then drop down-left and sweep out into a rounded right belly.",
            example: { jp: "ちず", reading: "chizu", en: "map" }
          },
          {
            char: "つ",
            reading: "つ",
            romaji: "tsu",
            meaning: "T-row \"tsu\" · A rolling tsunami wave cresting forward and curling under.",
            strokes: 1,
            strokeTip: "One smooth sweep moving rightward, arching up slightly before curving back underneath.",
            example: { jp: "つくえ", reading: "tsukue", en: "desk" }
          },
          {
            char: "て",
            reading: "て",
            romaji: "te",
            meaning: "T-row \"te\" · A broken T leaning forward, forming a cozy hammock.",
            strokes: 1,
            strokeTip: "Start at top-left, slide rightward, then bend down into a large open C-curve.",
            example: { jp: "てがみ", reading: "tegami", en: "letter" }
          },
          {
            char: "と",
            reading: "と",
            romaji: "to",
            meaning: "T-row \"to\" · A tiny thorn stuck right into the arch of a big toe.",
            strokes: 2,
            strokeTip: "Slant a short stroke down-right first, then cradle underneath it with a smooth C-like curve.",
            example: { jp: "とけい", reading: "tokei", en: "clock / watch" }
          }
        ],
        quiz: [
          {
            prompt: "What is the romaji reading of this character?",
            display: "ち",
            options: ["ti", "chi", "tsu", "shi"],
            answer: "chi",
            explanation: "In the T-row, the i-column shifts from \"ti\" to \"chi\" (ち), just as the u-column shifts to \"tsu\" (つ)."
          },
          {
            prompt: "Pick the character that represents \"tsu\".",
            display: "tsu",
            options: ["し", "そ", "つ", "て"],
            answer: "つ",
            explanation: "つ (tsu) sweeps horizontally and curls under like a rolling wave; し faces upright like a hook."
          },
          {
            prompt: "Which two-character word means \"sushi\"?",
            display: "sushi",
            options: ["すし", "そし", "さし", "つし"],
            answer: "すし",
            explanation: "す (su) + し (shi) spells すし (sushi)."
          },
          {
            prompt: "Read this everyday word built from S-row and K-row kana.",
            display: "せかい",
            options: ["sakai", "sekai", "sokai", "tekai"],
            answer: "sekai",
            explanation: "せ (se) + か (ka) + い (i) reads せかい (sekai), meaning \"world\"."
          },
          {
            prompt: "How do you distinguish さ (sa) from き (ki)?",
            display: "さ vs き",
            options: [
              "さ has one crossbar, while き has two",
              "さ has two crossbars, while き has one",
              "さ is written in one stroke",
              "さ curves upward like し"
            ],
            answer: "さ has one crossbar, while き has two",
            explanation: "さ (sa, 3 strokes) uses a single horizontal crossbar, whereas き (ki, 4 strokes) stacks two parallel crossbars."
          }
        ]
      },
      {
        id: "hira-3",
        order: 3,
        title: "N-Row & H-Row",
        japaneseTitle: "な行・は行",
        summary:
          "Master the N-row (na, ni, nu, ne, no) and H-row (ha, hi, fu, he, ho), and learn how は doubles as the topic particle \"wa\".",
        tips: [
          "In the H-row, the u-column softens to a gentle bilabial \"fu\" (ふ)—blow softly as if cooling hot tea without biting your lip.",
          "Tell は (ha) and ほ (ho) apart by their right side: は has one top crossbar, while ほ has two crossbars and never pokes above the top bar.",
          "When は acts as the topic marker particle in a sentence (e.g., わたしは), it is pronounced \"wa\" while still written は."
        ],
        items: [
          {
            char: "な",
            reading: "な",
            romaji: "na",
            meaning: "N-row \"na\" · A knotted ribbon tied neatly with a bow and a floating knot.",
            strokes: 4,
            strokeTip: "Crossbar and diagonal stem on the left, small dot on the upper right, then drop straight and loop below.",
            example: { jp: "なつ", reading: "natsu", en: "summer" }
          },
          {
            char: "に",
            reading: "に",
            romaji: "ni",
            meaning: "N-row \"ni\" · A knee joint with two small cushions tucked beside the shinbone.",
            strokes: 3,
            strokeTip: "Vertical left stroke with an upward flick, followed by two balanced horizontal curves on the right.",
            example: { jp: "にほん", reading: "nihon", en: "Japan" }
          },
          {
            char: "ぬ",
            reading: "ぬ",
            romaji: "nu",
            meaning: "N-row \"nu\" · Tangled ramen noodles looping around chopsticks.",
            strokes: 2,
            strokeTip: "Draw a gentle downward curve first, then weave across it with a grand sweeping arch and small tail loop.",
            example: { jp: "ぬの", reading: "nuno", en: "cloth" }
          },
          {
            char: "ね",
            reading: "ね",
            romaji: "ne",
            meaning: "N-row \"ne\" · A sleeping cat (neko) curled up tight against a fence post.",
            strokes: 2,
            strokeTip: "Straight left vertical post first; then cross over, zig-zag back, arch high, and tuck into a low loop.",
            example: { jp: "ねこ", reading: "neko", en: "cat" }
          },
          {
            char: "の",
            reading: "の",
            romaji: "no",
            meaning: "N-row \"no\" · A classic \"No Entry\" sign—without the diagonal slash through the center.",
            strokes: 1,
            strokeTip: "Begin near the top center, dip down-left, swing up over the top, and curve smoothly around clockwise.",
            example: { jp: "のみもの", reading: "nomimono", en: "beverage" }
          },
          {
            char: "は",
            reading: "は",
            romaji: "ha",
            meaning: "H-row \"ha\" · An uppercase H whose right pillar smiles into a curl—Ha ha!",
            strokes: 3,
            strokeTip: "Left vertical stroke with subtle hook, horizontal right bar, then drop through it and tie a small bottom loop.",
            example: { jp: "はな", reading: "hana", en: "flower" }
          },
          {
            char: "ひ",
            reading: "ひ",
            romaji: "hi",
            meaning: "H-row \"hi\" · A wide cheerful grin—he-he-he!",
            strokes: 1,
            strokeTip: "All one stroke: step across left-to-right, dip deep into a U-valley, rise up, and trail down-right.",
            example: { jp: "ひと", reading: "hito", en: "person" }
          },
          {
            char: "ふ",
            reading: "ふ",
            romaji: "fu",
            meaning: "H-row \"fu\" · Mount Fuji’s snowy peak flanked by two soft clouds.",
            strokes: 4,
            strokeTip: "Top slant dot, curving central hook down the middle, then balanced left and right outer ticks.",
            example: { jp: "ふゆ", reading: "fuyu", en: "winter" }
          },
          {
            char: "へ",
            reading: "へ",
            romaji: "he",
            meaning: "H-row \"he\" · A hill pointing straight toward heaven.",
            strokes: 1,
            strokeTip: "One brisk stroke: climb up steeply, crest gently, and glide down-right with a longer slope.",
            example: { jp: "へや", reading: "heya", en: "room" }
          },
          {
            char: "ほ",
            reading: "ほ",
            romaji: "ho",
            meaning: "H-row \"ho\" · Just like は with an extra roof bar—holding up a cozy house.",
            strokes: 4,
            strokeTip: "Left vertical hook first, then two parallel right bars; finish with the vertical stem and bottom loop (do not poke above the top bar).",
            example: { jp: "ほん", reading: "hon", en: "book" }
          }
        ],
        quiz: [
          {
            prompt: "Which romaji matches this H-row character?",
            display: "ふ",
            options: ["hu", "fu", "he", "ho"],
            answer: "fu",
            explanation: "ふ is romanized as \"fu\" and pronounced with a gentle puff of air through lightly rounded lips."
          },
          {
            prompt: "Select the hiragana character for \"ne\".",
            display: "ne",
            options: ["ぬ", "ね", "の", "な"],
            answer: "ね",
            explanation: "ね (ne) starts with a straight left fence post and ends in a loop, like ねこ (neko, cat)."
          },
          {
            prompt: "How is は different from ほ?",
            display: "は vs ほ",
            options: [
              "は has 1 crossbar on the right; ほ has 2",
              "は has 2 crossbars on the right; ほ has 1",
              "は is drawn in 1 stroke; ほ in 2",
              "は has no bottom loop"
            ],
            answer: "は has 1 crossbar on the right; ほ has 2",
            explanation: "は (ha, 3 strokes) uses a single right crossbar, while ほ (ho, 4 strokes) adds a second top bar."
          },
          {
            prompt: "Read this seasonal word aloud.",
            display: "なつ",
            options: ["natsu", "netsu", "fuyu", "hana"],
            answer: "natsu",
            explanation: "な (na) + つ (tsu) spells なつ (natsu), meaning summer."
          },
          {
            prompt: "Which single-stroke character means \"no\" in romaji?",
            display: "no",
            options: ["ぬ", "の", "ひ", "へ"],
            answer: "の",
            explanation: "の (no) is one sweeping clockwise loop, one of the most frequent linking particles in Japanese."
          }
        ]
      },
      {
        id: "hira-4",
        order: 4,
        title: "M-Row & Y-Row",
        japaneseTitle: "ま行・や行",
        summary:
          "Cover the five M-row characters (ma, mi, mu, me, mo) and the three classic Y-row characters (ya, yu, yo).",
        tips: [
          "The Y-row has only three syllables—や (ya), ゆ (yu), and よ (yo)—and they also shrink to build combo sounds later!",
          "Watch stroke order between ま and も: for ま draw the two bars FIRST, but for も draw the vertical J-hook FIRST.",
          "Tell め (me) and ぬ (nu) apart instantly: め is clean and open at the tail, while ぬ curls into an extra ending loop."
        ],
        items: [
          {
            char: "ま",
            reading: "ま",
            romaji: "ma",
            meaning: "M-row \"ma\" · A mama holding two baby arms outstretched with a looped apron.",
            strokes: 3,
            strokeTip: "Draw two horizontal bars (top slightly longer), then drop vertically through both and tie a clean loop.",
            example: { jp: "まど", reading: "mado", en: "window" }
          },
          {
            char: "み",
            reading: "み",
            romaji: "mi",
            meaning: "M-row \"mi\" · Looks like a fancy cursive number 21—Me at twenty-one!",
            strokes: 2,
            strokeTip: "Sweep across, angle down-left, loop out to the right, then cross the tail with a single curved stroke.",
            example: { jp: "みず", reading: "mizu", en: "water" }
          },
          {
            char: "む",
            reading: "む",
            romaji: "mu",
            meaning: "M-row \"mu\" · A cow’s nose ring and snout letting out a loud \"Mooo!\"",
            strokes: 3,
            strokeTip: "Short crossbar, vertical drop into a triangular loop sweeping up-right, then finish with the small right-hand dot.",
            example: { jp: "むし", reading: "mushi", en: "insect" }
          },
          {
            char: "め",
            reading: "め",
            romaji: "me",
            meaning: "M-row \"me\" · Looks like a big almond eye (me in Japanese means eye!).",
            strokes: 2,
            strokeTip: "Exactly like ぬ without the tiny ending loop—slant down left, then sweep up and around cleanly.",
            example: { jp: "めがね", reading: "megane", en: "glasses" }
          },
          {
            char: "も",
            reading: "も",
            romaji: "mo",
            meaning: "M-row \"mo\" · A fishing hook catching even MORE worms on two cross-lines.",
            strokes: 3,
            strokeTip: "Unlike ま, draw the vertical J-hook FIRST, then cross it with the two horizontal bars!",
            example: { jp: "もり", reading: "mori", en: "forest" }
          },
          {
            char: "や",
            reading: "や",
            romaji: "ya",
            meaning: "Y-row \"ya\" · A yak’s shaggy head with two horns and a long curved chin.",
            strokes: 3,
            strokeTip: "Sweep across and curve downward, add the tiny upper-right dot, then slice down-right with the long slanted spine.",
            example: { jp: "やま", reading: "yama", en: "mountain" }
          },
          {
            char: "ゆ",
            reading: "ゆ",
            romaji: "yu",
            meaning: "Y-row \"yu\" · A tropical fish swimming left—even looks like a Japanese bathhouse curtain symbol!",
            strokes: 2,
            strokeTip: "Drop down on the left, bounce right into a wide open belly, then slice vertically down through the tail.",
            example: { jp: "ゆき", reading: "yuki", en: "snow" }
          },
          {
            char: "よ",
            reading: "よ",
            romaji: "yo",
            meaning: "Y-row \"yo\" · A yo-yo dangling from a finger on a looped string.",
            strokes: 2,
            strokeTip: "Draw the tiny horizontal branch sticking right FIRST, then drop vertically from above it into a low loop.",
            example: { jp: "よる", reading: "yoru", en: "night" }
          }
        ],
        quiz: [
          {
            prompt: "Which romaji sound matches this character?",
            display: "ゆ",
            options: ["ya", "yu", "yo", "mu"],
            answer: "yu",
            explanation: "ゆ is pronounced \"yu\", appearing in words like ゆき (yuki, snow)."
          },
          {
            prompt: "Choose the character that means \"eye\" and sounds like \"me\".",
            display: "me",
            options: ["ぬ", "め", "み", "ま"],
            answer: "め",
            explanation: "め (me) resembles an open eye without the extra loop found in ぬ (nu)."
          },
          {
            prompt: "What is the correct first stroke when writing も?",
            display: "も",
            options: [
              "The vertical J-hook stroke",
              "The top horizontal bar",
              "The bottom horizontal bar",
              "A small dot at the upper right"
            ],
            answer: "The vertical J-hook stroke",
            explanation: "Unlike ま (bars first), も begins with its central curved J-hook, followed by the two crossbars."
          },
          {
            prompt: "Read this nature word aloud.",
            display: "やま",
            options: ["yuma", "yama", "yoma", "mori"],
            answer: "yama",
            explanation: "や (ya) + ま (ma) reads やま (yama), meaning mountain."
          },
          {
            prompt: "Which word correctly pairs ゆ and き?",
            display: "snow",
            options: ["ゆき", "よき", "やき", "むき"],
            answer: "ゆき",
            explanation: "ゆ (yu) + き (ki) spells ゆき (yuki, snow)."
          }
        ]
      },
      {
        id: "hira-5",
        order: 5,
        title: "R-Row, W-Row & N",
        japaneseTitle: "ら行・わ行・ん",
        summary:
          "Complete all 46 basic hiragana with the R-row (ra, ri, ru, re, ro), W-row (wa, wo), and the standalone nasal ん (n).",
        tips: [
          "The Japanese R-sound is a single light tap of the tongue against the ridge behind your upper teeth—between an English L, R, and soft D.",
          "Contrast the look-alike triplet わ (swan arc), れ (reindeer kick), and ね (cat loop) by checking only the tail end!",
          "を is almost exclusively used as the direct object particle in modern Japanese and is pronounced simply \"o\"."
        ],
        items: [
          {
            char: "ら",
            reading: "ら",
            romaji: "ra",
            meaning: "R-row \"ra\" · A rabbit sitting upright with a floppy ear at the top.",
            strokes: 2,
            strokeTip: "Short slanted top tick first, then drop down and curve around in a confident number-5 belly.",
            example: { jp: "らいねん", reading: "rainen", en: "next year" }
          },
          {
            char: "り",
            reading: "り",
            romaji: "ri",
            meaning: "R-row \"ri\" · Two tall riverside reeds swaying gently in the breeze.",
            strokes: 2,
            strokeTip: "Left shorter stroke with an upward flick toward the right, followed by a taller curved stroke sweeping left.",
            example: { jp: "りんご", reading: "ringo", en: "apple" }
          },
          {
            char: "る",
            reading: "る",
            romaji: "ru",
            meaning: "R-row \"ru\" · A winding road (route) that ends in a tight round cul-de-sac loop.",
            strokes: 1,
            strokeTip: "All one stroke: step right, zig down-left, swing wide around clockwise, and close with a neat loop at the bottom.",
            example: { jp: "るす", reading: "rusu", en: "away from home" }
          },
          {
            char: "れ",
            reading: "れ",
            romaji: "re",
            meaning: "R-row \"re\" · A reindeer kicking one back leg straight out while leaping.",
            strokes: 2,
            strokeTip: "Same start as ね, except the final sweep glides outward to the right instead of curling into a loop.",
            example: { jp: "れきし", reading: "rekishi", en: "history" }
          },
          {
            char: "ろ",
            reading: "ろ",
            romaji: "ro",
            meaning: "R-row \"ro\" · Just like る, except someone stole the bottom loop—a smooth road with no cul-de-sac.",
            strokes: 1,
            strokeTip: "One stroke: top bar right, zig down-left, then arc widely clockwise and stop cleanly without looping.",
            example: { jp: "ろうか", reading: "rouka", en: "hallway" }
          },
          {
            char: "わ",
            reading: "わ",
            romaji: "wa",
            meaning: "W-row \"wa\" · A graceful swan tucking its wings into a round arc (like ね without the loop).",
            strokes: 2,
            strokeTip: "Straight left vertical post first, then zig across, bounce back, and arch high into a calm downward curve.",
            example: { jp: "わたし", reading: "watashi", en: "I / me" }
          },
          {
            char: "を",
            reading: "を",
            romaji: "wo",
            meaning: "W-row \"wo\" (object particle \"o\") · A stick-figure person tipping forward saying \"Whoa!\" as they step into a hoop.",
            strokes: 3,
            strokeTip: "Top crossbar first, drop and kick right with a bent stroke, then sweep a smooth C-curve across the front.",
            example: { jp: "ほんをよむ", reading: "hon o yomu", en: "to read a book" }
          },
          {
            char: "ん",
            reading: "ん",
            romaji: "n",
            meaning: "Nasal \"n\" · Looks just like a lowercase cursive \"n\" tilted gracefully!",
            strokes: 1,
            strokeTip: "One fluid stroke: slant down-left, retrace partway up, arch smoothly right, and flick upward at the tail.",
            example: { jp: "にほんご", reading: "nihongo", en: "Japanese language" }
          }
        ],
        quiz: [
          {
            prompt: "Which character ends with an outward kick rather than a loop or inward curve?",
            display: "れ vs わ vs ね",
            options: ["れ", "わ", "ね", "る"],
            answer: "れ",
            explanation: "れ (re) kicks outward to the right, わ (wa) curves calmly inward, and ね (ne) ties a bottom loop."
          },
          {
            prompt: "How is る different from ろ?",
            display: "る vs ろ",
            options: [
              "る has a bottom loop; ろ stops openly without a loop",
              "ろ has a bottom loop; る stops openly",
              "る takes 2 strokes; ろ takes 3 strokes",
              "る begins with a vertical fence post"
            ],
            answer: "る has a bottom loop; ろ stops openly without a loop",
            explanation: "Think \"ru has a loop, ro has no loop\"—both are drawn in 1 continuous stroke."
          },
          {
            prompt: "What role does を primarily play in modern Japanese sentences?",
            display: "ほんをよむ",
            options: [
              "Direct object particle (pronounced \"o\")",
              "Question marker at the end of a sentence",
              "Standalone nasal ending sound",
              "Plural noun suffix"
            ],
            answer: "Direct object particle (pronounced \"o\")",
            explanation: "を marks the direct object of an action (such as ほんをよむ, to read a book) and sounds like \"o\"."
          },
          {
            prompt: "Read this common pronoun aloud.",
            display: "わたし",
            options: ["watashi", "reshi", "hatashi", "watachi"],
            answer: "watashi",
            explanation: "わ (wa) + た (ta) + し (shi) reads わたし (watashi), meaning I / me."
          },
          {
            prompt: "Which single-stroke character is the only standalone consonant in hiragana?",
            display: "n",
            options: ["ん", "の", "り", "ろ"],
            answer: "ん",
            explanation: "ん (n) stands alone as a nasal beat without an attached vowel, as in にほん (Nihon)."
          }
        ]
      },
      {
        id: "hira-6",
        order: 6,
        title: "Voiced Sounds — Dakuten & Handakuten",
        japaneseTitle: "だくてん・はんだくてん",
        summary:
          "Unlock all 25 voiced hiragana across the G, Z, D, B, and P rows using dakuten (゛) and handakuten (゜) marks.",
        tips: [
          "Adding dakuten (゛, two short dashes) voices K→G, S→Z, T→D, and H→B, adding 2 strokes after you finish the base kana.",
          "Adding handakuten (゜, one small top-right circle) turns the H-row into the crisp P-row (ぱ・ぴ・ぷ・ぺ・ぽ), adding 1 stroke.",
          "Notice the two sound twins: both じ and ぢ sound like \"ji\", and both ず and づ sound like \"zu\"—じ and ず are by far the most common!"
        ],
        items: [
          {
            char: "が",
            reading: "が",
            romaji: "ga",
            meaning: "G-row \"ga\" · か with dakuten (゛) voices \"ka\" into \"ga\".",
            strokes: 5,
            strokeTip: "Write か (3 strokes) completely first, then add two crisp top-right dakuten dashes (2 strokes).",
            example: { jp: "がくせい", reading: "gakusei", en: "student" }
          },
          {
            char: "ぎ",
            reading: "ぎ",
            romaji: "gi",
            meaning: "G-row \"gi\" · き with dakuten (゛) voices \"ki\" into hard \"gi\".",
            strokes: 6,
            strokeTip: "Draw き (4 strokes) cleanly, then place the two dakuten ticks at the upper right.",
            example: { jp: "ぎんこう", reading: "ginkou", en: "bank" }
          },
          {
            char: "ぐ",
            reading: "ぐ",
            romaji: "gu",
            meaning: "G-row \"gu\" · く with dakuten (゛) voices \"ku\" into \"gu\".",
            strokes: 3,
            strokeTip: "Draw the single-stroke く beak, then float two dakuten ticks in the open mouth at upper right.",
            example: { jp: "ぐあい", reading: "guai", en: "condition / health" }
          },
          {
            char: "げ",
            reading: "げ",
            romaji: "ge",
            meaning: "G-row \"ge\" · け with dakuten (゛) voices \"ke\" into hard \"ge\" (as in \"get\").",
            strokes: 5,
            strokeTip: "Finish all 3 strokes of け first, then add the two dakuten marks beside the top right.",
            example: { jp: "げんき", reading: "genki", en: "healthy / energetic" }
          },
          {
            char: "ご",
            reading: "ご",
            romaji: "go",
            meaning: "G-row \"go\" · こ with dakuten (゛) voices \"ko\" into \"go\".",
            strokes: 4,
            strokeTip: "Stack the two horizontal arcs of こ, then tuck two dakuten ticks at the upper-right corner.",
            example: { jp: "ごはん", reading: "gohan", en: "cooked rice / meal" }
          },
          {
            char: "ざ",
            reading: "ざ",
            romaji: "za",
            meaning: "Z-row \"za\" · さ with dakuten (゛) voices \"sa\" into \"za\".",
            strokes: 5,
            strokeTip: "Write さ (3 strokes) first, then add two small dakuten ticks at the upper right.",
            example: { jp: "ざっし", reading: "zasshi", en: "magazine" }
          },
          {
            char: "じ",
            reading: "じ",
            romaji: "ji",
            meaning: "Z-row \"ji\" · し with dakuten (゛) becomes \"ji\" (the everyday spelling for ji).",
            strokes: 3,
            strokeTip: "Sweep the 1-stroke fishing hook し, then add two dakuten ticks in the upper-right space.",
            example: { jp: "じかん", reading: "jikan", en: "time / hour" }
          },
          {
            char: "ず",
            reading: "ず",
            romaji: "zu",
            meaning: "Z-row \"zu\" · す with dakuten (゛) becomes \"zu\" (the standard spelling for zu).",
            strokes: 4,
            strokeTip: "Draw す (2 strokes) first, then place the two dakuten ticks to the upper right of the crossbar.",
            example: { jp: "ちず", reading: "chizu", en: "map" }
          },
          {
            char: "ぜ",
            reading: "ぜ",
            romaji: "ze",
            meaning: "Z-row \"ze\" · せ with dakuten (゛) voices \"se\" into \"ze\".",
            strokes: 5,
            strokeTip: "Complete せ (3 strokes), then finish with two dakuten dashes above the right edge.",
            example: { jp: "ぜんぶ", reading: "zenbu", en: "all / everything" }
          },
          {
            char: "ぞ",
            reading: "ぞ",
            romaji: "zo",
            meaning: "Z-row \"zo\" · そ with dakuten (゛) voices \"so\" into \"zo\".",
            strokes: 3,
            strokeTip: "Draw the single flowing stroke of そ, then place two dakuten ticks at the upper right.",
            example: { jp: "かぞく", reading: "kazoku", en: "family" }
          },
          {
            char: "だ",
            reading: "だ",
            romaji: "da",
            meaning: "D-row \"da\" · た with dakuten (゛) voices \"ta\" into \"da\".",
            strokes: 6,
            strokeTip: "Write た (4 strokes), then add two dakuten ticks just above its right curves.",
            example: { jp: "だいがく", reading: "daigaku", en: "university" }
          },
          {
            char: "ぢ",
            reading: "ぢ",
            romaji: "ji",
            meaning: "D-row \"ji\" (from chi) · ち with dakuten (゛); rare twin of じ used in compounds like はなぢ.",
            strokes: 4,
            strokeTip: "Write ち (2 strokes), then place two dakuten dashes at the upper right.",
            example: { jp: "はなぢ", reading: "hanaji", en: "nosebleed" }
          },
          {
            char: "づ",
            reading: "づ",
            romaji: "zu",
            meaning: "D-row \"zu\" (from tsu) · つ with dakuten (゛); twin of ず seen in words like つづく.",
            strokes: 3,
            strokeTip: "Draw つ (1 stroke), then finish with two dakuten ticks at the upper right.",
            example: { jp: "つづく", reading: "tsuzuku", en: "to continue" }
          },
          {
            char: "で",
            reading: "で",
            romaji: "de",
            meaning: "D-row \"de\" · て with dakuten (゛) voices \"te\" into \"de\".",
            strokes: 3,
            strokeTip: "Sweep て (1 stroke), then tuck two dakuten dashes inside the upper-right opening.",
            example: { jp: "でんわ", reading: "denwa", en: "telephone" }
          },
          {
            char: "ど",
            reading: "ど",
            romaji: "do",
            meaning: "D-row \"do\" · と with dakuten (゛) voices \"to\" into \"do\".",
            strokes: 4,
            strokeTip: "Write と (2 strokes), then add two dakuten dashes at the upper right.",
            example: { jp: "まど", reading: "mado", en: "window" }
          },
          {
            char: "ば",
            reading: "ば",
            romaji: "ba",
            meaning: "B-row \"ba\" · は with dakuten (゛) voices \"ha\" into \"ba\".",
            strokes: 5,
            strokeTip: "Draw は (3 strokes) cleanly, then add two dakuten ticks at the top right.",
            example: { jp: "ばす", reading: "basu", en: "bus (native spelling)" }
          },
          {
            char: "び",
            reading: "び",
            romaji: "bi",
            meaning: "B-row \"bi\" · ひ with dakuten (゛) voices \"hi\" into \"bi\".",
            strokes: 3,
            strokeTip: "Trace the 1-stroke smile of ひ, then place two dakuten dashes at the upper right.",
            example: { jp: "びょういん", reading: "byouin", en: "hospital" }
          },
          {
            char: "ぶ",
            reading: "ぶ",
            romaji: "bu",
            meaning: "B-row \"bu\" · ふ with dakuten (゛) voices \"fu\" into \"bu\".",
            strokes: 6,
            strokeTip: "Write all 4 strokes of ふ first, then add two dakuten dashes at the upper right.",
            example: { jp: "ぶどう", reading: "budou", en: "grapes" }
          },
          {
            char: "べ",
            reading: "べ",
            romaji: "be",
            meaning: "B-row \"be\" · へ with dakuten (゛) voices \"he\" into \"be\".",
            strokes: 3,
            strokeTip: "Draw the 1-stroke mountain peak へ, then place two dakuten dashes above the right slope.",
            example: { jp: "べんきょう", reading: "benkyou", en: "study" }
          },
          {
            char: "ぼ",
            reading: "ぼ",
            romaji: "bo",
            meaning: "B-row \"bo\" · ほ with dakuten (゛) voices \"ho\" into \"bo\".",
            strokes: 6,
            strokeTip: "Finish all 4 strokes of ほ, then add two crisp dakuten ticks at the upper right.",
            example: { jp: "ぼうし", reading: "boushi", en: "hat / cap" }
          },
          {
            char: "ぱ",
            reading: "ぱ",
            romaji: "pa",
            meaning: "P-row \"pa\" · は with handakuten (゜) turns \"ha\" into crisp \"pa\".",
            strokes: 4,
            strokeTip: "Write は (3 strokes) first, then draw one small open circle (゜) at the upper right.",
            example: { jp: "ぱんだ", reading: "panda", en: "panda" }
          },
          {
            char: "ぴ",
            reading: "ぴ",
            romaji: "pi",
            meaning: "P-row \"pi\" · ひ with handakuten (゜) turns \"hi\" into crisp \"pi\".",
            strokes: 2,
            strokeTip: "Draw ひ (1 stroke), then finish with one neat handakuten circle at the upper right.",
            example: { jp: "ぴかぴか", reading: "pikapika", en: "sparkling / shiny" }
          },
          {
            char: "ぷ",
            reading: "ぷ",
            romaji: "pu",
            meaning: "P-row \"pu\" · ふ with handakuten (゜) turns \"fu\" into crisp \"pu\".",
            strokes: 5,
            strokeTip: "Write ふ (4 strokes) first, then add one small top-right handakuten circle.",
            example: { jp: "てんぷら", reading: "tenpura", en: "tempura" }
          },
          {
            char: "ぺ",
            reading: "ぺ",
            romaji: "pe",
            meaning: "P-row \"pe\" · へ with handakuten (゜) turns \"he\" into crisp \"pe\".",
            strokes: 2,
            strokeTip: "Draw へ (1 stroke), then place one small handakuten circle above the right slope.",
            example: { jp: "ぺこぺこ", reading: "pekopeko", en: "very hungry (onomatopoeia)" }
          },
          {
            char: "ぽ",
            reading: "ぽ",
            romaji: "po",
            meaning: "P-row \"po\" · ほ with handakuten (゜) turns \"ho\" into crisp \"po\".",
            strokes: 5,
            strokeTip: "Complete ほ (4 strokes), then finish with one crisp handakuten circle at the upper right.",
            example: { jp: "さんぽ", reading: "sanpo", en: "a walk / stroll" }
          }
        ],
        quiz: [
          {
            prompt: "What sound does adding handakuten (゜) to the H-row produce?",
            display: "ぱ・ぴ・ぷ・ぺ・ぽ",
            options: ["B-row (ba bi bu be bo)", "P-row (pa pi pu pe po)", "G-row (ga gi gu ge go)", "D-row (da ji zu de do)"],
            answer: "P-row (pa pi pu pe po)",
            explanation: "The small circle (゜, handakuten) transforms the H-row into the crisp P-row: pa, pi, pu, pe, po."
          },
          {
            prompt: "Read this common word using voiced kana.",
            display: "でんわ",
            options: ["tenwa", "denwa", "zenwa", "benwa"],
            answer: "denwa",
            explanation: "で is て + dakuten (de), so でんわ reads \"denwa\" (telephone)."
          },
          {
            prompt: "Which two voiced characters share the exact same \"ji\" sound?",
            display: "ji / ji",
            options: ["じ and ぢ", "ず and ぜ", "ざ and だ", "び and ぴ"],
            answer: "じ and ぢ",
            explanation: "Both じ (from し) and ぢ (from ち) are pronounced \"ji\", with じ used in nearly all words."
          },
          {
            prompt: "How many total strokes does が have?",
            display: "が",
            options: ["3 strokes", "4 strokes", "5 strokes", "6 strokes"],
            answer: "5 strokes",
            explanation: "か takes 3 strokes and the two dakuten ticks add 2 more strokes, making 5 strokes total."
          },
          {
            prompt: "Choose the correct reading for this word.",
            display: "さんぽ",
            options: ["sanho", "sanbo", "sanpo", "zanpo"],
            answer: "sanpo",
            explanation: "ぽ is ほ with handakuten (゜), giving \"po\"—さんぽ (sanpo) means a walk."
          }
        ]
      },
      {
        id: "hira-7",
        order: 7,
        title: "Combo Sounds, Small っ & Long Vowels",
        japaneseTitle: "ようおん・そくおん・ちょうおん",
        summary:
          "Blend i-row kana with mini ゃ・ゅ・ょ (yoon), pause cleanly on small っ (sokuon), and hold double-beat long vowels.",
        tips: [
          "To build a combo sound (yoon), attach half-size ゃ, ゅ, or ょ after an i-column kana (き・し・ち・に・ひ・み・り・ぎ・じ・び・ぴ): き + ゃ = きゃ (kya), one single beat!",
          "Small っ (sokuon) is NOT pronounced \"tsu\"—it acts like a crisp one-beat silence that doubles the next consonant (きって = kit-te).",
          "Long vowels double the beat length: ああ (aa), いい (ii), うう (uu), ええ/えい (ee), and おお/おう (oo)—most long \"o\" sounds in native words are spelled with う (e.g., こうこう = kookoo)."
        ],
        items: [
          {
            char: "きゃ",
            reading: "きゃ",
            romaji: "kya",
            meaning: "Combo \"kya\" (yoon) · Blends き + mini ゃ into one smooth syllable (not ki-ya).",
            strokes: 7,
            strokeTip: "Write full-size き (4 strokes), then draw half-size ゃ (3 strokes) tucked low in the bottom half of its square.",
            example: { jp: "きゃく", reading: "kyaku", en: "guest / customer" }
          },
          {
            char: "しゅ",
            reading: "しゅ",
            romaji: "shu",
            meaning: "Combo \"shu\" (yoon) · Blends し + mini ゅ into \"shu\" (like \"shoe\").",
            strokes: 3,
            strokeTip: "Draw し (1 stroke), then nest half-size ゅ (2 strokes) close beside its lower curve.",
            example: { jp: "しゅみ", reading: "shumi", en: "hobby" }
          },
          {
            char: "ちょ",
            reading: "ちょ",
            romaji: "cho",
            meaning: "Combo \"cho\" (yoon) · Blends ち + mini ょ into \"cho\" (like \"chop\").",
            strokes: 4,
            strokeTip: "Write full-size ち (2 strokes), then place half-size ょ (2 strokes) cleanly at the lower right.",
            example: { jp: "ちょっと", reading: "chotto", en: "a little bit" }
          },
          {
            char: "りょ",
            reading: "りょ",
            romaji: "ryo",
            meaning: "Combo \"ryo\" (yoon) · Blends り + mini ょ into one tapped \"ryo\" beat.",
            strokes: 4,
            strokeTip: "Write り (2 strokes), then tuck half-size ょ (2 strokes) beside the bottom of its right reed.",
            example: { jp: "りょこう", reading: "ryokou", en: "travel / trip" }
          },
          {
            char: "きって",
            reading: "きって",
            romaji: "kitte",
            meaning: "Small っ (sokuon) · Holds a silent half-beat pause before \"te\" (postage stamp).",
            strokes: 6,
            strokeTip: "Keep the middle っ visibly smaller (about half-height) between full-size き and て.",
            example: { jp: "きってをかいます", reading: "kitte o kaimasu", en: "I buy postage stamps" }
          },
          {
            char: "ざっし",
            reading: "ざっし",
            romaji: "zasshi",
            meaning: "Small っ + voiced kana · Holds a brief hissing pause before \"shi\" (magazine).",
            strokes: 7,
            strokeTip: "Write full-size ざ (5 strokes), compact っ (1 stroke) low in the middle box, and full-size し (1 stroke).",
            example: { jp: "にほんのざっし", reading: "nihon no zasshi", en: "a Japanese magazine" }
          },
          {
            char: "おかあさん",
            reading: "おかあさん",
            romaji: "okaasan",
            meaning: "Long \"aa\" vowel · Stretch \"ka\" for two steady beats (mother).",
            strokes: 13,
            strokeTip: "Keep all five kana evenly sized; write あ cleanly after か to mark the second beat.",
            example: { jp: "おかあさんはやさしい", reading: "okaasan wa yasashii", en: "My mother is kind" }
          },
          {
            char: "こうこう",
            reading: "こうこう",
            romaji: "koukou",
            meaning: "Long \"oo\" vowel spelled お+う · Pronounced \"koo-koo\" (high school).",
            strokes: 8,
            strokeTip: "Notice both long \"o\" syllables use う after こ—keep the rhythm steady across four beats: ko-o-ko-o.",
            example: { jp: "こうこうのともだち", reading: "koukou no tomodachi", en: "high school friend" }
          },
          {
            char: "がっこう",
            reading: "がっこう",
            romaji: "gakkou",
            meaning: "Sokuon + long vowel · Combines small っ pause and long \"kou\" (school).",
            strokes: 10,
            strokeTip: "Write が full-size, tuck っ small, then finish with full-size こ and う for four distinct beats (ga-k-ko-o).",
            example: { jp: "がっこうへいきます", reading: "gakkou e ikimasu", en: "I go to school" }
          }
        ],
        quiz: [
          {
            prompt: "How many beats (morae) does きゃ take when spoken?",
            display: "きゃ",
            options: ["1 beat (kya)", "2 beats (ki-ya)", "3 beats (ki-y-a)", "2 beats with a pause"],
            answer: "1 beat (kya)",
            explanation: "Because ゃ is written half-size after き, きゃ blends into a single 1-beat combo syllable \"kya\"."
          },
          {
            prompt: "What is the correct reading and meaning of きって?",
            display: "きって",
            options: [
              "kitte (postage stamp)",
              "kitsute (fox)",
              "kite (come)",
              "kitte (to cut)"
            ],
            answer: "kitte (postage stamp)",
            explanation: "The small っ doubles the \"t\" sound into a crisp pause: きって = kitte (postage stamp)."
          },
          {
            prompt: "How is the long \"o\" sound in こうこう pronounced?",
            display: "こうこう",
            options: [
              "As a smooth two-beat \"oo\" (kookoo)",
              "With a distinct \"w\" glide (kow-kow)",
              "As a short clipped \"ko-ko\"",
              "With a silent final u (ko-ko)"
            ],
            answer: "As a smooth two-beat \"oo\" (kookoo)",
            explanation: "When う follows an o-row kana like こ, it lengthens the vowel into a smooth two-beat \"oo\"."
          },
          {
            prompt: "Choose the correct spelling for \"a little bit\" (chotto).",
            display: "chotto",
            options: ["ちょっと", "ちよっと", "ちょと", "しょっと"],
            answer: "ちょっと",
            explanation: "ちょっと uses mini ょ for \"cho\" and mini っ for the double \"tt\" pause before と."
          },
          {
            prompt: "How many total spoken beats are in がっこう (ga-k-ko-o)?",
            display: "がっこう",
            options: ["2 beats", "3 beats", "4 beats", "5 beats"],
            answer: "4 beats",
            explanation: "Count each beat: が (1) + っ pause (2) + こ (3) + う vowel stretch (4) = 4 beats!"
          }
        ]
      }
    ]
  },
  {
    id: "script-katakana",
    scriptKey: "katakana",
    title: "Katakana Mastery",
    japaneseTitle: "カタカナ",
    badge: "7 Sub-Lessons · Loanwords",
    description:
      "Read menus, signs, and international loanwords effortlessly by mastering all 46 angular katakana, voiced café vocabulary, and classic look-alike traps.",
    subLessons: [
      {
        id: "kata-1",
        order: 1,
        title: "Vowels & K-Row",
        japaneseTitle: "ア行・カ行",
        summary:
          "Master the sharp angular shapes for the five katakana vowels (ア・イ・ウ・エ・オ) and the K-row (カ・キ・ク・ケ・コ).",
        tips: [
          "Katakana uses crisp straight lines and sharp corners—great for spotting loanwords like カメラ (camera) and ケーキ (cake) on signs.",
          "Notice twins from hiragana: カ looks just like か without the dot, and キ looks like the top half of き!",
          "Keep ウ (3 strokes) clearly distinct from ク (2 strokes) by checking the small top vertical tick and left wall on ウ."
        ],
        items: [
          {
            char: "ア",
            reading: "あ",
            romaji: "a",
            meaning: "Vowel \"a\" · A sharp axe head swinging down from a slanted wooden handle.",
            strokes: 2,
            strokeTip: "Slide right then flick down-left cleanly on stroke one; drop a gracefully curved stem from the inner elbow.",
            example: { jp: "アイス", reading: "aisu", en: "ice cream" }
          },
          {
            char: "イ",
            reading: "い",
            romaji: "i",
            meaning: "Vowel \"i\" · An easel standing upright with one slanted leg.",
            strokes: 2,
            strokeTip: "Slant down-left from the top center, then drop a straight vertical pillar from the middle of that diagonal.",
            example: { jp: "インド", reading: "indo", en: "India" }
          },
          {
            char: "ウ",
            reading: "う",
            romaji: "u",
            meaning: "Vowel \"u\" · An umbrella handle with two rain-drops perched along its top edge.",
            strokes: 3,
            strokeTip: "Top center tick first, left vertical tick second, then top horizontal bar bending smoothly down-left.",
            example: { jp: "ウサギ", reading: "usagi", en: "rabbit" }
          },
          {
            char: "エ",
            reading: "え",
            romaji: "e",
            meaning: "Vowel \"e\" · An engineering I-beam girder turned sideways like a capital I.",
            strokes: 3,
            strokeTip: "Top horizontal bar, center vertical pillar down, then wider bottom horizontal base.",
            example: { jp: "エレベーター", reading: "erebeetaa", en: "elevator" }
          },
          {
            char: "オ",
            reading: "お",
            romaji: "o",
            meaning: "Vowel \"o\" · An opera singer leaping forward with arms flung wide.",
            strokes: 3,
            strokeTip: "Horizontal crossbar first, vertical stem with a subtle upward hook, then slant left from the intersection.",
            example: { jp: "オレンジ", reading: "orenji", en: "orange" }
          },
          {
            char: "カ",
            reading: "か",
            romaji: "ka",
            meaning: "K-row \"ka\" · Just like hiragana か—simply sharper and minus the flying dot!",
            strokes: 2,
            strokeTip: "Draw the angular horizontal-then-hooked-diagonal stroke first, then slice diagonally through the center.",
            example: { jp: "カメラ", reading: "kamera", en: "camera" }
          },
          {
            char: "キ",
            reading: "き",
            romaji: "ki",
            meaning: "K-row \"ki\" · The top half of hiragana き—a sleek modern house key.",
            strokes: 3,
            strokeTip: "Two crisp parallel horizontal bars (bottom slightly wider), sliced slightly off-vertical by one straight stem.",
            example: { jp: "キウイ", reading: "kiui", en: "kiwi" }
          },
          {
            char: "ク",
            reading: "く",
            romaji: "ku",
            meaning: "K-row \"ku\" · A cook’s wide chef knife blade angled forward.",
            strokes: 2,
            strokeTip: "Short diagonal stroke down-left first, then attach a horizontal bar curving cleanly down-left.",
            example: { jp: "クラス", reading: "kurasu", en: "class" }
          },
          {
            char: "ケ",
            reading: "け",
            romaji: "ke",
            meaning: "K-row \"ke\" · Looks like a tipped-over letter K resting on one leg.",
            strokes: 3,
            strokeTip: "Short slanted stroke down-left, horizontal bar attached midway, then inner curved diagonal down-left.",
            example: { jp: "ケーキ", reading: "keeki", en: "cake" }
          },
          {
            char: "コ",
            reading: "こ",
            romaji: "ko",
            meaning: "K-row \"ko\" · Two corners of a square box—cozy and geometric.",
            strokes: 2,
            strokeTip: "Top-right corner (horizontal then down) first; close the bottom neatly from left to right.",
            example: { jp: "コーヒー", reading: "koohii", en: "coffee" }
          }
        ],
        quiz: [
          {
            prompt: "Which katakana vowel looks like a capital I-beam?",
            display: "e",
            options: ["ア", "イ", "ウ", "エ"],
            answer: "エ",
            explanation: "エ (e) has a top bar, centered pillar, and wider bottom base just like an engineering I-beam."
          },
          {
            prompt: "Identify the sound of this character.",
            display: "オ",
            options: ["a", "u", "e", "o"],
            answer: "o",
            explanation: "オ reads \"o\", appearing in loanwords like オレンジ (orenji, orange)."
          },
          {
            prompt: "Which katakana matches hiragana き without the rounded bottom cradle?",
            display: "ki",
            options: ["カ", "キ", "ク", "ケ"],
            answer: "キ",
            explanation: "キ (ki) shares the two stacked bars and diagonal spine of hiragana き."
          },
          {
            prompt: "Read this snack word aloud.",
            display: "キウイ",
            options: ["kiui", "keeki", "kaui", "koko"],
            answer: "kiui",
            explanation: "キ (ki) + ウ (u) + イ (i) reads キウイ (kiui, kiwi fruit)."
          },
          {
            prompt: "How many strokes are needed to write コ?",
            display: "コ",
            options: ["1 stroke", "2 strokes", "3 strokes", "4 strokes"],
            answer: "2 strokes",
            explanation: "コ (ko) uses just 2 strokes: the top-right corner first, then the bottom horizontal closing bar."
          }
        ]
      },
      {
        id: "kata-2",
        order: 2,
        title: "S-Row & T-Row",
        japaneseTitle: "サ行・タ行",
        summary:
          "Tackle the angular S-row (サ・シ・ス・セ・ソ) and T-row (タ・チ・ツ・テ・ト), paying close attention to stroke direction on シ, ツ, and ソ.",
        tips: [
          "Always write シ (shi) by sweeping the long curve UPWARD from bottom-left to top-right, while ツ (tsu) and ソ (so) sweep DOWNWARD from top-right!",
          "In シ (3 strokes), the two short ticks stack vertically down the left; in ツ (3 strokes), the two ticks sit side by side along the top.",
          "Notice セ (se) is a simplified twin of hiragana せ with just 2 sharp strokes."
        ],
        items: [
          {
            char: "サ",
            reading: "さ",
            romaji: "sa",
            meaning: "S-row \"sa\" · A saddle balanced on two sturdy stirrup posts.",
            strokes: 3,
            strokeTip: "Horizontal bar first, shorter left vertical post, then taller right vertical post curving softly left.",
            example: { jp: "サラダ", reading: "sarada", en: "salad" }
          },
          {
            char: "シ",
            reading: "し",
            romaji: "shi",
            meaning: "S-row \"shi\" · A calm smiley face reclining backward, gazing upward.",
            strokes: 3,
            strokeTip: "Write two nearly horizontal ticks stacked down the left, then sweep UPWARD from bottom-left to top-right!",
            example: { jp: "シャツ", reading: "shatsu", en: "shirt" }
          },
          {
            char: "ス",
            reading: "す",
            romaji: "su",
            meaning: "S-row \"su\" · A sleek skier gliding swiftly down a steep slope.",
            strokes: 2,
            strokeTip: "Horizontal bar curving smoothly down-left, then add the crisp diagonal kick leg down-right.",
            example: { jp: "スプーン", reading: "supuun", en: "spoon" }
          },
          {
            char: "セ",
            reading: "せ",
            romaji: "se",
            meaning: "S-row \"se\" · Just like hiragana せ—sleek, minimalist, and only two strokes.",
            strokes: 2,
            strokeTip: "Slanted bar hooking inward at the tip, crossed by a vertical stroke making a clean right-angle base.",
            example: { jp: "セーター", reading: "seetaa", en: "sweater" }
          },
          {
            char: "ソ",
            reading: "そ",
            romaji: "so",
            meaning: "S-row \"so\" · A sewing needle and thread dropping steeply downward.",
            strokes: 2,
            strokeTip: "Short steep top-left tick pointing downward, then sweep DOWNWARD from top-right to bottom-left!",
            example: { jp: "ソファー", reading: "sofaa", en: "sofa" }
          },
          {
            char: "タ",
            reading: "た",
            romaji: "ta",
            meaning: "T-row \"ta\" · Like ク with a tiny extra tag stuck right across the blade.",
            strokes: 3,
            strokeTip: "Draw ク (short slant, then horizontal-and-curve), and place the small crossing tick inside the belly.",
            example: { jp: "タクシー", reading: "takushii", en: "taxi" }
          },
          {
            char: "チ",
            reading: "ち",
            romaji: "chi",
            meaning: "T-row \"chi\" · A cheerful cheerleader with a roof hat and one kick leg.",
            strokes: 3,
            strokeTip: "Short roof tick slanting down-left, long horizontal crossbar, then vertical stem curving left at the bottom.",
            example: { jp: "チーズ", reading: "chiizu", en: "cheese" }
          },
          {
            char: "ツ",
            reading: "つ",
            romaji: "tsu",
            meaning: "T-row \"tsu\" · Two steep rain droplets falling straight into a downward wave (compare with シ!).",
            strokes: 3,
            strokeTip: "Two vertical-ish ticks side by side along the top, then sweep DOWNWARD from top-right to bottom-left!",
            example: { jp: "ツアー", reading: "tsuaa", en: "tour" }
          },
          {
            char: "テ",
            reading: "て",
            romaji: "te",
            meaning: "T-row \"te\" · A sturdy telephone pole with two crossarms and a bent cable.",
            strokes: 3,
            strokeTip: "Shorter top bar, wider second bar, then drop a central vertical stroke curving softly left.",
            example: { jp: "テレビ", reading: "terebi", en: "television" }
          },
          {
            char: "ト",
            reading: "と",
            romaji: "to",
            meaning: "T-row \"to\" · A tall totem pole with a single carved beak pointing right.",
            strokes: 2,
            strokeTip: "Drop a straight vertical trunk first, then attach a short downward-slanted branch at its midpoint.",
            example: { jp: "トマト", reading: "tomato", en: "tomato" }
          }
        ],
        quiz: [
          {
            prompt: "Which character represents \"tsu\"?",
            display: "tsu",
            options: ["シ", "ツ", "ソ", "サ"],
            answer: "ツ",
            explanation: "ツ (tsu) places two steep ticks side by side along the top and sweeps downward from top-right."
          },
          {
            prompt: "Identify the sound of this character.",
            display: "ス",
            options: ["sa", "shi", "su", "so"],
            answer: "su",
            explanation: "ス reads \"su\"—think of a skier gliding swiftly down a slope, as in クラス (kurasu, class)."
          },
          {
            prompt: "Read this everyday food word written in katakana.",
            display: "トマト",
            options: ["potato", "tomato", "terebi", "chiizu"],
            answer: "tomato",
            explanation: "ト (to) + マ (ma) + ト (to) reads トマト (tomato)."
          },
          {
            prompt: "Which character adds a single crossing tick inside the shape of ク?",
            display: "ta",
            options: ["タ", "チ", "テ", "ト"],
            answer: "タ",
            explanation: "タ (ta, 3 strokes) starts just like ク (ku) and places one small crossing tick inside."
          },
          {
            prompt: "How does the long curved stroke of シ move?",
            display: "シ",
            options: [
              "UPWARD from bottom-left to top-right",
              "DOWNWARD from top-right to bottom-left",
              "Straight vertically from top to bottom",
              "Horizontally from right to left"
            ],
            answer: "UPWARD from bottom-left to top-right",
            explanation: "Writing シ with an UPWARD sweep matches how your eyes spot its horizontal left-side ticks."
          }
        ]
      },
      {
        id: "kata-3",
        order: 3,
        title: "N-Row & H-Row",
        japaneseTitle: "ナ行・ハ行",
        summary:
          "Learn the N-row (ナ・ニ・ヌ・ネ・ノ) and H-row (ハ・ヒ・フ・ヘ・ホ), including characters identical to kanji like ニ and nearly identical to hiragana like ヘ.",
        tips: [
          "ニ (ni) looks just like the kanji 二 (two)—two crisp horizontal bars, top shorter than bottom.",
          "ヘ (he) is virtually identical to hiragana へ; just give the peak a crisper geometric angle.",
          "Don’t mix up ヌ (nu) and ス (su): in ヌ, the diagonal stroke slices cleanly across the curved leg like chopsticks crossing a noodle."
        ],
        items: [
          {
            char: "ナ",
            reading: "な",
            romaji: "na",
            meaning: "N-row \"na\" · A sharp kitchen knife crossing cleanly over a wooden board.",
            strokes: 2,
            strokeTip: "Long horizontal bar first, then drop down through it before curving gently to the left.",
            example: { jp: "ナイフ", reading: "naifu", en: "knife" }
          },
          {
            char: "ニ",
            reading: "に",
            romaji: "ni",
            meaning: "N-row \"ni\" · Two parallel needles (and identical to the kanji 二 for two!).",
            strokes: 2,
            strokeTip: "Shorter horizontal stroke on top, slightly wider horizontal stroke cleanly aligned below.",
            example: { jp: "ニュース", reading: "nyuusu", en: "news" }
          },
          {
            char: "ヌ",
            reading: "ぬ",
            romaji: "nu",
            meaning: "N-row \"nu\" · A pair of chopsticks snagging a single stray noodle.",
            strokes: 2,
            strokeTip: "Draw a horizontal bar bending smoothly down-left, then cross the middle with a crisp short diagonal stroke.",
            example: { jp: "ヌードル", reading: "nuudoru", en: "noodle" }
          },
          {
            char: "ネ",
            reading: "ね",
            romaji: "ne",
            meaning: "N-row \"ne\" · A sailor’s necktie tucked neatly into a crisp collar.",
            strokes: 4,
            strokeTip: "Top slant dot, wide zig-down-left, straight vertical trunk down the middle, and final right-hand dot.",
            example: { jp: "ネクタイ", reading: "nekutai", en: "necktie" }
          },
          {
            char: "ノ",
            reading: "の",
            romaji: "no",
            meaning: "N-row \"no\" · A single diagonal \"No!\" slash across a sign.",
            strokes: 1,
            strokeTip: "One confident sweep starting top-right and curving smoothly toward bottom-left.",
            example: { jp: "ノート", reading: "nooto", en: "notebook" }
          },
          {
            char: "ハ",
            reading: "は",
            romaji: "ha",
            meaning: "H-row \"ha\" · A classic pointy party hat—Ha ha!",
            strokes: 2,
            strokeTip: "Curve down-left on the left leg, then slant straight down-right on the slightly higher right leg.",
            example: { jp: "ハンバーガー", reading: "hanbaagaa", en: "hamburger" }
          },
          {
            char: "ヒ",
            reading: "ひ",
            romaji: "hi",
            meaning: "H-row \"hi\" · A person sitting back kicking their heels up.",
            strokes: 2,
            strokeTip: "Short slanted horizontal bar first, then drop the vertical spine and bend smoothly right.",
            example: { jp: "ヒーター", reading: "hiitaa", en: "heater" }
          },
          {
            char: "フ",
            reading: "ふ",
            romaji: "fu",
            meaning: "H-row \"fu\" · A sleek hawk’s beak swooping forward.",
            strokes: 1,
            strokeTip: "One stroke: crisp top horizontal bar turning cleanly into a sweeping downward curve.",
            example: { jp: "フォーク", reading: "fooku", en: "fork" }
          },
          {
            char: "ヘ",
            reading: "へ",
            romaji: "he",
            meaning: "H-row \"he\" · Nearly identical to hiragana へ—just with a crisper angular peak!",
            strokes: 1,
            strokeTip: "One upward short climb and longer downward slide.",
            example: { jp: "ヘリコプター", reading: "herikoputaa", en: "helicopter" }
          },
          {
            char: "ホ",
            reading: "ほ",
            romaji: "ho",
            meaning: "H-row \"ho\" · A wooden signpost with two holy bells hanging on each side.",
            strokes: 4,
            strokeTip: "Horizontal bar, hooked central vertical stem, then balanced left and right outer ticks.",
            example: { jp: "ホテル", reading: "hoteru", en: "hotel" }
          }
        ],
        quiz: [
          {
            prompt: "Which katakana is a single top-right to bottom-left diagonal slash?",
            display: "no",
            options: ["ナ", "ノ", "フ", "ハ"],
            answer: "ノ",
            explanation: "ノ (no) is drawn in a single diagonal slash, appearing in ノート (nooto, notebook)."
          },
          {
            prompt: "Identify the reading of this character.",
            display: "フ",
            options: ["wa", "fu", "ku", "ra"],
            answer: "fu",
            explanation: "フ (fu) has 1 stroke—unlike ワ (wa, which adds a left vertical wall) or ラ (ra, which adds a top bar)."
          },
          {
            prompt: "How do you distinguish ヌ from ス?",
            display: "ヌ vs ス",
            options: [
              "ヌ crosses the diagonal tick right through the curved stroke",
              "ス crosses the diagonal tick right through the curved stroke",
              "ヌ has 3 strokes while ス has 1",
              "ヌ has two parallel horizontal bars"
            ],
            answer: "ヌ crosses the diagonal tick right through the curved stroke",
            explanation: "In ヌ (nu), the second diagonal stroke intersects the curved stem like chopsticks over a noodle."
          },
          {
            prompt: "Read this everyday tableware loanword.",
            display: "ナイフ",
            options: ["naifu", "nooto", "fooku", "hoteru"],
            answer: "naifu",
            explanation: "ナ (na) + イ (i) + フ (fu) reads ナイフ (naifu, knife)."
          },
          {
            prompt: "Which katakana has 4 strokes with balanced left and right ticks beneath a crossbar?",
            display: "ho",
            options: ["ネ", "ホ", "ヒ", "ハ"],
            answer: "ホ",
            explanation: "ホ (ho) takes 4 strokes: crossbar, hooked central post, left tick, and right tick, as in ホテル (hoteru, hotel)."
          }
        ]
      },
      {
        id: "kata-4",
        order: 4,
        title: "M-Row & Y-Row",
        japaneseTitle: "マ行・ヤ行",
        summary:
          "Master the M-row (マ・ミ・ム・メ・モ) and Y-row (ヤ・ユ・ヨ), sharpening your recognition for menu items and media words.",
        tips: [
          "Just like hiragana も, katakana モ starts with its two horizontal bars FIRST and drops the L-shaped vertical spine through them last.",
          "Notice ユ (yu) vs コ (ko): ユ extends its bottom horizontal floor noticeably past the right wall like a submarine periscope.",
          "Keep マ (ma) and ム (mu) clear: マ points down-left from the top bar with a dot at the tip, while ム rests flat on a horizontal base."
        ],
        items: [
          {
            char: "マ",
            reading: "ま",
            romaji: "ma",
            meaning: "M-row \"ma\" · A mama swan gliding across a lake and tucking its wing.",
            strokes: 2,
            strokeTip: "Draw a horizontal bar angling sharply down-left, then cap the bottom end with a crisp diagonal dot.",
            example: { jp: "マップ", reading: "mappu", en: "map" }
          },
          {
            char: "ミ",
            reading: "み",
            romaji: "mi",
            meaning: "M-row \"mi\" · Three stacked missiles flying neatly in formation.",
            strokes: 3,
            strokeTip: "Draw three slanted parallel strokes top-to-bottom, making the bottom one slightly longer and flatter.",
            example: { jp: "ミルク", reading: "miruku", en: "milk" }
          },
          {
            char: "ム",
            reading: "む",
            romaji: "mu",
            meaning: "M-row \"mu\" · A muscular bent arm flexing a bicep.",
            strokes: 2,
            strokeTip: "Sweep down-left then across horizontally, and anchor the right corner with a crisp downward tick.",
            example: { jp: "ムード", reading: "muudo", en: "mood" }
          },
          {
            char: "メ",
            reading: "め",
            romaji: "me",
            meaning: "M-row \"me\" · A giant X marking the spot on a pirate’s map.",
            strokes: 2,
            strokeTip: "Long curved diagonal down-left first, then cross its waist with a shorter downward-right tick.",
            example: { jp: "メニュー", reading: "menyuu", en: "menu" }
          },
          {
            char: "モ",
            reading: "も",
            romaji: "mo",
            meaning: "M-row \"mo\" · Like hiragana も, squared off into crisp modern angles.",
            strokes: 3,
            strokeTip: "Draw the two horizontal bars FIRST (top shorter, bottom wider), then drop the L-shaped vertical spine through both!",
            example: { jp: "モデル", reading: "moderu", en: "model" }
          },
          {
            char: "ヤ",
            reading: "や",
            romaji: "ya",
            meaning: "Y-row \"ya\" · A simplified angular twin of hiragana や.",
            strokes: 2,
            strokeTip: "Draw the sharp slanted horizontal hook first, then cut diagonally through it with one straight spine.",
            example: { jp: "ヤシ", reading: "yashi", en: "palm tree" }
          },
          {
            char: "ユ",
            reading: "ゆ",
            romaji: "yu",
            meaning: "Y-row \"yu\" · A yellow submarine periscope peeking over a flat surface.",
            strokes: 2,
            strokeTip: "Top-right corner (horizontal then down) first, then lay a wider flat floor underneath.",
            example: { jp: "ユニフォーム", reading: "yunifoomu", en: "uniform" }
          },
          {
            char: "ヨ",
            reading: "よ",
            romaji: "yo",
            meaning: "Y-row \"yo\" · A sideways letter E—or someone shouting \"Yo!\" with three bars.",
            strokes: 3,
            strokeTip: "Top-right corner first, middle shelf second, and bottom closing bar third.",
            example: { jp: "ヨーグルト", reading: "yooguruto", en: "yogurt" }
          }
        ],
        quiz: [
          {
            prompt: "Which romaji matches these three stacked slanted bars?",
            display: "ミ",
            options: ["ma", "mi", "mu", "me"],
            answer: "mi",
            explanation: "ミ reads \"mi\", appearing in everyday words like ミルク (miruku, milk)."
          },
          {
            prompt: "Pick the character for \"yo\".",
            display: "yo",
            options: ["ユ", "ヨ", "コ", "モ"],
            answer: "ヨ",
            explanation: "ヨ (yo) has three horizontal shelves connected along the right wall, like a reversed letter E."
          },
          {
            prompt: "How is ユ visually different from コ?",
            display: "ユ vs コ",
            options: [
              "ユ extends its bottom bar well past the right vertical wall",
              "ユ is open on the right side instead of the left",
              "ユ uses 3 strokes while コ uses 2",
              "ユ has a diagonal cross slash"
            ],
            answer: "ユ extends its bottom bar well past the right vertical wall",
            explanation: "While コ neatly aligns its top and bottom bars, ユ juts its floor outward past the right wall."
          },
          {
            prompt: "Read this café drink word aloud.",
            display: "ミルク",
            options: ["miruku", "menyuu", "mappu", "moderu"],
            answer: "miruku",
            explanation: "ミ (mi) + ル (ru) + ク (ku) reads ミルク (miruku, milk)."
          },
          {
            prompt: "Which character resembles a giant X crossing a long curved diagonal?",
            display: "me",
            options: ["ヌ", "メ", "マ", "ヤ"],
            answer: "メ",
            explanation: "メ (me) is an angular X-mark (and shares the middle cross look of メニュー, menu)."
          }
        ]
      },
      {
        id: "kata-5",
        order: 5,
        title: "R-Row, W-Row & N",
        japaneseTitle: "ラ行・ワ行・ン",
        summary:
          "Complete all 46 core katakana with the R-row (ラ・リ・ル・レ・ロ), W-row (ワ・ヲ), and the crucial nasal ending ン (n).",
        tips: [
          "Watch the subtle difference between ウ (u, has a small top center antenna) and ワ (wa, flat-topped wine glass without an antenna).",
          "ロ (ro) is a clean square box (left wall, top-right corner, bottom bar) identical in shape to the kanji 口 (mouth).",
          "Always sweep the long diagonal stroke of ン (n) UPWARD from bottom-left to top-right so it stands cleanly apart from ソ (so)!"
        ],
        items: [
          {
            char: "ラ",
            reading: "ら",
            romaji: "ra",
            meaning: "R-row \"ra\" · A rocking chair (like フ with an extra flat pillow hovering above it).",
            strokes: 2,
            strokeTip: "Short horizontal top bar first, then wider second bar bending smoothly down-left.",
            example: { jp: "ラジオ", reading: "rajio", en: "radio" }
          },
          {
            char: "リ",
            reading: "り",
            romaji: "ri",
            meaning: "R-row \"ri\" · Twin reeds standing tall—nearly identical to hiragana り.",
            strokes: 2,
            strokeTip: "Shorter straight left vertical, followed by a taller right vertical curving smoothly left at the base.",
            example: { jp: "リボン", reading: "ribon", en: "ribbon" }
          },
          {
            char: "ル",
            reading: "る",
            romaji: "ru",
            meaning: "R-row \"ru\" · Two tree roots spreading out in opposite directions.",
            strokes: 2,
            strokeTip: "Curved left root downward first, then straight right root bending sharply upward into a crisp tick.",
            example: { jp: "ルール", reading: "ruuru", en: "rule" }
          },
          {
            char: "レ",
            reading: "れ",
            romaji: "re",
            meaning: "R-row \"re\" · A single laser beam bouncing right off a mirror.",
            strokes: 1,
            strokeTip: "One stroke: straight vertical drop, crisp corner, and upward-right sweep (just the right half of ル).",
            example: { jp: "レモン", reading: "remon", en: "lemon" }
          },
          {
            char: "ロ",
            reading: "ろ",
            romaji: "ro",
            meaning: "R-row \"ro\" · A square robot mouth—and identical to the kanji 口!",
            strokes: 3,
            strokeTip: "Left vertical wall, top-right corner wall, then seal the bottom neatly left-to-right.",
            example: { jp: "ロボット", reading: "robotto", en: "robot" }
          },
          {
            char: "ワ",
            reading: "わ",
            romaji: "wa",
            meaning: "W-row \"wa\" · An empty wine glass waiting to be filled (compare with ウ!).",
            strokes: 2,
            strokeTip: "Short left vertical wall first, then top bar curving generously down-left.",
            example: { jp: "ワイン", reading: "wain", en: "wine" }
          },
          {
            char: "ヲ",
            reading: "を",
            romaji: "wo",
            meaning: "W-row \"wo\" · Like フ with a sturdy extra shelf—rarely seen outside stylized loanwords or emphasis.",
            strokes: 3,
            strokeTip: "Top bar first, shorter parallel middle bar second, then sweep down-left from the right end of the top bar.",
            example: { jp: "ヲタク", reading: "wotaku", en: "avid enthusiast" }
          },
          {
            char: "ン",
            reading: "ん",
            romaji: "n",
            meaning: "Nasal \"n\" · A wink from a one-eyed smile tilted up (like シ with only one dot!).",
            strokes: 2,
            strokeTip: "Short nearly horizontal tick at top-left, then sweep UPWARD from bottom-left to top-right!",
            example: { jp: "パン", reading: "pan", en: "bread" }
          }
        ],
        quiz: [
          {
            prompt: "Which romaji matches this 1-stroke angled character?",
            display: "レ",
            options: ["ru", "re", "ro", "ri"],
            answer: "re",
            explanation: "レ (re) is just the right-hand check-shaped leg of ル, as in レモン (remon, lemon)."
          },
          {
            prompt: "How is ワ different from ウ?",
            display: "ワ vs ウ",
            options: [
              "ウ has a short vertical tick on top; ワ has a flat top",
              "ワ has a short vertical tick on top; ウ has a flat top",
              "ワ has 4 strokes while ウ has 2",
              "ウ is closed on the bottom"
            ],
            answer: "ウ has a short vertical tick on top; ワ has a flat top",
            explanation: "ワ (wa, 2 strokes) leaves the top flat like an open wine glass; ウ (u, 3 strokes) adds a center top tick."
          },
          {
            prompt: "Read this fruity loanword aloud.",
            display: "レモン",
            options: ["remon", "ribon", "wain", "rajio"],
            answer: "remon",
            explanation: "レ (re) + モ (mo) + ン (n) reads レモン (remon, lemon)."
          },
          {
            prompt: "Which character forms a 3-stroke closed square?",
            display: "ro",
            options: ["ロ", "コ", "ヨ", "ル"],
            answer: "ロ",
            explanation: "ロ (ro) is a closed 3-stroke box, just like a robot’s mouth in ロボット (robotto)."
          },
          {
            prompt: "Which stroke direction makes ン (n) distinct from ソ (so)?",
            display: "ン",
            options: [
              "Flat top tick and an UPWARD sweep from bottom-left",
              "Steep top tick and a DOWNWARD sweep from top-right",
              "Two vertical ticks at the top",
              "A single downward vertical pillar"
            ],
            answer: "Flat top tick and an UPWARD sweep from bottom-left",
            explanation: "Like シ, ン uses a flatter tick and sweeps UPWARD from bottom-left to top-right."
          }
        ]
      },
      {
        id: "kata-6",
        order: 6,
        title: "Voiced Katakana & Café Loanwords",
        japaneseTitle: "ガザダバパ行・カフェのことば",
        summary:
          "Apply dakuten (゛) and handakuten (゜) to katakana rows (ガ・ザ・ダ・バ・パ) and read real café and restaurant loanwords instantly.",
        tips: [
          "Just like hiragana, dakuten (゛, +2 strokes) turns カ→ガ, サ→ザ, タ→ダ, ハ→バ, while handakuten (゜, +1 stroke) turns ハ→パ.",
          "In katakana loanwords, you will constantly see ジ (ji), ズ (zu), デ (de), and ド (do) standing in for English J, Z, D, and voiced TH sounds.",
          "Remember that コーヒー (koohii, coffee) and メニュー (menyuu, menu) use the long dash ー to hold vowel sounds smoothly."
        ],
        items: [
          {
            char: "ガ",
            reading: "が",
            romaji: "ga",
            meaning: "G-row \"ga\" · カ + dakuten (゛) voices \"ka\" into \"ga\".",
            strokes: 4,
            strokeTip: "Draw angular カ (2 strokes), then place two crisp dakuten ticks at the top right.",
            example: { jp: "ガラス", reading: "garasu", en: "glass (material)" }
          },
          {
            char: "ギ",
            reading: "ぎ",
            romaji: "gi",
            meaning: "G-row \"gi\" · キ + dakuten (゛) voices \"ki\" into hard \"gi\".",
            strokes: 5,
            strokeTip: "Write キ (3 strokes) cleanly, then add two dakuten dashes at the upper right.",
            example: { jp: "ギター", reading: "gitaa", en: "guitar" }
          },
          {
            char: "ザ",
            reading: "ざ",
            romaji: "za",
            meaning: "Z-row \"za\" · サ + dakuten (゛) voices \"sa\" into \"za\".",
            strokes: 5,
            strokeTip: "Draw サ (3 strokes) first, then add two dakuten marks above the right shoulder.",
            example: { jp: "ピザ", reading: "piza", en: "pizza" }
          },
          {
            char: "ジ",
            reading: "じ",
            romaji: "ji",
            meaning: "Z-row \"ji\" · シ + dakuten (゛) produces \"ji\" (used in ジュース and オレンジ).",
            strokes: 5,
            strokeTip: "Write シ (3 strokes) with an upward sweep, then tuck two dakuten dashes at the top right.",
            example: { jp: "オレンジ", reading: "orenji", en: "orange" }
          },
          {
            char: "ズ",
            reading: "ず",
            romaji: "zu",
            meaning: "Z-row \"zu\" · ス + dakuten (゛) gives \"zu\" (often ending English \"-se/-s\" words like cheese).",
            strokes: 4,
            strokeTip: "Draw ス (2 strokes) first, then add two dakuten ticks at the upper right.",
            example: { jp: "チーズ", reading: "chiizu", en: "cheese" }
          },
          {
            char: "ダ",
            reading: "だ",
            romaji: "da",
            meaning: "D-row \"da\" · タ + dakuten (゛) voices \"ta\" into \"da\".",
            strokes: 5,
            strokeTip: "Complete タ (3 strokes), then finish with two dakuten ticks at the upper right.",
            example: { jp: "サラダ", reading: "sarada", en: "salad" }
          },
          {
            char: "デ",
            reading: "で",
            romaji: "de",
            meaning: "D-row \"de\" · テ + dakuten (゛) voices \"te\" into \"de\".",
            strokes: 5,
            strokeTip: "Draw テ (3 strokes) first, then place two dakuten ticks beside the top bar.",
            example: { jp: "デザート", reading: "dezaato", en: "dessert" }
          },
          {
            char: "ド",
            reading: "ど",
            romaji: "do",
            meaning: "D-row \"do\" · ト + dakuten (゛) voices \"to\" into \"do\".",
            strokes: 4,
            strokeTip: "Write ト (2 strokes), then place two dakuten dashes at the upper right.",
            example: { jp: "ドア", reading: "doa", en: "door" }
          },
          {
            char: "バ",
            reading: "ば",
            romaji: "ba",
            meaning: "B-row \"ba\" · ハ + dakuten (゛) voices \"ha\" into \"ba\".",
            strokes: 4,
            strokeTip: "Draw ハ (2 strokes), then finish with two dakuten dashes at the upper right.",
            example: { jp: "バナナ", reading: "banana", en: "banana" }
          },
          {
            char: "ブ",
            reading: "ぶ",
            romaji: "bu",
            meaning: "B-row \"bu\" · フ + dakuten (゛) voices \"fu\" into \"bu\".",
            strokes: 3,
            strokeTip: "Sweep フ (1 stroke), then tuck two dakuten ticks in the upper right.",
            example: { jp: "テーブル", reading: "teeburu", en: "table" }
          },
          {
            char: "パ",
            reading: "ぱ",
            romaji: "pa",
            meaning: "P-row \"pa\" · ハ + handakuten (゜) gives crisp \"pa\".",
            strokes: 3,
            strokeTip: "Write ハ (2 strokes), then draw one neat open circle (゜) at the top right.",
            example: { jp: "パスタ", reading: "pasuta", en: "pasta" }
          },
          {
            char: "ポ",
            reading: "ぽ",
            romaji: "po",
            meaning: "P-row \"po\" · ホ + handakuten (゜) gives crisp \"po\".",
            strokes: 5,
            strokeTip: "Draw ホ (4 strokes), then add one crisp handakuten circle at the upper right.",
            example: { jp: "ポテト", reading: "poteto", en: "fries / potato" }
          },
          {
            char: "コーヒー",
            reading: "こーひー",
            romaji: "koohii",
            meaning: "Café essential · \"coffee\" (stretches both \"o\" and \"i\" with long vowel dashes).",
            strokes: 6,
            strokeTip: "Keep the horizontal ー dashes centered vertically between コ and ヒ.",
            example: { jp: "ホットコーヒーをください", reading: "hotto koohii o kudasai", en: "A hot coffee, please" }
          },
          {
            char: "パン",
            reading: "ぱん",
            romaji: "pan",
            meaning: "Bakery essential · \"bread / pastry\" (uses handakuten パ + nasal ン).",
            strokes: 5,
            strokeTip: "Sweep ン cleanly upward after writing パ (3 strokes) with its crisp top-right circle.",
            example: { jp: "おいしいパン", reading: "oishii pan", en: "delicious bread" }
          },
          {
            char: "メニュー",
            reading: "めにゅー",
            romaji: "menyuu",
            meaning: "Café essential · \"menu\" (combines ニ + mini ュ + long dash ー).",
            strokes: 7,
            strokeTip: "Draw half-size ュ tucked low beside ニ before extending the final ー vowel dash.",
            example: { jp: "メニューをみます", reading: "menyuu o mimasu", en: "I look at the menu" }
          },
          {
            char: "チーズ",
            reading: "ちーず",
            romaji: "chiizu",
            meaning: "Café & sandwich word · \"cheese\" (チ + long dash ー + voiced ズ).",
            strokes: 8,
            strokeTip: "Hold the \"ii\" vowel with ー after チ (3 strokes), then finish crisply with ズ (4 strokes).",
            example: { jp: "チーズケーキ", reading: "chiizukeeki", en: "cheesecake" }
          },
          {
            char: "ピザ",
            reading: "ぴざ",
            romaji: "piza",
            meaning: "Food loanword · \"pizza\" (pairs handakuten ピ with voiced ザ).",
            strokes: 8,
            strokeTip: "Contrast the small circle on ピ (3 strokes) with the two dakuten dashes on ザ (5 strokes).",
            example: { jp: "チーズピザ", reading: "chiizu piza", en: "cheese pizza" }
          },
          {
            char: "ハンバーガー",
            reading: "はんばーがー",
            romaji: "hanbaagaa",
            meaning: "Diner classic · \"hamburger\" (uses both バ and ガ plus two long vowel dashes).",
            strokes: 14,
            strokeTip: "Keep ハ and バ clearly spaced around ン, and draw crisp long dashes after バ and ガ.",
            example: { jp: "ハンバーガーとコーヒー", reading: "hanbaagaa to koohii", en: "a hamburger and coffee" }
          }
        ],
        quiz: [
          {
            prompt: "What does this everyday café word mean?",
            display: "パン",
            options: ["coffee", "bread", "menu", "butter"],
            answer: "bread",
            explanation: "パン (pan, borrowed from Portuguese pão) means bread or bakery pastry."
          },
          {
            prompt: "Read this popular café drink aloud.",
            display: "コーヒー",
            options: ["koohii", "kaahaa", "koora", "chiizu"],
            answer: "koohii",
            explanation: "コ (ko) + ー + ヒ (hi) + ー stretches both vowels into \"koohii\" (coffee)."
          },
          {
            prompt: "Which katakana pairs with ゜ (handakuten) to write ピ in ピザ?",
            display: "ピ",
            options: ["ヒ", "ビ", "ミ", "チ"],
            answer: "ヒ",
            explanation: "Adding the small handakuten circle (゜) to ヒ (hi) turns it into ピ (pi)."
          },
          {
            prompt: "Select the correct katakana spelling for \"menu\".",
            display: "menyuu",
            options: ["メニュー", "メニュウ", "マニュー", "ミニュ"],
            answer: "メニュー",
            explanation: "メニュー pairs メ (me) + ニ + mini ュ (nyu) + long vowel dash ー (u)."
          },
          {
            prompt: "Read this voiced food item aloud.",
            display: "チーズ",
            options: ["chiizu", "shiizu", "chizu", "chiisu"],
            answer: "chiizu",
            explanation: "チ (chi) + ー (long ii) + ズ (zu) reads チーズ (chiizu, cheese)."
          }
        ]
      },
      {
        id: "kata-7",
        order: 7,
        title: "Look-Alike Traps & Long Vowel Dash",
        japaneseTitle: "にているカタカナ・ちょうおんぷ",
        summary:
          "Eliminate the most common katakana reading mix-ups (シ vs ツ, ソ vs ン, ク vs ケ vs タ) and master the long vowel dash ー and small ッ.",
        tips: [
          "The Golden Line-Up Rule: in シ and ン, align the short ticks on the LEFT and sweep UPWARD; in ツ and ソ, align the short ticks along the TOP and sweep DOWNWARD!",
          "Compare the K/T look-alikes: ク is a plain blade, ケ sticks out a horizontal crossbar to the right, and タ drops a small dot/tick across the inside.",
          "The long vowel dash ー (chouonpu) always matches the orientation of text: horizontal (ー) in left-to-right text and vertical (｜) in vertical signs."
        ],
        items: [
          {
            char: "シ",
            reading: "し",
            romaji: "shi",
            meaning: "Look-alike trap \"shi\" · Two ticks stacked along the LEFT; long stroke sweeps UPWARD.",
            strokes: 3,
            strokeTip: "Think \"SHE looks UP\": align the two ticks vertically on the left wall and flick the third stroke UP-right.",
            example: { jp: "シャツ", reading: "shatsu", en: "shirt" }
          },
          {
            char: "ツ",
            reading: "つ",
            romaji: "tsu",
            meaning: "Look-alike trap \"tsu\" · Two ticks side by side on TOP; long stroke sweeps DOWNWARD.",
            strokes: 3,
            strokeTip: "Think \"TSUnami crashes DOWN\": place two steep ticks side by side along the ceiling and sweep DOWN-left.",
            example: { jp: "シャツ", reading: "shatsu", en: "shirt" }
          },
          {
            char: "ソ",
            reading: "そ",
            romaji: "so",
            meaning: "Look-alike trap \"so\" · One steep tick on TOP; long stroke drops DOWNWARD from top-right.",
            strokes: 2,
            strokeTip: "Just like ツ with one tick instead of two: top-left steep tick pointing down, then sweep DOWN-left.",
            example: { jp: "ソファー", reading: "sofaa", en: "sofa" }
          },
          {
            char: "ン",
            reading: "ん",
            romaji: "n",
            meaning: "Look-alike trap \"n\" · One flatter tick on LEFT; long stroke sweeps UPWARD from bottom-left.",
            strokes: 2,
            strokeTip: "Just like シ with one tick instead of two: flatter top-left tick, then sweep UP-right.",
            example: { jp: "レモン", reading: "remon", en: "lemon" }
          },
          {
            char: "ク",
            reading: "く",
            romaji: "ku",
            meaning: "Blade trap \"ku\" · Clean 2-stroke blade with NO crossbar and NO inner crossing tick.",
            strokes: 2,
            strokeTip: "Short down-left slant, then top bar curving down-left—keep the inner belly completely empty.",
            example: { jp: "クラス", reading: "kurasu", en: "class" }
          },
          {
            char: "ケ",
            reading: "け",
            romaji: "ke",
            meaning: "Blade trap \"ke\" · Tipped K with a horizontal crossbar extending past the right curve.",
            strokes: 3,
            strokeTip: "Unlike ク, the middle bar sticks horizontally out to the right before the third stroke drops from its center.",
            example: { jp: "ケーキ", reading: "keeki", en: "cake" }
          },
          {
            char: "タ",
            reading: "た",
            romaji: "ta",
            meaning: "Blade trap \"ta\" · Like ク, except a crisp third tick crosses the inner curve.",
            strokes: 3,
            strokeTip: "Write ク first, then add the short downward-right tag crossing inside the belly.",
            example: { jp: "タクシー", reading: "takushii", en: "taxi" }
          },
          {
            char: "ー",
            reading: "ー",
            romaji: "long vowel",
            meaning: "Chouonpu (long dash) · Stretches whichever vowel came right before it for an extra beat.",
            strokes: 1,
            strokeTip: "Draw one straight crisp horizontal bar centered across the middle of the character box.",
            example: { jp: "ノート", reading: "nooto", en: "notebook" }
          },
          {
            char: "ッ",
            reading: "っ",
            romaji: "small tsu (pause)",
            meaning: "Sokuon (small ッ) · Written half-size to pause for one beat and double the next consonant.",
            strokes: 3,
            strokeTip: "Write ツ at roughly half-size tucked neatly into the lower-left area of the box.",
            example: { jp: "カップ", reading: "kappu", en: "cup / mug" }
          },
          {
            char: "コップ",
            reading: "こっぷ",
            romaji: "koppu",
            meaning: "Practical combo · \"drinking glass / tumbler\" combining コ + small ッ + handakuten プ.",
            strokes: 7,
            strokeTip: "Make ッ clearly smaller than コ (2 strokes) and プ (2 strokes) so it reads \"koppu\" rather than \"kotsupu\".",
            example: { jp: "みずのコップ", reading: "mizu no koppu", en: "a glass of water" }
          }
        ],
        quiz: [
          {
            prompt: "Which of these two characters puts both short ticks side by side along the top?",
            display: "シ vs ツ",
            options: ["ツ", "シ", "ン", "ソ"],
            answer: "ツ",
            explanation: "ツ (tsu) aligns its two ticks side by side across the top and sweeps downward; シ aligns them on the left."
          },
          {
            prompt: "Read this everyday clothing item that tests both シ and ツ!",
            display: "シャツ",
            options: ["shatsu", "tsusha", "shanso", "sosha"],
            answer: "shatsu",
            explanation: "シ + ャ = sha, followed by ツ = tsu, spelling シャツ (shatsu, shirt)."
          },
          {
            prompt: "Which character in the ク・ケ・タ trio puts a crossing tick inside the curved belly?",
            display: "ク vs ケ vs タ",
            options: ["タ", "ク", "ケ", "ワ"],
            answer: "タ",
            explanation: "タ (ta) looks like ク with a small crossing tick placed inside its belly."
          },
          {
            prompt: "What does the dash ー do in words like ノート or ケーキ?",
            display: "ー",
            options: [
              "Doubles the length of the preceding vowel",
              "Adds a silent consonant pause",
              "Marks a word boundary between nouns",
              "Turns the sound into a nasal \"n\""
            ],
            answer: "Doubles the length of the preceding vowel",
            explanation: "Chouonpu (ー) stretches the preceding vowel for one extra beat: ノ (no) + ー -> noo."
          },
          {
            prompt: "Choose the correct reading of this café/kitchen item.",
            display: "コップ",
            options: ["koppu", "kotsupu", "kobbu", "soppu"],
            answer: "koppu",
            explanation: "Small ッ doubles the \"p\" of プ, giving コップ (koppu, drinking glass)."
          }
        ]
      }
    ]
  },
  {
    id: "script-kanji",
    scriptKey: "kanji",
    title: "Kanji Foundations",
    japaneseTitle: "かんじ",
    badge: "6 Sub-Lessons · 60 Kanji",
    description:
      "Learn all 60 core starter kanji organized by real-world theme—numbers, time, people, directions, nature, and daily verbs—with onyomi, kunyomi, stroke tips, and compound words.",
    subLessons: [
      {
        id: "kanji-1",
        order: 1,
        title: "Numbers & Money",
        japaneseTitle: "かず・おかね",
        summary:
          "Master all 14 foundational number and currency kanji (一 through 十, plus 百・千・万・円) so prices, dates, and quantities click immediately.",
        tips: [
          "Always keep track of the 10,000 unit 万 (man): Japanese groups big numbers by four digits, so 10,000 is 一万 (ichiman), not \"ten thousand\".",
          "Watch out for the sound changes on 百 (hyaku): 三百 becomes さんびゃく (sanbyaku), 六百 becomes ろっぴゃく (roppyaku), and 八百 becomes はっぴゃく (happyaku).",
          "Use onyomi readings when counting abstractly or building compounds (三月 sangatsu), and kunyomi native counters with つ (一つ hitotsu, 二つ futatsu)."
        ],
        items: [
          {
            char: "一",
            reading: "イチ・イツ / ひと・ひとつ",
            romaji: "ichi, itsu / hito, hitotsu",
            meaning: "one",
            strokes: 1,
            strokeTip: "One crisp horizontal stroke left-to-right with a slight upward tilt and steady finish.",
            example: { jp: "一つ", reading: "ひとつ", en: "one (thing)" }
          },
          {
            char: "二",
            reading: "ニ / ふた・ふたつ",
            romaji: "ni / futa, futatsu",
            meaning: "two",
            strokes: 2,
            strokeTip: "Shorter top bar first, wider bottom base second—keep them neatly balanced.",
            example: { jp: "二人", reading: "ふたり", en: "two people" }
          },
          {
            char: "三",
            reading: "サン / み・みつ・みっつ",
            romaji: "san / mi, mittsu",
            meaning: "three",
            strokes: 3,
            strokeTip: "Medium top bar, slightly shorter middle bar, and longest sturdy bottom bar.",
            example: { jp: "三月", reading: "さんがつ", en: "March" }
          },
          {
            char: "四",
            reading: "シ / よ・よつ・よっつ・よん",
            romaji: "shi / yo, yottsu, yon",
            meaning: "four",
            strokes: 5,
            strokeTip: "Outer box sides (left, then top-right), draw the two small inner legs, and seal the bottom floor last.",
            example: { jp: "四月", reading: "しがつ", en: "April" }
          },
          {
            char: "五",
            reading: "ゴ / いつ・いつつ",
            romaji: "go / itsu, itsutsu",
            meaning: "five",
            strokes: 4,
            strokeTip: "Top bar, slanted center vertical down, bent middle-right step, then wide bottom floor.",
            example: { jp: "五時", reading: "ごじ", en: "5 o’clock" }
          },
          {
            char: "六",
            reading: "ロク / む・むつ・むっつ",
            romaji: "roku / mu, muttsu",
            meaning: "six",
            strokes: 4,
            strokeTip: "Top dot, wide horizontal roof, left leg sweeping out, and right supporting dot.",
            example: { jp: "六月", reading: "ろくがつ", en: "June" }
          },
          {
            char: "七",
            reading: "シチ / なな・ななつ",
            romaji: "shichi / nana, nanatsu",
            meaning: "seven",
            strokes: 2,
            strokeTip: "Tilted horizontal slash first, then drop cleanly through it curving into a flat tail and upward hook.",
            example: { jp: "七時", reading: "しちじ", en: "7 o’clock" }
          },
          {
            char: "八",
            reading: "ハチ / や・やつ・やっつ",
            romaji: "hachi / ya, yattsu",
            meaning: "eight",
            strokes: 2,
            strokeTip: "Left sweep down-left first, then a slightly taller stroke starting higher and flaring down-right.",
            example: { jp: "八百円", reading: "はっぴゃくえん", en: "800 yen" }
          },
          {
            char: "九",
            reading: "キュウ・ク / ここの・ここのつ",
            romaji: "kyuu, ku / kokono, kokonotsu",
            meaning: "nine",
            strokes: 2,
            strokeTip: "Curved vertical down-left first, then cross it horizontally, bend down, and flick upward at the corner.",
            example: { jp: "九月", reading: "くがつ", en: "September" }
          },
          {
            char: "十",
            reading: "ジュウ・ジッ / とお・と",
            romaji: "juu, ji / too, to",
            meaning: "ten",
            strokes: 2,
            strokeTip: "Horizontal bar left-to-right first, followed by a crisp centered vertical pillar straight down.",
            example: { jp: "十分", reading: "じゅっぷん", en: "ten minutes" }
          },
          {
            char: "百",
            reading: "ヒャク / もも",
            romaji: "hyaku / momo",
            meaning: "hundred",
            strokes: 6,
            strokeTip: "Top ceiling bar, short slant tick, then draw the four-stroke inner sun box (日) beneath.",
            example: { jp: "百円", reading: "ひゃくえん", en: "100 yen" }
          },
          {
            char: "千",
            reading: "セン / ち",
            romaji: "sen / chi",
            meaning: "thousand",
            strokes: 3,
            strokeTip: "Short sweeping roof tick down-left, long crossbar, then straight vertical pillar through the center.",
            example: { jp: "千円", reading: "せんえん", en: "1,000 yen" }
          },
          {
            char: "万",
            reading: "マン・バン / よろず",
            romaji: "man, ban / yorozu",
            meaning: "ten thousand",
            strokes: 3,
            strokeTip: "Long top bar, curved hooked leg off the vertical middle, then graceful sweep down-left.",
            example: { jp: "一万円", reading: "いちまんえん", en: "10,000 yen" }
          },
          {
            char: "円",
            reading: "エン / まる・まるい",
            romaji: "en / maru, marui",
            meaning: "yen / circle",
            strokes: 4,
            strokeTip: "Left outer wall, top-right hooked wall, inner top vertical divider, then horizontal crossbar sealing the top.",
            example: { jp: "五百円", reading: "ごひゃくえん", en: "500 yen" }
          }
        ],
        quiz: [
          {
            prompt: "How do you read this price tag aloud?",
            display: "五百円",
            options: ["ごひゃくえん", "ごせんえん", "ごじゅうえん", "いつひゃくえん"],
            answer: "ごひゃくえん",
            explanation: "五 (go, 5) + 百 (hyaku, 100) + 円 (en, yen) reads ごひゃくえん (500 yen)."
          },
          {
            prompt: "How much money does 一万円 represent?",
            display: "一万円",
            options: ["1,000 yen", "10,000 yen", "100,000 yen", "100 yen"],
            answer: "10,000 yen",
            explanation: "万 (man) stands for ten thousand, so 一万円 (ichiman-en) is 10,000 yen."
          },
          {
            prompt: "Select the correct reading for September.",
            display: "九月",
            options: ["きゅうがつ", "くがつ", "しちがつ", "ここのがつ"],
            answer: "くがつ",
            explanation: "In month names, September uses the short reading く: 九月 (kugatsu)."
          },
          {
            prompt: "Which kanji means \"four\" and takes 5 strokes?",
            display: "four",
            options: ["四", "五", "六", "円"],
            answer: "四",
            explanation: "四 (shi / yon, four) encloses two inner legs inside a 5-stroke frame."
          },
          {
            prompt: "Choose the correct sound-shifted reading for 800 yen.",
            display: "八百円",
            options: ["はちひゃくえん", "はっぴゃくえん", "やっぴゃくえん", "はちびゃくえん"],
            answer: "はっぴゃくえん",
            explanation: "八 + 百 contracts and shifts to はっぴゃく (happyaku), giving はっぴゃくえん (800 yen)."
          }
        ]
      },
      {
        id: "kanji-2",
        order: 2,
        title: "Days, Time & Calendar",
        japaneseTitle: "ひにち・じかん",
        summary:
          "Read every day of the week (日・月・火・水・木・金・土) and tell hours, minutes, years, and \"now\" using 年・時・分・半・今.",
        tips: [
          "The seven days of the week pair sun, moon, fire, water, wood, gold, and earth with 曜日 (youbi)—memorize the element order!",
          "Watch out for the special combined reading 今日 (きょう, kyou = today), even though 今 alone is いま and 日 alone is ひ/にち.",
          "Don’t confuse the stroke order of 火 (fire): draw the two outer sparks FIRST before drawing the central 人 legs!"
        ],
        items: [
          {
            char: "日",
            reading: "ニチ・ジツ / ひ・か",
            romaji: "nichi, jitsu / hi, ka",
            meaning: "day / sun",
            strokes: 4,
            strokeTip: "Left vertical wall, top-right wall, middle divider bar, and bottom floor last.",
            example: { jp: "日曜日", reading: "にちようび", en: "Sunday" }
          },
          {
            char: "月",
            reading: "ゲツ・ガツ / つき",
            romaji: "getsu, gatsu / tsuki",
            meaning: "month / moon",
            strokes: 4,
            strokeTip: "Curved left leg, top-right hooked leg, then two balanced inner horizontal rungs.",
            example: { jp: "月曜日", reading: "げつようび", en: "Monday" }
          },
          {
            char: "火",
            reading: "カ / ひ",
            romaji: "ka / hi",
            meaning: "fire",
            strokes: 4,
            strokeTip: "Place both outer sparks (left tick, right slant) BEFORE drawing the central 人 legs!",
            example: { jp: "火曜日", reading: "かようび", en: "Tuesday" }
          },
          {
            char: "水",
            reading: "スイ / みず",
            romaji: "sui / mizu",
            meaning: "water",
            strokes: 4,
            strokeTip: "Hooked central river spine first, left wing (1 stroke!), then two strokes forming the right splash.",
            example: { jp: "水曜日", reading: "すいようび", en: "Wednesday" }
          },
          {
            char: "木",
            reading: "モク・ボク / き・こ",
            romaji: "moku, boku / ki, ko",
            meaning: "tree / wood",
            strokes: 4,
            strokeTip: "Horizontal branches, vertical trunk straight down, then left and right roots flaring outward.",
            example: { jp: "木曜日", reading: "もくようび", en: "Thursday" }
          },
          {
            char: "金",
            reading: "キン・コン / かね・かな",
            romaji: "kin, kon / kane, kana",
            meaning: "gold / money / metal",
            strokes: 8,
            strokeTip: "Peaked 人 roof, two horizontal shelves, central vertical pin, two nuggets, and wide base bar.",
            example: { jp: "金曜日", reading: "きんようび", en: "Friday" }
          },
          {
            char: "土",
            reading: "ド・ト / つち",
            romaji: "do, to / tsuchi",
            meaning: "earth / soil",
            strokes: 3,
            strokeTip: "Short upper bar, vertical post through center, and wide sturdy ground floor.",
            example: { jp: "土曜日", reading: "どようび", en: "Saturday" }
          },
          {
            char: "年",
            reading: "ネン / とし",
            romaji: "nen / toshi",
            meaning: "year",
            strokes: 6,
            strokeTip: "Slanted top tick and bar, middle shelf, short left peg, bottom ground bar, and central vertical pillar LAST.",
            example: { jp: "来年", reading: "らいねん", en: "next year" }
          },
          {
            char: "時",
            reading: "ジ / とき",
            romaji: "ji / toki",
            meaning: "time / hour",
            strokes: 10,
            strokeTip: "Narrow 日 on the left, then 土 above 寸 (temple radical 寺) neatly stacked on the right.",
            example: { jp: "時間", reading: "じかん", en: "time" }
          },
          {
            char: "分",
            reading: "ブン・フン・プン / わける・わかる",
            romaji: "bun, fun, pun / wakeru, wakaru",
            meaning: "minute / part / understand",
            strokes: 4,
            strokeTip: "Wide 八 roof opening above, then two-stroke knife (刀) tucked cleanly underneath.",
            example: { jp: "五分", reading: "ごふん", en: "five minutes" }
          },
          {
            char: "半",
            reading: "ハン / なかば",
            romaji: "han / nakaba",
            meaning: "half",
            strokes: 5,
            strokeTip: "Two upper ticks facing inward, shorter top bar, wider lower bar, and long center slice LAST.",
            example: { jp: "三時半", reading: "さんじはん", en: "3:30" }
          },
          {
            char: "今",
            reading: "コン・キン / いま",
            romaji: "kon, kin / ima",
            meaning: "now",
            strokes: 4,
            strokeTip: "Wide 人 roof, tiny horizontal dash beneath the peak, then angular hook sweeping down-left.",
            example: { jp: "今日", reading: "きょう", en: "today" }
          }
        ],
        quiz: [
          {
            prompt: "Which day of the week is represented by this kanji?",
            display: "水曜日",
            options: ["Tuesday", "Wednesday", "Thursday", "Saturday"],
            answer: "Wednesday",
            explanation: "水 (sui, water) + 曜日 (youbi) is 水曜日 (suiyoubi), Wednesday."
          },
          {
            prompt: "Read this clock time aloud.",
            display: "三時半",
            options: ["さんじはん", "さんふん", "さんじぶん", "みっつはん"],
            answer: "さんじはん",
            explanation: "三 (san) + 時 (ji, o’clock) + 半 (han, half) reads さんじはん (3:30)."
          },
          {
            prompt: "How is 今日 pronounced in natural Japanese?",
            display: "今日",
            options: ["いまひ", "こんにち", "きょう", "こんげつ"],
            answer: "きょう",
            explanation: "今日 is a classic compound reading pronounced きょう (kyou), meaning today."
          },
          {
            prompt: "Which kanji means \"earth / soil\" and marks Saturday?",
            display: "earth / Saturday",
            options: ["木", "金", "土", "火"],
            answer: "土",
            explanation: "土 (do / tsuchi, 3 strokes) means earth/soil and forms 土曜日 (doyoubi, Saturday)."
          },
          {
            prompt: "Which stroke is written LAST when drawing 年 (year)?",
            display: "年",
            options: [
              "The long central vertical pillar",
              "The slanted top-left tick",
              "The middle horizontal shelf",
              "The wide bottom ground bar"
            ],
            answer: "The long central vertical pillar",
            explanation: "In 年 (6 strokes), you build the top and horizontal shelves first and spear straight down the center vertical pillar last."
          }
        ]
      },
      {
        id: "kanji-3",
        order: 3,
        title: "People, School & Places",
        japaneseTitle: "ひと・がっこう・ばしょ",
        summary:
          "Identify people, relationships, countries, and campus landmarks with 人・子・私・友・国・学・校・先・生・駅.",
        tips: [
          "Combining 先 (ahead) + 生 (life) makes 先生 (sensei, teacher)—literally \"one who walked ahead in life\".",
          "Notice the enclosure rule in 国 (country): draw the outer left and top-right walls first, write 玉 inside, and seal the bottom border LAST!",
          "Learn the common compound 学生 (gakusei, student) and 学校 (gakkou, school)—note how 学 + 校 contracts to がっこう with small っ."
        ],
        items: [
          {
            char: "人",
            reading: "ジン・ニン / ひと",
            romaji: "jin, nin / hito",
            meaning: "person",
            strokes: 2,
            strokeTip: "Graceful left leg sweeping down first, then attach the right leg slightly below the top tip.",
            example: { jp: "日本人", reading: "にほんじん", en: "Japanese person" }
          },
          {
            char: "子",
            reading: "シ・ス / こ",
            romaji: "shi, su / ko",
            meaning: "child",
            strokes: 3,
            strokeTip: "Top bent roof, hooked curved spine down the middle, and wide outstretched arms LAST.",
            example: { jp: "子ども", reading: "こども", en: "child" }
          },
          {
            char: "私",
            reading: "シ / わたくし・わたし",
            romaji: "shi / watakushi, watashi",
            meaning: "I / private",
            strokes: 7,
            strokeTip: "Five-stroke grain radical (禾) on the left, followed by the compact two-stroke ム on the right.",
            example: { jp: "私", reading: "わたし", en: "I / me" }
          },
          {
            char: "友",
            reading: "ユウ / とも",
            romaji: "yuu / tomo",
            meaning: "friend",
            strokes: 4,
            strokeTip: "Horizontal bar, sweeping diagonal down-left, then two-stroke 又 resting beneath.",
            example: { jp: "友だち", reading: "ともだち", en: "friend" }
          },
          {
            char: "国",
            reading: "コク / くに",
            romaji: "koku / kuni",
            meaning: "country",
            strokes: 8,
            strokeTip: "Draw left and top-right walls first, complete the jewel (玉) inside, and close the bottom border LAST.",
            example: { jp: "外国", reading: "がいこく", en: "foreign country" }
          },
          {
            char: "学",
            reading: "ガク / まなぶ",
            romaji: "gaku / manabu",
            meaning: "study / learning",
            strokes: 8,
            strokeTip: "Three top sparks left-to-right, wide two-stroke roof cover (冖), then nest 子 firmly inside.",
            example: { jp: "学生", reading: "がくせい", en: "student" }
          },
          {
            char: "校",
            reading: "コウ",
            romaji: "kou",
            meaning: "school",
            strokes: 10,
            strokeTip: "Slim tree radical (木) on the left, then lid (亠), wings (ハ), and crossed legs (メ) on the right.",
            example: { jp: "学校", reading: "がっこう", en: "school" }
          },
          {
            char: "先",
            reading: "セン / さき・まず",
            romaji: "sen / saki, mazu",
            meaning: "ahead / previous",
            strokes: 6,
            strokeTip: "Left slant, top bar, center vertical, wide horizontal seat, then two curved legs (儿) underneath.",
            example: { jp: "先生", reading: "せんせい", en: "teacher" }
          },
          {
            char: "生",
            reading: "セイ・ショウ / いきる・うまれる・なま",
            romaji: "sei, shou / ikiru, umareru, nama",
            meaning: "life / birth / raw",
            strokes: 5,
            strokeTip: "Left slant, top bar, vertical spine straight down, middle bar, and wide sturdy ground floor.",
            example: { jp: "生活", reading: "せいかつ", en: "daily life" }
          },
          {
            char: "駅",
            reading: "エキ",
            romaji: "eki",
            meaning: "train station",
            strokes: 14,
            strokeTip: "Ten-stroke horse (馬) compressed gracefully on the left, paired with four-stroke 尺 on the right.",
            example: { jp: "東京駅", reading: "とうきょうえき", en: "Tokyo Station" }
          }
        ],
        quiz: [
          {
            prompt: "What does this compound word mean?",
            display: "先生",
            options: ["student", "teacher", "school", "friend"],
            answer: "teacher",
            explanation: "先 (sen, ahead) + 生 (sei, life) reads せんせい (sensei), meaning teacher."
          },
          {
            prompt: "Read this everyday campus word aloud.",
            display: "学校",
            options: ["がくこう", "がっこう", "がくせい", "こうこう"],
            answer: "がっこう",
            explanation: "学 (gaku) + 校 (kou) contracts to がっこう (gakkou, school)."
          },
          {
            prompt: "Which kanji means \"train station\"?",
            display: "eki",
            options: ["国", "校", "駅", "友"],
            answer: "駅",
            explanation: "駅 (eki, 14 strokes) pairs the horse radical (馬) on the left with 尺 on the right to mean train station."
          },
          {
            prompt: "How do you read 日本人?",
            display: "日本人",
            options: ["にほんひと", "にほんじん", "にほんにん", "にちほんじん"],
            answer: "にほんじん",
            explanation: "Nationality suffixes attach じん (jin) to the country name: 日本人 = にほんじん (Japanese person)."
          },
          {
            prompt: "What is the last stroke when writing the enclosure kanji 国?",
            display: "国",
            options: [
              "The bottom horizontal closing border",
              "The dot inside 玉",
              "The left outer vertical wall",
              "The top-right corner wall"
            ],
            answer: "The bottom horizontal closing border",
            explanation: "Always draw the inner contents (玉) before sealing the bottom floor of an enclosing box like 国."
          }
        ]
      },
      {
        id: "kanji-4",
        order: 4,
        title: "Directions & Positions",
        japaneseTitle: "ほうこう・いち",
        summary:
          "Navigate maps, buildings, and schedules using the seven essential position and direction kanji: 上・下・中・右・左・前・後.",
        tips: [
          "Tell 右 (right) and 左 (left) apart by both inner radical AND first stroke: 右 starts with the SLANTED stroke and holds a mouth (口); 左 starts with the HORIZONTAL bar and holds 工!",
          "Watch the directional pairs in compounds: 午前 (gozen, A.M. / before noon) vs 午後 (gogo, P.M. / after noon).",
          "In 上 (up) and 中 (middle), pay attention to vertical order: 上 starts with its vertical spine first, while 中 draws the box 口 before spearing down the center."
        ],
        items: [
          {
            char: "上",
            reading: "ジョウ / うえ・あがる・のぼる",
            romaji: "jou / ue, agaru, noboru",
            meaning: "up / above",
            strokes: 3,
            strokeTip: "Vertical spine FIRST, short right branch halfway up, and wide flat floor last.",
            example: { jp: "上手", reading: "じょうず", en: "skillful" }
          },
          {
            char: "下",
            reading: "カ・ゲ / した・さがる・くだる",
            romaji: "ka, ge / shita, sagaru, kudaru",
            meaning: "down / below",
            strokes: 3,
            strokeTip: "Top ceiling bar first, vertical drop from the center, and short downward dot off the stem.",
            example: { jp: "地下鉄", reading: "ちかてつ", en: "subway" }
          },
          {
            char: "中",
            reading: "チュウ / なか",
            romaji: "chuu / naka",
            meaning: "middle / inside",
            strokes: 4,
            strokeTip: "Draw the three-stroke wide box (口) first, then spear cleanly straight down the middle!",
            example: { jp: "中", reading: "なか", en: "inside" }
          },
          {
            char: "右",
            reading: "ウ・ユウ / みぎ",
            romaji: "u, yuu / migi",
            meaning: "right (direction)",
            strokes: 5,
            strokeTip: "Slanted diagonal stroke FIRST, horizontal crossbar second, then 口 box nestled below.",
            example: { jp: "右手", reading: "みぎて", en: "right hand" }
          },
          {
            char: "左",
            reading: "サ / ひだり",
            romaji: "sa / hidari",
            meaning: "left (direction)",
            strokes: 5,
            strokeTip: "Unlike 右, draw the horizontal bar FIRST, slant down-left second, then tuck 工 underneath.",
            example: { jp: "左手", reading: "ひだりて", en: "left hand" }
          },
          {
            char: "前",
            reading: "ゼン / まえ",
            romaji: "zen / mae",
            meaning: "front / before",
            strokes: 9,
            strokeTip: "Two facing top ticks, wide shelf, moon (月) on the lower left, and hooked knife (刂) on the right.",
            example: { jp: "午前", reading: "ごぜん", en: "A.M. / morning" }
          },
          {
            char: "後",
            reading: "ゴ・コウ / あと・うしろ",
            romaji: "go, kou / ato, ushiro",
            meaning: "behind / after",
            strokes: 9,
            strokeTip: "Step radical (彳) on the left; stacked coils (幺) above crossing legs (夂) on the right.",
            example: { jp: "午後", reading: "ごご", en: "P.M. / afternoon" }
          }
        ],
        quiz: [
          {
            prompt: "Which time of day does this compound refer to?",
            display: "午後",
            options: ["A.M. / morning", "P.M. / afternoon", "midnight", "sunrise"],
            answer: "P.M. / afternoon",
            explanation: "午 (noon) + 後 (go, after) reads ごご (gogo), meaning P.M. / afternoon."
          },
          {
            prompt: "Choose the kanji that means \"left\" and contains 工 inside.",
            display: "hidari",
            options: ["右", "左", "中", "下"],
            answer: "左",
            explanation: "左 (hidari, left) pairs a horizontal-first top with 工 underneath, while 右 (migi, right) contains 口."
          },
          {
            prompt: "Read this underground transit word aloud.",
            display: "地下鉄",
            options: ["ちかてつ", "ちうえき", "したてつ", "ちゅうてつ"],
            answer: "ちかてつ",
            explanation: "地 (chi, ground) + 下 (ka, under) + 鉄 (tetsu, iron) reads ちかてつ (chikatetsu, subway)."
          },
          {
            prompt: "What is the key stroke-order difference between 右 and 左?",
            display: "右 vs 左",
            options: [
              "右 starts with the slanted diagonal stroke; 左 starts with the horizontal bar",
              "右 starts with the horizontal bar; 左 starts with the slanted diagonal stroke",
              "右 is 4 strokes while 左 is 6 strokes",
              "右 draws its inner 口 first before the roof"
            ],
            answer: "右 starts with the slanted diagonal stroke; 左 starts with the horizontal bar",
            explanation: "Look at the top intersection: in 右, the diagonal stroke comes first; in 左, the horizontal bar comes first."
          },
          {
            prompt: "Which kanji means \"middle / inside\"?",
            display: "naka",
            options: ["上", "下", "中", "前"],
            answer: "中",
            explanation: "中 (naka / chuu) depicts a line passing cleanly through the center of a box."
          }
        ]
      },
      {
        id: "kanji-5",
        order: 5,
        title: "Nature & Descriptions",
        japaneseTitle: "しぜん・けいようし",
        summary:
          "Describe landscapes, weather, and everyday sizes and qualities with 山・川・天・気・雨・大・小・新・高.",
        tips: [
          "Pictographs make nature easy: 山 (3 peaks of a mountain), 川 (3 flowing river currents), and 雨 (4 raindrops under a window frame).",
          "Pair opposing adjectives together: 大 (big) ↔ 小 (small), and learn how they combine with 学・校 into 大学 (university) and 小学校 (elementary school).",
          "Start 山 (mountain) and 小 (small) with their tall CENTER vertical stroke FIRST—symmetry comes from anchoring the middle first!"
        ],
        items: [
          {
            char: "山",
            reading: "サン / やま",
            romaji: "san / yama",
            meaning: "mountain",
            strokes: 3,
            strokeTip: "Tall center peak FIRST, left vertical bending smoothly along the base, then short right wall.",
            example: { jp: "富士山", reading: "ふじさん", en: "Mt. Fuji" }
          },
          {
            char: "川",
            reading: "セン / かわ",
            romaji: "sen / kawa",
            meaning: "river",
            strokes: 3,
            strokeTip: "Three vertical river currents left-to-right: left curves outward, center is short, right drops deepest.",
            example: { jp: "小川", reading: "おがわ", en: "stream / brook" }
          },
          {
            char: "天",
            reading: "テン / あめ・あま",
            romaji: "ten / ame, ama",
            meaning: "heaven / sky",
            strokes: 4,
            strokeTip: "Upper bar, slightly wider second bar, then sweeping legs from the top bar downward left and right.",
            example: { jp: "天気", reading: "てんき", en: "weather" }
          },
          {
            char: "気",
            reading: "キ・ケ",
            romaji: "ki, ke",
            meaning: "spirit / air / mood",
            strokes: 6,
            strokeTip: "Sweep the steam canopy (气) gliding down-right with a subtle hook, then place the crisp cross (メ) inside.",
            example: { jp: "元気", reading: "げんき", en: "healthy / energetic" }
          },
          {
            char: "雨",
            reading: "ウ / あめ・あま",
            romaji: "u / ame, ama",
            meaning: "rain",
            strokes: 8,
            strokeTip: "Top sky bar, window frame (left wall then hooked right wall), center spine, and four angled raindrops last.",
            example: { jp: "大雨", reading: "おおあめ", en: "heavy rain" }
          },
          {
            char: "大",
            reading: "ダイ・タイ / おお・おおきい",
            romaji: "dai, tai / oo, ookii",
            meaning: "big / large",
            strokes: 3,
            strokeTip: "Horizontal outstretched arms first, then sweep left and right legs cleanly from the top center.",
            example: { jp: "大学", reading: "だいがく", en: "university" }
          },
          {
            char: "小",
            reading: "ショウ / ちいさい・こ・お",
            romaji: "shou / chiisai, ko, o",
            meaning: "small / little",
            strokes: 3,
            strokeTip: "Hooked center spine FIRST, followed by balanced left and right flanking dots.",
            example: { jp: "小学校", reading: "しょうがっこう", en: "elementary school" }
          },
          {
            char: "新",
            reading: "シン / あたらしい・あらた",
            romaji: "shin / atarashii, arata",
            meaning: "new",
            strokes: 13,
            strokeTip: "Left side stacks 立 above 木; right side draws the clean four-stroke axe (斤).",
            example: { jp: "新聞", reading: "しんぶん", en: "newspaper" }
          },
          {
            char: "高",
            reading: "コウ / たかい",
            romaji: "kou / takai",
            meaning: "tall / high / expensive",
            strokes: 10,
            strokeTip: "Hat (亠) and upper mouth (口) centered over a wide gate (冂) framing a smaller inner 口.",
            example: { jp: "高い", reading: "たかい", en: "tall / expensive" }
          }
        ],
        quiz: [
          {
            prompt: "Read this everyday weather phrase aloud.",
            display: "天気",
            options: ["てんき", "げんき", "あめき", "おおあめ"],
            answer: "てんき",
            explanation: "天 (ten, sky) + 気 (ki, air/spirit) reads てんき (tenki), meaning weather."
          },
          {
            prompt: "Which kanji means \"new\" and appears in 新聞 (newspaper)?",
            display: "atarashii",
            options: ["新", "高", "大", "天"],
            answer: "新",
            explanation: "新 (shin / atarashii, 13 strokes) combines 立 + 木 + 斤 and means new."
          },
          {
            prompt: "What are the two core meanings of 高い?",
            display: "高い",
            options: [
              "tall / high or expensive",
              "small or inexpensive",
              "heavy or rainy",
              "bright or sunny"
            ],
            answer: "tall / high or expensive",
            explanation: "高い (たかい, takai) describes both physical height (tall/high) and high price (expensive)."
          },
          {
            prompt: "Which stroke comes FIRST when writing both 山 and 小?",
            display: "山 / 小",
            options: [
              "The central vertical stroke",
              "The left-side vertical tick",
              "The right-side vertical wall",
              "A top horizontal bar"
            ],
            answer: "The central vertical stroke",
            explanation: "Symmetrical kanji with a central axis like 山 and 小 anchor their center vertical stroke first."
          },
          {
            prompt: "Read this compound describing a severe downpour.",
            display: "大雨",
            options: ["おおあめ", "だいあめ", "ちいさあめ", "おおかわ"],
            answer: "おおあめ",
            explanation: "大 (oo, big) + 雨 (ame, rain) reads おおあめ (ooame, heavy rain)."
          }
        ]
      },
      {
        id: "kanji-6",
        order: 6,
        title: "Everyday Action Verbs",
        japaneseTitle: "まいにちのどうし",
        summary:
          "Master the eight foundational action kanji—行・来・見・食・飲・書・読・話—so you can read schedules, menus, and polite verbs in context.",
        tips: [
          "Spot radicals immediately: 飲 (drink) uses the food/drink radical (飠) on the left, while 読 (read) and 話 (speak) share the 7-stroke speech radical (言)!",
          "Watch okurigana (the hiragana trailing a kanji): 行きます (ikimasu), 来ます (kimasu), 食べます (tabemasu), and 読みます (yomimasu) keep the verb stem inside the kanji.",
          "Notice how action kanji also build everyday nouns: 飲み物 (nomimono, beverage), 食事 (shokuji, meal), and 電話 (denwa, telephone)."
        ],
        items: [
          {
            char: "行",
            reading: "コウ・ギョウ / いく・ゆく・おこなう",
            romaji: "kou, gyou / iku, yuku",
            meaning: "go / row",
            strokes: 6,
            strokeTip: "Three-stroke left footpath (彳), then two horizontal bars and a hooked central pole on the right.",
            example: { jp: "行きます", reading: "いきます", en: "to go" }
          },
          {
            char: "来",
            reading: "ライ / くる",
            romaji: "rai / kuru",
            meaning: "come",
            strokes: 7,
            strokeTip: "Top bar, left and right inner ticks, lower bar, central vertical trunk, then left and right flaring legs.",
            example: { jp: "来週", reading: "らいしゅう", en: "next week" }
          },
          {
            char: "見",
            reading: "ケン / みる・みえる",
            romaji: "ken / miru, mieru",
            meaning: "see / look",
            strokes: 7,
            strokeTip: "Draw a five-stroke eye (目) perched cleanly over two curved walking legs (儿).",
            example: { jp: "見ます", reading: "みます", en: "to see / watch" }
          },
          {
            char: "食",
            reading: "ショク / たべる・くう",
            romaji: "shoku / taberu, kuu",
            meaning: "eat / food",
            strokes: 9,
            strokeTip: "Wide roof (人) above a tiny top dot, narrow box, middle rung, long left hook, small tuck, and right sweep.",
            example: { jp: "食べます", reading: "たべます", en: "to eat" }
          },
          {
            char: "飲",
            reading: "イン / のむ",
            romaji: "in / nomu",
            meaning: "drink",
            strokes: 12,
            strokeTip: "Eight-stroke food radical (飠) on the left, paired with a four-stroke yawn/person (欠) on the right.",
            example: { jp: "飲み物", reading: "のみもの", en: "beverage" }
          },
          {
            char: "書",
            reading: "ショ / かく",
            romaji: "sho / kaku",
            meaning: "write",
            strokes: 10,
            strokeTip: "Write the brush strokes above (bent corner, long bar, two short bars, base bar, vertical stem) before the bottom 日.",
            example: { jp: "辞書", reading: "じしょ", en: "dictionary" }
          },
          {
            char: "読",
            reading: "ドク・トク / よむ",
            romaji: "doku, toku / yomu",
            meaning: "read",
            strokes: 14,
            strokeTip: "Seven-stroke speech radical (言) on the left, paired with 売 (士 above 冖 and 儿) on the right.",
            example: { jp: "読みます", reading: "よみます", en: "to read" }
          },
          {
            char: "話",
            reading: "ワ / はなす・はなし",
            romaji: "wa / hanasu, hanashi",
            meaning: "speak / talk / story",
            strokes: 13,
            strokeTip: "Speech radical (言) on the left, paired with tongue (舌: slant, wide bar, stem, and 口) on the right.",
            example: { jp: "電話", reading: "でんわ", en: "telephone" }
          }
        ],
        quiz: [
          {
            prompt: "What does this polite verb phrase mean?",
            display: "行きます",
            options: ["to come", "to go", "to see", "to write"],
            answer: "to go",
            explanation: "行きます (いきます, ikimasu) means \"to go\", contrasting with 来ます (kimasu, to come)."
          },
          {
            prompt: "Which radical appears on the left side of both 読 (read) and 話 (speak)?",
            display: "読・話",
            options: [
              "Speech radical (言)",
              "Food radical (飠)",
              "Tree radical (木)",
              "Footpath radical (彳)"
            ],
            answer: "Speech radical (言)",
            explanation: "Both 読 (14 strokes) and 話 (13 strokes) place the 7-stroke speech radical 言 on the left."
          },
          {
            prompt: "Read this café menu category aloud.",
            display: "飲み物",
            options: ["のみもの", "たべもの", "よみもの", "いんもの"],
            answer: "のみもの",
            explanation: "飲 (nomi) + 物 (mono) reads のみもの (nomimono), meaning beverage / drink."
          },
          {
            prompt: "Choose the correct reading and meaning for 電話.",
            display: "電話",
            options: [
              "でんわ (telephone)",
              "でんしゃ (train)",
              "じしょ (dictionary)",
              "どくしょ (reading)"
            ],
            answer: "でんわ (telephone)",
            explanation: "電 (den, electricity) + 話 (wa, speak) reads でんわ (denwa, telephone)."
          },
          {
            prompt: "Which kanji places an eye (目) directly on top of two walking legs (儿)?",
            display: "miru",
            options: ["見", "食", "書", "来"],
            answer: "見",
            explanation: "見 (miru, 7 strokes) literally depicts an eye (目) on legs (儿) looking outward."
          }
        ]
      }
    ]
  }
];
