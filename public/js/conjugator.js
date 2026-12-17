export const CONJUGATION_WORDS = [
  // Ichidan Verbs (9)
  { id: "taberu", dict: "食べる", reading: "たべる", romaji: "taberu", en: "to eat", category: "ichidan" },
  { id: "miru", dict: "見る", reading: "みる", romaji: "miru", en: "to see; to watch", category: "ichidan" },
  { id: "okiru", dict: "起きる", reading: "おきる", romaji: "okiru", en: "to wake up", category: "ichidan" },
  { id: "neru", dict: "寝る", reading: "ねる", romaji: "neru", en: "to sleep", category: "ichidan" },
  { id: "ageru", dict: "あげる", reading: "あげる", romaji: "ageru", en: "to give", category: "ichidan" },
  { id: "deru", dict: "出る", reading: "でる", romaji: "deru", en: "to leave; to exit", category: "ichidan" },
  { id: "oshieru", dict: "教える", reading: "おしえる", romaji: "oshieru", en: "to teach; to tell", category: "ichidan" },
  { id: "oboeru", dict: "覚える", reading: "おぼえる", romaji: "oboeru", en: "to memorize", category: "ichidan" },
  { id: "wasureru", dict: "忘れる", reading: "わすれる", romaji: "wasureru", en: "to forget", category: "ichidan" },

  // Godan Verbs (18) — covering every consonant stem + key exceptions
  { id: "kau", dict: "買う", reading: "かう", romaji: "kau", en: "to buy", category: "godan", godanEnding: "う" },
  { id: "au", dict: "会う", reading: "あう", romaji: "au", en: "to meet", category: "godan", godanEnding: "う" },
  { id: "matsu", dict: "待つ", reading: "まつ", romaji: "matsu", en: "to wait", category: "godan", godanEnding: "つ" },
  { id: "tatsu", dict: "立つ", reading: "たつ", romaji: "tatsu", en: "to stand", category: "godan", godanEnding: "つ" },
  { id: "toru", dict: "取る", reading: "とる", romaji: "toru", en: "to take", category: "godan", godanEnding: "る" },
  { id: "kaeru", dict: "帰る", reading: "かえる", romaji: "kaeru", en: "to return home", category: "godan", godanEnding: "る" },
  { id: "hairu", dict: "入る", reading: "はいる", romaji: "hairu", en: "to enter", category: "godan", godanEnding: "る" },
  { id: "nomu", dict: "飲む", reading: "のむ", romaji: "nomu", en: "to drink", category: "godan", godanEnding: "む" },
  { id: "yomu", dict: "読む", reading: "よむ", romaji: "yomu", en: "to read", category: "godan", godanEnding: "む" },
  { id: "asobu", dict: "遊ぶ", reading: "あそぶ", romaji: "asobu", en: "to play; to hang out", category: "godan", godanEnding: "ぶ" },
  { id: "yobu", dict: "呼ぶ", reading: "よぶ", romaji: "yobu", en: "to call", category: "godan", godanEnding: "ぶ" },
  { id: "shinu", dict: "死ぬ", reading: "しぬ", romaji: "shinu", en: "to die", category: "godan", godanEnding: "ぬ" },
  { id: "kaku", dict: "書く", reading: "かく", romaji: "kaku", en: "to write", category: "godan", godanEnding: "く" },
  { id: "kiku", dict: "聞く", reading: "きく", romaji: "kiku", en: "to listen; to ask", category: "godan", godanEnding: "く" },
  { id: "oyogu", dict: "泳ぐ", reading: "およぐ", romaji: "oyogu", en: "to swim", category: "godan", godanEnding: "ぐ" },
  { id: "hanasu", dict: "話す", reading: "はなす", romaji: "hanasu", en: "to speak", category: "godan", godanEnding: "す" },
  { id: "iku", dict: "行く", reading: "いく", romaji: "iku", en: "to go", category: "godan", godanEnding: "く" },
  { id: "aru", dict: "ある", reading: "ある", romaji: "aru", en: "to exist (things); to have", category: "godan", godanEnding: "る" },

  // Irregular Verbs (3)
  { id: "suru", dict: "する", reading: "する", romaji: "suru", en: "to do", category: "irregular" },
  { id: "kuru", dict: "来る", reading: "くる", romaji: "kuru", en: "to come", category: "irregular" },
  { id: "benkyou_suru", dict: "勉強する", reading: "べんきょうする", romaji: "benkyou suru", en: "to study", category: "irregular" },

  // i-Adjectives (7)
  { id: "takai", dict: "高い", reading: "たかい", romaji: "takai", en: "expensive; tall", category: "i-adj" },
  { id: "atarashii", dict: "新しい", reading: "あたらしい", romaji: "atarashii", en: "new", category: "i-adj" },
  { id: "samui", dict: "寒い", reading: "さむい", romaji: "samui", en: "cold (weather)", category: "i-adj" },
  { id: "oishii", dict: "おいしい", reading: "おいしい", romaji: "oishii", en: "delicious", category: "i-adj" },
  { id: "isogashii", dict: "忙しい", reading: "いそがしい", romaji: "isogashii", en: "busy", category: "i-adj" },
  { id: "tanoshii", dict: "楽しい", reading: "たのしい", romaji: "tanoshii", en: "fun; enjoyable", category: "i-adj" },
  { id: "ii", dict: "いい", reading: "いい", romaji: "ii", en: "good", category: "i-adj" },

  // na-Adjectives (6)
  { id: "genki", dict: "元気", reading: "げんき", romaji: "genki", en: "energetic; well", category: "na-adj" },
  { id: "shizuka", dict: "静か", reading: "しずか", romaji: "shizuka", en: "quiet", category: "na-adj" },
  { id: "suki", dict: "好き", reading: "すき", romaji: "suki", en: "liked; favorite", category: "na-adj" },
  { id: "kirei", dict: "きれい", reading: "きれい", romaji: "kirei", en: "pretty; clean", category: "na-adj" },
  { id: "hima", dict: "暇", reading: "ひま", romaji: "hima", en: "free (not busy)", category: "na-adj" },
  { id: "yuumei", dict: "有名", reading: "ゆうめい", romaji: "yuumei", en: "famous", category: "na-adj" },
];

