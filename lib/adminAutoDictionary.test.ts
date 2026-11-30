import assert from "node:assert/strict";
import test from "node:test";

import {
  autoContentPreview,
  collectUsedSlugs,
  imageSubjectForEntry,
  pickUnusedDictionaryEntry,
  videoTopicForEntry,
} from "./adminAutoDictionary";
import { ALL_DREAM_ENTRIES, getDreamEntry, PARENT_DREAMS, POPULAR_DREAM_SLUGS } from "./dream-dictionary";

test("formats Beach as a video topic and image subject", () => {
  const beach = getDreamEntry("beach");
  assert.ok(beach);
  assert.equal(videoTopicForEntry(beach), "Beach Dream Meaning");
  assert.equal(imageSubjectForEntry(beach), "beach");
  assert.equal(autoContentPreview(beach).pagePath, "/dreams/beach");
});

test("treats completed video topics and image subjects as used slugs", () => {
  const used = collectUsedSlugs({
    topics: ["What does dreaming about snakes mean?", "Ghost Dream Meaning"],
    subjects: ["beach", "a castle on a hill"],
    slugs: ["flying"],
  });
  assert.equal(used.has("snake"), true);
  assert.equal(used.has("ghost"), true);
  assert.equal(used.has("beach"), true);
  assert.equal(used.has("castle-on-a-hill"), true);
  assert.equal(used.has("flying"), true);
});

test("picks the first unused popular parent before alphabetical leftovers", () => {
  const used = new Set<string>(POPULAR_DREAM_SLUGS.filter((slug) => slug !== "mirror"));
  used.add("snake");
  const picked = pickUnusedDictionaryEntry(used);
  assert.equal(picked.slug, "mirror");
});

function usedExcept(...available: string[]) {
  return ALL_DREAM_ENTRIES.map(({ slug }) => slug).filter((slug) => !available.includes(slug));
}

test("keeps related variations and combinations apart, including crocodile and alligator", () => {
  const used = usedExcept("alligator-in-water", "crocodile-attack", "snake-and-crocodile", "dead-snake");
  const picked = pickUnusedDictionaryEntry(used, ["alligator-in-house", "alligator-attack"]);
  assert.equal(picked.slug, "dead-snake");
});

test("favors the least recently used category even when only variations remain", () => {
  const used = usedExcept("dead-snake", "falling-and-waking-up", "beach-at-night");
  const picked = pickUnusedDictionaryEntry(used, ["alligator-in-house", "afraid-on-a-bridge", "airport-security"]);
  assert.equal(picked.slug, "beach-at-night");
});

test("prefers another recent family over immediately repeating yesterday's family", () => {
  const used = usedExcept("crocodile-attack", "missing-flight");
  const picked = pickUnusedDictionaryEntry(used, ["alligator-in-house", "airport-security"]);
  assert.equal(picked.slug, "missing-flight");
});

test("the daily selector rotates categories across a fortnight of unused variations", () => {
  const recent = ["alligator-in-house", "alligator-attack", "airport-security", "aggressive-dog"];
  const used = new Set(PARENT_DREAMS.map(({ slug }) => slug));
  const categories = new Set<string>();
  for (let day = 0; day < 14; day += 1) {
    const picked = pickUnusedDictionaryEntry(used, recent);
    assert.notEqual(picked.category, getDreamEntry(recent[0])?.category);
    assert.ok(!used.has(picked.slug) && !recent.includes(picked.slug));
    categories.add(picked.category);
    recent.unshift(picked.slug);
    used.add(picked.slug);
  }
  assert.ok(categories.size >= 7);
});
