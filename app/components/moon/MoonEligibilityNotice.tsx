"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { auth } from "@/lib/firebase";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { moonAccessMessages } from "@/lib/i18n/moon-access";
import { japaneseMoonInvitationActions, moonInvitationMessages, type MoonInvitationLocale } from "@/lib/i18n/moon-invitation";
import { localePath } from "@/lib/i18n/path";
import { shareBadgeById } from "@/lib/shareBadges";
import styles from "./MoonInvitation.module.css";

export default function MoonEligibilityNotice({ attemptId, language }: { attemptId: string; language?: MoonInvitationLocale }) {
  const router = useRouter();
  const siteLocale = useLocale();
  const locale = language ?? siteLocale;
  const copy = moonInvitationMessages[locale];
  const moonCopy = locale === "ja" ? japaneseMoonInvitationActions : moonAccessMessages[locale];
  const titleId = useId();
  const bodyId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const deliveryId = useRef<string | null>(null);
  const recipient = useRef<string | null>(null);
  const [invitation, setInvitation] = useState<{ count: number; emoji: string; siren: boolean }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let stopped = false;
    let retry: number | undefined;
    deliveryId.current ??= crypto.randomUUID();
    const account = auth.currentUser;
    recipient.current = account?.uid ?? null;

    async function check(retried = false) {
      try {
        const idToken = await account?.getIdToken();
        if (stopped || auth.currentUser?.uid !== account?.uid) return;
        const response = await fetch("/api/moon/invitation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ attemptId, idToken, deliveryId: deliveryId.current }),
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Moon invitation request failed");
        const result = await response.json();
        const badge = shareBadgeById(result.character);
        if (!stopped && auth.currentUser?.uid === account?.uid && result.status === "show" &&
            Number.isSafeInteger(result.count) && badge) {
          setInvitation({ count: result.count, emoji: badge.emoji, siren: badge.id === "siren" });
        }
      } catch {
        if (!stopped && !retried) retry = window.setTimeout(() => void check(true), 1000);
      }
    }

    void check();
    return () => {
      stopped = true;
      window.clearTimeout(retry);
    };
  }, [attemptId]);

  useEffect(() => {
    const element = dialog.current;
    if (!invitation || !element) return;

    let timer: number | undefined;
    function present() {
      if (!element?.isConnected || element.open) return;
      if (document.hidden || document.querySelector("dialog[open]")) {
        timer = window.setTimeout(present, 150);
        return;
      }
      element.showModal();
    }

    present();
    return () => window.clearTimeout(timer);
  }, [invitation]);

  async function enterMoon() {
    if (busy || (auth.currentUser?.uid ?? null) !== recipient.current) return;
    setBusy(true);
    setError(false);
    try {
      const idToken = await auth.currentUser?.getIdToken();
      const response = await fetch("/api/moon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken, join: true }),
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Moon access unavailable");
      const access = await response.json();
      if (access.joined !== true && access.eligible !== false) throw new Error("Moon access unavailable");
      dialog.current?.close();
      router.push(localePath("/moon", locale === "ja" ? siteLocale : locale));
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  if (!invitation) return null;
  const count = new Intl.NumberFormat(locale).format(invitation.count);
  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      dir={locale === "ar" ? "rtl" : "ltr"}
      aria-labelledby={titleId}
      aria-describedby={bodyId}
      onClose={() => setInvitation(undefined)}
    >
      <button type="button" className={styles.art} onClick={enterMoon} aria-label={moonCopy.enter} disabled={busy}>
        <span className={styles.orbit} aria-hidden="true" />
        <span className={styles.moon} aria-hidden="true" />
        <span className={styles.character} aria-hidden="true">{invitation.emoji}</span>
      </button>
      <h2 id={titleId} className={styles.title}>{copy.title}</h2>
      <p id={bodyId} className={styles.body}>
        {copy.published(invitation.count, count)} {invitation.siren ? copy.siren : copy.place}
      </p>
      {error ? <p className={styles.feedback} role="alert">{moonCopy.error}</p> : null}
      <button type="button" className={styles.enter} onClick={enterMoon} disabled={busy}>
        {busy ? moonCopy.loading : moonCopy.enter} <ArrowUpRight size={18} aria-hidden="true" />
      </button>
      <button type="button" className={styles.back} onClick={() => dialog.current?.close()}>
        {copy.back}
      </button>
    </dialog>
  );
}
