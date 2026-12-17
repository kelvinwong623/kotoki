/**
 * KotoPad Core Character Data
 * 100% original mnemonics, stroke guidance, and examples for Hiragana, Katakana,
 * Dakuten/Handakuten, and 60 Starter Kanji.
 */

export const HIRAGANA = [
  // a-row
  {
    char: 'あ',
    romaji: 'a',
    group: 'a-row',
    strokes: 3,
    mnemonic: 'An apple hanging from a branch with a curly peel underneath.',
    strokeTip: 'Start with the short top crossbar, then pull the vertical stem down with a slight curve, and finish with the sweeping loop.',
    example: { jp: 'あさ', reading: 'asa', en: 'morning' }
  },
  {
    char: 'い',
    romaji: 'i',
    group: 'a-row',
    strokes: 2,
    mnemonic: 'Two eels swimming side by side—one flicks its tail upward.',
    strokeTip: 'Draw the left curved stroke downward with a crisp upward hook, then add a shorter matching stroke on the right.',
    example: { jp: 'いぬ', reading: 'inu', en: 'dog' }
  },
  {
    char: 'う',
    romaji: 'u',
    group: 'a-row',
    strokes: 2,
    mnemonic: 'A sideways letter U topped with a tiny hat.',
    strokeTip: 'Place the slanted top dash first, then sweep up and curve smoothly downward to the left.',
    example: { jp: 'うみ', reading: 'umi', en: 'ocean' }
  },
  {
    char: 'え',
    romaji: 'e',
    group: 'a-row',
    strokes: 2,
    mnemonic: 'An energetic dancer leaning forward with one leg kicked back.',
    strokeTip: 'Drop the short top dash first, then draw the zigzagging sweep in a single continuous motion.',
    example: { jp: 'えき', reading: 'eki', en: 'train station' }
  },
  {
    char: 'お',
    romaji: 'o',
    group: 'a-row',
    strokes: 3,
    mnemonic: 'A golfer swinging a club—with a little ball floating near the tee.',
    strokeTip: 'Crossbar first, then drop down, loop left, and sweep up-right; finish with the floating dot at the upper right.',
    example: { jp: 'おちゃ', reading: 'ocha', en: 'green tea' }
  },

  // ka-row
  {
    char: 'か',
    romaji: 'ka',
    group: 'ka-row',
    strokes: 3,
    mnemonic: 'A sharp blade cutting through a stick, sending a chip flying off.',
    strokeTip: 'Curve the bent horizontal-vertical hook first, slice straight down through it diagonally, and end with the short right tick.',
    example: { jp: 'かさ', reading: 'kasa', en: 'umbrella' }
  },
  {
    char: 'き',
    romaji: 'ki',
    group: 'ka-row',
    strokes: 4,
    mnemonic: 'An old-fashioned skeleton key with two teeth on the shaft.',
    strokeTip: 'Draw two slightly tilted horizontal bars, cross them with a slanted stem, and curve the bottom cradle cleanly.',
    example: { jp: 'きって', reading: 'kitte', en: 'postage stamp' }
  },
  {
    char: 'く',
    romaji: 'ku',
    group: 'ka-row',
    strokes: 1,
    mnemonic: 'A cuckoo bird opening its beak wide to sing.',
    strokeTip: 'One clean stroke: angle down-left to a crisp corner, then glide down-right.',
    example: { jp: 'くつ', reading: 'kutsu', en: 'shoes' }
  },
  {
    char: 'け',
    romaji: 'ke',
    group: 'ka-row',
    strokes: 3,
    mnemonic: 'A wooden keg seen from the side with a curved stave on the right.',
    strokeTip: 'Vertical left stroke ending in a gentle flick, short crossbar on the right, then vertical stroke curving left.',
    example: { jp: 'けさ', reading: 'kesa', en: 'this morning' }
  },
  {
    char: 'こ',
    romaji: 'ko',
    group: 'ka-row',
    strokes: 2,
    mnemonic: 'Two cozy koi fish stacked horizontally, facing each other.',
    strokeTip: 'Draw a gentle top arc ending in a small inward tick, then mirror it with a wider bottom arc.',
    example: { jp: 'こども', reading: 'kodomo', en: 'child' }
  },

  // sa-row
  {
    char: 'さ',
    romaji: 'sa',
    group: 'sa-row',
    strokes: 3,
    mnemonic: 'A smiling face winking—just like き but missing one crossbar.',
    strokeTip: 'Draw the crossbar, slice diagonally through it, then trace the rounded bottom smile from left to right.',
    example: { jp: 'さかな', reading: 'sakana', en: 'fish' }
  },
  {
    char: 'し',
    romaji: 'shi',
    group: 'sa-row',
    strokes: 1,
    mnemonic: 'A curved fishing hook waiting to catch a shinobi fish.',
    strokeTip: 'One fluid stroke straight down before curving gracefully upward to the right.',
    example: { jp: 'しろ', reading: 'shiro', en: 'white' }
  },
  {
    char: 'す',
    romaji: 'su',
    group: 'sa-row',
    strokes: 2,
    mnemonic: 'A spiral curly straw hanging down from a cup rim.',
    strokeTip: 'Crossbar left-to-right first, then drop down through the center, loop left, and trail downward.',
    example: { jp: 'すし', reading: 'sushi', en: 'sushi' }
  },
  {
    char: 'せ',
    romaji: 'se',
    group: 'sa-row',
    strokes: 3,
    mnemonic: 'A friendly face saying "hey!" with teeth clenched in the middle.',
    strokeTip: 'Long crossbar first, short hooked vertical on the right, then taller left vertical turning sharply right.',
    example: { jp: 'せかい', reading: 'sekai', en: 'world' }
  },
  {
    char: 'そ',
    romaji: 'so',
    group: 'sa-row',
    strokes: 1,
    mnemonic: 'A sewing needle stitching a zig-zag down into a curved hem.',
    strokeTip: 'Keep the pen down for one continuous Z-zig at the top flowing directly into a rounded C-curve below.',
    example: { jp: 'そら', reading: 'sora', en: 'sky' }
  },

  // ta-row
  {
    char: 'た',
    romaji: 'ta',
    group: 'ta-row',
    strokes: 4,
    mnemonic: 'Literally spells "t" and "a" side by side—ta-da!',
    strokeTip: 'Draw the "t" cross (horizontal then slanted vertical), then finish with two small stacked curves like a lowercase "こ".',
    example: { jp: 'たまご', reading: 'tamago', en: 'egg' }
  },
  {
    char: 'ち',
    romaji: 'chi',
    group: 'ta-row',
    strokes: 2,
    mnemonic: 'Looks just like the number 5—think of five cheering players.',
    strokeTip: 'Short horizontal bar first, then drop down-left and sweep out into a rounded right belly.',
    example: { jp: 'ちず', reading: 'chizu', en: 'map' }
  },
  {
    char: 'つ',
    romaji: 'tsu',
    group: 'ta-row',
    strokes: 1,
    mnemonic: 'A rolling tsunami wave cresting forward and curling under.',
    strokeTip: 'One smooth sweep moving rightward, arching up slightly before curving back underneath.',
    example: { jp: 'つくえ', reading: 'tsukue', en: 'desk' }
  },
  {
    char: 'て',
    romaji: 'te',
    group: 'ta-row',
    strokes: 1,
    mnemonic: 'A broken T leaning forward, forming a cozy hammock.',
    strokeTip: 'Start at top-left, slide rightward, then bend down into a large open C-curve.',
    example: { jp: 'てがみ', reading: 'tegami', en: 'letter' }
  },
  {
    char: 'と',
    romaji: 'to',
    group: 'ta-row',
    strokes: 2,
    mnemonic: 'A tiny thorn stuck right into the arch of a big toe.',
    strokeTip: 'Slant a short stroke down-right first, then cradle underneath it with a smooth C-like curve.',
    example: { jp: 'とけい', reading: 'tokei', en: 'clock / watch' }
  },

  // na-row
  {
    char: 'な',
    romaji: 'na',
    group: 'na-row',
    strokes: 4,
    mnemonic: 'A knotted ribbon tied neatly with a bow and a floating knot.',
    strokeTip: 'Crossbar and diagonal stem on the left, small dot on the upper right, then drop straight and loop below.',
    example: { jp: 'なつ', reading: 'natsu', en: 'summer' }
  },
  {
    char: 'に',
    romaji: 'ni',
    group: 'na-row',
    strokes: 3,
    mnemonic: 'A knee joint with two small cushions tucked beside the shinbone.',
    strokeTip: 'Vertical left stroke with an upward flick, followed by two balanced horizontal curves on the right.',
    example: { jp: 'にほん', reading: 'nihon', en: 'Japan' }
  },
  {
    char: 'ぬ',
    romaji: 'nu',
    group: 'na-row',
    strokes: 2,
    mnemonic: 'Tangled ramen noodles looping around chopsticks.',
    strokeTip: 'Draw a gentle downward curve first, then weave across it with a grand sweeping arch and small tail loop.',
    example: { jp: 'ぬの', reading: 'nuno', en: 'cloth' }
  },
  {
    char: 'ね',
    romaji: 'ne',
    group: 'na-row',
    strokes: 2,
    mnemonic: 'A sleeping cat (neko) curled up tight against a fence post.',
    strokeTip: 'Straight left vertical post first; then cross over, zig-zag back, arch high, and tuck into a low loop.',
    example: { jp: 'ねこ', reading: 'neko', en: 'cat' }
  },
  {
    char: 'の',
    romaji: 'no',
    group: 'na-row',
    strokes: 1,
    mnemonic: 'A classic "No Entry" sign—without the diagonal slash through the center.',
    strokeTip: 'Begin near the top center, dip down-left, swing up over the top, and curve smoothly around clockwise.',
    example: { jp: 'のみもの', reading: 'nomimono', en: 'beverage' }
  },

  // ha-row
  {
    char: 'は',
    romaji: 'ha',
    group: 'ha-row',
    strokes: 3,
    mnemonic: 'An uppercase H whose right pillar smiles into a curl—Ha ha!',
    strokeTip: 'Left vertical stroke with subtle hook, horizontal right bar, then drop through it and tie a small bottom loop.',
    example: { jp: 'はな', reading: 'hana', en: 'flower' }
  },
  {
    char: 'ひ',
    romaji: 'hi',
    group: 'ha-row',
    strokes: 1,
    mnemonic: 'A wide cheerful grin—he-he-he!',
    strokeTip: 'All one stroke: step across left-to-right, dip deep into a U-valley, rise up, and trail down-right.',
    example: { jp: 'ひと', reading: 'hito', en: 'person' }
  },
  {
    char: 'ふ',
    romaji: 'fu',
    group: 'ha-row',
    strokes: 4,
    mnemonic: 'Mount Fuji’s snowy peak flanked by two soft clouds.',
    strokeTip: 'Top slant dot, curving central hook down the middle, then balanced left and right outer ticks.',
    example: { jp: 'ふゆ', reading: 'fuyu', en: 'winter' }
  },
  {
    char: 'へ',
    romaji: 'he',
    group: 'ha-row',
    strokes: 1,
    mnemonic: 'A hill pointing straight toward heaven.',
    strokeTip: 'One brisk stroke: climb up steeply, crest gently, and glide down-right with a longer slope.',
    example: { jp: 'へや', reading: 'heya', en: 'room' }
  },
  {
    char: 'ほ',
    romaji: 'ho',
    group: 'ha-row',
    strokes: 4,
    mnemonic: 'Just like は with an extra roof bar—holding up a cozy house.',
    strokeTip: 'Left vertical hook first, then two parallel right bars; finish with the vertical stem and bottom loop (do not poke above the top bar).',
    example: { jp: 'ほん', reading: 'hon', en: 'book' }
  },

  // ma-row
  {
    char: 'ま',
    romaji: 'ma',
    group: 'ma-row',
    strokes: 3,
    mnemonic: 'A mama holding two baby arms outstretched with a looped apron.',
    strokeTip: 'Draw two horizontal bars (top slightly longer), then drop vertically through both and tie a clean loop.',
    example: { jp: 'まど', reading: 'mado', en: 'window' }
  },
  {
    char: 'み',
    romaji: 'mi',
    group: 'ma-row',
    strokes: 2,
    mnemonic: 'Looks like a fancy cursive number 21—Me at twenty-one!',
    strokeTip: 'Sweep across, angle down-left, loop out to the right, then cross the tail with a single curved stroke.',
    example: { jp: 'みず', reading: 'mizu', en: 'water' }
  },
  {
    char: 'む',
    romaji: 'mu',
    group: 'ma-row',
    strokes: 3,
    mnemonic: 'A cow’s nose ring and snout letting out a loud "Mooo!"',
    strokeTip: 'Short crossbar, vertical drop into a triangular loop sweeping up-right, then finish with the small right-hand dot.',
    example: { jp: 'むし', reading: 'mushi', en: 'insect' }
  },
  {
    char: 'め',
    romaji: 'me',
    group: 'ma-row',
    strokes: 2,
    mnemonic: 'Looks like a big almond eye (me in Japanese means eye!).',
    strokeTip: 'Exactly like ぬ without the tiny ending loop—slant down left, then sweep up and around cleanly.',
    example: { jp: 'めがね', reading: 'megane', en: 'glasses' }
  },
  {
    char: 'も',
    romaji: 'mo',
    group: 'ma-row',
    strokes: 3,
    mnemonic: 'A fishing hook catching even MORE worms on two cross-lines.',
    strokeTip: 'Unlike ま, draw the vertical J-hook FIRST, then cross it with the two horizontal bars!',
    example: { jp: 'もり', reading: 'mori', en: 'forest' }
  },

  // ya-row
  {
    char: 'や',
    romaji: 'ya',
    group: 'ya-row',
    strokes: 3,
    mnemonic: 'A yak’s shaggy head with two horns and a long curved chin.',
    strokeTip: 'Sweep across and curve downward, add the tiny upper-right dot, then slice down-right with the long slanted spine.',
    example: { jp: 'やま', reading: 'yama', en: 'mountain' }
  },
  {
    char: 'ゆ',
    romaji: 'yu',
    group: 'ya-row',
    strokes: 2,
    mnemonic: 'A tropical fish swimming left—even looks like a Japanese bathhouse curtain symbol!',
    strokeTip: 'Drop down on the left, bounce right into a wide open belly, then slice vertically down through the tail.',
    example: { jp: 'ゆき', reading: 'yuki', en: 'snow' }
  },
  {
    char: 'よ',
    romaji: 'yo',
    group: 'ya-row',
    strokes: 2,
    mnemonic: 'A yo-yo dangling from a finger on a looped string.',
    strokeTip: 'Draw the tiny horizontal branch sticking right FIRST, then drop vertically from above it into a low loop.',
    example: { jp: 'よる', reading: 'yoru', en: 'night' }
  },

  // ra-row
  {
    char: 'ら',
    romaji: 'ra',
    group: 'ra-row',
    strokes: 2,
    mnemonic: 'A rabbit sitting upright with a floppy ear at the top.',
    strokeTip: 'Short slanted top tick first, then drop down and curve around in a confident number-5 belly.',
    example: { jp: 'らいねん', reading: 'rainen', en: 'next year' }
  },
  {
    char: 'り',
    romaji: 'ri',
    group: 'ra-row',
    strokes: 2,
    mnemonic: 'Two tall riverside reeds swaying gently in the breeze.',
    strokeTip: 'Left shorter stroke with an upward flick toward the right, followed by a taller curved stroke sweeping left.',
    example: { jp: 'りんご', reading: 'ringo', en: 'apple' }
  },
  {
    char: 'る',
    romaji: 'ru',
    group: 'ra-row',
    strokes: 1,
    mnemonic: 'A winding road (route) that ends in a tight round cul-de-sac loop.',
    strokeTip: 'All one stroke: step right, zig down-left, swing wide around clockwise, and close with a neat loop at the bottom.',
    example: { jp: 'るす', reading: 'rusu', en: 'away from home' }
  },
  {
    char: 'れ',
    romaji: 're',
    group: 'ra-row',
    strokes: 2,
    mnemonic: 'A reindeer kicking one back leg straight out while leaping.',
    strokeTip: 'Same start as ね, except the final sweep glides outward to the right instead of curling into a loop.',
    example: { jp: 'れきし', reading: 'rekishi', en: 'history' }
  },
  {
    char: 'ろ',
    romaji: 'ro',
    group: 'ra-row',
    strokes: 1,
    mnemonic: 'Just like る, except someone stole the bottom loop—a smooth road with no cul-de-sac.',
    strokeTip: 'One stroke: top bar right, zig down-left, then arc widely clockwise and stop cleanly without looping.',
    example: { jp: 'ろうか', reading: 'rouka', en: 'hallway' }
  },

  // wa-row
  {
    char: 'わ',
    romaji: 'wa',
    group: 'wa-row',
    strokes: 2,
    mnemonic: 'A graceful swan tucking its wings into a round arc (like ね without the loop).',
    strokeTip: 'Straight left vertical post first, then zig across, bounce back, and arch high into a calm downward curve.',
    example: { jp: 'わたし', reading: 'watashi', en: 'I / me' }
  },
  {
    char: 'を',
    romaji: 'wo',
    group: 'wa-row',
    strokes: 3,
    mnemonic: 'A stick-figure person tipping forward saying "Whoa!" as they step into a hoop.',
    strokeTip: 'Top crossbar first, drop and kick right with a bent stroke, then sweep a smooth C-curve across the front.',
    example: { jp: 'ほんをよむ', reading: 'hon o yomu', en: 'to read a book' }
  },
  {
    char: 'ん',
    romaji: 'n',
    group: 'wa-row',
    strokes: 1,
    mnemonic: 'Looks just like a lowercase cursive "n" tilted gracefully!',
    strokeTip: 'One fluid stroke: slant down-left, retrace partway up, arch smoothly right, and flick upward at the tail.',
    example: { jp: 'にほんご', reading: 'nihongo', en: 'Japanese language' }
  }
];

