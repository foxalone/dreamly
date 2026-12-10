import assert from "node:assert/strict";
import test from "node:test";
import { japaneseDreamCategories, searchJapaneseDreams } from "./jaDreamCatalog";
import { JA_WEB_DREAM_SLUGS } from "./jaPilotPaths";

test("the Japanese catalog groups every article exactly once", () => {
  assert.deepEqual([...japaneseDreamCategories.values()].flat().sort(), [...JA_WEB_DREAM_SLUGS].sort());
});

test("dictionary search recognizes common Japanese spellings and combines keywords", () => {
  const cats = searchJapaneseDreams("猫");
  assert.ok(cats.includes("cat") && cats.includes("black-cat"));
  assert.ok(!cats.includes("dog"));
  for (const query of ["ねこ", " ネコ ", "ﾈｺ"]) assert.deepEqual(searchJapaneseDreams(query), cats);
  assert.ok(searchJapaneseDreams("蛇").includes("snake-and-water"));
  assert.ok(searchJapaneseDreams("black cat").includes("black-cat"));
  assert.deepEqual(searchJapaneseDreams("存在しないキーワード"), []);
});