export const CONJUGATION_FORMS = [
  {
    key: "polite_pres",
    label: "Polite Present (ます)",
    shortLabel: "〜ます",
    description: "Standard polite present or future affirmative form.",
  },
  {
    key: "polite_neg",
    label: "Polite Negative (ません)",
    shortLabel: "〜ません",
    description: "Standard polite negative form.",
  },
  {
    key: "polite_past",
    label: "Polite Past (ました)",
    shortLabel: "〜ました",
    description: "Standard polite past affirmative form.",
  },
  {
    key: "te",
    label: "Te-Form (て)",
    shortLabel: "〜て",
    description: "Connective form used for requests, sequences, and ongoing states.",
  },
  {
    key: "short_neg",
    label: "Short Negative (ない)",
    shortLabel: "〜ない",
    description: "Casual present negative form.",
  },
  {
    key: "short_past",
    label: "Short Past (た)",
    shortLabel: "〜た",
    description: "Casual past affirmative form.",
  },
  {
    key: "potential",
    label: "Potential (Can do)",
    shortLabel: "Can do",
    description: "Expresses ability or possibility (verbs only).",
  },
  {
    key: "volitional",
    label: "Volitional (Let's)",
    shortLabel: "Let's",
    description: "Casual 'let's do' or intention form (verbs only).",
  },
  {
    key: "tai",
    label: "Desire (たい)",
    shortLabel: "〜たい",
    description: "Expresses personal desire to do something (verbs only).",
  },
];

const FORM_META_MAP = Object.fromEntries(CONJUGATION_FORMS.map((f) => [f.key, f]));
const ADJECTIVE_UNSUPPORTED_FORMS = new Set(["potential", "volitional", "tai"]);

