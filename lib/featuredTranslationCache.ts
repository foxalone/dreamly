import { translationMatchesTarget } from "./translationScript";
import { randomUUID } from "node:crypto";
import type { DocumentReference } from "firebase-admin/firestore";
import type { FeaturedForecast } from "./featuredHoroscope";
import type { TranslationLanguage } from "./translationLanguage";

export const featuredTextFields = ["headline", "teaser", "opening", "relationships", "work", "wellbeing", "takeaway"] as const;
export type FeaturedText = Pick<FeaturedForecast, typeof featuredTextFields[number]>;

export function isFeaturedTranslation(value: unknown, language: TranslationLanguage): value is FeaturedText {
  if (!value || typeof value !== "object") return false;
  return featuredTextFields.every(field => {
    const text = (value as Record<string, unknown>)[field];
    return typeof text === "string" && translationMatchesTarget(text, language);
  });
}

/** Multiple readers opening the same edition share one translation, across server instances. */
export async function cachedFeaturedTranslation(
  ref: DocumentReference,
  language: TranslationLanguage,
  model: string,
  generate: () => Promise<FeaturedText>,
): Promise<FeaturedText> {
  const owner = randomUUID();
  const claim = await ref.firestore.runTransaction(async tx => {
    const data = (await tx.get(ref)).data();
    if (isFeaturedTranslation(data?.content, language)) return { content: data.content };
    if (Number(data?.pendingUntilMs) > Date.now()) return { pending: true };
    tx.set(ref, { owner, pendingUntilMs: Date.now() + 90_000 }, { merge: true });
    return { pending: false };
  });
  if (claim.content) return claim.content;
  if (claim.pending) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { unsubscribe(); reject(new Error("Translation is still pending")); }, 70_000);
      const unsubscribe = ref.onSnapshot(snapshot => {
        const data = snapshot.data();
        if (isFeaturedTranslation(data?.content, language)) {
          clearTimeout(timer); unsubscribe(); resolve(data.content);
        } else if (!data?.owner) {
          clearTimeout(timer); unsubscribe(); reject(new Error("Translation did not finish"));
        }
      }, error => { clearTimeout(timer); reject(error); });
    });
  }

  try {
    const content = await generate();
    if (!isFeaturedTranslation(content, language)) throw new Error("Incomplete translation fields");
    await ref.firestore.runTransaction(async tx => {
      if ((await tx.get(ref)).get("owner") !== owner) throw new Error("Translation claim expired");
      tx.set(ref, { content, model, generatedAtMs: Date.now() });
    });
    return content;
  } catch (error) {
    await ref.firestore.runTransaction(async tx => {
      if ((await tx.get(ref)).get("owner") === owner) tx.delete(ref);
    });
    throw error;
  }
}
