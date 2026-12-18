import { ENTRY_OVERRIDES_JA_BATCH_11 } from "./i18n/entry-overrides/ja-batch-11";
import { ENTRY_OVERRIDES_JA_BATCH_10 } from "./i18n/entry-overrides/ja-batch-10";
import { ENTRY_OVERRIDES_JA_BATCH_09 } from "./i18n/entry-overrides/ja-batch-09";
import assert from "node:assert/strict";
import test from "node:test";
import { ENTRY_OVERRIDES_FR_BATCH_02 } from "./i18n/entry-overrides/fr-batch-02";
import { ENTRY_OVERRIDES_FR_BATCH_01 } from "./i18n/entry-overrides/fr-batch-01";
import { ENTRY_OVERRIDES_JA_BATCH_02 } from "./i18n/entry-overrides/ja-batch-02";
import { ENTRY_OVERRIDES_JA_BATCH_01 } from "./i18n/entry-overrides/ja-batch-01";
import { buildAndroidDictionary } from "./androidDictionary";
import { getLocalizedEntries } from "./i18n/localize-dictionary";
import { JA_WEB_DREAM_ARTICLES } from "./jaDreamArticles";

test("the Japanese Android catalog includes every web article and preserves the hand-written readings", () => {
  const catalog = buildAndroidDictionary("ja");
  const webEntries = getLocalizedEntries("ja");
  assert.deepEqual(catalog.entries.map(({ slug }) => slug), webEntries.map(({ slug }) => slug));

  const elephant = catalog.entries.find(({ slug }) => slug === "friendly-elephant");
  const webElephant = webEntries.find(({ slug }) => slug === "friendly-elephant");
  assert.ok(elephant && webElephant);
  assert.equal(elephant.title, webElephant.title);
  assert.deepEqual(elephant.sections, webElephant.sections);

  assert.equal(catalog.entries.find(({ slug }) => slug === "earthquake")?.icon, JA_WEB_DREAM_ARTICLES.earthquake.icon);

  const snake = catalog.entries.find(({ slug }) => slug === "snake");
  assert.ok(snake);
  assert.ok(snake.aliases.includes("へび"));
  assert.deepEqual(snake.sections, webEntries.find(e => e.slug === "snake")?.sections);

  const revised = ["friendly-elephant", "hurricane", "mud", "music", "sinking-in-mud", "someone-dying", "walking-in-mud"];
  for (const slug of revised) {
    const mobile = catalog.entries.find(e => e.slug === slug);
    const web = webEntries.find(e => e.slug === slug);
    assert.ok(mobile && web, slug);
    assert.equal(mobile.title, web.title, slug);
    assert.equal(mobile.shortMeaning, web.shortMeaning, slug);
    assert.deepEqual(mobile.sections, web.sections, slug);
    assert.ok(mobile.sections.commonScenarios.length >= 4, slug);
    assert.ok(mobile.sections.faq.length >= 3, slug);
  }
});

test("the shared mobile catalogs include the full text of all 40 new translations", () => {
  const batches = [
    ["ja", ENTRY_OVERRIDES_JA_BATCH_01, ENTRY_OVERRIDES_JA_BATCH_02],
    ["fr", ENTRY_OVERRIDES_FR_BATCH_01, ENTRY_OVERRIDES_FR_BATCH_02],
  ] as const;
  for (const [locale, first, second] of batches) {
    const newSlugs = Object.keys({ ...first, ...second });
    assert.equal(newSlugs.length, 20);
    const mobile = new Map(buildAndroidDictionary(locale).entries.map(entry => [entry.slug, entry]));
    const web = new Map(getLocalizedEntries(locale).map(entry => [entry.slug, entry]));
    for (const slug of newSlugs) {
      assert.ok(mobile.has(slug), `${locale}/${slug} missing from mobile catalog`);
      assert.deepEqual(mobile.get(slug)?.sections, web.get(slug)?.sections, `${locale}/${slug}`);
    }
  }
});

test("expanded Japanese articles retain the full web readings on mobile", () => {
  const mobile = new Map(buildAndroidDictionary("ja").entries.map(e => [e.slug, e]));
  const web = new Map(getLocalizedEntries("ja").map(e => [e.slug, e]));
  for (const slug of Object.keys({ ...ENTRY_OVERRIDES_JA_BATCH_09, ...ENTRY_OVERRIDES_JA_BATCH_10, ...ENTRY_OVERRIDES_JA_BATCH_11 })) {
    const e = mobile.get(slug);
    const source = web.get(slug);
    assert.ok(e && source, slug);
    assert.equal(e.title, source.title, slug);
    assert.equal(e.shortMeaning, source.shortMeaning, slug);
    assert.deepEqual(e.sections, source.sections, slug);
    assert.equal(e.sections.commonScenarios.length, 4, slug);
    assert.equal(e.sections.faq.length, 3, slug);
  }
});