export const KATAKANA = [
  // a-row
  {
    char: 'ア',
    romaji: 'a',
    group: 'a-row',
    strokes: 2,
    mnemonic: 'A sharp axe head swinging down from a slanted wooden handle.',
    strokeTip: 'Slide right then flick down-left cleanly on stroke one; drop a gracefully curved stem from the inner elbow.',
    example: { jp: 'アイス', reading: 'aisu', en: 'ice cream' }
  },
  {
    char: 'イ',
    romaji: 'i',
    group: 'a-row',
    strokes: 2,
    mnemonic: 'An easel standing upright with one slanted leg.',
    strokeTip: 'Slant down-left from the top center, then drop a straight vertical pillar from the middle of that diagonal.',
    example: { jp: 'インド', reading: 'indo', en: 'India' }
  },
  {
    char: 'ウ',
    romaji: 'u',
    group: 'a-row',
    strokes: 3,
    mnemonic: 'An umbrella handle with two rain-drops perched along its top edge.',
    strokeTip: 'Top center tick first, left vertical tick second, then top horizontal bar bending smoothly down-left.',
    example: { jp: 'ウサギ', reading: 'usagi', en: 'rabbit' }
  },
  {
    char: 'エ',
    romaji: 'e',
    group: 'a-row',
    strokes: 3,
    mnemonic: 'An engineering I-beam girder turned sideways like a capital I.',
    strokeTip: 'Top horizontal bar, center vertical pillar down, then wider bottom horizontal base.',
    example: { jp: 'エレベーター', reading: 'erebeetaa', en: 'elevator' }
  },
  {
    char: 'オ',
    romaji: 'o',
    group: 'a-row',
    strokes: 3,
    mnemonic: 'An opera singer leaping forward with arms flung wide.',
    strokeTip: 'Horizontal crossbar first, vertical stem with a subtle upward hook, then slant left from the intersection.',
    example: { jp: 'オレンジ', reading: 'orenji', en: 'orange' }
  },

  // ka-row
  {
    char: 'カ',
    romaji: 'ka',
    group: 'ka-row',
    strokes: 2,
    mnemonic: 'Just like hiragana か—simply sharper and minus the flying dot!',
    strokeTip: 'Draw the angular horizontal-then-hooked-diagonal stroke first, then slice diagonally through the center.',
    example: { jp: 'カメラ', reading: 'kamera', en: 'camera' }
  },
  {
    char: 'キ',
    romaji: 'ki',
    group: 'ka-row',
    strokes: 3,
    mnemonic: 'The top half of hiragana き—a sleek modern house key.',
    strokeTip: 'Two crisp parallel horizontal bars (bottom slightly wider), sliced slightly off-vertical by one straight stem.',
    example: { jp: 'キウイ', reading: 'kiui', en: 'kiwi' }
  },
  {
    char: 'ク',
    romaji: 'ku',
    group: 'ka-row',
    strokes: 2,
    mnemonic: 'A cook’s wide chef knife blade angled forward.',
    strokeTip: 'Short diagonal stroke down-left first, then attach a horizontal bar curving cleanly down-left.',
    example: { jp: 'クラス', reading: 'kurasu', en: 'class' }
  },
  {
    char: 'ケ',
    romaji: 'ke',
    group: 'ka-row',
    strokes: 3,
    mnemonic: 'Looks like a tipped-over letter K resting on one leg.',
    strokeTip: 'Short slanted stroke down-left, horizontal bar attached midway, then inner curved diagonal down-left.',
    example: { jp: 'ケーキ', reading: 'keeki', en: 'cake' }
  },
  {
    char: 'コ',
    romaji: 'ko',
    group: 'ka-row',
    strokes: 2,
    mnemonic: 'Two corners of a square box—cozy and geometric.',
    strokeTip: 'Top-right corner (horizontal then down) first; close the bottom neatly from left to right.',
    example: { jp: 'コーヒー', reading: 'koohii', en: 'coffee' }
  },

  // sa-row
  {
    char: 'サ',
    romaji: 'sa',
    group: 'sa-row',
    strokes: 3,
    mnemonic: 'A saddle balanced on two sturdy stirrup posts.',
    strokeTip: 'Horizontal bar first, shorter left vertical post, then taller right vertical post curving softly left.',
    example: { jp: 'サラダ', reading: 'sarada', en: 'salad' }
  },
  {
    char: 'シ',
    romaji: 'shi',
    group: 'sa-row',
    strokes: 3,
    mnemonic: 'A calm smiley face reclining backward, gazing upward.',
    strokeTip: 'Write two nearly horizontal ticks stacked down the left, then sweep UPWARD from bottom-left to top-right!',
    example: { jp: 'シャツ', reading: 'shatsu', en: 'shirt' }
  },
  {
    char: 'ス',
    romaji: 'su',
    group: 'sa-row',
    strokes: 2,
    mnemonic: 'A sleek skier gliding swiftly down a steep slope.',
    strokeTip: 'Horizontal bar curving smoothly down-left, then add the crisp diagonal kick leg down-right.',
    example: { jp: 'スプーン', reading: 'supuun', en: 'spoon' }
  },
  {
    char: 'セ',
    romaji: 'se',
    group: 'sa-row',
    strokes: 2,
    mnemonic: 'Just like hiragana せ—sleek, minimalist, and only two strokes.',
    strokeTip: 'Slanted bar hooking inward at the tip, crossed by a vertical stroke making a clean right-angle base.',
    example: { jp: 'セーター', reading: 'seetaa', en: 'sweater' }
  },
  {
    char: 'ソ',
    romaji: 'so',
    group: 'sa-row',
    strokes: 2,
    mnemonic: 'A sewing needle and thread dropping steeply downward.',
    strokeTip: 'Short steep top-left tick pointing downward, then sweep DOWNWARD from top-right to bottom-left!',
    example: { jp: 'ソファー', reading: 'sofaa', en: 'sofa' }
  },

  // ta-row
  {
    char: 'タ',
    romaji: 'ta',
    group: 'ta-row',
    strokes: 3,
    mnemonic: 'Like ク with a tiny extra tag stuck right across the blade.',
    strokeTip: 'Draw ク (short slant, then horizontal-and-curve), and place the small crossing tick inside the belly.',
    example: { jp: 'タクシー', reading: 'takushii', en: 'taxi' }
  },
  {
    char: 'チ',
    romaji: 'chi',
    group: 'ta-row',
    strokes: 3,
    mnemonic: 'A cheerful cheerleader with a roof hat and one kick leg.',
    strokeTip: 'Short roof tick slanting down-left, long horizontal crossbar, then vertical stem curving left at the bottom.',
    example: { jp: 'チーズ', reading: 'chiizu', en: 'cheese' }
  },
  {
    char: 'ツ',
    romaji: 'tsu',
    group: 'ta-row',
    strokes: 3,
    mnemonic: 'Two steep rain droplets falling straight into a downward wave (compare with シ!).',
    strokeTip: 'Two vertical-ish ticks side by side along the top, then sweep DOWNWARD from top-right to bottom-left!',
    example: { jp: 'ツアー', reading: 'tsuaa', en: 'tour' }
  },
  {
    char: 'テ',
    romaji: 'te',
    group: 'ta-row',
    strokes: 3,
    mnemonic: 'A sturdy telephone pole with two crossarms and a bent cable.',
    strokeTip: 'Shorter top bar, wider second bar, then drop a central vertical stroke curving softly left.',
    example: { jp: 'テレビ', reading: 'terebi', en: 'television' }
  },
  {
    char: 'ト',
    romaji: 'to',
    group: 'ta-row',
    strokes: 2,
    mnemonic: 'A tall totem pole with a single carved beak pointing right.',
    strokeTip: 'Drop a straight vertical trunk first, then attach a short downward-slanted branch at its midpoint.',
    example: { jp: 'トマト', reading: 'tomato', en: 'tomato' }
  },

  // na-row
  {
    char: 'ナ',
    romaji: 'na',
    group: 'na-row',
    strokes: 2,
    mnemonic: 'A sharp kitchen knife crossing cleanly over a wooden board.',
    strokeTip: 'Long horizontal bar first, then drop down through it before curving gently to the left.',
    example: { jp: 'ナイフ', reading: 'naifu', en: 'knife' }
  },
  {
    char: 'ニ',
    romaji: 'ni',
    group: 'na-row',
    strokes: 2,
    mnemonic: 'Two parallel needles (and identical to the kanji 二 for two!).',
    strokeTip: 'Shorter horizontal stroke on top, slightly wider horizontal stroke cleanly aligned below.',
    example: { jp: 'ニュース', reading: 'nyuusu', en: 'news' }
  },
  {
    char: 'ヌ',
    romaji: 'nu',
    group: 'na-row',
    strokes: 2,
    mnemonic: 'A pair of chopsticks snagging a single stray noodle.',
    strokeTip: 'Draw a horizontal bar bending smoothly down-left, then cross the middle with a crisp short diagonal stroke.',
    example: { jp: 'ヌードル', reading: 'nuudoru', en: 'noodle' }
  },
  {
    char: 'ネ',
    romaji: 'ne',
    group: 'na-row',
    strokes: 4,
    mnemonic: 'A sailor’s necktie tucked neatly into a crisp collar.',
    strokeTip: 'Top slant dot, wide zig-down-left, straight vertical trunk down the middle, and final right-hand dot.',
    example: { jp: 'ネクタイ', reading: 'nekutai', en: 'necktie' }
  },
  {
    char: 'ノ',
    romaji: 'no',
    group: 'na-row',
    strokes: 1,
    mnemonic: 'A single diagonal "No!" slash across a sign.',
    strokeTip: 'One confident sweep starting top-right and curving smoothly toward bottom-left.',
    example: { jp: 'ノート', reading: 'nooto', en: 'notebook' }
  },

  // ha-row
  {
    char: 'ハ',
    romaji: 'ha',
    group: 'ha-row',
    strokes: 2,
    mnemonic: 'A classic pointy party hat—Ha ha!',
    strokeTip: 'Curve down-left on the left leg, then slant straight down-right on the slightly higher right leg.',
    example: { jp: 'ハンバーガー', reading: 'hanbaagaa', en: 'hamburger' }
  },
  {
    char: 'ヒ',
    romaji: 'hi',
    group: 'ha-row',
    strokes: 2,
    mnemonic: 'A person sitting back kicking their heels up.',
    strokeTip: 'Short slanted horizontal bar first, then drop the vertical spine and bend smoothly right.',
    example: { jp: 'ヒーター', reading: 'hiitaa', en: 'heater' }
  },
  {
    char: 'フ',
    romaji: 'fu',
    group: 'ha-row',
    strokes: 1,
    mnemonic: 'A sleek hawk’s beak swooping forward.',
    strokeTip: 'One stroke: crisp top horizontal bar turning cleanly into a sweeping downward curve.',
    example: { jp: 'フォーク', reading: 'fooku', en: 'fork' }
  },
  {
    char: 'ヘ',
    romaji: 'he',
    group: 'ha-row',
    strokes: 1,
    mnemonic: 'Nearly identical to hiragana へ—just with a crisper angular peak!',
    strokeTip: 'One upward short climb and longer downward slide.',
    example: { jp: 'ヘリコプター', reading: 'herikoputaa', en: 'helicopter' }
  },
  {
    char: 'ホ',
    romaji: 'ho',
    group: 'ha-row',
    strokes: 4,
    mnemonic: 'A wooden signpost with two holy bells hanging on each side.',
    strokeTip: 'Horizontal bar, hooked central vertical stem, then balanced left and right outer ticks.',
    example: { jp: 'ホテル', reading: 'hoteru', en: 'hotel' }
  },

  // ma-row
  {
    char: 'マ',
    romaji: 'ma',
    group: 'ma-row',
    strokes: 2,
    mnemonic: 'A mama swan gliding across a lake and tucking its wing.',
    strokeTip: 'Draw a horizontal bar angling sharply down-left, then cap the bottom end with a crisp diagonal dot.',
    example: { jp: 'マップ', reading: 'mappu', en: 'map' }
  },
  {
    char: 'ミ',
    romaji: 'mi',
    group: 'ma-row',
    strokes: 3,
    mnemonic: 'Three stacked missiles flying neatly in formation.',
    strokeTip: 'Draw three slanted parallel strokes top-to-bottom, making the bottom one slightly longer and flatter.',
    example: { jp: 'ミルク', reading: 'miruku', en: 'milk' }
  },
  {
    char: 'ム',
    romaji: 'mu',
    group: 'ma-row',
    strokes: 2,
    mnemonic: 'A muscular bent arm flexing a bicep.',
    strokeTip: 'Sweep down-left then across horizontally, and anchor the right corner with a crisp downward tick.',
    example: { jp: 'ムード', reading: 'muudo', en: 'mood' }
  },
  {
    char: 'メ',
    romaji: 'me',
    group: 'ma-row',
    strokes: 2,
    mnemonic: 'A giant X marking the spot on a pirate’s map.',
    strokeTip: 'Long curved diagonal down-left first, then cross its waist with a shorter downward-right tick.',
    example: { jp: 'メニュー', reading: 'menyuu', en: 'menu' }
  },
  {
    char: 'モ',
    romaji: 'mo',
    group: 'ma-row',
    strokes: 3,
    mnemonic: 'Like hiragana も, squared off into crisp modern angles.',
    strokeTip: 'Draw the two horizontal bars FIRST (top shorter, bottom wider), then drop the L-shaped vertical spine through both!',
    example: { jp: 'モデル', reading: 'moderu', en: 'model' }
  },

  // ya-row
  {
    char: 'ヤ',
    romaji: 'ya',
    group: 'ya-row',
    strokes: 2,
    mnemonic: 'A simplified angular twin of hiragana や.',
    strokeTip: 'Draw the sharp slanted horizontal hook first, then cut diagonally through it with one straight spine.',
    example: { jp: 'ヤシ', reading: 'yashi', en: 'palm tree' }
  },
  {
    char: 'ユ',
    romaji: 'yu',
    group: 'ya-row',
    strokes: 2,
    mnemonic: 'A yellow submarine periscope peeking over a flat surface.',
    strokeTip: 'Top-right corner (horizontal then down) first, then lay a wider flat floor underneath.',
    example: { jp: 'ユニフォーム', reading: 'yunifoomu', en: 'uniform' }
  },
  {
    char: 'ヨ',
    romaji: 'yo',
    group: 'ya-row',
    strokes: 3,
    mnemonic: 'A sideways letter E—or someone shouting "Yo!" with three bars.',
    strokeTip: 'Top-right corner first, middle shelf second, and bottom closing bar third.',
    example: { jp: 'ヨーグルト', reading: 'yooguruto', en: 'yogurt' }
  },

  // ra-row
  {
    char: 'ラ',
    romaji: 'ra',
    group: 'ra-row',
    strokes: 2,
    mnemonic: 'A rocking chair (like フ with an extra flat pillow hovering above it).',
    strokeTip: 'Short horizontal top bar first, then wider second bar bending smoothly down-left.',
    example: { jp: 'ラジオ', reading: 'rajio', en: 'radio' }
  },
  {
    char: 'リ',
    romaji: 'ri',
    group: 'ra-row',
    strokes: 2,
    mnemonic: 'Twin reeds standing tall—nearly identical to hiragana り.',
    strokeTip: 'Shorter straight left vertical, followed by a taller right vertical curving smoothly left at the base.',
    example: { jp: 'リボン', reading: 'ribon', en: 'ribbon' }
  },
  {
    char: 'ル',
    romaji: 'ru',
    group: 'ra-row',
    strokes: 2,
    mnemonic: 'Two tree roots spreading out in opposite directions.',
    strokeTip: 'Curved left root downward first, then straight right root bending sharply upward into a crisp tick.',
    example: { jp: 'ルール', reading: 'ruuru', en: 'rule' }
  },
  {
    char: 'レ',
    romaji: 're',
    group: 'ra-row',
    strokes: 1,
    mnemonic: 'A single laser beam bouncing right off a mirror.',
    strokeTip: 'One stroke: straight vertical drop, crisp corner, and upward-right sweep (just the right half of ル).',
    example: { jp: 'レモン', reading: 'remon', en: 'lemon' }
  },
  {
    char: 'ロ',
    romaji: 'ro',
    group: 'ra-row',
    strokes: 3,
    mnemonic: 'A square robot mouth—and identical to the kanji 口!',
    strokeTip: 'Left vertical wall, top-right corner wall, then seal the bottom neatly left-to-right.',
    example: { jp: 'ロボット', reading: 'robotto', en: 'robot' }
  },

  // wa-row
  {
    char: 'ワ',
    romaji: 'wa',
    group: 'wa-row',
    strokes: 2,
    mnemonic: 'An empty wine glass waiting to be filled (compare with ウ!).',
    strokeTip: 'Short left vertical wall first, then top bar curving generously down-left.',
    example: { jp: 'ワイン', reading: 'wain', en: 'wine' }
  },
  {
    char: 'ヲ',
    romaji: 'wo',
    group: 'wa-row',
    strokes: 3,
    mnemonic: 'Like フ with a sturdy extra shelf—rarely seen outside stylized loanwords or emphasis.',
    strokeTip: 'Top bar first, shorter parallel middle bar second, then sweep down-left from the right end of the top bar.',
    example: { jp: 'ヲタク', reading: 'wotaku', en: 'avid enthusiast' }
  },
  {
    char: 'ン',
    romaji: 'n',
    group: 'wa-row',
    strokes: 2,
    mnemonic: 'A wink from a one-eyed smile tilted up (like シ with only one dot!).',
    strokeTip: 'Short nearly horizontal tick at top-left, then sweep UPWARD from bottom-left to top-right!',
    example: { jp: 'パン', reading: 'pan', en: 'bread' }
  }
];

