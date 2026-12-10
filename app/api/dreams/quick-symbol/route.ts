import { NextResponse } from "next/server";
import OpenAI from "openai";
import { FieldValue } from "firebase-admin/firestore";
import {
  getMissingOneiroOpenAiKeyMessage,
  getOneiroOpenAiApiKey,
} from "@/lib/openaiEnv";
import { OPENAI_REASONING_EFFORT, QUICK_SYMBOL_MODEL } from "@/lib/aiModels";
import { adminAuth, adminDb } from "../../admin/_lib/firebaseAdmin";
import { consumeAnalysisAccess, refundAdCredit, refundDreamSlot, refundFreeAnalysis } from "../_lib/subscription";
import {
  countWords,
  findBestDreamMatch,
  normalizeQuickQuery,
  QUICK_SYMBOL_MAX_WORDS,
} from "@/lib/quickSymbol";
import {
  type GuestConsumeResult,
  consumeGuestAsk,
  newGuestId,
  readClientIp,
  readGuestId,
  refundGuestAsk,
  setGuestCookie,
} from "../_lib/guestQuota";
import { dreamLensPrompt, parseDreamLens } from "@/lib/dream-lenses";
import { localePath } from "@/lib/i18n/path";
import { isLocale, LOCALE_META } from "@/lib/i18n/config";
import { finishAnalysisAttempt, startAnalysisAttempt } from "../_lib/analysisAttempts";

export const runtime = "nodejs";

type Body = {
  query?: string;
  lens?: string;
  lang?: string;
  idToken?: string;
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}

function extractOutputText(resp: unknown): string {
  const direct = isRecord(resp) ? String(resp.output_text ?? "").trim() : "";
  if (direct) return direct;

  const out = isRecord(resp) ? resp.output : undefined;
  if (!Array.isArray(out)) return "";

  const chunks: string[] = [];
  for (const item of out) {
    const content = isRecord(item) ? item.content : undefined;
    if (!Array.isArray(content)) continue;
    for (const c of content) {
      const t = isRecord(c) ? String(c.text ?? "").trim() : "";
      if (t) chunks.push(t);
    }
  }
  return chunks.join("\n").trim();
}

function queryDocId(normalized: string) {
  return normalized
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04FF\u0590-\u05FF\s]+/gi, "")
    .trim()
    .replace(/\s+/g, "_")
    .slice(0, 120) || "empty";
}

