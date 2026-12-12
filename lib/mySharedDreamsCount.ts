import { auth } from "@/lib/firebase";

export async function countMySharedDreams(uid: string, includeDeleted = false): Promise<number | null> {
  const account = auth.currentUser;
  if (account?.uid !== uid) return null;
  try {
    const response = await fetch("/api/dreams/my-shared-count", {
      headers: { Authorization: `Bearer ${await account.getIdToken()}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const counts = await response.json();
    const count = includeDeleted ? counts.total : counts.active;
    return Number.isSafeInteger(count) && count >= 0 ? count : null;
  } catch {
    return null;
  }
}
