"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getAdditionalUserInfo, onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { ensureUserProfileOnSignIn } from "@/lib/auth/ensureUserProfile";
import { signInWithOptions } from "@/lib/auth/signInWithOptions";
import { createOrGetDirectChat } from "@/lib/chat/chatDb";
import { trackAuth } from "@/lib/analytics";
import type { ChatInviteCopy } from "@/lib/i18n/chat-invite";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

type InviterInfo = { displayName: string; photoURL: string | null };

export default function InviteClient({ inviterUid, locale, copy }: { inviterUid: string; locale: Locale; copy: ChatInviteCopy }) {
  const router = useRouter();
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [inviter, setInviter] = useState<InviterInfo | null>(null);
  const [error, setError] = useState("");
  const joinRequest = useRef<{ viewerUid: string; result: Promise<string | null> } | null>(null);

  useEffect(() => onAuthStateChanged(auth, user => {
    setCurrentUser(user);
    setAuthReady(true);
  }), []);

  useEffect(() => {
    const controller = new AbortController();
    async function loadInviter() {
      try {
        const response = await fetch(`/api/dreams/public-inviter?from=${encodeURIComponent(inviterUid)}`, { signal: controller.signal });
        if (!response.ok) {
          if (!controller.signal.aborted) setError(response.status === 404 ? copy.notFound : copy.unavailable);
          return;
        }
        const data = await response.json();
        if (!controller.signal.aborted) setInviter({
          displayName: typeof data.displayName === "string" && data.displayName.trim() ? data.displayName.trim() : copy.inviter,
          photoURL: typeof data.photoURL === "string" ? data.photoURL : null,
        });
      } catch {
        if (!controller.signal.aborted) setError(copy.unavailable);
      }
    }
    void loadInviter();
    return () => controller.abort();
  }, [inviterUid, copy]);

  useEffect(() => {
    if (!currentUser || !inviter) return;
    if (currentUser.uid === inviterUid) {
      router.replace(localePath("/app/chat", locale));
      return;
    }

    if (joinRequest.current?.viewerUid !== currentUser.uid) {
      joinRequest.current = {
        viewerUid: currentUser.uid,
        result: createOrGetDirectChat(
          { uid: currentUser.uid, displayName: currentUser.displayName, email: currentUser.email, photoURL: currentUser.photoURL },
          { uid: inviterUid, displayName: inviter.displayName, email: null, photoURL: inviter.photoURL },
        ),
      };
    }
    let active = true;
    void joinRequest.current.result.then(chatId => {
      if (!active) return;
      if (!chatId) throw new Error("Chat unavailable");
      router.replace(localePath(`/app/chat?chat=${encodeURIComponent(chatId)}`, locale));
    }).catch(() => {
      if (active) {
        setError(copy.joinFailed);
        joinRequest.current = null;
      }
    });
    return () => { active = false; };
  }, [currentUser, inviter, inviterUid, router, locale, copy.joinFailed]);

  async function onSignIn() {
    try {
      setError("");
      const cred = await signInWithOptions();
      if (!cred) return;
      await ensureUserProfileOnSignIn(cred.user);
      trackAuth(!!getAdditionalUserInfo(cred)?.isNewUser);
    } catch (e) {
      if ((e as { code?: string }).code !== "auth/popup-closed-by-user") setError(copy.signInFailed);
    }
  }

  return (
    <>
      {inviter ? (
        <p className="mt-6 text-neutral-400 text-base sm:text-lg">{copy.invitation.replace("{name}", () => inviter.displayName)}</p>
      ) : !error && <p role="status" className="mt-6 text-neutral-400 text-base sm:text-lg">{copy.loading}</p>}
      {error && <p role="alert" className="mt-4 text-sm text-red-400">{error}</p>}
      {inviter && authReady && !currentUser && (
        <button
          type="button"
          onClick={() => void onSignIn()}
          className="mt-10 inline-block bg-purple-600 hover:bg-purple-500 text-white text-lg font-semibold px-10 py-4 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95"
        >{copy.signIn}</button>
      )}
      {inviter && currentUser && !error && (
        <p role="status" className="mt-10 inline-block bg-purple-600 text-white text-lg font-semibold px-10 py-4 rounded-2xl opacity-90">
          {currentUser.uid === inviterUid ? copy.preparing : copy.joining}
        </p>
      )}
    </>
  );
}
