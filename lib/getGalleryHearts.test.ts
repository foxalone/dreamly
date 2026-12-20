import assert from "node:assert/strict";
import test from "node:test";
import type { Firestore } from "firebase-admin/firestore";
import { galleryIds, readGalleryHearts } from "./getGalleryHearts";

test("reject invalid and oversized batches, deduplicate and skip empty requests", async () => {
  assert.equal(galleryIds(["a/b"]), null);
  assert.equal(galleryIds(Array(25).fill("snake")), null);
  assert.deepEqual(galleryIds(["snake", "snake"]), ["snake"]);
  const empty = await readGalleryHearts({} as Firestore, [], "user", null);
  assert.equal(JSON.stringify(empty), '{"counts":{},"liked":{}}');
});

test("only visible count IDs and the current viewer's matching likes are queried", async () => {
  const dream = "dream-" + "a".repeat(64);
  const calls: unknown[] = [];
  function collection(path: string) {
    return { where: (_field: unknown, op: string, ids: string[]) => {
      assert.equal(op, "in");
      return { select: (...fields: string[]) => ({ get: async () => {
        calls.push([path, ids, fields]);
        return { docs: [{ id: ids[0], get: () => 4 }] };
      } }) };
    } };
  }
  const db = { collection, doc: (root: string) => ({ collection: (key: string) => collection(root + "/" + key) }) } as unknown as Firestore;
  const result = await readGalleryHearts(db, ["snake", dream], "me", "other");
  assert.deepEqual(calls, [
    ["gallery_hearts", ["snake"], ["count"]],
    ["dream_image_gallery_hearts", [dream], ["count"]],
    ["users/me/galleryHearts", ["snake", dream], []],
  ]);
  assert.equal(result.counts[dream], 4);
  assert.equal(result.liked.snake, true);
  calls.length = 0;
  await readGalleryHearts(db, ["snake"], null, "visitor");
  assert.deepEqual(calls[1], ["guestQuickSymbol/visitor/galleryHearts", ["snake"], []]);
  calls.length = 0;
  await readGalleryHearts(db, ["snake"], null, null);
  assert.equal(calls.length, 1);
});