const GODAN_TABLE = {
  う: { romEnd: "u", iKana: "い", iRom: "i", aKana: "わ", aRom: "wa", teKana: "って", teRom: "tte", taKana: "った", taRom: "tta", eKana: "え", eRom: "e", oKana: "お", oRom: "o" },
  つ: { romEnd: "tsu", iKana: "ち", iRom: "chi", aKana: "た", aRom: "ta", teKana: "って", teRom: "tte", taKana: "った", taRom: "tta", eKana: "て", eRom: "te", oKana: "と", oRom: "to" },
  る: { romEnd: "ru", iKana: "り", iRom: "ri", aKana: "ら", aRom: "ra", teKana: "って", teRom: "tte", taKana: "った", taRom: "tta", eKana: "れ", eRom: "re", oKana: "ろ", oRom: "ro" },
  む: { romEnd: "mu", iKana: "み", iRom: "mi", aKana: "ま", aRom: "ma", teKana: "んで", teRom: "nde", taKana: "んだ", taRom: "nda", eKana: "め", eRom: "me", oKana: "も", oRom: "mo" },
  ぶ: { romEnd: "bu", iKana: "び", iRom: "bi", aKana: "ば", aRom: "ba", teKana: "んで", teRom: "nde", taKana: "んだ", taRom: "nda", eKana: "べ", eRom: "be", oKana: "ぼ", oRom: "bo" },
  ぬ: { romEnd: "nu", iKana: "に", iRom: "ni", aKana: "な", aRom: "na", teKana: "んで", teRom: "nde", taKana: "んだ", taRom: "nda", eKana: "ね", eRom: "ne", oKana: "の", oRom: "no" },
  く: { romEnd: "ku", iKana: "き", iRom: "ki", aKana: "か", aRom: "ka", teKana: "いて", teRom: "ite", taKana: "いた", taRom: "ita", eKana: "け", eRom: "ke", oKana: "こ", oRom: "ko" },
  ぐ: { romEnd: "gu", iKana: "ぎ", iRom: "gi", aKana: "が", aRom: "ga", teKana: "いで", teRom: "ide", taKana: "いだ", taRom: "ida", eKana: "げ", eRom: "ge", oKana: "ご", oRom: "go" },
  す: { romEnd: "su", iKana: "し", iRom: "shi", aKana: "さ", aRom: "sa", teKana: "して", teRom: "shite", taKana: "した", taRom: "shita", eKana: "せ", eRom: "se", oKana: "そ", oRom: "so" },
};

function stripEnd(str, suffixLen) {
  return suffixLen > 0 ? str.slice(0, -suffixLen) : str;
}

function stripRomajiSuffix(romaji, suffix) {
  if (!romaji) return "";
  if (suffix && romaji.endsWith(suffix)) {
    return romaji.slice(0, -suffix.length);
  }
  return romaji;
}

function conjugateIchidan(word, formKey) {
  const dict = word.dict;
  const read = word.reading || dict;
  const romaji = word.romaji || "";
  const dStem = stripEnd(dict, 1);
  const rStem = stripEnd(read, 1);
  const mStem = stripRomajiSuffix(romaji, "ru");

  switch (formKey) {
    case "polite_pres":
      return { jp: `${dStem}ます`, reading: `${rStem}ます`, romaji: `${mStem}masu`, rule: "Ichidan verb: drop る and add ます." };
    case "polite_neg":
      return { jp: `${dStem}ません`, reading: `${rStem}ません`, romaji: `${mStem}masen`, rule: "Ichidan verb: drop る and add ません." };
    case "polite_past":
      return { jp: `${dStem}ました`, reading: `${rStem}ました`, romaji: `${mStem}mashita`, rule: "Ichidan verb: drop る and add ました." };
    case "te":
      return { jp: `${dStem}て`, reading: `${rStem}て`, romaji: `${mStem}te`, rule: "Ichidan verb: drop る and add て." };
    case "short_neg":
      return { jp: `${dStem}ない`, reading: `${rStem}ない`, romaji: `${mStem}nai`, rule: "Ichidan verb: drop る and add ない." };
    case "short_past":
      return { jp: `${dStem}た`, reading: `${rStem}た`, romaji: `${mStem}ta`, rule: "Ichidan verb: drop る and add た." };
    case "potential":
      return { jp: `${dStem}られる`, reading: `${rStem}られる`, romaji: `${mStem}rareru`, rule: "Ichidan verb: drop る and add られる." };
    case "volitional":
      return { jp: `${dStem}よう`, reading: `${rStem}よう`, romaji: `${mStem}you`, rule: "Ichidan verb: drop る and add よう." };
    case "tai":
      return { jp: `${dStem}たい`, reading: `${rStem}たい`, romaji: `${mStem}tai`, rule: "Ichidan verb: drop る and add たい." };
    default:
      return null;
  }
}

