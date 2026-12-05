import assert from "node:assert/strict";
import { generateKeyPairSync, randomUUID } from "node:crypto";
import test from "node:test";
import { deleteApp, initializeApp } from "firebase-admin/app";
import { DocumentReference, getFirestore } from "firebase-admin/firestore";
import { JWT } from "google-auth-library";
import { POST as startReward } from "../app/api/dreams/android-analysis-reward/route";
import { POST } from "../app/api/dreams/native-analysis-purchase/route";
import { nativePurchaseReceiptId } from "./nativeAnalysisPurchase";

test("native purchases grant one content-bound analysis only after the store confirms payment", async t => {
  const app = initializeApp({ projectId: "demo-native-purchase" }, "project-server");
  const db = getFirestore(app);
  const key = generateKeyPairSync("ec", { namedCurve: "prime256v1" }).privateKey.export({ format: "pem", type: "pkcs8" });
  const env = {
    DREAMLY_APP_STORE_IAP_ISSUER_ID: "test-issuer",
    DREAMLY_APP_STORE_IAP_KEY_ID: "test-key",
    DREAMLY_APP_STORE_IAP_PRIVATE_KEY: key.toString(),
    DREAMLY_APP_STORE_IAP_SANDBOX: "true",
    DREAMLY_APP_STORE_ANALYSIS_PRODUCT_ID: "test-analysis",
    DREAMLY_GOOGLE_PLAY_ANALYSIS_PRODUCT_ID: "test-analysis",
    DREAMLY_GOOGLE_PLAY_IAP_SERVICE_ACCOUNT_JSON: JSON.stringify({ client_email: "test@example.com", private_key: "test-key" }),
    ADMOB_IOS_REWARDED_UNIT_ID: "ca-app-pub-1234567890123456/1111111111",
    ADMOB_ANALYSIS_REWARDED_UNIT_ID: "ca-app-pub-1234567890123456/2222222222",
  };
  t.mock.method(JWT.prototype, "getAccessToken", async () => ({ token: "test-access" }));
  const previous = new Map(Object.keys(env).map(name => [name, process.env[name]]));
  Object.assign(process.env, env);
  t.after(async () => {
    for (const [name, value] of previous) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
    t.mock.restoreAll();
    await deleteApp(app);
  });

  type Row = Record<string, unknown>;
  const rows = new Map<string, Row>();
  const snapshot = (ref: DocumentReference) => ({ exists: rows.has(ref.path), data: () => rows.get(ref.path) });
  const create = (ref: DocumentReference, data: Row) => {
    assert.ok(!rows.has(ref.path));
    rows.set(ref.path, data);
  };
  t.mock.method(DocumentReference.prototype, "get", async function (this: DocumentReference) { return snapshot(this); });
  t.mock.method(DocumentReference.prototype, "create", async function (this: DocumentReference, data: Row) { create(this, data); });
  let tail = Promise.resolve();
  t.mock.method(db, "runTransaction", <T>(work: (tx: unknown) => Promise<T>) => {
    const result = tail.then(() => work({
      get: async (ref: DocumentReference) => snapshot(ref),
      create,
      update: (ref: DocumentReference, data: Row) => rows.set(ref.path, { ...rows.get(ref.path), ...data }),
    }));
    tail = result.then(() => {}, () => {});
    return result;
  });

  const viewer = randomUUID();
  const productId = "test-analysis";
  const prefix = "androidAnalysisRewards/";
  const post = (platform: string, action: string, sessionId: string, proof?: string, guest = viewer) =>
    POST(new Request("http://localhost/api/dreams/native-analysis-purchase", {
      method: "POST", headers: { cookie: `dreamly_guest=${guest}` },
      body: JSON.stringify({ platform, action, sessionId, proof }),
    }));

  let apple: Row;
  let google: Row;
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    if (url.startsWith("https://api.storekit-sandbox.apple.com/inApps/v1/transactions/")) {
      assert.match(new Headers(init.headers).get("Authorization") ?? "", /^Bearer [^.]+\.[^.]+\.[^.]+$/);
      const payload = Buffer.from(JSON.stringify(apple)).toString("base64url");
      return Response.json({ signedTransactionInfo: `header.${payload}.signature` });
    }
    assert.match(url, /^https:\/\/androidpublisher\.googleapis\.com\/androidpublisher\/v3\/applications\/art\.dreamly\.app\/purchases\/productsv2\/tokens\//);
    assert.equal(new Headers(init.headers).get("Authorization"), "Bearer test-access");
    return Response.json(google);
  });

  for (const platform of ["ios", "android"] as const) {
    const sessions = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const response = await startReward(new Request("http://localhost/api/dreams/android-analysis-reward", {
        method: "POST", headers: { cookie: `dreamly_guest=${viewer}` },
        body: JSON.stringify({ platform, rewardAction: "analysis", dreamId: `dream-${i}`, text: "A dream", lang: "en", purchaseFallback: true }),
      }));
      assert.equal(response.status, 200);
      const session = await response.json();
      assert.equal(session.state, "pending");
      assert.equal(session.unit, platform === "ios" ? env.ADMOB_IOS_REWARDED_UNIT_ID : env.ADMOB_ANALYSIS_REWARDED_UNIT_ID);
      sessions.add(session.sessionId);
      rows.get(prefix + session.sessionId)!.state = "redeemed";
    }
    assert.equal(sessions.size, 10);
    const adId = randomUUID();
    const rewardTarget = { action: "analysis", key: `dream-${platform}` };
    rows.set(prefix + adId, { platform, guestId: viewer, uid: null, state: "pending", rewardTarget });
    assert.equal((await post(platform, "prepare", adId)).status, 409);
    rows.get(prefix + adId)!.purchaseOfferedAtMs = Date.now();
    assert.equal((await post(platform, "prepare", adId, undefined, randomUUID())).status, 409);
    const offers = await Promise.all([post(platform, "prepare", adId), post(platform, "prepare", adId)]);
    const [offer, repeat] = await Promise.all(offers.map(response => response.json()));
    assert.deepEqual(offer, repeat);
    assert.equal(offer.productId, productId);
    const id = offer.sessionId;
    const proof = platform === "ios" ? "100000012345678" : "android-native-test-purchase";
    apple = {
      environment: "Sandbox", type: "Consumable", bundleId: "art.dreamly.app", productId,
      transactionId: proof, quantity: 1, appAccountToken: randomUUID(), revocationDate: Date.now(),
    };
    google = {
      purchaseStateContext: { purchaseState: "PENDING" },
      obfuscatedExternalAccountId: randomUUID(),
      productLineItem: [{ productId, productOfferDetails: { quantity: 1 } }],
    };
    assert.equal((await post(platform, "complete", id, proof)).status, 403);
    assert.equal(rows.get(prefix + id)?.state, "purchasePending");
    apple.appAccountToken = id.toUpperCase();
    google.obfuscatedExternalAccountId = id;
    assert.equal((await post(platform, "complete", id, proof)).status, 403);
    delete apple.revocationDate;
    google.purchaseStateContext = { purchaseState: "PURCHASED" };
    apple.productId = "different-analysis";
    google.productLineItem = [{ productId: "different-analysis" }];
    assert.equal((await post(platform, "complete", id, proof)).status, 403);
    apple.productId = productId;
    google.productLineItem = [{ productId, productOfferDetails: { quantity: 1 } }];
    assert.equal((await post(platform, "complete", id, proof, randomUUID())).status, 403);
    const completes = await Promise.all([post(platform, "complete", id, proof), post(platform, "complete", id, proof)]);
    assert.deepEqual(await Promise.all(completes.map(response => response.json())), [{ state: "granted" }, { state: "granted" }]);
    assert.deepEqual(rows.get(prefix + id)?.rewardTarget, rewardTarget);
    assert.equal(rows.get(prefix + id)?.rewardSource, "purchase");
    assert.equal(rows.get(prefix + adId)?.state, "pending");
    const receipt = rows.get(`nativeAnalysisPurchaseReceipts/${nativePurchaseReceiptId(platform, proof)}`);
    assert.equal(receipt?.sessionId, id);
    assert.ok(!JSON.stringify(receipt).includes(proof));
    const secondId = randomUUID();
    rows.set(prefix + secondId, { ...rows.get(prefix + id), rewardTarget: { action: "analysis", key: "another-dream" }, state: "purchasePending" });
    assert.equal((await post(platform, "complete", secondId, proof)).status, 403);
  }
});
