/// <reference lib="es2022.intl" />

import type { DocumentData, QueryDocumentSnapshot } from "firebase-admin/firestore";
import { getMessaging, type TopicMessage } from "firebase-admin/messaging";
import { createHash } from "node:crypto";
import { onDocumentCreated } from "firebase-functions/v2/firestore";

const lifetimeMs = 60 * 60 * 1000;
const leaseMs = 90 * 1000;
const topic = "dreamly_feed_android_v1";
const idPattern = /^[A-Za-z0-9_-]{1,160}$/;
const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });
const publicFields = ["text", "deleted", "sourceType", "sharedAtMs", "claimedFromGuestId", "ownerUid", "ownerGuestId"];

function excerptForPush(text: string): string {
  const normalized = text.replace(/\s+/gu, " ").trim();
  let excerpt = "";
  let size = 0;
  for (const { segment } of graphemes.segment(normalized)) {
    if (size === 140 || excerpt.length + segment.length > 220) return excerpt.trimEnd() + "…";
    excerpt += segment;
    size++;
  }
  return excerpt;
}

function digest(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export function feedNotification(id: string, row: DocumentData, expiresAt: number, now: number): TopicMessage | null {
  if (!idPattern.test(id) || expiresAt <= now || row.deleted === true || row.claimedFromGuestId ||
      (row.sourceType != null && row.sourceType !== "dream") ||
      typeof row.sharedAtMs !== "number" || row.sharedAtMs <= 0 || typeof row.text !== "string") return null;

  const excerpt = excerptForPush(row.text);
  if (!excerpt || excerpt === "…") return null;
  const author = typeof row.ownerUid === "string" && row.ownerUid ||
    (typeof row.ownerGuestId === "string" && row.ownerGuestId ? "guest:" + digest(row.ownerGuestId) : "");
  return {
    topic,
    data: {
      type: "new_feed_dream",
      dreamId: id,
      excerpt,
      expiresAt: String(expiresAt),
      ...(author ? { authorDigest: digest(author) } : {}),
    },
    android: { priority: "high", ttl: expiresAt - now },
  };
}

async function sendNewDream(snapshot: QueryDocumentSnapshot): Promise<void> {
  const expiresAt = snapshot.createTime.toMillis() + lifetimeMs;
  if (!feedNotification(snapshot.id, snapshot.data(), expiresAt, Date.now())) return;

  const db = snapshot.ref.firestore;
  const receipt = snapshot.ref.collection("private").doc("feed_notification");
  const message = await db.runTransaction(async (tx) => {
    const [currentRows, delivery] = await Promise.all([
      tx.getAll(snapshot.ref, { fieldMask: publicFields }),
      tx.get(receipt),
    ]);
    const [current] = currentRows;
    const row = current?.data();
    const state = delivery.data();
    if (!row || !current.createTime?.isEqual(snapshot.createTime) || state?.sentAt) return null;
    const now = Date.now();
    const message = feedNotification(snapshot.id, row, expiresAt, now);
    if (!message) return null;
    if (state?.leaseUntil > now) throw new Error("A feed notification delivery is already in progress");
    tx.set(receipt, { leaseUntil: now + leaseMs });
    return message;
  });
  const ttl = expiresAt - Date.now();
  if (!message || ttl <= 0) return;

  await getMessaging().send({ ...message, android: { priority: "high", ttl } });
  await receipt.set({ sentAt: Date.now() });
}

export const notifyNewFeedDream = onDocumentCreated(
  // The default Firestore database is in nam5.
  { document: "shared_dreams/{dreamId}", region: "us-central1", retry: true, timeoutSeconds: 60 },
  async (event) => {
    if (event.data) await sendNewDream(event.data);
  },
);
