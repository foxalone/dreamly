import { createHash } from "node:crypto";
import type { Firestore, QueryDocumentSnapshot } from "firebase-admin/firestore";
import { readGuestId } from "@/app/api/dreams/_lib/guestQuota";
import { requireSignedInUid } from "@/app/api/dreams/_lib/requireUser";

export type MoonVisitor = { id: string; guestId?: string };

export async function moonVisitor(request: Request, token: unknown) {
  if (token != null) {
    const user = await requireSignedInUid(token);
    return "error" in user ? user : { visitor: { id: user.uid } as MoonVisitor };
  }
  const guestId = readGuestId(request);
  return {
    visitor: guestId
      ? { id: `guest-${createHash("sha256").update(guestId).digest("hex")}`, guestId }
      : null,
  };
}

export function moonPublications(db: Firestore, { id, guestId }: MoonVisitor) {
  return db.collection("shared_dreams")
    .where(guestId ? "ownerGuestId" : "ownerUid", "==", guestId ?? id)
    .select("ownerUid", "ownerDreamId", "ownerStoryId", "text", "deleted", "sourceType", "sharedAtMs", "emojis");
}

export function moonPublicationRows(docs: QueryDocumentSnapshot[], { guestId }: MoonVisitor) {
  return docs.map(doc => ({ id: doc.id, data: doc.data() }))
    .filter(({ data }) => !guestId || !data.ownerUid);
}