function conjugateGodan(word, formKey) {
  const dict = word.dict;
  const read = word.reading || dict;
  const romaji = word.romaji || "";
  const ending = word.godanEnding || read.slice(-1);
  const row = GODAN_TABLE[ending];
  if (!row) return null;

  const isIku = read === "いく" || dict === "行く" || dict === "いく";
  const isAru = read === "ある" && (dict === "ある" || dict === "有る" || dict === "在る");

  const dStem = stripEnd(dict, 1);
  const rStem = stripEnd(read, 1);
  const mStem = stripRomajiSuffix(romaji, row.romEnd);

  if (isIku && formKey === "te") {
    return {
      jp: `${dStem}って`,
      reading: "いって",
      romaji: "itte",
      rule: "Exception: 行く (to go) becomes 行って instead of 行いて.",
    };
  }
  if (isIku && formKey === "short_past") {
    return {
      jp: `${dStem}った`,
      reading: "いった",
      romaji: "itta",
      rule: "Exception: 行く (to go) becomes 行った instead of 行いた.",
    };
  }
  if (isAru && formKey === "short_neg") {
    return {
      jp: "ない",
      reading: "ない",
      romaji: "nai",
      rule: "Exception: the plain negative of ある is ない (not あらない).",
    };
  }

  switch (formKey) {
    case "polite_pres":
      return {
        jp: `${dStem}${row.iKana}ます`,
        reading: `${rStem}${row.iKana}ます`,
        romaji: `${mStem}${row.iRom}masu`,
        rule: `Godan (${ending}): shift ${ending} → ${row.iKana} (i-stem) and add ます.`,
      };
    case "polite_neg":
      return {
        jp: `${dStem}${row.iKana}ません`,
        reading: `${rStem}${row.iKana}ません`,
        romaji: `${mStem}${row.iRom}masen`,
        rule: `Godan (${ending}): shift ${ending} → ${row.iKana} (i-stem) and add ません.`,
      };
    case "polite_past":
      return {
        jp: `${dStem}${row.iKana}ました`,
        reading: `${rStem}${row.iKana}ました`,
        romaji: `${mStem}${row.iRom}mashita`,
        rule: `Godan (${ending}): shift ${ending} → ${row.iKana} (i-stem) and add ました.`,
      };
    case "te":
      return {
        jp: `${dStem}${row.teKana}`,
        reading: `${rStem}${row.teKana}`,
        romaji: `${mStem}${row.teRom}`,
        rule: `Godan (${ending}): replace ${ending} with ${row.teKana}.`,
      };
    case "short_neg":
      return {
        jp: `${dStem}${row.aKana}ない`,
        reading: `${rStem}${row.aKana}ない`,
        romaji: `${mStem}${row.aRom}nai`,
        rule:
          ending === "う"
            ? "Godan (う): shift う → わ (never あ!) and add ない."
            : `Godan (${ending}): shift ${ending} → ${row.aKana} (a-stem) and add ない.`,
      };
    case "short_past":
      return {
        jp: `${dStem}${row.taKana}`,
        reading: `${rStem}${row.taKana}`,
        romaji: `${mStem}${row.taRom}`,
        rule: `Godan (${ending}): replace ${ending} with ${row.taKana}.`,
      };
    case "potential":
      return {
        jp: `${dStem}${row.eKana}る`,
        reading: `${rStem}${row.eKana}る`,
        romaji: `${mStem}${row.eRom}ru`,
        rule: `Godan (${ending}): shift ${ending} → ${row.eKana} (e-stem) and add る.`,
      };
    case "volitional":
      return {
        jp: `${dStem}${row.oKana}う`,
        reading: `${rStem}${row.oKana}う`,
        romaji: `${mStem}${row.oRom}u`,
        rule: `Godan (${ending}): shift ${ending} → ${row.oKana} (o-stem) and add う.`,
      };
    case "tai":
      return {
        jp: `${dStem}${row.iKana}たい`,
        reading: `${rStem}${row.iKana}たい`,
        romaji: `${mStem}${row.iRom}tai`,
        rule: `Godan (${ending}): shift ${ending} → ${row.iKana} (i-stem) and add たい.`,
      };
    default:
      return null;
  }
}

