import { unstable_cache } from "next/cache";
import { NextResponse } from "next/server";
import { publicFeedNumbers } from "@/lib/publicFeedNumbers";
import { adminDb } from "../../admin/_lib/firebaseAdmin";

export const runtime = "nodejs";

const readNumbers = unstable_cache(async () => {
  const shares = await adminDb().collection("shared_dreams")
    .orderBy("sharedAtMs", "asc")
    .select("sourceType", "ownerStoryId", "deleted")
    .get();
  return publicFeedNumbers(shares.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
}, ["dreamly-public-feed-numbers"], { revalidate: 60 });

export async function GET() {
  try {
    return NextResponse.json({ count: (await readNumbers()).count }, {
      headers: { "Cache-Control": "public, max-age=20, s-maxage=60" },
    });
  } catch {
    return NextResponse.json({ code: "COUNT_UNAVAILABLE" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const ids: unknown = body?.ids;
  if (!Array.isArray(ids) || ids.length > 5000 || ids.some((id) => typeof id !== "string")) {
    return NextResponse.json({ code: "INVALID_FEED_IDS" }, { status: 400 });
  }
  if (ids.length === 0) return NextResponse.json({ numbers: {} });

  try {
    const { numbers } = await readNumbers();
    return NextResponse.json({
      numbers: Object.fromEntries(ids.filter((id) => Object.hasOwn(numbers, id)).map((id) => [id, numbers[id]])),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ code: "COUNT_UNAVAILABLE" }, { status: 503 });
  }
}
