import assert from "node:assert/strict";
import test from "node:test";
import { DICTIONARY_LOCALES } from "./i18n/config";
import { getLocalizedEntries, getLocalizedEntry } from "./i18n/localize-dictionary";

test("each symbol has a distinct localized heading and SEO title", () => {
  for (const locale of DICTIONARY_LOCALES) {
    const rows = getLocalizedEntries(locale);
    for (const key of ["title", "seoTitle"] as const) {
      const seen = new Map<string, string>();
      for (const entry of rows) {
        assert.ok(!seen.has(entry[key]), `${locale} ${key}: ${seen.get(entry[key])}, ${entry.slug}`);
        seen.set(entry[key], entry.slug);
      }
    }
  }
});

test("FAQ prose does not put an article title into a phrase that calls for a dream", () => {
  const brokenPhrase = /A recurring (?:A |An |[^.?!]+ Dream Meaning)|(?:Un Significado de soñar|Um Significado de sonhar|Ein wiederkehrendes Traumdeutung|المعنى الروحي لـ تفسير حلم)/u;
  for (const locale of DICTIONARY_LOCALES) {
    for (const entry of getLocalizedEntries(locale)) {
      for (const { answer } of entry.sections.faq) {
        assert.doesNotMatch(answer, brokenPhrase, `${locale}/${entry.slug}`);
      }
    }
  }
});

test("Russian action headings use a noun or finite clause without treating nouns as verbs", () => {
  const article = (slug: string) => getLocalizedEntry(slug, "ru")!;
  for (const [slug, phrase] of [
    ["running-through-forest", "что вы бежите по лесу"], ["falling", "падение"],
    ["being-trapped-in-castle", "что вас заперли в замке"], ["missing-a-plane", "что самолёт улетел без вас"],
    ["celebrity", "знаменитость"], ["pregnancy", "беременность"],
  ]) {
    assert.ok(article(slug).title.endsWith(phrase), slug);
    assert.ok(article(slug).seoTitle.includes(phrase), slug);
  }
  assert.ok(article("missing-flight").sections.introduction[0].includes("Когда снится, что вы опоздали на рейс"));
});

test("article paragraphs and scenarios describe the dream without inserting a search headline", () => {
  for (const locale of DICTIONARY_LOCALES) {
    for (const entry of getLocalizedEntries(locale)) {
      const body = Object.entries(entry.sections).filter(([field]) => field !== "faq").flatMap(([, values]) =>
        values.flatMap(value => typeof value === "string" ? [value] : Object.values(value)),
      );
      if (locale === "en") {
        for (const paragraph of body) assert.ok(!paragraph.includes(entry.title), `${locale}/${entry.slug}`);
      } else {
        for (const paragraph of body) {
          assert.doesNotMatch(paragraph, /Significado de soñar con|Significado de sonhar com|Traumdeutung:|(?:يُفهم|يرتبط|معنى) تفسير حلم/u, `${locale}/${entry.slug}`);
        }
      }
    }
  }
  assert.match(getLocalizedEntry("black-shark", "en")!.sections.introduction[0], /hidden danger/i);
});
