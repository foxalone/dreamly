import { normalizeTranslationLanguage } from "./translationLanguage";
import { readingDreamId } from "./readingAdGrant";

export const TRANSLATION_AD_GRANT_MS = 10 * 60_000;

export type TranslationAdTarget = { sharedDreamId: string; targetLang: string };

/** Resolve a reward's ledger key to the public dream or comment it belongs to. */
export function translationAdResource(key: string) {
  const parts = key.split(":");
  const dreamId = readingDreamId(parts.length === 1 ? parts[0] : parts[1]);
  if (!dreamId || dreamId === "__adGrant") return null;
  if (parts.length === 1 || (parts[0] === "analysis" && parts.length === 2)) return { dreamId };
  if (parts[0] !== "comment" || parts.length !== 3) return null;
  const commentId = readingDreamId(parts[2]);
  return commentId ? { dreamId, commentId } : null;
}

export function translationAdTarget(sharedDreamId: unknown, targetLang: unknown): TranslationAdTarget | null {
  const id = typeof sharedDreamId === "string" ? sharedDreamId.trim() : "";
  const lang = normalizeTranslationLanguage(targetLang);
  return id && !id.includes("/") && lang ? { sharedDreamId: id, targetLang: lang } : null;
}

export function matchingTranslationAdGrant(raw: unknown, target: TranslationAdTarget, now = Date.now()): boolean {
  if (!raw || typeof raw !== "object") return false;
  const grant = raw as Record<string, unknown>;
  return grant.sharedDreamId === target.sharedDreamId
    && grant.targetLang === target.targetLang
    && typeof grant.expiresAtMs === "number"
    && grant.expiresAtMs > now;
}
