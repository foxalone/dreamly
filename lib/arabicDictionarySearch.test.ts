import assert from "node:assert/strict";
import test from "node:test";
import { getLocalizedEntries } from "./i18n/localize-dictionary";
import { normalizeMatchText, prepareSearchCandidate, scoreDictionaryLookup } from "./searchMatching";

test("Arabic dictionary searches put the matching symbol ahead of its combinations", () => {
  const candidates = getLocalizedEntries("ar").map(entry => ({ slug: entry.slug, words: prepareSearchCandidate(entry) }));
  for (const [target, queries] of Object.entries({
    cat: ["قط", "قطة", "القطة", "القط", "القطط", "الْقِطَّة", "قـطة"],
    "black-cat": ["قطة سوداء", "القطة السوداء", "قط أسود", "قط اسود", "القطط السوداء"],
    "white-cat": ["قطة بيضاء", "القط الأبيض"],
  })) {
    for (const query of queries) {
      const normalized = normalizeMatchText(query);
      const scores = candidates.map(c => [c.slug, scoreDictionaryLookup(normalized, c.words)] as const);
      assert.deepEqual(scores.filter(([, score]) => score === 4).map(([slug]) => slug), [target], query);
    }
  }
});
