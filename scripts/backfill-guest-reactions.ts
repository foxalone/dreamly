import { loadEnvConfig } from "@next/env";
import { FieldValue, type QueryDocumentSnapshot } from "firebase-admin/firestore";
import { adminDb, ensureAdmin } from "../app/api/admin/_lib/firebaseAdmin";
import { SHARED_DREAM_ID_RE } from "../lib/guestReactions";

async function main() {
  loadEnvConfig(process.cwd());
  const db = adminDb();
  if (ensureAdmin().options.projectId !== "oneiro-11d15") throw Error("Unexpected project");
  const apply = process.argv.includes("--apply");
  let active = 0, missing = 0, created = 0, invalid = 0;
  // Only the legacy document path identifies the guest. Never read dream content.
  for await (const row of db.collectionGroup("reactions").select("heart", "like", "star").stream() as unknown as AsyncIterable<QueryDocumentSnapshot>) {
    const match = /^shared_dreams\/([^/]+)\/reactions\/guest_(.+)$/.exec(row.ref.path);
    if (!match || !["heart","like","star"].some(key => row.get(key) === true)) continue;
    const [, dreamId, guest] = match;
    if (!SHARED_DREAM_ID_RE.test(dreamId) || !/^[0-9a-f-]{8,64}$/i.test(guest)) {
      invalid++;
      continue;
    }
    active++;
    const index = db.doc(`guestQuickSymbol/${guest}/reactions/${dreamId}`);
    if ((await index.get()).exists) continue;
    missing++;
    if (apply && await db.runTransaction(async tx => {
      const [current, existing] = await tx.getAll(row.ref, index);
      if (existing.exists || !["heart","like","star"].some(key => current.get(key) === true)) return false;
      tx.create(index, { dreamId, updatedAt: FieldValue.serverTimestamp() });
      return true;
    })) created++;
  }
  console.log({ apply, active, missing, created, invalid });
  if (invalid || (!apply && missing)) process.exitCode = 1;
}
main().catch(error => { console.error(error.code ?? error.name, error.message.slice(0,120)); process.exitCode = 1; });
