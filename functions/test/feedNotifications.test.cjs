const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const test = require("node:test");
const { feedNotification } = require("../lib/feedNotifications.js");

const now = 1_800_000_000_000;
const expiresAt = now + 60_000;
const dream = { text: "  I opened a door\nand saw the ocean.  ", sharedAtMs: now, sourceType: "dream" };

test("public dreams include a flattened excerpt and the exact feed ID", () => {
  const message = feedNotification("owner_dream", { ...dream, ownerUid: "owner", analysisText: "private analysis" }, expiresAt, now);
  assert.equal(message.topic, "dreamly_feed_android_v1");
  assert.deepEqual(message.data, {
    type: "new_feed_dream",
    dreamId: "owner_dream",
    excerpt: "I opened a door and saw the ocean.",
    expiresAt: String(expiresAt),
    authorDigest: createHash("sha256").update("owner").digest("hex"),
  });
  assert.equal(message.android.ttl, 60_000);
});

test("stories, deleted or empty dreams, guest claims and expired events are skipped", () => {
  for (const change of [
    { sourceType: "story" }, { deleted: true }, { text: " \n " }, { claimedFromGuestId: "guest" }, { sharedAtMs: undefined },
  ]) {
    assert.equal(feedNotification("public", { ...dream, ...change }, expiresAt, now), null);
  }
  assert.equal(feedNotification("public", dream, now, now), null);
  assert.equal(feedNotification("private/path", dream, expiresAt, now), null);
});

test("excerpts preserve complete emoji and use the guest blocking key", () => {
  const emoji = "👩🏽‍🚀";
  const text = "夢".repeat(139) + emoji + "の続き";
  const digest = (value) => createHash("sha256").update(value).digest("hex");
  const message = feedNotification("guest_post", { ...dream, text, ownerGuestId: "guest" }, expiresAt, now);
  assert.equal(message.data.excerpt, "夢".repeat(139) + emoji + "…");
  assert.equal(message.data.authorDigest, digest("guest:" + digest("guest")));
});
