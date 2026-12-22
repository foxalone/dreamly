import { requireAdmin } from "../../_lib/auth";
import { adminDb } from "../../_lib/firebaseAdmin";

export async function POST(req: Request) {
  try {
    await requireAdmin(req);
  } catch {
    return new Response(null, { status: 403 });
  }
  const ids = await req.json().catch(() => null);
  if (!Array.isArray(ids) || !ids.length || ids.length > 30 ||
      ids.some(id => typeof id !== "string" || !id.trim() || id.length > 128)) {
    return new Response(null, { status: 400 });
  }
  const snap = await adminDb().collection("guest_dreams")
    .where("guestId", "in", ids)
    .select("guestId", "createdAtMs", "city", "admin1", "country", "deleted").get();
  const cities = snap.docs.flatMap(doc => {
    const d = doc.data();
    if (d.deleted || !d.city?.trim() || !Number.isFinite(d.createdAtMs)) return [];
    return [{ guestId: d.guestId, createdAtMs: d.createdAtMs, city: d.city,
      admin1: d.admin1, country: d.country }];
  });
  return Response.json(cities, { headers: { "Cache-Control": "private, no-store" } });
}
