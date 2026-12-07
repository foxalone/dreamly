import type { Firestore } from "firebase-admin/firestore";
import { analysisDiagnosis, type DiagnosisRow } from "@/lib/analysisDiagnosis";

type AttemptRow = DiagnosisRow & Record<string, unknown> & {
  id: string;
  yourfitPlaybackStartedAtMs?: number | null;
};

async function legacyPlaybackStarts(db: Firestore, rows: AttemptRow[]) {
  // Older attempts kept playback evidence only in the matching reward session.
  const candidates = new Map(rows.filter(row => {
    if (row.yourfitPlaybackStartedAtMs !== undefined || row.yourfitEligible !== true) return false;
    const evidence = analysisDiagnosis(row).evidence?.event;
    return evidence === "ad_unavailable" || evidence === "ad_player_start_timeout";
  }).map(row => [row.id, row]));

  const starts = new Map<string, number>();
  const granted = new Set<string>();
  const ids = [...candidates.keys()];
  for (let offset = 0; offset < ids.length; offset += 30) {
    const sessions = await db.collection("androidAnalysisRewards")
      .where("analysisAttemptId", "in", ids.slice(offset, offset + 30))
      .select("analysisAttemptId", "requestCount", "platform", "uid", "guestId", "promoShownAtMs", "promoGrantBooked")
      .get();
    for (const doc of sessions.docs) {
      const { analysisAttemptId, requestCount, platform, uid, guestId, promoShownAtMs, promoGrantBooked } = doc.data();
      const row = candidates.get(analysisAttemptId);
      if (!row || platform !== "web" || row.requestCount !== requestCount ||
          (row.uid ?? null) !== uid || (!uid && row.guestId !== guestId) ||
          typeof row.startedAtMs !== "number" || typeof promoShownAtMs !== "number" || promoShownAtMs < row.startedAtMs) continue;
      if (promoGrantBooked === true) granted.add(row.id);
      starts.set(row.id, Math.max(starts.get(row.id) ?? 0, promoShownAtMs));
    }
  }
  for (const id of granted) starts.delete(id);
  return starts;
}

export async function readAdminAnalysisAttempts(db: Firestore, limit: number) {
  const snap = await db.collection("analysis_attempts").orderBy("updatedAtMs", "desc").limit(limit).get();
  const rows = snap.docs.map(doc => ({ ...doc.data(), id: doc.id }) as AttemptRow);
  const legacy = await legacyPlaybackStarts(db, rows).catch(() => {
    console.warn("Could not read older YourFit sessions for analysis attempts");
    return new Map<string, number>();
  });

  return rows.map(row => {
    const atMs = row.yourfitPlaybackStartedAtMs ?? legacy.get(row.id);
    if (typeof atMs !== "number" || typeof row.startedAtMs !== "number" || atMs < row.startedAtMs) return row;
    const events = [...(row.events ?? [])];
    const index = events.findIndex(event => event.atMs > atMs);
    events.splice(index < 0 ? events.length : index, 0, { event: "yourfit_playback_started", source: "server", atMs });
    return { ...row, events };
  });
}
