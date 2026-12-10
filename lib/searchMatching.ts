export function normalizeMatchText(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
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
