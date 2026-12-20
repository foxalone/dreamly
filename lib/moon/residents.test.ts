import assert from "node:assert/strict";
import test from "node:test";
import type { DocumentSnapshot, Firestore } from "firebase-admin/firestore";
import { cached, mapPins, publicResidentId, summarize, verifiedRows, verifyAccess } from "../../app/api/moon/_lib/residents";

const rows = Array.from({ length: 40 }, (_, i) => ({
  id: String(i), data: { ownerUid: "alice", sharedAtMs: i, text: "private-marker-" + i, emojis: ["🌙"] },
}));
const doc = (id: string, data: Record<string, unknown>) => ({
  id, data: () => data, get: (key: string) => data[key],
}) as unknown as DocumentSnapshot;

test("summary stores five proof IDs, no author or text, and expires", () => {
  const pinV1 = summarize(rows);
  assert.equal(pinV1.count, 40);
  assert.deepEqual(pinV1.ids, ["39", "38", "37", "36", "35"]);
  assert.doesNotMatch(JSON.stringify(pinV1), /alice|private-marker/);
  assert.equal(cached(doc("alice", { pinV1 })), pinV1);
  assert.equal(cached(doc("alice", { pinV1: { ...pinV1, builtAt: 0 } })), null);
});

test("a missing, deleted, reassigned or duplicate publication cannot unlock the Moon", async () => {
  const pin = summarize(rows);
  const db = (docs: DocumentSnapshot[]) => ({
    collection: () => ({ doc: (id: string) => id }),
    getAll: async (...args: unknown[]) => {
      assert.deepEqual(args.slice(0, -1), pin.ids);
      return docs;
    },
  }) as unknown as Firestore;
  const owner = { id: "alice" };
  const proof = rows.slice(-5).map(r => doc(r.id, r.data));
  assert.equal((await verifyAccess(db(proof), owner, pin))?.length, 5);
  for (const change of [{ deleted: true }, { ownerUid: "bob" }, { ownerDreamId: "36" }, { sourceType: "story" }, { text: " " }]) {
    assert.equal(await verifyAccess(db([doc("35", { ...rows[35].data, ...change }), ...proof.slice(1)]), owner, pin), null);
  }
  assert.equal(await verifyAccess(db(proof.slice(1)), owner, pin), null);
});

test("guest cannot reuse a publication after transfer", () => {
  const docs = [doc("a", { ownerGuestId: "g" }), doc("b", { ownerUid: "user", ownerGuestId: "g" }), doc("c", { ownerGuestId: "other" })];
  assert.deepEqual(verifiedRows(docs, { id: "guest", guestId: "g" }).map(d => d.id), ["a"]);
});

test("warm map only requests one live preview for the other resident and hides revoked text", async () => {
  const own = summarize(rows);
  const residents = [doc("alice", { pinV1: own }), doc("bob", { pinV1: { ...own, ids: ["other"] } })];
  const db = {
    collection: (name: string) => name === "moon_residents"
      ? { select: () => ({ get: async () => ({ size: 2, docs: residents }) }) }
      : { doc: (id: string) => id },
    getAll: async (...args: unknown[]) => {
      assert.deepEqual(args.slice(0,-1), ["other"]);
      return [doc("other", { ownerUid: "bob", text: "revoked", deleted: true })];
    },
  } as unknown as Firestore;
  const pins = await mapPins(db, { id: "alice" }, own, rows);
  assert.equal(pins[0].latest?.id, "39");
  assert.equal(pins[1].latest, null);
  assert.equal(pins[1].id, publicResidentId("bob"));
  assert.doesNotMatch(JSON.stringify(pins), /revoked|alice|bob|pinV1/);
});
