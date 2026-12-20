import { galleryIds, readGalleryHearts } from "@/lib/getGalleryHearts";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "../../admin/_lib/firebaseAdmin";
import { getDreamEntry } from "@/lib/dream-dictionary";
import {
  USER_GALLERY_HEARTS_COLLECTION,
  galleryHeartCollection,
  isDreamGalleryHeartSlug,
  isValidGalleryHeartSlugFormat,
  normalizeGalleryHeartSlug,
  safeHeartCount,
} from "@/lib/galleryHearts";
import { requireSignedInUid } from "../../dreams/_lib/requireUser";
import { newGuestId, readGuestId, setGuestCookie } from "../../dreams/_lib/guestQuota";
import { toggleGuestGalleryHeart } from "@/lib/guestGalleryHearts";
import { publicDreamImage } from "@/lib/dreamImageGallery";
import { optionalGalleryUid } from "../viewer";

export const runtime = "nodejs";

type ToggleBody = {
  slug?: unknown;
  idToken?: unknown;
};

export async function GET(req: Request) {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    const ids = galleryIds(new URL(req.url).searchParams.getAll("id"));
    if (!ids) return NextResponse.json({ error: "INVALID_GALLERY_IDS" }, { status: 400, headers });
    if (!ids.length) return NextResponse.json({ counts: {}, liked: {} }, { headers });
    const uid = await optionalGalleryUid(req);
    if (req.headers.has("authorization") && !uid) return NextResponse.json({ error: "AUTH_REQUIRED" }, { status: 401, headers });
    const db = adminDb();
    const allowed = await Promise.all(ids.map(async id =>
      isDreamGalleryHeartSlug(id) ? Boolean(await publicDreamImage(db, id)) : Boolean(getDreamEntry(id))));
    const result = await readGalleryHearts(db, ids.filter((_, i) => allowed[i]), uid, uid ? null : readGuestId(req));
    return NextResponse.json(result, { headers });
  } catch (error) {
    console.error("[galleryHearts:get]", error);
    return NextResponse.json({ error: "Failed to load hearts." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as ToggleBody;
    const slug = normalizeGalleryHeartSlug(body?.slug);
    const dreamImage = isDreamGalleryHeartSlug(slug);
    if (!isValidGalleryHeartSlugFormat(slug) || (!dreamImage && !getDreamEntry(slug))) {
      return NextResponse.json({ error: "Unknown dream." }, { status: 400 });
    }

    const db = adminDb();
    if (dreamImage && !await publicDreamImage(db, slug)) {
      return NextResponse.json({ error: "Unknown dream." }, { status: 404 });
    }
    if (!body?.idToken) {
      const existingGuestId = readGuestId(req);
      const guestId = existingGuestId ?? newGuestId();
      const result = await toggleGuestGalleryHeart(db, guestId, slug);
      const response = NextResponse.json(result);
      return existingGuestId ? response : setGuestCookie(response, guestId);
    }

    const auth = await requireSignedInUid(body.idToken);
    if ("error" in auth) return auth.error;
    const countRef = db.collection(galleryHeartCollection(slug)).doc(slug);
    const userHeartRef = countRef.collection("users").doc(auth.uid);
    const userIndexRef = db
      .collection("users")
      .doc(auth.uid)
      .collection(USER_GALLERY_HEARTS_COLLECTION)
      .doc(slug);

    const result = await db.runTransaction(async (tx) => {
      const [countSnap, userSnap] = await Promise.all([
        tx.get(countRef),
        tx.get(userHeartRef),
      ]);
      const currentlyLiked = userSnap.exists;
      const currentCount = safeHeartCount(countSnap.data()?.count);
      const nextLiked = !currentlyLiked;
      const nextCount = Math.max(0, currentCount + (nextLiked ? 1 : -1));

      tx.set(
        countRef,
        { count: nextCount, updatedAt: FieldValue.serverTimestamp() },
        { merge: true }
      );

      if (nextLiked) {
        const stamp = { createdAt: FieldValue.serverTimestamp(), slug };
        tx.set(userHeartRef, stamp);
        tx.set(userIndexRef, stamp);
      } else {
        tx.delete(userHeartRef);
        tx.delete(userIndexRef);
      }

      return { slug, liked: nextLiked, count: nextCount };
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("[galleryHearts:post]", error);
    return NextResponse.json({ error: "Failed to save heart." }, { status: 500 });
  }
}