function conjugateIrregular(word, formKey) {
  const dict = word.dict;
  const read = word.reading || dict;
  const romaji = word.romaji || "";

  if (read.endsWith("する") || dict.endsWith("する")) {
    const dStem = stripEnd(dict, 2);
    const rStem = stripEnd(read, 2);
    const mStem = stripRomajiSuffix(romaji, "suru");
    const forms = {
      polite_pres: ["します", "shimasu", "Irregular verb する becomes します."],
      polite_neg: ["しません", "shimasen", "Irregular verb する becomes しません."],
      polite_past: ["しました", "shimashita", "Irregular verb する becomes しました."],
      te: ["して", "shite", "Irregular verb する becomes して."],
      short_neg: ["しない", "shinai", "Irregular verb する becomes しない."],
      short_past: ["した", "shita", "Irregular verb する becomes した."],
      potential: ["できる", "dekiru", "Irregular potential of する is できる."],
      volitional: ["しよう", "shiyou", "Irregular volitional of する is しよう."],
      tai: ["したい", "shitai", "Irregular verb する becomes したい."],
    };
    const match = forms[formKey];
    if (!match) return null;
    return {
      jp: `${dStem}${match[0]}`,
      reading: `${rStem}${match[0]}`,
      romaji: `${mStem}${match[1]}`,
      rule: match[2],
    };
  }

  if (dict.endsWith("来る") || dict === "くる" || read.endsWith("くる")) {
    const hasKanji = dict.endsWith("来る");
    const dStem = stripEnd(dict, 2);
    const rStem = stripEnd(read, 2);
    const mStem = stripRomajiSuffix(romaji, "kuru");
    const k = (kana) => (hasKanji ? `来${kana.slice(1)}` : kana);
    const forms = {
      polite_pres: [k("きます"), "きます", "kimasu", "Irregular verb 来る uses reading き for 来ます."],
      polite_neg: [k("きません"), "きません", "kimasen", "Irregular verb 来る uses reading き for 来ません."],
      polite_past: [k("きました"), "きました", "kimashita", "Irregular verb 来る uses reading き for 来ました."],
      te: [k("きて"), "きて", "kite", "Irregular verb 来る uses reading き for 来て."],
      short_neg: [k("こない"), "こない", "konai", "Irregular verb 来る shifts reading to こ for 来ない."],
      short_past: [k("きた"), "きた", "kita", "Irregular verb 来る uses reading き for 来た."],
      potential: [k("こられる"), "こられる", "korareru", "Irregular verb 来る shifts reading to こ for 来られる."],
      volitional: [k("こよう"), "こよう", "koyou", "Irregular verb 来る shifts reading to こ for 来よう."],
      tai: [k("きたい"), "きたい", "kitai", "Irregular verb 来る uses reading き for 来たい."],
    };
    const match = forms[formKey];
    if (!match) return null;
    return {
      jp: `${dStem}${match[0]}`,
      reading: `${rStem}${match[1]}`,
      romaji: `${mStem}${match[2]}`,
      rule: match[3],
    };
  }

  if (read === "いく" || dict === "行く") {
    return conjugateGodan({ ...word, godanEnding: "く" }, formKey);
  }
  if (read === "ある") {
    return conjugateGodan({ ...word, godanEnding: "る" }, formKey);
  }
  return null;
}

function conjugateIAdj(word, formKey) {
  if (ADJECTIVE_UNSUPPORTED_FORMS.has(formKey)) return null;

  const dict = word.dict;
  const read = word.reading || dict;
  const romaji = word.romaji || "";
  const isIi = read === "いい" || dict === "いい" || read === "よい" || dict === "良い";

  if (isIi) {
    const usesKanji = dict === "良い";
    const yoJp = usesKanji ? "良" : "よ";
    switch (formKey) {
      case "polite_pres":
        return { jp: `${dict}です`, reading: `${read}です`, romaji: `${romaji} desu`, rule: "Polite present keeps いい + です." };
      case "polite_neg":
        return { jp: `${yoJp}くないです`, reading: "よくないです", romaji: "yokunai desu", rule: "Irregular i-adj いい conjugates from よ → よくないです." };
      case "polite_past":
        return { jp: `${yoJp}かったです`, reading: "よかったです", romaji: "yokatta desu", rule: "Irregular i-adj いい conjugates from よ → よかったです." };
      case "te":
        return { jp: `${yoJp}くて`, reading: "よくて", romaji: "yokute", rule: "Irregular i-adj いい conjugates from よ → よくて." };
      case "short_neg":
        return { jp: `${yoJp}くない`, reading: "よくない", romaji: "yokunai", rule: "Irregular i-adj いい conjugates from よ → よくない." };
      case "short_past":
        return { jp: `${yoJp}かった`, reading: "よかった", romaji: "yokatta", rule: "Irregular i-adj いい conjugates from よ → よかった." };
      default:
        return null;
    }
  }

  const dStem = stripEnd(dict, 1);
  const rStem = stripEnd(read, 1);
  const mStem = stripRomajiSuffix(romaji, "i");

  switch (formKey) {
    case "polite_pres":
      return { jp: `${dict}です`, reading: `${read}です`, romaji: `${romaji} desu`, rule: "i-adjective polite present: keep い and add です." };
    case "polite_neg":
      return { jp: `${dStem}くないです`, reading: `${rStem}くないです`, romaji: `${mStem}kunai desu`, rule: "i-adjective polite negative: drop い and add くないです." };
    case "polite_past":
      return { jp: `${dStem}かったです`, reading: `${rStem}かったです`, romaji: `${mStem}katta desu`, rule: "i-adjective polite past: drop い and add かったです." };
    case "te":
      return { jp: `${dStem}くて`, reading: `${rStem}くて`, romaji: `${mStem}kute`, rule: "i-adjective te-form: drop い and add くて." };
    case "short_neg":
      return { jp: `${dStem}くない`, reading: `${rStem}くない`, romaji: `${mStem}kunai`, rule: "i-adjective casual negative: drop い and add くない." };
    case "short_past":
      return { jp: `${dStem}かった`, reading: `${rStem}かった`, romaji: `${mStem}katta`, rule: "i-adjective casual past: drop い and add かった." };
    default:
      return null;
  }
}

