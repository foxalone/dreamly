import assert from "node:assert/strict";
import { test } from "node:test";
import { deleteApp, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { POST } from "../app/api/dreams/ios-analysis-promo/route";
import { ANALYSIS_PROMO_WATCH_MS } from "./analysisPromo";

test("iOS YourFit grants only one fully watched analysis per viewer", async t => {
  const app = initializeApp({ projectId: "demo-ios-analysis-promo" }, "project-server");
  t.after(() => deleteApp(app));
  const db = getFirestore(app);
  t.mock.method(getAuth(app), "verifyIdToken", async () => ({ uid: "account" }));
  let now = Date.now();
  t.mock.method(Date, "now", () => now);

  type Row = Record<string, unknown>;
  const records = new Map<string, Row>();
  type Ref = { path: string; collection: (name: string) => ReturnType<typeof collection> };
  const doc = (path: string): Ref => ({ path, collection: name => collection(`${path}/${name}`) });
  const collection = (path: string) => ({
    doc: (id: string) => doc(`${path}/${id}`),
    where: (_field: string, _operator: string, value: unknown) => ({
      where: () => ({ select: () => ({ limit: () => doc(`completed/${value}`) }) }),
      select: () => ({ limit: () => doc("older-entry") }),
    }),
  });
  const get = (ref: Ref) => ({ exists: records.has(ref.path), empty: !records.has(ref.path), data: () => records.get(ref.path) });
  const set = (ref: ReturnType<typeof doc>, patch: Row) => {
    records.set(ref.path, { ...records.get(ref.path), ...patch });
  };
  t.mock.method(db, "collection", collection);
  t.mock.method(db, "doc", doc);
  const tx = { get, create: set, set, update: set };
  t.mock.method(db, "runTransaction", async (work: (transaction: typeof tx) => unknown) => work(tx));

  const guest = "17f69553-1335-4503-984f-79d2c927ad38";
  const otherGuest = "02f4cce1-5c55-4ce2-a3ac-2b8b85ae7c38";
  const sessionId = (number: number) => `c6cd20e8-2d2d-4bee-9771-${String(number).padStart(12, "0")}`;
  function reward(number: number, guestId: string | null, extra: Row = {}) {
    const id = sessionId(number);
    records.set(`androidAnalysisRewards/${id}`, {
      uid: null, guestId, state: "pending", platform: "ios", rewardTarget: { action: "analysis", key: `dream-${number}` },
      adDeadlineMs: now + 15 * 60_000, ...extra,
    });
    return id;
  }
  function request(id: string, action: "start" | "complete", cookie: string | null = guest, account = false, ip = "192.0.2.1") {
    return POST(new Request("https://dreamly.test/api/dreams/ios-analysis-promo", {
      method: "POST",
      headers: { ...(cookie ? { Cookie: `dreamly_guest=${cookie}` } : {}), "x-real-ip": ip },
      body: JSON.stringify({ sessionId: id, action, purchaseFallback: true, ...(account ? { idToken: "token" } : {}) }),
    }));
  }

  const first = reward(1, guest);
  const second = reward(2, guest);
  assert.equal((await request(first, "complete")).status, 403);
  assert.equal((await request(first, "start", otherGuest)).status, 403);
  assert.equal((await request(reward(3, guest, { platform: "android" }), "start")).status, 403);
  assert.equal((await request(reward(4, guest, { rewardTarget: { action: "reading" } }), "start")).status, 403);
  assert.equal((await request(first, "start")).status, 200);
  now += ANALYSIS_PROMO_WATCH_MS - 1;
  assert.equal((await request(first, "complete")).status, 409);
  assert.equal(records.get(`androidAnalysisRewards/${first}`)?.state, "pending");
  assert.equal(typeof records.get(`guestQuickSymbol/${guest}`)?.webYourfitAnalysisShownAtMs, "number");
  now++;
  assert.deepEqual(await (await request(first, "complete")).json(), { state: "granted" });
  assert.equal(records.get(`androidAnalysisRewards/${first}`)?.state, "granted");
  assert.equal((await request(first, "complete")).status, 200);
  assert.deepEqual(await (await request(second, "start")).json(), { code: "ANALYSIS_PURCHASE_REQUIRED" });
  records.set(`completed/${otherGuest}`, { status: "succeeded" });
  assert.deepEqual(await (await request(reward(5, otherGuest), "start", otherGuest)).json(), { code: "ANALYSIS_PURCHASE_REQUIRED" });

  const directAccount = reward(6, null, { uid: "account" });
  const accountStart = await request(directAccount, "start", null, true);
  assert.equal(accountStart.status, 200);
  const accountGuest = accountStart.cookies.get("dreamly_guest")?.value;
  assert.ok(accountGuest);
  now += ANALYSIS_PROMO_WATCH_MS;
  assert.equal((await request(directAccount, "complete", accountGuest, true)).status, 200);
  assert.equal((await request(reward(7, null, { uid: "account" }), "start", otherGuest, true)).status, 403);
  assert.equal((await request(reward(8, accountGuest), "start", accountGuest, false, "192.0.2.2")).status, 403);
});
