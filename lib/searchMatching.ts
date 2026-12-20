const JAPANESE_KANJI_TO_KANA: Record<string, string> = {
  // Multi-character compounds first so they match before single kanji.
  赤ちゃん: "あかちゃん",
  飛行機: "ひこうき",
  蜘蛛: "くも",
  津波: "つなみ",
  地震: "じしん",
  火事: "かじ",
  妊娠: "にんしん",
  結婚: "けっこん",
  浮気: "うわき",
  幽霊: "ゆうれい",
  電車: "でんしゃ",
  学校: "がっこう",
  仕事: "しごと",
  家族: "かぞく",
  友達: "ともだち",
  恋人: "こいびと",
  元彼: "もとかれ",
  元カノ: "もとかの",
  お金: "おかね",
  太陽: "たいよう",
  指輪: "ゆびわ",
  猫: "ねこ",
  犬: "いぬ",
  蛇: "へび",
  鳥: "とり",
  魚: "さかな",
  馬: "うま",
  狼: "おおかみ",
  熊: "くま",
  虎: "とら",
  龍: "りゅう",
  竜: "りゅう",
  蝶: "ちょう",
  蟻: "あり",
  蜂: "はち",
  鼠: "ねずみ",
  兎: "うさぎ",
  狐: "きつね",
  鹿: "しか",
  猿: "さる",
  亀: "かめ",
  蛙: "かえる",
  虫: "むし",
  水: "みず",
  海: "うみ",
  川: "かわ",
  雨: "あめ",
  雪: "ゆき",
  風: "かぜ",
  火: "ひ",
  炎: "ほのお",
  空: "そら",
  星: "ほし",
  月: "つき",
  山: "やま",
  森: "もり",
  木: "き",
  花: "はな",
  血: "ち",
  涙: "なみだ",
  夢: "ゆめ",
  家: "いえ",
  車: "くるま",
  船: "ふね",
  道: "みち",
  橋: "はし",
  鍵: "かぎ",
  鏡: "かがみ",
  靴: "くつ",
  服: "ふく",
  傘: "かさ",
};

const JAPANESE_KANJI_PATTERN = new RegExp(
  Object.keys(JAPANESE_KANJI_TO_KANA)
    .sort((a, b) => b.length - a.length)
    .join("|"),
  "g",
);

function katakanaToHiragana(value: string) {
  return value.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60),
  );
}

function foldFrenchLatin(value: string) {
  return value
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[éèêë]/g, "e")
    .replace(/[àáâä]/g, "a")
    .replace(/ç/g, "c")
    .replace(/[òóôö]/g, "o")
    .replace(/[ùúûü]/g, "u")
    .replace(/[ìíîï]/g, "i")
    .replace(/ÿ/g, "y");
}

export function normalizeMatchText(value: string) {
  return foldFrenchLatin(
    katakanaToHiragana(
      value
        .normalize("NFKC")
        .toLowerCase()
        .replace(JAPANESE_KANJI_PATTERN, (match) => JAPANESE_KANJI_TO_KANA[match] ?? match),
    ),
  )
    // Harakat and kashida are optional in Arabic search. Preserve word boundaries.
    .replace(/[\u0640\u064B-\u0652\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[-_]+/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function startsWithSearchText(value: string, query: string) {
  const normalizedValue = normalizeMatchText(value);
  const normalizedQuery = normalizeMatchText(query);
  return !!normalizedQuery && normalizedValue.startsWith(normalizedQuery);
}

export function containsWholePhrase(value: string, phrase: string) {
  const normalizedValue = normalizeMatchText(value);
  const normalizedPhrase = normalizeMatchText(phrase);
  if (!normalizedValue || !normalizedPhrase) return false;

  return ` ${normalizedValue} `.includes(` ${normalizedPhrase} `);
}

export function isUsefulContainedSlug(query: string, slug: string) {
  const normalizedSlug = normalizeMatchText(slug);
  const compactSlugLength = normalizedSlug.replaceAll(" ", "").length;
  return compactSlugLength >= 4 && containsWholePhrase(query, normalizedSlug);
}

export function prepareSearchCandidate(candidate: { title: string; slug: string; aliases: string[] }) {
  return {
    title: normalizeMatchText(candidate.title),
    slug: normalizeMatchText(candidate.slug),
    aliases: candidate.aliases.map(normalizeMatchText),
  };
}

/** Typeahead accepts prefixes and phrases inside a candidate, with exact aliases first. */
export function scoreDictionaryLookup(query: string, candidate: ReturnType<typeof prepareSearchCandidate>) {
  if (!query) return 0;
  const { title, slug, aliases } = candidate;
  if (title === query || slug === query || aliases.includes(query)) return 4;
  if (title.startsWith(query) || slug.startsWith(query)) return 3;
  const phrase = ` ${query} `;
  if (aliases.some((alias) => ` ${alias} `.includes(phrase))) return 2;
  return ` ${title} `.includes(phrase) || ` ${slug} `.includes(phrase) ? 1 : 0;
}

/** Both query and candidate are normalized; bulk lookups can reuse the prepared index. */
export function scorePreparedSearchCandidate(
  normalizedQuery: string,
  candidate: ReturnType<typeof prepareSearchCandidate>,
) {
  const forwardScore = scoreDictionaryLookup(normalizedQuery, candidate);
  if (!normalizedQuery || forwardScore >= 2) return forwardScore;
  const { slug, aliases } = candidate;
  const query = ` ${normalizedQuery} `;
  const contains = (phrase: string) => Boolean(phrase && query.includes(` ${phrase} `));
  if ((slug.replaceAll(" ", "").length >= 4 && contains(slug)) || aliases.some(contains)) return 2;
  return forwardScore;
}

export function scoreSearchCandidate(
  query: string,
  candidate: { title: string; slug: string; aliases: string[] },
) {
  return scorePreparedSearchCandidate(normalizeMatchText(query), prepareSearchCandidate(candidate));
}