function conjugateNaAdj(word, formKey) {
  if (ADJECTIVE_UNSUPPORTED_FORMS.has(formKey)) return null;

  const dict = word.dict;
  const read = word.reading || dict;
  const romaji = word.romaji || "";

  switch (formKey) {
    case "polite_pres":
      return { jp: `${dict}です`, reading: `${read}です`, romaji: `${romaji} desu`, rule: "na-adjective polite present: add です directly to the stem." };
    case "polite_neg":
      return { jp: `${dict}じゃないです`, reading: `${read}じゃないです`, romaji: `${romaji} ja nai desu`, rule: "na-adjective polite negative: add じゃないです to the stem." };
    case "polite_past":
      return { jp: `${dict}でした`, reading: `${read}でした`, romaji: `${romaji} deshita`, rule: "na-adjective polite past: add でした to the stem." };
    case "te":
      return { jp: `${dict}で`, reading: `${read}で`, romaji: `${romaji} de`, rule: "na-adjective te-form: add で to the stem." };
    case "short_neg":
      return { jp: `${dict}じゃない`, reading: `${read}じゃない`, romaji: `${romaji} ja nai`, rule: "na-adjective casual negative: add じゃない to the stem." };
    case "short_past":
      return { jp: `${dict}だった`, reading: `${read}だった`, romaji: `${romaji} datta`, rule: "na-adjective casual past: add だった to the stem." };
    default:
      return null;
  }
}

