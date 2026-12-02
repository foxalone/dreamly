import "server-only";

import { randomInt } from "node:crypto";
import { FieldPath } from "firebase-admin/firestore";
import { unstable_cache } from "next/cache";
import { adminFirestore } from "@/lib/firebaseAdmin";

export type FeaturedDreamRecommendation = { id: string; excerpt: string; lang: string | null };

const RECENT_PREVIEW_SIZE = 16;
const RECENT_RECOMMENDATION_SIZE = 80;

async function fetchRecentDreams(limit: number, after?: { id: string; time: number }) {
  const ordered = adminFirestore().collection("shared_dreams")
    .orderBy("sharedAtMs", "desc").orderBy(FieldPath.documentId(), "desc")
    .select("text", "deleted", "sourceType", "lang", "emojis", "shareBadge", "fromGuest", "ownerGuestId", "sharedAtMs");
  const snap = await (after ? ordered.startAfter(after.time, after.id) : ordered).limit(limit).get();
  const dreams = snap.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      text: typeof data.text === "string" ? data.text.trim() : "",
      deleted: data.deleted === true,
      sourceType: typeof data.sourceType === "string" ? data.sourceType : "",
      lang: typeof data.lang === "string" ? data.lang : "",
      emojis: data.emojis ?? null,
      shareBadge: typeof data.shareBadge === "string" ? data.shareBadge : null,
      fromGuest: data.fromGuest === true || (typeof data.ownerGuestId === "string" && !!data.ownerGuestId),
    };
  });
  const last = snap.docs.at(-1);
  const time = last?.get("sharedAtMs");
  return { dreams, after: last && typeof time === "number" ? { id: last.id, time } : null };
}

const readHead = unstable_cache(
  () => fetchRecentDreams(RECENT_PREVIEW_SIZE),
  ["recent-public-dream-preview"],
  { revalidate: 300 },
);
const readTail = unstable_cache(
  (after: { id: string; time: number }) => fetchRecentDreams(RECENT_RECOMMENDATION_SIZE - RECENT_PREVIEW_SIZE, after),
  ["recent-public-dream-recommendations"],
  { revalidate: 300 },
);

export async function readRecentPublicDreams() {
  return (await readHead()).dreams;
}

/** Pick public dreams from a recent pool so the end of each forecast feels fresh. */
export async function randomPublicDreams(): Promise<FeaturedDreamRecommendation[]> {
  try {
    const { dreams: head, after } = await readHead();
    const pool = after && head.length === RECENT_PREVIEW_SIZE
      ? [...head, ...(await readTail(after)).dreams]
      : head;
    const dreams = pool.flatMap((dream) => {
      const text = dream.text.replace(/\s+/g, " ");
      if (dream.deleted || dream.sourceType === "story" || !text || !/^[A-Za-z0-9_-]{1,120}$/.test(dream.id)) return [];
      const excerpt = text.length > 140 ? `${text.slice(0, 139).trimEnd()}…` : text;
      const lang = /^[a-z]{2}(?:-[A-Za-z]{2})?$/.test(dream.lang) ? dream.lang : null;
      return [{ id: dream.id, excerpt, lang }];
    });
    for (let i = dreams.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [dreams[i], dreams[j]] = [dreams[j], dreams[i]];
    }
    return dreams.slice(0, 3);
  } catch (error) {
    console.error("featured dream recommendations", error);
    return [];
  }
}
