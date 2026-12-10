import assert from "node:assert/strict";
import test from "node:test";
import { findBestDreamMatch } from "./quickSymbol";
import { getLocalizedEntry } from "./i18n/localize-dictionary";
import { getJapaneseDreamArticle } from "./jaDreamArticles";

test("native symbols and English aliases use the free local dictionary and selected lens", () => {
  for (const [locale, nativeQuery] of [
    ["en", "cat"], ["es", "gato"], ["ar", "قِطَّة"], ["pt", "gato"], ["de", "Katze"], ["ru", "кошка"],
  ] as const) {
    const entry = getLocalizedEntry("cat", locale)!;
    for (const query of [nativeQuery, "cat"]) {
      const match = findBestDreamMatch(query, "psychological", locale);
      assert.equal(match?.slug, "cat");
      assert.equal(match?.title, entry.title);
      assert.equal(match?.shortMeaning, entry.shortMeaning);
      assert.notEqual(match?.snippet, findBestDreamMatch(query, "biblical", locale)?.snippet);
    }
    assert.equal(findBestDreamMatch("xyzqq711", undefined, locale), null);
  }
});

test("Japanese quick answers use the published Japanese article for either spelling", () => {
  const expectedFirstSentence = (getJapaneseDreamArticle("cat")?.summary.split("。")[0] ?? "") + "。";
  for (const query of ["ねこ", "猫", "ネコ", "cat"]) {
    const match = findBestDreamMatch(query, "psychological", "ja");
    assert.equal(match?.slug, "cat");
    assert.equal(match?.shortMeaning, expectedFirstSentence);
    assert.ok(match?.snippet && match.snippet.length > 20);
  }
});

test("Japanese quick answers prefer exact entries over related pilot articles", () => {
  assert.equal(findBestDreamMatch("アリゲーター", undefined, "ja")?.slug, "alligator");
  assert.equal(findBestDreamMatch("アリゲーターに襲われる", undefined, "ja")?.slug, "alligator-attack");
  assert.equal(findBestDreamMatch("クモ", undefined, "ja")?.slug, "spider");
  assert.notEqual(findBestDreamMatch("雲", undefined, "ja")?.slug, "spider");
});
