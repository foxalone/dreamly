import assert from "node:assert/strict";
import { publishFeaturedOnce } from "./featuredHoroscopeGenerate";
import { validateFeatured } from "./featuredHoroscope";
import sample from "./featured-horoscope-sample.json";
import { randomUUID } from "node:crypto";
import test from "node:test";
import admin from "firebase-admin";
import { GET as preview, POST as read } from "@/app/api/featured-horoscope/route";
import { POST as ad } from "@/app/api/featured-horoscope/ad/route";
import { POST as translate } from "@/app/api/featured-horoscope/translate/route";
import { createAyetAttempt, issueAyetAccess, ayetAccessCookie } from "./featuredHoroscopeAyet";
import { featuredSubject } from "./featuredHoroscope";
import { startFeaturedAd, completeFeaturedAd } from "./featuredHoroscopeAccess";
import { featuredTextFields } from "./featuredTranslationCache";

const port = process.env.DREAMLY_FEATURED_TEST_EMULATOR_PORT;
test("guests, weekly limits and ad grants keep localized forecasts behind the correct server entitlements", { skip: !port }, async t => {
  assert.match(port!, /^\d{1,5}$/);
  // Use a disposable demo project and a loopback-only emulator.
  process.env.FIRESTORE_EMULATOR_HOST = `127.0.0.1:${port}`;
  process.env.CRON_SECRET = "local-test-key";
  const app = admin.initializeApp({ projectId: "demo-dreamly-ja-featured" });
  const db = app.firestore();
  t.after(() => app.delete());
  const publication = db.collection("featured_horoscopes").doc(randomUUID());
  const sampleForecast = validateFeatured(sample);
  let release!: () => void;
  let claimed!: () => void;
  const waiting = new Promise<void>(resolve => { release = resolve; });
  const startedWriting = new Promise<void>(resolve => { claimed = resolve; });
  const publishing = publishFeaturedOnce(publication, async () => { claimed(); await waiting; return sampleForecast; });
  await startedWriting;
  const shouldNotGenerate = async () => { throw new Error("unexpected duplicate generation"); };
  assert.equal((await publishFeaturedOnce(publication, shouldNotGenerate)).status, "generating");
  release();
  assert.equal((await publishing).status, "published");
  assert.equal((await publishFeaturedOnce(publication, shouldNotGenerate)).status, "exists");
  const retry = db.collection("featured_horoscopes").doc(randomUUID());
  await assert.rejects(publishFeaturedOnce(retry, async () => { throw new Error("temporary failure"); }));
  assert.equal((await publishFeaturedOnce(retry, async () => sampleForecast)).status, "published");
  const guest = randomUUID();
  const actor = { guestId: guest };
  const cookie = `dreamly_guest=${guest}`;
  const request = (api: string, body: unknown, credentials = cookie) =>
    new Request(`http://127.0.0.1/api/featured-horoscope${api}`, { method: "POST", headers: { cookie: credentials }, body: JSON.stringify(body) });
  const days = ["2001-11-06", "2001-11-07"];
  const japanese = Object.fromEntries(featuredTextFields.map(field => [field, "これは確認用の文章です。"]));
  const spanish = Object.fromEntries(featuredTextFields.map(field => [field, "Una prueba para leer el texto."]));
  for (const day of days) {
    const ref = db.collection("featured_horoscopes").doc(day);
    await ref.set({
      ...Object.fromEntries(featuredTextFields.map(field => [field, "Synthetic English " + field])),
      day, sign: "aries", publishedAtMs: 1, model: "fixture",
      localizedPreviews: { es: { headline: "Una prueba", teaser: "Un avance para leer." } },
      japanesePreview: { headline: "確認の時間", teaser: "計画を見直してみましょう。" },
    });
    await ref.collection("translations").doc("ja").set({ content: japanese });
    await ref.collection("translations").doc("es").set({ content: spanish });
  }
  const [freeDay, lockedDay] = days;
  assert.equal((await read(request("", { day: "2001-11-08" }))).status, 404);
  const publicResponse = await preview(new Request(`http://127.0.0.1/api/featured-horoscope?day=${freeDay}&locale=ja`));
  const publicContent = (await publicResponse.json()).forecast;
  const esPreview = await preview(new Request(`http://127.0.0.1/api/featured-horoscope?day=${freeDay}&locale=es`));
  assert.equal((await esPreview.json()).forecast.headline, "Una prueba");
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
  assert.equal((await translate(request("/translate", { day: lockedDay, lang: "es" }, rewardCookie))).status, 402);
  const started = await ad(request("/ad", { action: "start", purpose: "translate", lang: "es", day: lockedDay }, rewardCookie));
  assert.equal(started.status, 200);
  await completeFeaturedAd(actor, (await started.json()).challenge);
  assert.deepEqual(await (await translate(request("/translate", { day: lockedDay, lang: "es" }, rewardCookie))).json(), { translation: spanish });
  assert.equal((await translate(request("/translate", { day: lockedDay, lang: "ar" }, rewardCookie))).status, 402);
  assert.equal((await translate(request("/translate", { day: lockedDay, lang: "es" }))).status, 403);
  const expired = issueAyetAccess(attempt, Date.now() - 1, process.env.CRON_SECRET);
  const expiredCookie = `${cookie}; ${ayetAccessCookie(lockedDay)}=${expired}`;
  assert.equal((await translate(request("/translate", { day: lockedDay, lang: "es" }, expiredCookie))).status, 403);
  const original = await (await read(request("", { day: lockedDay }, rewardCookie))).json();
  assert.equal(original.forecast.opening, "Synthetic English opening");
});
