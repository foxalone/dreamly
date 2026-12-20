// app/payment-success/page.tsx
"use client";

import { localePath } from "@/lib/i18n/path";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";

type Status = "idle" | "need_login" | "verifying" | "success" | "error";

function getOrderIdFromUrl(url: URL) {
  // PayPal Orders return обычно даёт token=<ORDER_ID>
  // Иногда могут прокинуть orderId / token / PayerID — берём самое вероятное.
  return (
    url.searchParams.get("token") ||
    url.searchParams.get("orderId") ||
    url.searchParams.get("order_id") ||
    ""
  ).trim();
}

export default function PaymentSuccessPage() {
  const locale = useLocale();
  const copy = useMemo(() => {
    if (locale === "ja") {
      return {
        pageTitle: "お支払い",
        pageAria: "支払い確認",
        checking: "支払いを確認しています…",
        crediting: "クレジットを追加しています…",
        needLogin: "クレジットを追加するにはDreamlyにログインしてください。",
        captureFailed: () => "クレジットを追加できませんでした。もう一度お試しください。",
        success: (credits: unknown) => `✅ ${credits ?? "?"}クレジットを追加しました。`,
        missingOrderId: "PayPalから注文番号を受け取れませんでした。",
        afterLoginHint: "ログイン後にこのページを再読み込みすると、注文番号を使ってもう一度確認できます。",
        signIn: "ログイン",
        retry: "もう一度試す",
        redirecting: "プロフィールを開いています…",
      };
    }
    if (locale === "fr") {
      return {
        pageTitle: "Paiement",
        pageAria: "Confirmation de paiement",
        checking: "Vérification du paiement…",
        crediting: "Attribution des crédits…",
        needLogin: "Connectez-vous à Dreamly pour recevoir vos crédits.",
        captureFailed: () => "Impossible d’attribuer les crédits. Veuillez réessayer.",
        success: (credits: unknown) => `✅ Terminé ! ${credits ?? "?"} crédits ajoutés.`,
        missingOrderId: "Identifiant de commande introuvable dans l’URL (PayPal n’a pas transmis la référence de commande).",
        afterLoginHint: "Après la connexion, rechargez cette page — nous réessaierons l’attribution avec votre numéro de commande.",
        signIn: "Se connecter",
        retry: "Réessayer",
        redirecting: "Redirection vers votre profil…",
      };
    }
    if (locale === "it") {
      return {
        pageTitle: "Pagamento",
        pageAria: "Conferma del pagamento",
        checking: "Verifica del pagamento…",
        crediting: "Accredito dei crediti…",
        needLogin: "Accedi a Dreamly per ricevere i tuoi crediti.",
        captureFailed: () => "Impossibile accreditare i crediti. Riprova.",
        success: (credits: unknown) => `✅ Fatto! ${credits ?? "?"} crediti aggiunti.`,
        missingOrderId: "ID ordine non trovato nell’URL (PayPal non ha trasmesso il riferimento dell’ordine).",
        afterLoginHint: "Dopo l’accesso, ricarica questa pagina: riproveremo l’accredito con il tuo numero d’ordine.",
        signIn: "Accedi",
        retry: "Riprova",
        redirecting: "Reindirizzamento al tuo profilo…",
      };
    }
    return {
      pageTitle: "Оплата",
      pageAria: "Оплата",
      checking: "Проверяем платёж…",
      crediting: "Начисляем кредиты…",
      needLogin: "Войди в аккаунт в Dreamly, чтобы начислить кредиты.",
      captureFailed: (error?: unknown) => `Ошибка начисления: ${error ?? "capture failed"}`,
      success: (credits: unknown) => `✅ Готово! Начислено: ${credits ?? "?"} кредитов.`,
      missingOrderId: "Не найден token/orderId в URL (PayPal не передал идентификатор заказа).",
      afterLoginHint: "После входа обнови эту страницу — мы повторим начисление по orderId.",
      signIn: "Войти",
      retry: "Повторить",
      redirecting: "Перенаправляем в профиль…",
    };
  }, [locale]);

  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState(copy.checking);
  const [details, setDetails] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string>("");

  const canRetry = useMemo(() => status === "error", [status]);

  async function runCapture(oid: string) {
    setStatus("verifying");
    setMsg(copy.crediting);
    setDetails(null);

    const user = auth.currentUser;
    if (!user) {
      setStatus("need_login");
      setMsg(copy.needLogin);
      return;
    }

    const idToken = await user.getIdToken();

    const r = await fetch("/api/paypal/capture-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId: oid, idToken }),
    });

    const j = await r.json().catch(() => ({}));

    if (!r.ok) {
      setStatus("error");
      setMsg(copy.captureFailed(j?.error));
      // полезно видеть что пришло
      if (j) setDetails(JSON.stringify(j, null, 2));
      return;
    }

    setStatus("success");
    setMsg(copy.success(j.creditsAdded));
    setDetails(
      JSON.stringify(
        {
          packId: j.packId,
          creditsAdded: j.creditsAdded,
          captureId: j.captureId,
          orderId: j.orderId,
        },
        null,
        2
      )
    );

    // Авто-редирект на профиль через 1.2с
    setTimeout(() => {
      window.location.href = localePath("/app/profile", locale);
    }, 1200);
  }

  useEffect(() => {
    const url = new URL(window.location.href);
    const oid = getOrderIdFromUrl(url);

    setOrderId(oid);

    if (!oid) {
      setStatus("error");
      setMsg(copy.missingOrderId);
      return;
    }

    runCapture(oid);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main aria-label={copy.pageAria} className="min-h-screen bg-[var(--bg)] text-[var(--text)] px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold">{copy.pageTitle}</h1>
        <p role={status === "error" ? "alert" : "status"} className="mt-3 text-[var(--muted)]">{msg}</p>

        {status === "need_login" ? (
          <div className="mt-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] p-5">
            <div className="text-sm text-[var(--muted)]">
              {copy.afterLoginHint}</div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`${localePath("/signin", locale)}?next=${encodeURIComponent(localePath(`/payment-success?orderId=${orderId}`, locale))}`}
                aria-label={copy.signIn}
                className="h-11 px-5 rounded-full font-semibold border border-[var(--border)] bg-[var(--card)] hover:opacity-90 transition no-underline inline-flex items-center"
              >
                {copy.signIn}</Link>

              {orderId ? (
                <button
                  type="button"
                  onClick={() => runCapture(orderId)}
                  aria-label={copy.retry}
                  className="h-11 px-5 rounded-full font-semibold border border-[var(--border)] bg-[var(--card)] hover:opacity-90 transition"
                >
                  {copy.retry}</button>
              ) : null}
            </div>
          </div>
        ) : null}

        {canRetry && orderId ? (
          <div className="mt-6">
            <button
              type="button"
              onClick={() => runCapture(orderId)}
              aria-label={copy.retry}
              className="h-11 px-5 rounded-full font-semibold border border-[var(--border)] bg-[var(--card)] hover:opacity-90 transition"
            >
              {copy.retry}</button>
          </div>
        ) : null}

        {details ? (
          <pre className="mt-6 text-xs overflow-auto rounded-2xl bg-[var(--card)] border border-[var(--border)] p-4 whitespace-pre-wrap">
            {details}
          </pre>
        ) : null}

        {status === "success" ? (
          <div role="status" className="mt-6 text-sm text-[var(--muted)]">
            {copy.redirecting}</div>
        ) : null}
      </div>
    </main>
  );
}