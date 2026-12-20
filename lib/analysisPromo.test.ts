import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import test from "node:test";
import { deleteApp, initializeApp } from "firebase-admin/app";
import { DocumentReference, FieldValue, Query, getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";
import { inheritGuestHouseAds } from "../app/api/dreams/_lib/accountHouseAd";
import { POST } from "../app/api/dreams/analysis-promo/route";
import { consumeGuestAsk } from "../app/api/dreams/_lib/guestQuota";
import { analysisPromoVideo, ANALYSIS_PROMO_WATCH_MS } from "./analysisPromo";
import { LOCALES } from "./i18n/config";

test("every web locale selects an existing YourFit video", () => {
  for (const locale of LOCALES) {
    const expectedLocale = locale === "fr" || locale === "it" ? "en" : locale;
    const video = analysisPromoVideo(locale);
    assert.equal(video, `/promos/yourfit/v1/yourfit-${expectedLocale}.mp4`, locale);
    assert.ok(existsSync(new URL(`../public${video}`, import.meta.url)), video);
  }
});

test("the minimum YourFit viewing time earns exactly one analysis, in the original viewer session", async (t) => {
  const app = initializeApp({ projectId: "demo-analysis-promo" }, "project-server");
  const db = getFirestore(app);
  const completed = db.collection("analysis_attempts").where("uid", "==", "returning-account").where("status", "==", "succeeded").select().limit(1);
  const olderReading = db.collection("users").doc("legacy-account").collection("dreams").where("analysisAtMs", ">", 0).select().limit(1);
  const olderGuest = "f5feaf3b-c3e3-4d14-b279-faa62dd1dd39";
  const olderGuestReading = db.collection("guest_dreams").where("guestId", "==", olderGuest).select().limit(1);
  const docs = new Map<string, Record<string, unknown>>();
  type Ref = { path: string };
  type Data = Record<string, unknown>;
  const save = (ref: Ref, data: Data) => {
    const value = { ...docs.get(ref.path) };
    for (const [key, field] of Object.entries(data)) {
      if (field instanceof FieldValue && field.isEqual(FieldValue.increment(1))) {
        value[key] = Number(value[key] ?? 0) + 1;
      } else if (field instanceof FieldValue && field.isEqual(FieldValue.increment(-1))) {
        value[key] = Number(value[key] ?? 0) - 1;
      } else {
        value[key] = field;
      }
    }
    docs.set(ref.path, value);
  };
  t.mock.method(DocumentReference.prototype, "update", async function (this: Ref, data: Data) {
    save(this, data);
  });
  t.mock.method(getAuth(app), "verifyIdToken", async (token: string) => ({ uid: token }));
  let tail = Promise.resolve();
  t.mock.method(db, "runTransaction", <T>(work: (tx: unknown) => Promise<T>) => {
    const result = tail.then(() => work({
      get: async (ref: Ref | Query) => ref instanceof Query
        ? { empty: !ref.isEqual(completed) && !ref.isEqual(olderReading) && !ref.isEqual(olderGuestReading) }
        : { exists: docs.has(ref.path), data: () => docs.get(ref.path) },
      set: save,
      update: save,
      create: (ref: Ref, data: Data) => {
        assert.ok(!docs.has(ref.path));
        docs.set(ref.path, data);
      },
    }));
    tail = result.then(() => {}, () => {});
    return result;
  });
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-11-28T12:00:00Z") });
  t.after(async () => { t.mock.restoreAll(); await deleteApp(app); });

  const web = "e48f1078-7c52-410a-8b90-0ac82f42e90a";
  const repeat = "7ef970a8-07b3-41bb-ad1d-f3bc6bcfe05e";
  const android = "b80c84ba-d52e-41cb-a63f-e3e714349a12";
  const guest = "61e8bfbc-c56d-4fc0-9cd8-69f2b8a04a02";
  const other = "5ae082db-9d07-48e8-bbb2-7156d095e111";
  const androidFirst = "8218152a-f8fc-4f53-bf18-4248220f6941";
  const ip = "192.0.2.100";
  const keyFor = (viewer: string, uid?: string) => createHash("sha256").update(`${uid ?? "guest"}:${viewer}`).digest("hex");
  const seedAttempt = (viewer: string, uid?: string, requestCount = 1) => {
    const id = keyFor(viewer, uid);
    docs.set(`analysis_attempts/${id}`, { uid: uid ?? null, guestId: uid ? null : viewer, httpStatus: uid ? 402 : 401,
      status: "blocked", startedAtMs: Date.now(), requestCount });
    return id;
  };
  const post = (sessionId: string, action: string, platform = "web", viewer = guest, idToken?: string, purchaseFallback = platform === "android", attemptId = keyFor(viewer, idToken)) => POST(new Request("http://localhost/api/dreams/analysis-promo", {
    method: "POST", headers: { cookie: `dreamly_guest=${viewer}`, "x-forwarded-for": ip, "content-type": "application/json" },
    body: JSON.stringify({ platform, sessionId, action, idToken, purchaseFallback, attemptId }),
  }));

  assert.equal((await post(web, "start")).status, 403);
  assert.equal((await post(web, "confirm")).status, 403);
  const guestAttempt = seedAttempt(guest);
  assert.equal((await post(web, "start", "web", other, undefined, false, guestAttempt)).status, 403);
  const [first, second] = await Promise.all([post(web, "start"), post(repeat, "start")]);
  assert.deepEqual(await first.json(), { state: "playing" });
  assert.equal(second.status, 409);
  assert.deepEqual(await second.json(), { code: "YOURFIT_START_PENDING" });
  assert.deepEqual(await (await post(web, "start")).json(), { state: "playing" });
  assert.equal(docs.get(`guestQuickSymbol/${guest}`)?.webYourfitDailyShownAtMs, undefined);
  assert.equal(docs.get(`analysis_attempts/${guestAttempt}`)?.yourfitPlaybackStartedAtMs, undefined);
  assert.deepEqual(await consumeGuestAsk(guest, ip), { ok: false, reason: "first_ad" });
  t.mock.timers.tick(31_000);
  assert.equal((await post(web, "confirm")).status, 409);
  assert.deepEqual(await (await post(repeat, "start")).json(), { state: "playing" });
  assert.equal((await post(web, "shown")).status, 409);
  assert.deepEqual(await (await post(repeat, "shown")).json(), { state: "playing" });
  const shownAt = Date.now();
  assert.equal(docs.get(`analysis_attempts/${guestAttempt}`)?.yourfitPlaybackStartedAtMs, shownAt);
  t.mock.timers.tick(1);
  assert.deepEqual(await (await post(repeat, "shown")).json(), { state: "playing" });
  assert.equal(docs.get(`analysis_attempts/${guestAttempt}`)?.yourfitPlaybackStartedAtMs, shownAt);
  const another = "1fa00dd0-c57c-481d-a275-ad774dda2306";
  const dailyLimit = await post(another, "start");
  assert.equal(dailyLimit.status, 429);
  assert.deepEqual(await dailyLimit.json(), { code: "YOURFIT_DAILY_LIMIT" });
  t.mock.timers.tick(ANALYSIS_PROMO_WATCH_MS - 2);
  const early = await post(repeat, "confirm");
  assert.equal(early.status, 409);
  assert.deepEqual(await early.json(), { code: "AD_CONFIRMATION_PENDING", retryAfterMs: 1 });
  t.mock.timers.tick(1);
  assert.equal(Date.now() - shownAt, 11_000);
  assert.equal((await post(repeat, "confirm", "web", other)).status, 403);
  assert.equal((await post(repeat, "complete", "android")).status, 403);
  assert.equal((await post(repeat, "complete")).status, 400, "the previous automatic web completion cannot grant a reward");
  assert.equal(docs.get(`guestQuickSymbol/${guest}`)?.adAnalysisCredits, undefined);
  assert.deepEqual(await (await post(repeat, "confirm")).json(), { state: "granted" });
  assert.deepEqual(await (await post(repeat, "confirm")).json(), { state: "granted" });
  assert.deepEqual(await (await post(repeat, "start")).json(), { state: "granted" });
  assert.equal(docs.get(`guestQuickSymbol/${guest}`)?.adAnalysisCredits, 1);
  assert.ok((await consumeGuestAsk(guest, ip)).ok);
  assert.equal((await post(web, "confirm")).status, 409);
  assert.equal(docs.get(`guestQuickSymbol/${guest}`)?.adAnalysisCredits, 0);
  assert.deepEqual(await consumeGuestAsk(guest, ip), { ok: false, reason: "ip_limit" });

  const path = `androidAnalysisRewards/${android}`;
  docs.set(path, {
    guestId: guest, uid: null, platform: "android", state: "pending", adDeadlineMs: Date.now() + 60_000,
    unit: "ca-app-pub-1234567890123456/1234567890", rewardTarget: { action: "analysis", key: "selected-dream" },
  });
  assert.equal((await post(android, "complete", "android")).status, 403);
  assert.deepEqual(await (await post(android, "start", "android")).json(), { code: "ANALYSIS_PURCHASE_REQUIRED" });
  assert.equal(docs.get(path)?.purchaseOfferedAtMs, Date.now());
  docs.set(path, { ...docs.get(path), guestId: androidFirst });
  assert.equal((await post(android, "start", "android", androidFirst)).status, 200);
  t.mock.timers.tick(ANALYSIS_PROMO_WATCH_MS - 1);
  assert.equal((await post(android, "complete", "android", androidFirst)).status, 409);
  t.mock.timers.tick(1);
  assert.deepEqual(await (await post(android, "complete", "android", androidFirst)).json(), { state: "granted" });
  assert.equal(docs.get(path)?.rewardSource, "yourfit");
  assert.equal(docs.get(path)?.state, "granted");
  assert.deepEqual(await (await post(android, "complete", "android", androidFirst)).json(), { state: "granted" });
  const nextWeb = "31ff9fac-e33f-4b94-81c3-f756580b50e4";
  seedAttempt(androidFirst);
  assert.deepEqual(await (await post(nextWeb, "start", "web", androidFirst)).json(), { code: "YOURFIT_DAILY_LIMIT" });
  assert.equal(docs.get(`guestQuickSymbol/${androidFirst}`)?.adAnalysisCredits, undefined);

  t.mock.timers.tick(11 * 60_000);
  assert.equal((await post(web, "confirm")).status, 403);
  docs.delete(`androidAnalysisRewards/${web}`);
  assert.equal((await post(web, "start")).status, 403);
  seedAttempt(guest, undefined, 2);
  assert.equal((await post(web, "start")).status, 429);

  const account = "returning-account";
  const newBrowser = "ddbf84d0-fa11-4d6e-b19f-8a16772a41a6";
  await inheritGuestHouseAds(account, guest, db);
  seedAttempt(newBrowser, account);
  assert.equal((await post(nextWeb, "start", "web", newBrowser, account)).status, 429);

  t.mock.timers.setTime(Date.parse("2026-11-29T00:00:01Z"));
  seedAttempt(guest, undefined, 3);
  assert.deepEqual(await (await post(web, "start")).json(), { state: "playing" });
  assert.deepEqual(await (await post(web, "shown")).json(), { state: "playing" });
  t.mock.timers.tick(ANALYSIS_PROMO_WATCH_MS);
  assert.deepEqual(await (await post(web, "confirm")).json(), { state: "granted" });
  assert.equal(docs.get(`guestQuickSymbol/${guest}`)?.adAnalysisCredits, 1);

  docs.set(`users/${account}`, { adAnalysisCredits: 1 });
  seedAttempt(newBrowser, account);
  assert.equal((await post(nextWeb, "start", "web", newBrowser, "another-account")).status, 403);
  assert.deepEqual(await (await post(nextWeb, "start", "web", newBrowser, account)).json(), { state: "playing" });
  assert.deepEqual(await (await post(nextWeb, "shown", "web", newBrowser, account)).json(), { state: "playing" });
  t.mock.timers.tick(ANALYSIS_PROMO_WATCH_MS);
  assert.deepEqual(await (await post(nextWeb, "confirm", "web", newBrowser, account)).json(), { state: "granted" });
  assert.equal(docs.get(`users/${account}`)?.adAnalysisCredits, 1, "parallel unlocks do not accumulate fallback credits");
  assert.equal((await post(another, "start", "web", other, account, false, keyFor(newBrowser, account))).status, 429);

  const legacyAndroid = "fa833034-826e-443c-9a31-7b7c84282a59";
  docs.set(`androidAnalysisRewards/${legacyAndroid}`, {
    guestId: guest, uid: null, platform: "android", state: "pending", adDeadlineMs: Date.now() + 60_000,
    unit: "ca-app-pub-1234567890123456/1234567890", rewardTarget: { action: "analysis", key: "legacy-dream" },
  });
  assert.deepEqual(await (await post(legacyAndroid, "start", "android", guest, undefined, false)).json(), { state: "playing" });
  t.mock.timers.tick(ANALYSIS_PROMO_WATCH_MS);
  assert.deepEqual(await (await post(legacyAndroid, "complete", "android", guest, undefined, false)).json(), { state: "granted" });
});