export const DAKUTEN_KANA = [
  // g-row
  { hiragana: 'が', katakana: 'ガ', romaji: 'ga', base: 'か' },
  { hiragana: 'ぎ', katakana: 'ギ', romaji: 'gi', base: 'き' },
  { hiragana: 'ぐ', katakana: 'グ', romaji: 'gu', base: 'く' },
  { hiragana: 'げ', katakana: 'ゲ', romaji: 'ge', base: 'け' },
  { hiragana: 'ご', katakana: 'ゴ', romaji: 'go', base: 'こ' },

  // z-row
  { hiragana: 'ざ', katakana: 'ザ', romaji: 'za', base: 'さ' },
  { hiragana: 'じ', katakana: 'ジ', romaji: 'ji', base: 'し' },
  { hiragana: 'ず', katakana: 'ズ', romaji: 'zu', base: 'す' },
  { hiragana: 'ぜ', katakana: 'ゼ', romaji: 'ze', base: 'せ' },
  { hiragana: 'ぞ', katakana: 'ゾ', romaji: 'zo', base: 'そ' },

  // d-row
  { hiragana: 'だ', katakana: 'ダ', romaji: 'da', base: 'た' },
  { hiragana: 'ぢ', katakana: 'ヂ', romaji: 'ji', base: 'ち' },
  { hiragana: 'づ', katakana: 'ヅ', romaji: 'zu', base: 'つ' },
  { hiragana: 'で', katakana: 'デ', romaji: 'de', base: 'て' },
  { hiragana: 'ど', katakana: 'ド', romaji: 'do', base: 'と' },

  // b-row
  { hiragana: 'ば', katakana: 'バ', romaji: 'ba', base: 'は' },
  { hiragana: 'び', katakana: 'ビ', romaji: 'bi', base: 'ひ' },
  { hiragana: 'ぶ', katakana: 'ブ', romaji: 'bu', base: 'ふ' },
  { hiragana: 'べ', katakana: 'ベ', romaji: 'be', base: 'へ' },
  { hiragana: 'ぼ', katakana: 'ボ', romaji: 'bo', base: 'ほ' },

  // p-row (handakuten)
  { hiragana: 'ぱ', katakana: 'パ', romaji: 'pa', base: 'は' },
  { hiragana: 'ぴ', katakana: 'ピ', romaji: 'pi', base: 'ひ' },
  { hiragana: 'ぷ', katakana: 'プ', romaji: 'pu', base: 'ふ' },
  { hiragana: 'ぺ', katakana: 'ペ', romaji: 'pe', base: 'へ' },
  { hiragana: 'ぽ', katakana: 'ポ', romaji: 'po', base: 'ほ' }
];

