import assert from "node:assert/strict";
import test from "node:test";

import {
  containsWholePhrase,
  isUsefulContainedSlug,
  normalizeMatchText,
  scoreSearchCandidate,
  startsWithSearchText,
} from "./searchMatching";

test("normalizes punctuation, separators, case, and whitespace", () => {
  assert.equal(normalizeMatchText("  Ride_on-a TRAIN! "), "ride on a train");
});

test("matches complete words and phrases only", () => {
  assert.equal(containsWholePhrase("ride on a train", "train"), true);
  assert.equal(containsWholePhrase("ride on a train", "rain"), false);
  assert.equal(containsWholePhrase("cheating in a dream", "eating in a dream"), false);
  assert.equal(containsWholePhrase("dreaming of eating in a dream", "eating in a dream"), true);
});

test("keeps prefix matching for search-as-you-type", () => {
  assert.equal(startsWithSearchText("Walking in a forest", "walki"), true);
  assert.equal(startsWithSearchText("Cheating in a dream", "eating"), false);
});

test("allows meaningful slugs inside longer queries without matching fragments", () => {
  assert.equal(isUsefulContainedSlug("ride on a train", "train"), true);
  assert.equal(isUsefulContainedSlug("ride on a train", "rain"), false);
  assert.equal(isUsefulContainedSlug("sex with my ex", "ex"), false);
});

test("scores the intended entry instead of a word fragment", () => {
  const train = { title: "Train Dream Meaning", slug: "train", aliases: [] };
  const rain = { title: "Rain Dream Meaning", slug: "rain", aliases: ["rain"] };
  const cheating = {
    title: "Cheating Dream Meaning",
    slug: "cheating",
    aliases: ["cheating in a dream"],
  };

  assert.equal(scoreSearchCandidate("ride on a train", train), 2);
  assert.equal(scoreSearchCandidate("ride on a train", rain), 0);
  assert.equal(scoreSearchCandidate("eating in a dream", cheating), 0);
});

test("supports French diacritic-insensitive search without breaking Cyrillic or Japanese dakuten", () => {
  assert.equal(normalizeMatchText("Rêve d'éléphant à côté du cœur"), "reve d elephant a cote du coeur");
  assert.equal(normalizeMatchText("garçon naïve où être æther"), "garcon naive ou etre aether");
  assert.equal(
    scoreSearchCandidate("reve", { title: "Rêve", slug: "dream", aliases: ["rêve"] }),
    4,
  );
  assert.equal(
    scoreSearchCandidate("coeur", { title: "Cœur", slug: "heart", aliases: ["cœur"] }),
    4,
  );

  // Preserve Cyrillic й / ё
  assert.equal(normalizeMatchText("ёж и май"), "ёж и май");
  assert.notEqual(normalizeMatchText("ёж"), normalizeMatchText("еж"));
  assert.notEqual(normalizeMatchText("май"), normalizeMatchText("маи"));

  // Preserve Japanese dakuten / handakuten
  assert.equal(normalizeMatchText("がっこう"), "がっこう");
  assert.notEqual(normalizeMatchText("が"), normalizeMatchText("か"));
  assert.notEqual(normalizeMatchText("ぱ"), normalizeMatchText("は"));
});

test("supports Japanese katakana, hiragana, and common kanji search equivalence", () => {
  assert.equal(normalizeMatchText("ネコ"), "ねこ");
  assert.equal(normalizeMatchText("猫"), "ねこ");
  assert.equal(normalizeMatchText("イヌ"), "いぬ");
  assert.equal(normalizeMatchText("犬"), "いぬ");
  assert.equal(normalizeMatchText("ヘビ"), "へび");
  assert.equal(normalizeMatchText("蛇"), "へび");
  assert.equal(normalizeMatchText("ガッコウ"), "がっこう");
  assert.equal(normalizeMatchText("学校"), "がっこう");

  const cat = { title: "猫の夢", slug: "cat", aliases: ["猫", "ねこ", "ネコ"] };
  assert.equal(scoreSearchCandidate("ねこ", cat), 4);
  assert.equal(scoreSearchCandidate("ネコ", cat), 4);
  assert.equal(scoreSearchCandidate("猫", cat), 4);
});
