import assert from "node:assert/strict";
import { test } from "node:test";
import { publicFeedKind, publicFeedNumbers } from "./publicFeedNumbers";

test("public feed numbers each type independently in publication order", () => {
  const feed = [
    { id: "legacy-dream" },
    { id: "story-older", sourceType: "story" },
    { id: "dream-deleted", sourceType: "dream", deleted: true },
    { id: "dream-newer", sourceType: "dream", deleted: false },
    { id: "story-deleted", sourceType: "story", deleted: true },
    { id: "legacy-story", ownerStoryId: "old-story" },
    { id: "story-newest", sourceType: "story" },
  ];

  const { count, numbers } = publicFeedNumbers(feed);
  assert.equal(count, 5);
  assert.deepEqual({ ...numbers }, {
    "legacy-dream": 1,
    "story-older": 1,
    "dream-newer": 2,
    "legacy-story": 2,
    "story-newest": 3,
  });
  assert.equal(publicFeedKind(feed[5]), "story");
});