export const STARTER_KANJI = [
  // Lesson 1: Numbers 1-5
  {
    char: '一',
    meaning: 'one',
    onyomi: 'イチ・イツ',
    kunyomi: 'ひと・ひとつ',
    strokes: 1,
    lesson: 1,
    strokeTip: 'One crisp horizontal stroke left-to-right with a slight upward tilt and steady finish.',
    examples: [
      { jp: '一つ', reading: 'ひとつ', en: 'one (thing)' },
      { jp: '一月', reading: 'いちがつ', en: 'January' }
    ]
  },
  {
    char: '二',
    meaning: 'two',
    onyomi: 'ニ',
    kunyomi: 'ふた・ふたつ',
    strokes: 2,
    lesson: 1,
    strokeTip: 'Shorter top bar first, wider bottom base second—keep them neatly balanced.',
    examples: [
      { jp: '二つ', reading: 'ふたつ', en: 'two (things)' },
      { jp: '二人', reading: 'ふたり', en: 'two people' }
    ]
  },
  {
    char: '三',
    meaning: 'three',
    onyomi: 'サン',
    kunyomi: 'み・みつ・みっつ',
    strokes: 3,
    lesson: 1,
    strokeTip: 'Medium top bar, slightly shorter middle bar, and longest sturdy bottom bar.',
    examples: [
      { jp: '三つ', reading: 'みっつ', en: 'three (things)' },
      { jp: '三月', reading: 'さんがつ', en: 'March' }
    ]
  },
  {
    char: '四',
    meaning: 'four',
    onyomi: 'シ',
    kunyomi: 'よ・よつ・よっつ・よん',
    strokes: 5,
    lesson: 1,
    strokeTip: 'Outer box sides (left, then top-right), draw the two small inner legs, and seal the bottom floor last.',
    examples: [
      { jp: '四つ', reading: 'よっつ', en: 'four (things)' },
      { jp: '四月', reading: 'しがつ', en: 'April' }
    ]
  },
  {
    char: '五',
    meaning: 'five',
    onyomi: 'ゴ',
    kunyomi: 'いつ・いつつ',
    strokes: 4,
    lesson: 1,
    strokeTip: 'Top bar, slanted center vertical down, bent middle-right step, then wide bottom floor.',
    examples: [
      { jp: '五つ', reading: 'いつつ', en: 'five (things)' },
      { jp: '五時', reading: 'ごじ', en: '5 o’clock' }
    ]
  },

  // Lesson 2: Numbers 6-10
  {
    char: '六',
    meaning: 'six',
    onyomi: 'ロク',
    kunyomi: 'む・むつ・むっつ',
    strokes: 4,
    lesson: 2,
    strokeTip: 'Top dot, wide horizontal roof, left leg sweeping out, and right supporting dot.',
    examples: [
      { jp: '六つ', reading: 'むっつ', en: 'six (things)' },
      { jp: '六月', reading: 'ろくがつ', en: 'June' }
    ]
  },
  {
    char: '七',
    meaning: 'seven',
    onyomi: 'シチ',
    kunyomi: 'なな・ななつ',
    strokes: 2,
    lesson: 2,
    strokeTip: 'Tilted horizontal slash first, then drop cleanly through it curving into a flat tail and upward hook.',
    examples: [
      { jp: '七つ', reading: 'ななつ', en: 'seven (things)' },
      { jp: '七時', reading: 'しちじ', en: '7 o’clock' }
    ]
  },
  {
    char: '八',
    meaning: 'eight',
    onyomi: 'ハチ',
    kunyomi: 'や・やつ・やっつ',
    strokes: 2,
    lesson: 2,
    strokeTip: 'Left sweep down-left first, then a slightly taller stroke starting higher and flaring down-right.',
    examples: [
      { jp: '八つ', reading: 'やっつ', en: 'eight (things)' },
      { jp: '八百円', reading: 'はっぴゃくえん', en: '800 yen' }
    ]
  },
  {
    char: '九',
    meaning: 'nine',
    onyomi: 'キュウ・ク',
    kunyomi: 'ここの・ここのつ',
    strokes: 2,
    lesson: 2,
    strokeTip: 'Curved vertical down-left first, then cross it horizontally, bend down, and flick upward at the corner.',
    examples: [
      { jp: '九つ', reading: 'ここのつ', en: 'nine (things)' },
      { jp: '九月', reading: 'くがつ', en: 'September' }
    ]
  },
  {
    char: '十',
    meaning: 'ten',
    onyomi: 'ジュウ・ジッ',
    kunyomi: 'とお・と',
    strokes: 2,
    lesson: 2,
    strokeTip: 'Horizontal bar left-to-right first, followed by a crisp centered vertical pillar straight down.',
    examples: [
      { jp: '十', reading: 'じゅう', en: 'ten' },
      { jp: '十分', reading: 'じゅっぷん', en: 'ten minutes' }
    ]
  },

  // Lesson 3: Large Numbers & Currency
  {
    char: '百',
    meaning: 'hundred',
    onyomi: 'ヒャク',
    kunyomi: 'もも',
    strokes: 6,
    lesson: 3,
    strokeTip: 'Top ceiling bar, short slant tick, then draw the four-stroke inner sun box (日) beneath.',
    examples: [
      { jp: '三百', reading: 'さんびゃく', en: 'three hundred' },
      { jp: '百円', reading: 'ひゃくえん', en: '100 yen' }
    ]
  },
  {
    char: '千',
    meaning: 'thousand',
    onyomi: 'セン',
    kunyomi: 'ち',
    strokes: 3,
    lesson: 3,
    strokeTip: 'Short sweeping roof tick down-left, long crossbar, then straight vertical pillar through the center.',
    examples: [
      { jp: '千円', reading: 'せんえん', en: '1,000 yen' },
      { jp: '三千', reading: 'さんぜん', en: 'three thousand' }
    ]
  },
  {
    char: '万',
    meaning: 'ten thousand',
    onyomi: 'マン・バン',
    kunyomi: 'よろず',
    strokes: 3,
    lesson: 3,
    strokeTip: 'Long top bar, curved hooked leg off the vertical middle, then graceful sweep down-left.',
    examples: [
      { jp: '一万円', reading: 'いちまんえん', en: '10,000 yen' },
      { jp: '万国', reading: 'ばんこく', en: 'all nations' }
    ]
  },
  {
    char: '円',
    meaning: 'yen / circle',
    onyomi: 'エン',
    kunyomi: 'まる・まるい',
    strokes: 4,
    lesson: 3,
    strokeTip: 'Left outer wall, top-right hooked wall, inner top vertical divider, then horizontal crossbar sealing the top.',
    examples: [
      { jp: '五百円', reading: 'ごひゃくえん', en: '500 yen' },
      { jp: '円い', reading: 'まるい', en: 'round' }
    ]
  },

  // Lesson 4: Days of the Week & Nature Elements
  {
    char: '日',
    meaning: 'day / sun',
    onyomi: 'ニチ・ジツ',
    kunyomi: 'ひ・か',
    strokes: 4,
    lesson: 4,
    strokeTip: 'Left vertical wall, top-right wall, middle divider bar, and bottom floor last.',
    examples: [
      { jp: '日本', reading: 'にほん', en: 'Japan' },
      { jp: '日曜日', reading: 'にちようび', en: 'Sunday' }
    ]
  },
  {
    char: '月',
    meaning: 'month / moon',
    onyomi: 'ゲツ・ガツ',
    kunyomi: 'つき',
    strokes: 4,
    lesson: 4,
    strokeTip: 'Curved left leg, top-right hooked leg, then two balanced inner horizontal rungs.',
    examples: [
      { jp: '月曜日', reading: 'げつようび', en: 'Monday' },
      { jp: '今月', reading: 'こんげつ', en: 'this month' }
    ]
  },
  {
    char: '火',
    meaning: 'fire',
    onyomi: 'カ',
    kunyomi: 'ひ',
    strokes: 4,
    lesson: 4,
    strokeTip: 'Place both outer sparks (left tick, right slant) BEFORE drawing the central 人 legs!',
    examples: [
      { jp: '火曜日', reading: 'かようび', en: 'Tuesday' },
      { jp: '花火', reading: 'はなび', en: 'fireworks' }
    ]
  },
  {
    char: '水',
    meaning: 'water',
    onyomi: 'スイ',
    kunyomi: 'みず',
    strokes: 4,
    lesson: 4,
    strokeTip: 'Hooked central river spine first, left wing (1 stroke!), then two strokes forming the right splash.',
    examples: [
      { jp: '水曜日', reading: 'すいようび', en: 'Wednesday' },
      { jp: '水', reading: 'みず', en: 'water' }
    ]
  },
  {
    char: '木',
    meaning: 'tree / wood',
    onyomi: 'モク・ボク',
    kunyomi: 'き・こ',
    strokes: 4,
    lesson: 4,
    strokeTip: 'Horizontal branches, vertical trunk straight down, then left and right roots flaring outward.',
    examples: [
      { jp: '木曜日', reading: 'もくようび', en: 'Thursday' },
      { jp: '木', reading: 'き', en: 'tree' }
    ]
  },
  {
    char: '金',
    meaning: 'gold / money / metal',
    onyomi: 'キン・コン',
    kunyomi: 'かね・かな',
    strokes: 8,
    lesson: 4,
    strokeTip: 'Peaked 人 roof, two horizontal shelves, central vertical pin, two nuggets, and wide base bar.',
    examples: [
      { jp: '金曜日', reading: 'きんようび', en: 'Friday' },
      { jp: 'お金', reading: 'おかね', en: 'money' }
    ]
  },
  {
    char: '土',
    meaning: 'earth / soil',
    onyomi: 'ド・ト',
    kunyomi: 'つち',
    strokes: 3,
    lesson: 4,
    strokeTip: 'Short upper bar, vertical post through center, and wide sturdy ground floor.',
    examples: [
      { jp: '土曜日', reading: 'どようび', en: 'Saturday' },
      { jp: '土地', reading: 'とち', en: 'land / plot' }
    ]
  },

  // Lesson 5: Time & Calendar
  {
    char: '年',
    meaning: 'year',
    onyomi: 'ネン',
    kunyomi: 'とし',
    strokes: 6,
    lesson: 5,
    strokeTip: 'Slanted top tick and bar, middle shelf, short left peg, bottom ground bar, and central vertical pillar LAST.',
    examples: [
      { jp: '今年', reading: 'ことし', en: 'this year' },
      { jp: '来年', reading: 'らいねん', en: 'next year' }
    ]
  },
  {
    char: '時',
    meaning: 'time / hour',
    onyomi: 'ジ',
    kunyomi: 'とき',
    strokes: 10,
    lesson: 5,
    strokeTip: 'Narrow 日 on the left, then 土 above 寸 (temple radical 寺) neatly stacked on the right.',
    examples: [
      { jp: '時間', reading: 'じかん', en: 'time' },
      { jp: '何時', reading: 'なんじ', en: 'what time?' }
    ]
  },
  {
    char: '分',
    meaning: 'minute / part / understand',
    onyomi: 'ブン・フン・プン',
    kunyomi: 'わける・わかる',
    strokes: 4,
    lesson: 5,
    strokeTip: 'Wide 八 roof opening above, then two-stroke knife (刀) tucked cleanly underneath.',
    examples: [
      { jp: '五分', reading: 'ごふん', en: 'five minutes' },
      { jp: '分かります', reading: 'わかります', en: 'to understand' }
    ]
  },
  {
    char: '半',
    meaning: 'half',
    onyomi: 'ハン',
    kunyomi: 'なかば',
    strokes: 5,
    lesson: 5,
    strokeTip: 'Two upper ticks facing inward, shorter top bar, wider lower bar, and long center slice LAST.',
    examples: [
      { jp: '三時半', reading: 'さんじはん', en: '3:30' },
      { jp: '半分', reading: 'はんぶん', en: 'half' }
    ]
  },
  {
    char: '今',
    meaning: 'now',
    onyomi: 'コン・キン',
    kunyomi: 'いま',
    strokes: 4,
    lesson: 5,
    strokeTip: 'Wide 人 roof, tiny horizontal dash beneath the peak, then angular hook sweeping down-left.',
    examples: [
      { jp: '今日', reading: 'きょう', en: 'today' },
      { jp: '今', reading: 'いま', en: 'now' }
    ]
  },

  // Lesson 6: People & Society
  {
    char: '人',
    meaning: 'person',
    onyomi: 'ジン・ニン',
    kunyomi: 'ひと',
    strokes: 2,
    lesson: 6,
    strokeTip: 'Graceful left leg sweeping down first, then attach the right leg slightly below the top tip.',
    examples: [
      { jp: '日本人', reading: 'にほんじん', en: 'Japanese person' },
      { jp: '三人', reading: 'さんにん', en: 'three people' }
    ]
  },
  {
    char: '子',
    meaning: 'child',
    onyomi: 'シ・ス',
    kunyomi: 'こ',
    strokes: 3,
    lesson: 6,
    strokeTip: 'Top bent roof, hooked curved spine down the middle, and wide outstretched arms LAST.',
    examples: [
      { jp: '子ども', reading: 'こども', en: 'child' },
      { jp: '女の子', reading: 'おんなのこ', en: 'girl' }
    ]
  },
  {
    char: '私',
    meaning: 'I / private',
    onyomi: 'シ',
    kunyomi: 'わたくし・わたし',
    strokes: 7,
    lesson: 6,
    strokeTip: 'Five-stroke grain radical (禾) on the left, followed by the compact two-stroke ム on the right.',
    examples: [
      { jp: '私', reading: 'わたし', en: 'I / me' },
      { jp: '私立', reading: 'しりつ', en: 'private (school)' }
    ]
  },
  {
    char: '友',
    meaning: 'friend',
    onyomi: 'ユウ',
    kunyomi: 'とも',
    strokes: 4,
    lesson: 6,
    strokeTip: 'Horizontal bar, sweeping diagonal down-left, then two-stroke 又 resting beneath.',
    examples: [
      { jp: '友だち', reading: 'ともだち', en: 'friend' },
      { jp: '友人', reading: 'ゆうじん', en: 'companion' }
    ]
  },
  {
    char: '国',
    meaning: 'country',
    onyomi: 'コク',
    kunyomi: 'くに',
    strokes: 8,
    lesson: 6,
    strokeTip: 'Draw left and top-right walls first, complete the jewel (玉) inside, and close the bottom border LAST.',
    examples: [
      { jp: '中国', reading: 'ちゅうごく', en: 'China' },
      { jp: '外国', reading: 'がいこく', en: 'foreign country' }
    ]
  },

  // Lesson 7: School & Everyday Places
  {
    char: '学',
    meaning: 'study / learning',
    onyomi: 'ガク',
    kunyomi: 'まなぶ',
    strokes: 8,
    lesson: 7,
    strokeTip: 'Three top sparks left-to-right, wide two-stroke roof cover (冖), then nest 子 firmly inside.',
    examples: [
      { jp: '学生', reading: 'がくせい', en: 'student' },
      { jp: '大学', reading: 'だいがく', en: 'university' }
    ]
  },
  {
    char: '校',
    meaning: 'school',
    onyomi: 'コウ',
    kunyomi: '',
    strokes: 10,
    lesson: 7,
    strokeTip: 'Slim tree radical (木) on the left, then lid (亠), wings (ハ), and crossed legs (メ) on the right.',
    examples: [
      { jp: '学校', reading: 'がっこう', en: 'school' },
      { jp: '高校', reading: 'こうこう', en: 'high school' }
    ]
  },
  {
    char: '先',
    meaning: 'ahead / previous',
    onyomi: 'セン',
    kunyomi: 'さき・まず',
    strokes: 6,
    lesson: 7,
    strokeTip: 'Left slant, top bar, center vertical, wide horizontal seat, then two curved legs (儿) underneath.',
    examples: [
      { jp: '先生', reading: 'せんせい', en: 'teacher' },
      { jp: '先週', reading: 'せんしゅう', en: 'last week' }
    ]
  },
  {
    char: '生',
    meaning: 'life / birth / raw',
    onyomi: 'セイ・ショウ',
    kunyomi: 'いきる・うまれる・なま',
    strokes: 5,
    lesson: 7,
    strokeTip: 'Left slant, top bar, vertical spine straight down, middle bar, and wide sturdy ground floor.',
    examples: [
      { jp: '先生', reading: 'せんせい', en: 'teacher' },
      { jp: '生活', reading: 'せいかつ', en: 'daily life' }
    ]
  },
  {
    char: '駅',
    meaning: 'train station',
    onyomi: 'エキ',
    kunyomi: '',
    strokes: 14,
    lesson: 7,
    strokeTip: 'Ten-stroke horse (馬) compressed gracefully on the left, paired with four-stroke 尺 on the right.',
    examples: [
      { jp: '駅', reading: 'えき', en: 'station' },
      { jp: '東京駅', reading: 'とうきょうえき', en: 'Tokyo Station' }
    ]
  },

  // Lesson 8: Directions & Positions
  {
    char: '上',
    meaning: 'up / above',
    onyomi: 'ジョウ',
    kunyomi: 'うえ・あがる・のぼる',
    strokes: 3,
    lesson: 8,
    strokeTip: 'Vertical spine FIRST, short right branch halfway up, and wide flat floor last.',
    examples: [
      { jp: '上', reading: 'うえ', en: 'above / on top' },
      { jp: '上手', reading: 'じょうず', en: 'skillful' }
    ]
  },
  {
    char: '下',
    meaning: 'down / below',
    onyomi: 'カ・ゲ',
    kunyomi: 'した・さがる・くだる',
    strokes: 3,
    lesson: 8,
    strokeTip: 'Top ceiling bar first, vertical drop from the center, and short downward dot off the stem.',
    examples: [
      { jp: '下', reading: 'した', en: 'below / under' },
      { jp: '地下鉄', reading: 'ちかてつ', en: 'subway' }
    ]
  },
  {
    char: '中',
    meaning: 'middle / inside',
    onyomi: 'チュウ',
    kunyomi: 'なか',
    strokes: 4,
    lesson: 8,
    strokeTip: 'Draw the three-stroke wide box (口) first, then spear cleanly straight down the middle!',
    examples: [
      { jp: '中', reading: 'なか', en: 'inside' },
      { jp: '中国語', reading: 'ちゅうごくご', en: 'Chinese language' }
    ]
  },
  {
    char: '右',
    meaning: 'right (direction)',
    onyomi: 'ウ・ユウ',
    kunyomi: 'みぎ',
    strokes: 5,
    lesson: 8,
    strokeTip: 'Slanted diagonal stroke FIRST, horizontal crossbar second, then 口 box nestled below.',
    examples: [
      { jp: '右', reading: 'みぎ', en: 'right side' },
      { jp: '右手', reading: 'みぎて', en: 'right hand' }
    ]
  },
  {
    char: '左',
    meaning: 'left (direction)',
    onyomi: 'サ',
    kunyomi: 'ひだり',
    strokes: 5,
    lesson: 8,
    strokeTip: 'Unlike 右, draw the horizontal bar FIRST, slant down-left second, then tuck 工 underneath.',
    examples: [
      { jp: '左', reading: 'ひだり', en: 'left side' },
      { jp: '左手', reading: 'ひだりて', en: 'left hand' }
    ]
  },
  {
    char: '前',
    meaning: 'front / before',
    onyomi: 'ゼン',
    kunyomi: 'まえ',
    strokes: 9,
    lesson: 8,
    strokeTip: 'Two facing top ticks, wide shelf, moon (月) on the lower left, and hooked knife (刂) on the right.',
    examples: [
      { jp: '前', reading: 'まえ', en: 'in front / before' },
      { jp: '午前', reading: 'ごぜん', en: 'A.M. / morning' }
    ]
  },
  {
    char: '後',
    meaning: 'behind / after',
    onyomi: 'ゴ・コウ',
    kunyomi: 'あと・うしろ',
    strokes: 9,
    lesson: 8,
    strokeTip: 'Step radical (彳) on the left; stacked coils (幺) above crossing legs (夂) on the right.',
    examples: [
      { jp: '後ろ', reading: 'うしろ', en: 'behind' },
      { jp: '午後', reading: 'ごご', en: 'P.M. / afternoon' }
    ]
  },

  // Lesson 9: Nature & Weather
  {
    char: '山',
    meaning: 'mountain',
    onyomi: 'サン',
    kunyomi: 'やま',
    strokes: 3,
    lesson: 9,
    strokeTip: 'Tall center peak FIRST, left vertical bending smoothly along the base, then short right wall.',
    examples: [
      { jp: '山', reading: 'やま', en: 'mountain' },
      { jp: '富士山', reading: 'ふじさん', en: 'Mt. Fuji' }
    ]
  },
  {
    char: '川',
    meaning: 'river',
    onyomi: 'セン',
    kunyomi: 'かわ',
    strokes: 3,
    lesson: 9,
    strokeTip: 'Three vertical river currents left-to-right: left curves outward, center is short, right drops deepest.',
    examples: [
      { jp: '川', reading: 'かわ', en: 'river' },
      { jp: '小川', reading: 'おがわ', en: 'stream / brook' }
    ]
  },
  {
    char: '天',
    meaning: 'heaven / sky',
    onyomi: 'テン',
    kunyomi: 'あめ・あま',
    strokes: 4,
    lesson: 9,
    strokeTip: 'Upper bar, slightly wider second bar, then sweeping legs from the top bar downward left and right.',
    examples: [
      { jp: '天気', reading: 'てんき', en: 'weather' },
      { jp: '天ぷら', reading: 'てんぷら', en: 'tempura' }
    ]
  },
  {
    char: '気',
    meaning: 'spirit / air / mood',
    onyomi: 'キ・ケ',
    kunyomi: '',
    strokes: 6,
    lesson: 9,
    strokeTip: 'Sweep the steam canopy (气) gliding down-right with a subtle hook, then place the crisp cross (メ) inside.',
    examples: [
      { jp: '元気', reading: 'げんき', en: 'healthy / energetic' },
      { jp: '天気', reading: 'てんき', en: 'weather' }
    ]
  },
  {
    char: '雨',
    meaning: 'rain',
    onyomi: 'ウ',
    kunyomi: 'あめ・あま',
    strokes: 8,
    lesson: 9,
    strokeTip: 'Top sky bar, window frame (left wall then hooked right wall), center spine, and four angled raindrops last.',
    examples: [
      { jp: '雨', reading: 'あめ', en: 'rain' },
      { jp: '大雨', reading: 'おおあめ', en: 'heavy rain' }
    ]
  },

  // Lesson 10: Core Adjectives
  {
    char: '大',
    meaning: 'big / large',
    onyomi: 'ダイ・タイ',
    kunyomi: 'おお・おおきい',
    strokes: 3,
    lesson: 10,
    strokeTip: 'Horizontal outstretched arms first, then sweep left and right legs cleanly from the top center.',
    examples: [
      { jp: '大きい', reading: 'おおきい', en: 'big' },
      { jp: '大学', reading: 'だいがく', en: 'university' }
    ]
  },
  {
    char: '小',
    meaning: 'small / little',
    onyomi: 'ショウ',
    kunyomi: 'ちいさい・こ・お',
    strokes: 3,
    lesson: 10,
    strokeTip: 'Hooked center spine FIRST, followed by balanced left and right flanking dots.',
    examples: [
      { jp: '小さい', reading: 'ちいさい', en: 'small' },
      { jp: '小学校', reading: 'しょうがっこう', en: 'elementary school' }
    ]
  },
  {
    char: '新',
    meaning: 'new',
    onyomi: 'シン',
    kunyomi: 'あたらしい・あらた',
    strokes: 13,
    lesson: 10,
    strokeTip: 'Left side stacks 立 above 木; right side draws the clean four-stroke axe (斤).',
    examples: [
      { jp: '新しい', reading: 'あたらしい', en: 'new' },
      { jp: '新聞', reading: 'しんぶん', en: 'newspaper' }
    ]
  },
  {
    char: '高',
    meaning: 'tall / high / expensive',
    onyomi: 'コウ',
    kunyomi: 'たかい',
    strokes: 10,
    lesson: 10,
    strokeTip: 'Hat (亠) and upper mouth (口) centered over a wide gate (冂) framing a smaller inner 口.',
    examples: [
      { jp: '高い', reading: 'たかい', en: 'tall / expensive' },
      { jp: '高校生', reading: 'こうこうせい', en: 'high school student' }
    ]
  },

  // Lesson 11: Everyday Action Verbs I
  {
    char: '行',
    meaning: 'go / row',
    onyomi: 'コウ・ギョウ',
    kunyomi: 'いく・ゆく・おこなう',
    strokes: 6,
    lesson: 11,
    strokeTip: 'Three-stroke left footpath (彳), then two horizontal bars and a hooked central pole on the right.',
    examples: [
      { jp: '行きます', reading: 'いきます', en: 'to go' },
      { jp: '旅行', reading: 'りょこう', en: 'travel' }
    ]
  },
  {
    char: '来',
    meaning: 'come',
    onyomi: 'ライ',
    kunyomi: 'くる',
    strokes: 7,
    lesson: 11,
    strokeTip: 'Top bar, left and right inner ticks, lower bar, central vertical trunk, then left and right flaring legs.',
    examples: [
      { jp: '来ます', reading: 'きます', en: 'to come' },
      { jp: '来週', reading: 'らいしゅう', en: 'next week' }
    ]
  },
  {
    char: '見',
    meaning: 'see / look',
    onyomi: 'ケン',
    kunyomi: 'みる・みえる',
    strokes: 7,
    lesson: 11,
    strokeTip: 'Draw a five-stroke eye (目) perched cleanly over two curved walking legs (儿).',
    examples: [
      { jp: '見ます', reading: 'みます', en: 'to see / watch' },
      { jp: '見学', reading: 'けんがく', en: 'study tour' }
    ]
  },
  {
    char: '食',
    meaning: 'eat / food',
    onyomi: 'ショク',
    kunyomi: 'たべる・くう',
    strokes: 9,
    lesson: 11,
    strokeTip: 'Wide roof (人) above a tiny top dot, narrow box, middle rung, long left hook, small tuck, and right sweep.',
    examples: [
      { jp: '食べます', reading: 'たべます', en: 'to eat' },
      { jp: '食事', reading: 'しょくじ', en: 'meal' }
    ]
  },

  // Lesson 12: Everyday Action Verbs II
  {
    char: '飲',
    meaning: 'drink',
    onyomi: 'イン',
    kunyomi: 'のむ',
    strokes: 12,
    lesson: 12,
    strokeTip: 'Eight-stroke food radical (飠) on the left, paired with a four-stroke yawn/person (欠) on the right.',
    examples: [
      { jp: '飲みます', reading: 'のみます', en: 'to drink' },
      { jp: '飲み物', reading: 'のみもの', en: 'beverage' }
    ]
  },
  {
    char: '書',
    meaning: 'write',
    onyomi: 'ショ',
    kunyomi: 'かく',
    strokes: 10,
    lesson: 12,
    strokeTip: 'Write the brush strokes above (bent corner, long bar, two short bars, base bar, vertical stem) before the bottom 日.',
    examples: [
      { jp: '書きます', reading: 'かきます', en: 'to write' },
      { jp: '辞書', reading: 'じしょ', en: 'dictionary' }
    ]
  },
  {
    char: '読',
    meaning: 'read',
    onyomi: 'ドク・トク',
    kunyomi: 'よむ',
    strokes: 14,
    lesson: 12,
    strokeTip: 'Seven-stroke speech radical (言) on the left, paired with 売 (士 above 冖 and 儿) on the right.',
    examples: [
      { jp: '読みます', reading: 'よみます', en: 'to read' },
      { jp: '読書', reading: 'どくしょ', en: 'reading books' }
    ]
  },
  {
    char: '話',
    meaning: 'speak / talk / story',
    onyomi: 'ワ',
    kunyomi: 'はなす・はなし',
    strokes: 13,
    lesson: 12,
    strokeTip: 'Speech radical (言) on the left, paired with tongue (舌: slant, wide bar, stem, and 口) on the right.',
    examples: [
      { jp: '話します', reading: 'はなします', en: 'to speak' },
      { jp: '電話', reading: 'でんわ', en: 'telephone' }
    ]
  }
];
