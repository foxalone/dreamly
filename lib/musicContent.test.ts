import assert from "node:assert/strict";
import test from "node:test";
import { getDreamEntry, PARENT_DREAMS } from "./dream-dictionary";
import { DICTIONARY_LOCALES } from "./i18n/config";
import { getLocalizedEntry } from "./i18n/localize-dictionary";
import { EDITED_EN } from "./i18n/entry-overrides/legacy-en";
import { ENTRY_OVERRIDES } from "./i18n/entry-overrides";
import { guideTextLinks, isKnownGuideHref } from "./guideLinks";

const proseKeys = ["introduction", "general", "psychological", "spiritual", "islamic", "biblical"] as const;

test("the new article is the dictionary target for the musical-notes map icon", () => {
  assert.equal(PARENT_DREAMS.find((entry) => entry.icon === "🎶")?.slug, "music");
  const entry = getDreamEntry("music");
  assert.ok(entry);
  assert.equal(entry.icon, "🎶");
  assert.equal(entry.updatedAt, "2026-12-18");
  for (const slug of entry.relatedSymbols) assert.ok(getDreamEntry(slug), slug);
});

test("music follows the editorial format of each locale and has valid related entries", () => {
  for (const locale of DICTIONARY_LOCALES) {
    const entry = getLocalizedEntry("music", locale);
    assert.ok(entry, locale);
    assert.deepEqual(entry.sections, (locale === "en" ? EDITED_EN : ENTRY_OVERRIDES[locale]).music.sections);
    if (locale === "it") {
      for (const key of proseKeys) assert.ok(entry.sections[key].join(" ").split(/\s+/).length >= 60, key);
      assert.equal(entry.sections.commonScenarios.length, 4);
      assert.equal(entry.sections.faq.length, 3);
      assert.ok(entry.relatedSymbols.length > 0);
      for (const slug of entry.relatedSymbols) assert.ok(getLocalizedEntry(slug, locale));
      continue;
    }
    let links = 0;
    for (const key of proseKeys) {
      assert.ok(entry.sections[key].length >= 2, `${locale}/${key}`);
      for (const paragraph of entry.sections[key]) {
        for (const link of guideTextLinks(paragraph)) {
          assert.ok(isKnownGuideHref(link), `${locale}: ${link}`);
          links += 1;
        }
      }
    }
    assert.ok(links >= 9, locale);
    assert.equal(entry.sections.commonScenarios.length, 8);
    assert.equal(entry.sections.faq.length, 5);
  }
});