async function logQuery(params: {
  query: string;
  normalized: string;
  matched: boolean;
  slug: string | null;
  uid: string | null;
  cost: number;
}) {
  try {
    const db = adminDb();
    const id = queryDocId(params.normalized);
    const ref = db.collection("quick_symbol_queries").doc(id);
    await ref.set(
      {
        query: params.query,
        normalized: params.normalized,
        count: FieldValue.increment(1),
        lastAt: FieldValue.serverTimestamp(),
        lastMatched: params.matched,
        lastSlug: params.slug,
        hasPage: params.matched,
        lastUid: params.uid,
        lastCost: params.cost,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  } catch (e) {
    console.warn("quick_symbol_queries log failed:", e);
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as Body;
    const query = String(body?.query ?? "").trim();
    const idToken = String(body?.idToken ?? "").trim();
    const lens = parseDreamLens(body?.lens);
    const lang = isLocale(body?.lang) ? body.lang : "en";

    if (!query) {
      return NextResponse.json({ error: "Missing query" }, { status: 400 });
    }

    const words = countWords(query);
    if (words > QUICK_SYMBOL_MAX_WORDS) {
      return NextResponse.json(
        { error: `Use up to ${QUICK_SYMBOL_MAX_WORDS} words.` },
        { status: 400 }
      );
    }

    const normalized = normalizeQuickQuery(query);

    let uid: string | null = null;
    if (idToken) {
      try {
        const decoded = await adminAuth().verifyIdToken(idToken);
        uid = decoded?.uid ?? null;
      } catch {
        uid = null;
      }
    }

    // Anonymous visitors share one free AI answer per IP per UTC day.
    const isGuest = !uid;
    const guestId = isGuest ? readGuestId(req) ?? newGuestId() : null;
    const clientIp = isGuest ? readClientIp(req) : "";
    const finish = <T extends NextResponse>(res: T): T =>
      guestId ? setGuestCookie(res, guestId) : res;

    async function adRequired(res: NextResponse) {
      if (res.status !== 401 && res.status !== 402) return finish(res);
      const startedAt = Date.now();
      const attemptId = await startAnalysisAttempt({ text: query, lang, lens, uid, guestId, source: "quick_symbol" }, req);
      if (attemptId) {
        const data = await res.clone().json().catch(() => ({}));
        await finishAnalysisAttempt(attemptId, res.status, data.code, data, startedAt);
        res.headers.set("X-Dreamly-Attempt", attemptId);
      }
      return finish(res);
    }

    const match = findBestDreamMatch(query, lens, lang);

    // Strong dictionary match → free
    if (match) {
      await logQuery({
        query,
        normalized,
        matched: true,
        slug: match.slug,
        uid,
        cost: 0,
      });

      return finish(
        NextResponse.json({
          ok: true,
          matched: true,
          cost: 0,
          match,
          answer: match.snippet || match.shortMeaning,
          href: localePath(`/dreams/${match.slug}`, lang),
          guest: isGuest,
          lens,
        })
      );
    }

    // An AI result uses either a plan slot or a completed-ad credit.
    let guestBooking: Extract<GuestConsumeResult, { ok: true }> | null = null;
    let charge: "slot" | "free" | "ad" | null = null;
    if (isGuest && guestId) {
      const booked = await consumeGuestAsk(guestId, clientIp);
      if (!booked.ok) {
        return adRequired(
          NextResponse.json(
            {
              error: "Watch a short ad to interpret your dream.",
              code: "GUEST_LIMIT_REACHED",
              reason: booked.reason,
            },
            { status: 401 }
          )
        );
      }
      guestBooking = booked;
    } else if (uid) {
      const access = await consumeAnalysisAccess(uid);
      if ("error" in access) return adRequired(access.error);
      charge = access.charge;
    }

    const refundOne = async () => {
      if (guestId && guestBooking) {
        const booking = guestBooking;
        guestBooking = null;
        await refundGuestAsk(guestId, clientIp, booking);
      }
      if (uid && charge === "slot") await refundDreamSlot(uid);
      if (uid && charge === "free") await refundFreeAnalysis(uid);
      if (uid && charge === "ad") await refundAdCredit(uid);
    };

    const apiKey = getOneiroOpenAiApiKey();
    if (!apiKey) {
      await refundOne();
      return finish(
        NextResponse.json(
          { error: getMissingOneiroOpenAiKeyMessage() },
          { status: 500 }
        )
      );
    }

    const model = QUICK_SYMBOL_MODEL;
    const openai = new OpenAI({ apiKey });

    let answer = "";
    try {
      const resp = await openai.responses.create({
        model,
        instructions:
          `You are a concise dream-dictionary assistant. Given a short dream symbol or phrase, write 2–4 short sentences of practical meaning. Write the answer in ${lang === "pt" ? "Brazilian Portuguese" : LOCALE_META[lang].label}. No medical claims, no predictions, no titles, no bullet lists. Interpretive lens: ${lens}. ${dreamLensPrompt(lens)}`,
        input: `Dream symbol / phrase: """${query}"""`,
        reasoning: { effort: OPENAI_REASONING_EFFORT },
      });
      answer = extractOutputText(resp);
    } catch (e: any) {
      await refundOne();
      return finish(
        NextResponse.json(
          { error: e?.message ?? "Quick symbol failed" },
          { status: 500 }
        )
      );
    }

    if (!answer) {
      await refundOne();
      return finish(NextResponse.json({ error: "Empty answer" }, { status: 500 }));
    }

    await logQuery({
      query,
      normalized,
      matched: false,
      slug: null,
      uid,
      cost: 0,
    });

    return finish(
      NextResponse.json({
        ok: true,
        matched: false,
        cost: 0,
        match: null,
        answer,
        href: null,
        model,
        lens,
        guest: isGuest,
      })
    );
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Quick symbol failed" },
      { status: 500 }
    );
  }
}
