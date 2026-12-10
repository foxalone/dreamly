import { featuredAyetExpiry } from "./featuredHoroscopeAyet";
import type { Transaction } from "firebase-admin/firestore";
import { randomUUID } from "node:crypto";
import { adminFirestore } from "@/lib/firebaseAdmin";
import { hasPaidAccess } from "@/lib/subscriptions/status";
import { earliestWorldDay, featuredId, featuredSubject, readFeatured, readPublicFeatured, weekKey } from "@/lib/featuredHoroscope";
import type { HoroscopeActor } from "@/lib/horoscope/access";
import { normalizeTranslationLanguage } from "@/lib/translationLanguage";

export class FeaturedAccessError extends Error {
  constructor(public status: number, public code: string) { super(code); }
}

const root = (actor: HoroscopeActor) => adminFirestore().collection("featured_horoscope_access").doc(featuredSubject(actor));
const unlockRef = (actor: HoroscopeActor, day: string) => root(actor).collection("readUnlocks").doc(day);
const translationRef = (actor: HoroscopeActor, day: string, lang: string) => root(actor).collection("translationUnlocks").doc(`${day}_${lang}`);

async function paid(actor: HoroscopeActor) {
  if (!("uid" in actor)) return false;
  const db = adminFirestore();
  const [snap] = await db.getAll(db.collection("users").doc(actor.uid), { fieldMask: ["subscriptionStatus", "accessUntilMs"] });
  return hasPaidAccess(snap.data() as Parameters<typeof hasPaidAccess>[0]);
}

export function temporaryFeaturedRead(actor: HoroscopeActor, day: string, request: Request) {
  return "guestId" in actor ? featuredAyetExpiry(request, day, featuredSubject(actor)) : null;
}

export async function canReadFeatured(actor: HoroscopeActor, day: string) {
  return await paid(actor) || (await unlockRef(actor, day).get()).exists;
}

export async function canTranslateFeatured(actor: HoroscopeActor, day: string, lang: string) {
  return await paid(actor) || (await translationRef(actor, day, lang).get()).exists;
}

/** Reading and translating are distinct entitlements, including for a temporary guest pass. */
export async function authorizeFeaturedTranslation(actor: HoroscopeActor, day: string, lang: string, request: Request) {
  if (await paid(actor)) return null;
  const temporaryExpiry = temporaryFeaturedRead(actor, day, request);
  if (!temporaryExpiry && !(await unlockRef(actor, day).get()).exists) throw new FeaturedAccessError(403, "READING_LOCKED");
  if (!(await translationRef(actor, day, lang).get()).exists) throw new FeaturedAccessError(402, "AD_REQUIRED");
  return temporaryExpiry;
}

export async function loadGrantedFeatured(day: string, accessOnly: boolean, tx?: Transaction) {
  const item = accessOnly ? await readPublicFeatured(day, "en", tx) : await readFeatured(day, tx);
  if (!item) throw new FeaturedAccessError(404, "NOT_FOUND");
  return accessOnly ? { readingAccess: true } : { forecast: item };
}

/** Check the weekly entitlement before loading the original; grant the first reading only if the edition exists. */
export async function openFeatured(actor: HoroscopeActor, day: string, accessOnly: boolean, now = Date.now()) {
  featuredId(day);
  if (await paid(actor)) return loadGrantedFeatured(day, accessOnly);
  const db = adminFirestore();
  const week = weekKey(earliestWorldDay(now));
  const weekRef = root(actor).collection("weeks").doc(week);
  const articleRef = unlockRef(actor, day);
  return db.runTransaction(async tx => {
    const [weekSnap, articleSnap] = await Promise.all([tx.get(weekRef), tx.get(articleRef)]);
    if (articleSnap.exists) return loadGrantedFeatured(day, accessOnly, tx);
    if (weekSnap.exists) {
      if (!await readPublicFeatured(day, "en", tx)) throw new FeaturedAccessError(404, "NOT_FOUND");
      throw new FeaturedAccessError(402, "AD_REQUIRED");
    }
    const result = await loadGrantedFeatured(day, accessOnly, tx);
    tx.create(weekRef, { week, freeDay: day, createdAtMs: now });
    tx.create(articleRef, { day, source: "weekly_free", createdAtMs: now });
    return result;
  });
}

type Purpose = "read" | "translate";
export function validateAdInput(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new FeaturedAccessError(400, "INVALID_REQUEST");
  const raw = input as Record<string, unknown>;
  const day = String(raw.day ?? "");
  try { featuredId(day); } catch { throw new FeaturedAccessError(400, "INVALID_REQUEST"); }
  const purpose = raw.purpose;
  const lang = purpose === "translate" ? normalizeTranslationLanguage(raw.lang) : null;
  if (purpose !== "read" && purpose !== "translate" || purpose === "translate" && (!lang || lang === "en")) throw new FeaturedAccessError(400, "INVALID_REQUEST");
  return { day, purpose: purpose as Purpose, lang };
}

export async function startFeaturedAd(actor: HoroscopeActor, input: ReturnType<typeof validateAdInput>, now = Date.now(), request?: Request) {
  if (input.purpose === "read" && await canReadFeatured(actor, input.day)) throw new FeaturedAccessError(409, "ALREADY_UNLOCKED");
  if (input.purpose === "translate") {
    const readGranted = (request && temporaryFeaturedRead(actor, input.day, request)) || await canReadFeatured(actor, input.day);
    if (!readGranted || await canTranslateFeatured(actor, input.day, input.lang!)) throw new FeaturedAccessError(409, "NOT_ELIGIBLE");
  }
  const challenge = randomUUID();
  await adminFirestore().collection("featured_horoscope_ad_challenges").doc(challenge).create({
    subject: featuredSubject(actor), ...input, createdAtMs: now, expiresAtMs: now + 10 * 60_000, used: false,
  });
  return challenge;
}

export async function completeFeaturedAd(actor: HoroscopeActor, challenge: string, now = Date.now()) {
  if (!/^[0-9a-f-]{36}$/.test(challenge)) throw new FeaturedAccessError(400, "INVALID_CHALLENGE");
  const db = adminFirestore(), challengeRef = db.collection("featured_horoscope_ad_challenges").doc(challenge);
  return db.runTransaction(async tx => {
    const snap = await tx.get(challengeRef), value = snap.data();
    if (!value || value.subject !== featuredSubject(actor) || value.expiresAtMs <= now || value.used === true) throw new FeaturedAccessError(403, "AD_CHALLENGE_INVALID");
    const input = validateAdInput(value);
    const target = input.purpose === "read" ? unlockRef(actor, input.day) : translationRef(actor, input.day, input.lang!);
    tx.set(target, { day: input.day, lang: input.lang, source: "ad", createdAtMs: now });
    tx.update(challengeRef, { used: true, usedAtMs: now });
    return input;
  });
}