export function conjugate(word, formKey) {
  if (!word || !formKey) return null;
  switch (word.category) {
    case "ichidan":
      return conjugateIchidan(word, formKey);
    case "godan":
      return conjugateGodan(word, formKey);
    case "irregular":
      return conjugateIrregular(word, formKey);
    case "i-adj":
      return conjugateIAdj(word, formKey);
    case "na-adj":
      return conjugateNaAdj(word, formKey);
    default:
      return null;
  }
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildTraps(word, formKey, expected) {
  const dict = word.dict;
  const read = word.reading || dict;
  const romaji = word.romaji || "";
  const traps = [];

  const pushTrap = (jp, reading, trapRomaji) => {
    if (!jp || jp === expected.jp) return;
    traps.push({ jp, reading: reading || jp, romaji: trapRomaji || "", isCorrect: false });
  };

  const d1 = stripEnd(dict, 1);
  const r1 = stripEnd(read, 1);

  if (word.category === "godan") {
    const ending = word.godanEnding || read.slice(-1);
    const mGodan = stripRomajiSuffix(romaji, GODAN_TABLE[ending]?.romEnd || "");
    const isIku = read === "いく" || dict === "行く";
    const isAru = read === "ある" && dict === "ある";

    if (isIku && formKey === "te") {
      pushTrap(`${d1}いて`, "いいて", "iite");
      pushTrap(`${d1}きて`, "いきて", "ikite");
      pushTrap(`${d1}んで`, "いんで", "inde");
    } else if (isIku && formKey === "short_past") {
      pushTrap(`${d1}いた`, "いいた", "iita");
      pushTrap(`${d1}きた`, "いきた", "ikita");
      pushTrap(`${d1}んだ`, "いんだ", "inda");
    } else if (isAru && formKey === "short_neg") {
      pushTrap("あらない", "あらない", "aranai");
      pushTrap("あない", "あない", "anai");
      pushTrap("ありません", "ありません", "arimasen");
    } else if (ending === "う" && formKey === "short_neg") {
      pushTrap(`${d1}あない`, `${r1}あない`, `${mGodan}anai`);
      pushTrap(`${d1}ない`, `${r1}ない`, `${mGodan}nai`);
    }

    if (formKey === "te") {
      for (const [suf, rSuf] of [["って", "tte"], ["いて", "ite"], ["いで", "ide"], ["んで", "nde"], ["して", "shite"], ["て", "te"]]) {
        pushTrap(`${d1}${suf}`, `${r1}${suf}`, `${mGodan}${rSuf}`);
      }
    } else if (formKey === "short_past") {
      for (const [suf, rSuf] of [["った", "tta"], ["いた", "ita"], ["いだ", "ida"], ["んだ", "nda"], ["した", "shita"], ["た", "ta"]]) {
        pushTrap(`${d1}${suf}`, `${r1}${suf}`, `${mGodan}${rSuf}`);
      }
    } else if (formKey === "short_neg") {
      pushTrap(`${d1}ない`, `${r1}ない`, `${mGodan}nai`);
      pushTrap(`${d1}ません`, `${r1}ません`, `${mGodan}masen`);
    } else if (formKey === "polite_pres") {
      pushTrap(`${d1}ます`, `${r1}ます`, `${mGodan}masu`);
    } else if (formKey === "potential") {
      pushTrap(`${d1}られる`, `${r1}られる`, `${mGodan}rareru`);
    }
  } else if (word.category === "ichidan") {
    const mRu = stripRomajiSuffix(romaji, "ru");
    if (formKey === "te") {
      pushTrap(`${d1}って`, `${r1}って`, `${mRu}tte`);
      pushTrap(`${d1}いて`, `${r1}いて`, `${mRu}ite`);
      pushTrap(`${d1}んで`, `${r1}んで`, `${mRu}nde`);
    } else if (formKey === "short_past") {
      pushTrap(`${d1}った`, `${r1}った`, `${mRu}tta`);
      pushTrap(`${d1}いた`, `${r1}いた`, `${mRu}ita`);
    } else if (formKey === "short_neg") {
      pushTrap(`${d1}らない`, `${r1}らない`, `${mRu}ranai`);
      pushTrap(`${d1}あない`, `${r1}あない`, `${mRu}anai`);
    } else if (formKey === "polite_pres") {
      pushTrap(`${d1}ります`, `${r1}ります`, `${mRu}rimasu`);
    } else if (formKey === "potential") {
      pushTrap(`${d1}れる`, `${r1}れる`, `${mRu}reru`);
    } else if (formKey === "volitional") {
      pushTrap(`${d1}ろう`, `${r1}ろう`, `${mRu}rou`);
    }
  } else if (word.category === "irregular") {
    if (dict.endsWith("来る") || dict === "くる") {
      const k = dict.endsWith("来る") ? "来" : "く";
      pushTrap(`${k}りて`, "くりて", "kurite");
      pushTrap(`${k}らない`, "くらない", "kuranai");
      pushTrap(`${k}きない`, "きない", "kinai");
      pushTrap(`${k}こて`, "こて", "kote");
      pushTrap(`${k}ります`, "くります", "kurimasu");
    } else {
      const stem = stripEnd(dict, 2);
      const rStem = stripEnd(read, 2);
      const mStem = stripRomajiSuffix(romaji, "suru");
      pushTrap(`${stem}すます`, `${rStem}すます`, `${mStem}sumasu`);
      pushTrap(`${stem}すない`, `${rStem}すない`, `${mStem}sunai`);
      pushTrap(`${stem}すて`, `${rStem}すて`, `${mStem}sute`);
      pushTrap(`${stem}さられる`, `${rStem}さられる`, `${mStem}sarareru`);
    }
  } else if (word.category === "i-adj") {
    const isIi = read === "いい" || dict === "いい";
    const mAdj = stripRomajiSuffix(romaji, "i");
    if (isIi) {
      pushTrap("いくない", "いくない", "ikunai");
      pushTrap("いくないです", "いくないです", "ikunai desu");
      pushTrap("いかった", "いかった", "ikatta");
      pushTrap("いかったです", "いかったです", "ikatta desu");
      pushTrap("いくて", "いくて", "ikute");
    }
    pushTrap(`${dict}じゃない`, `${read}じゃない`, `${romaji} ja nai`);
    pushTrap(`${dict}だった`, `${read}だった`, `${romaji} datta`);
    pushTrap(`${dict}で`, `${read}で`, `${romaji} de`);
    pushTrap(`${d1}くない`, `${r1}くない`, `${mAdj}kunai`);
    pushTrap(`${d1}かった`, `${r1}かった`, `${mAdj}katta`);
  } else if (word.category === "na-adj") {
    if (dict.endsWith("い")) {
      const stemI = stripEnd(dict, 1);
      const rStemI = stripEnd(read, 1);
      const mStemI = stripRomajiSuffix(romaji, "i");
      pushTrap(`${stemI}くない`, `${rStemI}くない`, `${mStemI}kunai`);
      pushTrap(`${stemI}くないです`, `${rStemI}くないです`, `${mStemI}kunai desu`);
      pushTrap(`${stemI}かった`, `${rStemI}かった`, `${mStemI}katta`);
      pushTrap(`${stemI}くて`, `${rStemI}くて`, `${mStemI}kute`);
    }
    pushTrap(`${dict}くない`, `${read}くない`, `${romaji}kunai`);
    pushTrap(`${dict}かった`, `${read}かった`, `${romaji}katta`);
    pushTrap(`${dict}くて`, `${read}くて`, `${romaji}kute`);
  }

  return traps;
}

export function generateDrillQuestion({ category = "all", forms = null } = {}) {
  const pool =
    category && category !== "all"
      ? CONJUGATION_WORDS.filter((w) => w.category === category)
      : CONJUGATION_WORDS;
  const words = pool.length > 0 ? pool : CONJUGATION_WORDS;

  const requestedKeys =
    Array.isArray(forms) && forms.length > 0
      ? forms.filter((k) => Boolean(FORM_META_MAP[k]))
      : CONJUGATION_FORMS.map((f) => f.key);

  let chosenWord = null;
  let chosenFormKey = null;
  let expected = null;

  for (const word of shuffleArray(words)) {
    const validKeys = requestedKeys.filter((k) => conjugate(word, k) !== null);
    if (validKeys.length > 0) {
      chosenWord = word;
      chosenFormKey = validKeys[Math.floor(Math.random() * validKeys.length)];
      expected = conjugate(word, chosenFormKey);
      break;
    }
  }

  // Fallback if caller combined e.g. i-adj with verb-only forms
  if (!chosenWord || !expected) {
    chosenWord = words[Math.floor(Math.random() * words.length)];
    const fallbackKeys = CONJUGATION_FORMS.map((f) => f.key).filter(
      (k) => conjugate(chosenWord, k) !== null
    );
    chosenFormKey = fallbackKeys[Math.floor(Math.random() * fallbackKeys.length)];
    expected = conjugate(chosenWord, chosenFormKey);
  }

  const seenJp = new Set([expected.jp]);
  const distractors = [];

  for (const trap of shuffleArray(buildTraps(chosenWord, chosenFormKey, expected))) {
    if (distractors.length >= 3) break;
    if (!seenJp.has(trap.jp)) {
      seenJp.add(trap.jp);
      distractors.push(trap);
    }
  }

  // Top up with other valid forms of the same word if fewer than 3 unique traps
  if (distractors.length < 3) {
    for (const f of shuffleArray(CONJUGATION_FORMS)) {
      if (distractors.length >= 3) break;
      if (f.key === chosenFormKey) continue;
      const alt = conjugate(chosenWord, f.key);
      if (alt && !seenJp.has(alt.jp)) {
        seenJp.add(alt.jp);
        distractors.push({
          jp: alt.jp,
          reading: alt.reading,
          romaji: alt.romaji,
          isCorrect: false,
        });
      }
    }
  }

  const options = shuffleArray([
    {
      jp: expected.jp,
      reading: expected.reading,
      romaji: expected.romaji,
      isCorrect: true,
    },
    ...distractors.slice(0, 3),
  ]);

  return {
    word: chosenWord,
    formKey: chosenFormKey,
    formLabel: FORM_META_MAP[chosenFormKey]?.label || chosenFormKey,
    expected,
    options,
    rule: expected.rule,
  };
}
