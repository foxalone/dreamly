const { test } = require("node:test");
const assert = require("node:assert/strict");
const { affectedResidents } = require("../lib/moonPins");
const dream = { text: "a", ownerUid: "one", emojis: ["🌙"] };
test("only changes affecting summaries invalidate the relevant residents", () => {
  assert.deepEqual(affectedResidents(dream, { ...dream, reactions: { like: 7 }, text: "new" }), []);
  assert.deepEqual(affectedResidents(dream, { ...dream, deleted: true }), ["one"]);
  assert.deepEqual(affectedResidents(dream, { ...dream, ownerUid: "two" }), ["one", "two"]);
  assert.deepEqual(affectedResidents(dream, { ...dream, emojis: [] }), ["one"]);
  assert.deepEqual(affectedResidents(undefined, { ...dream, sourceType: "story" }), []);
  assert.deepEqual(affectedResidents(dream, undefined), ["one"]);
  assert.deepEqual(affectedResidents(undefined, dream), ["one"]);
  assert.match(affectedResidents(undefined, { text: "a", ownerGuestId: "g" })[0], /^guest-[a-f0-9]{64}$/);
});
