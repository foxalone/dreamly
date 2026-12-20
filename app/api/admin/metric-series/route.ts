import { NextResponse } from "next/server";
import type { QueryDocumentSnapshot } from "firebase-admin/firestore";
import { requireAdmin } from "../_lib/auth";
import { adminDb } from "../_lib/firebaseAdmin";
import { clampTzOffsetMin, localDayKey, type DaySnapshot } from "@/lib/contentCounts";
import { metricPage, buildMetricSeries, readByDay, type ClickKey, type CountEvent, type XpEvent } from "@/lib/metricSeries";

export const runtime = "nodejs";
export const maxDuration = 60;

function totalOf(snap: FirebaseFirestore.DocumentSnapshot): number {
  return Number(snap.data()?.total ?? 0) || 0;
}

function stampMs(data: FirebaseFirestore.DocumentData): number {
  const ms = Number(data.createdAtMs ?? data.sharedAtMs ?? 0);
  return Number.isFinite(ms) ? ms : 0;
}

export async function GET(req: Request) {
  try {
    await requireAdmin(req);
    const db = adminDb();
    const tzOffsetMin = clampTzOffsetMin(new URL(req.url).searchParams.get("tzOffsetMin"));
    const now = Date.now();
    const todayKey = localDayKey(now, tzOffsetMin);
    const page = metricPage(now, tzOffsetMin, new URL(req.url).searchParams.get("before"));
    if (!page) return NextResponse.json({ error: "INVALID_PERIOD" }, { status: 400 });
    const range = (query: FirebaseFirestore.Query, field = "createdAtMs") =>
      query.where(field, ">=", page.from).where(field, "<", page.until).orderBy(field, "desc");

    const [dreamSnap, guestSnap, storySnap, sharedSnap, commentSnap, moonSnap, earthSnap, translationSnap, horoscopeMoreSnap, tarotMoreSnap, historySnap, xpSnap] = await Promise.all([
      range(db.collectionGroup("dreams")).select("deleted", "createdAtMs").get(),
      range(db.collection("guest_dreams")).select("deleted", "imported", "createdAtMs").get(),
      range(db.collectionGroup("stories")).select("deleted", "sourceType", "createdAtMs").get(),
      range(db.collection("shared_dreams"), "sharedAtMs").select("deleted", "sharedAtMs").get(),
      range(db.collectionGroup("comments")).select("deleted", "createdAtMs").get(),
      db.collection("site_metrics").doc("moon_clicks").get(),
      db.collection("site_metrics").doc("earth_clicks").get(),
      db.collection("site_metrics").doc("translation_clicks").get(),
      db.collection("site_metrics").doc("horoscope_more_clicks").get(),
      db.collection("site_metrics").doc("tarot_more_clicks").get(),
      db.collection("site_metrics").doc("content_counts").get(),
      range(db.collectionGroup("commentXpReceipts")).select("xpAwarded", "createdAtMs").get(),
    ]);

    const events: CountEvent[] = [];
    const push = (docs: QueryDocumentSnapshot[], kind: CountEvent["kind"], accept: (data: FirebaseFirestore.DocumentData) => boolean) => {
      for (const doc of docs) {
        const data = doc.data();
        if (!accept(data)) continue;
        events.push({ ms: stampMs(data), kind });
      }
    };
    push(dreamSnap.docs, "dreams", (data) => data.deleted !== true);
    push(guestSnap.docs, "dreams", (data) => data.deleted !== true && data.imported !== true);
    push(storySnap.docs, "stories", (data) => data.deleted !== true && data.sourceType !== "journal");
    push(storySnap.docs, "journal", (data) => data.deleted !== true && data.sourceType === "journal");
    const activeShares = new Set(sharedSnap.docs.filter((doc) => doc.data().deleted !== true).map((doc) => doc.id));
    push(sharedSnap.docs, "shared", (data) => data.deleted !== true);
    // A new comment may belong to a publication outside this page.
    const known = new Set(sharedSnap.docs.map(doc => doc.id));
    const parents = new Set<string>();
    for (const doc of commentSnap.docs) {
      const parent = doc.ref.parent.parent;
      if (parent?.parent.id === "shared_dreams" && doc.get("deleted") !== true && !known.has(parent.id)) {
        parents.add(parent.id);
      }
    }
    const refs = [...parents].map(id => db.collection("shared_dreams").doc(id));
    for (let i = 0; i < refs.length; i += 100) {
      const batch = await db.getAll(...refs.slice(i, i + 100), { fieldMask: ["deleted"] });
      for (const doc of batch) if (doc.exists && doc.get("deleted") !== true) activeShares.add(doc.id);
    }
    for (const doc of commentSnap.docs) {
      const data = doc.data();
      const dreamId = doc.ref.parent.parent?.id;
      if (data.deleted === true || doc.ref.parent.parent?.parent.id !== "shared_dreams" || !dreamId || !activeShares.has(dreamId)) continue;
      events.push({ ms: stampMs(data), kind: "comments" });
    }

    const xpEvents: XpEvent[] = xpSnap.docs.map(doc => ({
      ms: stampMs(doc.data()), xp: Number(doc.get("xpAwarded")) || 0,
    }));

    const currentClicks: Record<ClickKey, number> = {
      moon: totalOf(moonSnap),
      earth: totalOf(earthSnap),
      translation: totalOf(translationSnap),
      horoscopeMore: totalOf(horoscopeMoreSnap),
      tarotMore: totalOf(tarotMoreSnap),
    };
    const days = buildMetricSeries({
      todayKey,
      keepQuietDays: true,
      tzOffsetMin,
      events,
      xpEvents,
      storedDays: historySnap.data()?.days as Record<string, DaySnapshot> | undefined,
      currentClicks,
      byDay: {
        moon: readByDay(moonSnap.data()?.byDay),
        earth: readByDay(earthSnap.data()?.byDay),
        translation: readByDay(translationSnap.data()?.byDay),
        horoscopeMore: readByDay(horoscopeMoreSnap.data()?.byDay),
        tarotMore: readByDay(tarotMoreSnap.data()?.byDay),
      },
    });

    return NextResponse.json({ days: days.filter(row => row.date >= page.first && row.date < localDayKey(page.until, tzOffsetMin)), next: page.next }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "SERIES_FAILED";
    const status = message === "UNAUTHENTICATED" ? 401 : message === "FORBIDDEN" ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
