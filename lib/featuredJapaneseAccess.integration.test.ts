import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import admin from "firebase-admin";
import { GET as preview, POST as read } from "@/app/api/featured-horoscope/route";
import { POST as translate } from "@/app/api/featured-horoscope/translate/route";
import { createAyetAttempt, issueAyetAccess, ayetAccessCookie } from "./featuredHoroscopeAyet";
import { featuredSubject } from "./featuredHoroscope";
import { startFeaturedAd, completeFeaturedAd } from "./featuredHoroscopeAccess";
import { featuredTextFields } from "./featuredTranslationCache";

const port = process.env.DREAMLY_FEATURED_TEST_EMULATOR_PORT;
test("guests, weekly limits and ad grants keep Japanese forecasts behind the correct server entitlements", { skip: !port }, async t => {
  assert.match(port!, /^\d{1,5}$/);
  // Use a disposable demo project and a loopback-only emulator.
  process.env.FIRESTORE_EMULATOR_HOST = `127.0.0.1:${port}`;
  process.env.CRON_SECRET = "local-test-key";
  const app = admin.initializeApp({ projectId: "demo-dreamly-ja-featured" });
  const db = app.firestore();
  t.after(() => app.delete());
  const guest = randomUUID();
  const actor = { guestId: guest };
  const cookie = `dreamly_guest=${guest}`;
  const request = (api: string, body: unknown, credentials = cookie) =>
    new Request(`http://127.0.0.1/api/featured-horoscope${api}`, { method: "POST", headers: { cookie: credentials }, body: JSON.stringify(body) });
  const days = ["2001-11-06", "2001-11-07"];
  const japanese = Object.fromEntries(featuredTextFields.map(field => [field, "これは確認用の文章です。"]));
  for (const day of days) {
    const ref = db.collection("featured_horoscopes").doc(day);
    await ref.set({
      ...Object.fromEntries(featuredTextFields.map(field => [field, "Synthetic English " + field])),
      day, sign: "aries", publishedAtMs: 1, model: "fixture",
      japanesePreview: { headline: "確認の時間", teaser: "計画を見直してみましょう。" },
    });
    await ref.collection("translations").doc("ja").set({ content: japanese });
  }
  const [freeDay, lockedDay] = days;
  const publicResponse = await preview(new Request(`http://127.0.0.1/api/featured-horoscope?day=${freeDay}&locale=ja`));
  const publicContent = (await publicResponse.json()).forecast;
  assert.equal(publicContent.headline, "確認の時間");
  assert.deepEqual(Object.keys(publicContent).sort(), ["day", "headline", "language", "publishedAtMs", "sign", "teaser"]);
  assert.equal((await translate(request("/translate", { day: freeDay, lang: "ja" }))).status, 403);
  assert.deepEqual(await (await read(request("", { day: freeDay, accessOnly: true }))).json(), { readingAccess: true });
  assert.equal((await translate(request("/translate", { day: freeDay, lang: "ja" }))).status, 402);
  const reward = await startFeaturedAd(actor, { purpose: "translate", lang: "ja", day: freeDay });
  await completeFeaturedAd(actor, reward);
  assert.deepEqual(await (await translate(request("/translate", { day: freeDay, lang: "ja" }))).json(), { translation: japanese });
  assert.equal((await read(request("", { day: lockedDay, accessOnly: true }))).status, 402);
  const attempt = createAyetAttempt(lockedDay, featuredSubject(actor), randomUUID(), process.env.CRON_SECRET);
  const pass = issueAyetAccess(attempt, Date.now() + 60_000, process.env.CRON_SECRET);
  const rewardCookie = `${cookie}; ${ayetAccessCookie(lockedDay)}=${pass}`;
  const limited = await (await read(request("", { day: lockedDay, accessOnly: true }, rewardCookie))).json();
  assert.equal(limited.readingAccess, true);
  assert.equal(limited.forecast, undefined);
  assert.ok(limited.rewardRemainingMs > 0);
  assert.equal((await translate(request("/translate", { day: lockedDay, lang: "ja" }, rewardCookie))).status, 403);
  const original = await (await read(request("", { day: lockedDay }, rewardCookie))).json();
  assert.equal(original.forecast.opening, "Synthetic English opening");
});
