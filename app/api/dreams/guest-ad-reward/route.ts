import { grantGuestHouseAd } from "../_lib/guestHouseAd";
import { recordAttemptAccess } from "../_lib/analysisAttempts";
import { NextResponse } from "next/server";
import { guestAdReward, guestReadingAd, normalizeGuestAdKind, readClientIp, readGuestId } from "../_lib/guestQuota";

import { readingDreamId } from "@/lib/readingAdGrant";
import { validRewardId } from "@/lib/rewardedReceipt";
import { translationAdResource, translationAdTarget } from "@/lib/translationAdGrant";
import { offerwallReceiptId } from "../_lib/offerwallReward";

/**
 * GET  ?kind=analysis|translate      → { credits, leftToday } (null leftToday for unlimited analysis ads)
 * POST { rewardId, kind, sharedDreamId?, targetLang? } → grants one action;
 * translate requires the selected dream and language and cannot be banked.
 * Default kind is "analysis" (the original guest flow).
 */
async function handle(req: Request, grant: boolean) {
  const guestId = readGuestId(req);
  if (!guestId) return NextResponse.json({ code: "GUEST_REQUIRED" }, { status: 401 });
  try {
    const body = grant ? await req.json().catch(() => ({})) : {};
    if (grant && body.noAdAvailable === true) {
      if (body.kind === "translate" || body.kind === "reading") {
        const valid = body.kind === "translate" ? translationAdTarget(body.sharedDreamId, body.targetLang) : readingDreamId(body.sharedDreamId);
        if (!valid) return NextResponse.json({ code: "TARGET_REQUIRED" }, { status: 400 });
        const allowed = await grantGuestHouseAd(guestId, readClientIp(req), body.kind, body.sharedDreamId, body.targetLang, undefined, body.checkOnly === true);
        return NextResponse.json({ yourfitPromo: allowed }, { status: allowed ? 200 : 403, headers: { "Cache-Control": "no-store" } });
      }
      if (body.kind !== "analysis") return NextResponse.json({ code: "INVALID_KIND" }, { status: 400 });
      return NextResponse.json({ code: "AD_UNVERIFIED" }, { status: 403 });
    }
    if (grant && !validRewardId(body.rewardId)) return NextResponse.json({ code: "INVALID_REWARD_ID" }, { status: 400 });
    const receiptId = grant ? offerwallReceiptId(req) : undefined;
    if (grant && !receiptId) return NextResponse.json({ code: "AD_UNVERIFIED" }, { status: 403 });
    const query = new URL(req.url).searchParams;
    const requestedKind = grant ? body.kind : query.get("kind");
    if (requestedKind != null && requestedKind !== "analysis" && requestedKind !== "translate" && requestedKind !== "reading") {
      return NextResponse.json({ code: "INVALID_KIND" }, { status: 400 });
    }
    if (requestedKind === "reading") {
      const sharedDreamId = readingDreamId(grant ? body.sharedDreamId : query.get("sharedDreamId"));
      if (grant && (!sharedDreamId || sharedDreamId === "__adGrant")) return NextResponse.json({ code: "READING_TARGET_REQUIRED" }, { status: 400 });
      const result = await guestReadingAd(guestId, readClientIp(req), grant, receiptId ?? undefined, sharedDreamId ?? "", undefined, "offerwall");
      if (grant && result.credits === 0 && !result.replayed) {
        return NextResponse.json({ code: "AD_DAILY_LIMIT" }, { status: 429 });
      }
      return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
    }
    const kind = normalizeGuestAdKind(requestedKind);
    const target = kind === "translate"
      ? translationAdTarget(grant ? body.sharedDreamId : query.get("sharedDreamId"), grant ? body.targetLang : query.get("targetLang"))
      : null;
    if (grant && kind === "translate" && (!target || !translationAdResource(target.sharedDreamId))) return NextResponse.json({ code: "TRANSLATION_TARGET_REQUIRED" }, { status: 400 });
    const result = await guestAdReward(guestId, readClientIp(req), grant, receiptId ?? undefined, undefined, kind, target ?? undefined, "offerwall");
    if (grant && result.credits === 0 && !result.replayed) {
      return NextResponse.json({ code: "AD_DAILY_LIMIT" }, { status: 429 });
    }
    if (grant && kind === "analysis") await recordAttemptAccess(body.attemptId, null, guestId);
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ code: "AD_REWARD_FAILED" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  return handle(req, false);
}

// The Offerwall uses the same entitlement receipt for guests and accounts.
export async function POST(req: Request) {
  const body = (await req.clone().json().catch(() => ({}))) ?? {};
  const response = await handle(req, true);
  if (body.kind === "analysis") {
    const guestId = readGuestId(req);
    // A denied first-free fallback is an eligibility decision, not a broken grant.
    if (!response.ok && (body.noAdAvailable !== true || response.status >= 500)) await recordAttemptAccess(body.attemptId, null, guestId, "ad_grant_rejected", { httpStatus: response.status });
  }
  return response;
}
