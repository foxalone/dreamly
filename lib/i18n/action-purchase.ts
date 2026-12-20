import type { Locale } from "./config";

export const analysisPurchaseCopy: Record<Locale, { title: string; description: string }> = {
  en: { title: "Single interpretation", description: "Unlock this dream interpretation with a one-time payment." },
  es: { title: "Una interpretación", description: "Desbloquea la interpretación de este sueño con un solo pago." },
  ar: { title: "تفسير واحد", description: "افتح تفسير هذا الحلم بدفعة واحدة." },
  pt: { title: "Uma interpretação", description: "Acesse a interpretação deste sonho com um pagamento único." },
  de: { title: "Einzelne Traumdeutung", description: "Schalte diese Traumdeutung mit einer einmaligen Zahlung frei." },
  ru: { title: "Разовый анализ", description: "Откройте анализ этого сна разовым платежом." },
  ja: { title: "夢の読み解き1回分", description: "今回の夢の読み解きを1回分だけ購入できます。" },
  fr: { title: "Interprétation unique", description: "Débloquez l’interprétation de ce rêve avec un paiement unique." },
  it: { title: "Interpretazione singola", description: "Sblocca l'interpretazione di questo sogno con un pagamento una tantum." },
};

type Copy = {
  title: string;
  description: string;
  buy: string;
  starting: string;
  failed: string;
  unavailable: string;
  returnTitle: string;
  confirming: string;
  completed: string;
  cancelled: string;
  expired: string;
  retry: string;
  back: string;
};

export const actionPurchaseCopy: Record<Locale, Copy> = {
  ja: {
    title: "今回だけ購入する", description: "この機能を1回分、0.99米ドルで利用できます。定期購入にはなりません。", buy: "0.99米ドルで利用する", starting: "PayPalを開いています…", failed: "決済を開始できませんでした。もう一度お試しください。", unavailable: "現在表示できる広告がありません。1回分を購入するか、有料プランをご利用ください。",
    returnTitle: "1回分の利用権", confirming: "PayPalの支払いを確認しています…", completed: "支払いを確認しました。選んだ機能を開いています…", cancelled: "購入をキャンセルしました。料金はかかっていません。", expired: "決済が完了する前に、この日の利用期限が切れました。料金はかかっていません。", retry: "もう一度確認する", back: "戻る",
  },
  en: {
    title: "One-time unlock", description: "Unlock this one action for $0.99. No subscription or recurring charge.", buy: "Unlock for $0.99", starting: "Opening PayPal…", failed: "Could not start the purchase. Please try again.", unavailable: "No ad is available right now. Choose a one-time unlock or a subscription.",
    returnTitle: "Your one-time unlock", confirming: "Confirming your PayPal payment…", completed: "Payment confirmed. Opening your selection…", cancelled: "Purchase cancelled. No access was charged.", expired: "This daily item expired before payment was captured. No charge was made.", retry: "Try confirming again", back: "Back",
  },
  es: {
    title: "Acceso por una vez", description: "Desbloquea solo esta acción por $0.99. Sin suscripción ni cobros recurrentes.", buy: "Desbloquear por $0.99", starting: "Abriendo PayPal…", failed: "No pudimos iniciar la compra. Inténtalo de nuevo.", unavailable: "No hay anuncios disponibles ahora. Elige un acceso por una vez o una suscripción.",
    returnTitle: "Tu acceso por una vez", confirming: "Confirmando tu pago de PayPal…", completed: "Pago confirmado. Abriendo tu selección…", cancelled: "Compra cancelada. No se cobró el acceso.", expired: "Esta lectura diaria venció antes de cobrar el pago. No se hizo ningún cargo.", retry: "Volver a confirmar", back: "Volver",
  },
  ar: {
    title: "فتح لمرة واحدة", description: "افتح هذا الإجراء وحده مقابل ‎$0.99. بلا اشتراك أو رسوم متكررة.", buy: "افتح مقابل ‎$0.99", starting: "جارٍ فتح PayPal…", failed: "تعذّر بدء عملية الشراء. حاول مجددًا.", unavailable: "لا يوجد إعلان متاح الآن. اختر فتحًا لمرة واحدة أو اشتراكًا.",
    returnTitle: "فتحك لمرة واحدة", confirming: "جارٍ تأكيد دفعتك عبر PayPal…", completed: "تم تأكيد الدفع. جارٍ فتح اختيارك…", cancelled: "أُلغيت عملية الشراء. لم تُحصّل رسوم مقابل الفتح.", expired: "انتهت صلاحية هذا المحتوى اليومي قبل تحصيل الدفع. لم تُفرض أي رسوم.", retry: "إعادة محاولة التأكيد", back: "رجوع",
  },
  pt: {
    title: "Acesso avulso", description: "Desbloqueie apenas esta ação por US$ 0,99. Sem assinatura ou cobrança recorrente.", buy: "Desbloquear por US$ 0,99", starting: "Abrindo o PayPal…", failed: "Não foi possível iniciar a compra. Tente novamente.", unavailable: "Nenhum anúncio está disponível agora. Escolha o acesso avulso ou uma assinatura.",
    returnTitle: "Seu acesso avulso", confirming: "Confirmando seu pagamento pelo PayPal…", completed: "Pagamento confirmado. Abrindo sua escolha…", cancelled: "Compra cancelada. Nenhum acesso foi cobrado.", expired: "Este conteúdo diário expirou antes da cobrança. Nenhum valor foi cobrado.", retry: "Tentar confirmar novamente", back: "Voltar",
  },
  de: {
    title: "Einmalig freischalten", description: "Schalte genau diese Aktion für 0,99 $ frei. Ohne Abo oder wiederkehrende Zahlung.", buy: "Für 0,99 $ freischalten", starting: "PayPal wird geöffnet…", failed: "Der Kauf konnte nicht gestartet werden. Bitte versuche es erneut.", unavailable: "Zurzeit ist keine Werbung verfügbar. Wähle die einmalige Freischaltung oder ein Abo.",
    returnTitle: "Deine einmalige Freischaltung", confirming: "Deine PayPal-Zahlung wird bestätigt…", completed: "Zahlung bestätigt. Deine Auswahl wird geöffnet…", cancelled: "Kauf abgebrochen. Es wurde nichts berechnet.", expired: "Dieser Tagesinhalt ist vor der Abbuchung abgelaufen. Es wurde nichts berechnet.", retry: "Bestätigung erneut versuchen", back: "Zurück",
  },
  ru: {
    title: "Разовый доступ", description: "Откройте только это действие за $0.99. Без подписки и повторных списаний.", buy: "Открыть за $0.99", starting: "Открываем PayPal…", failed: "Не удалось начать покупку. Попробуйте ещё раз.", unavailable: "Сейчас нет доступной рекламы. Выберите разовый доступ или подписку.",
    returnTitle: "Ваш разовый доступ", confirming: "Подтверждаем платёж PayPal…", completed: "Оплата подтверждена. Открываем выбранное…", cancelled: "Покупка отменена. Доступ не оплачен.", expired: "Срок доступа к этому дневному материалу истёк до списания. Плата не взималась.", retry: "Повторить подтверждение", back: "Назад",
  },
  fr: {
    title: "Accès ponctuel", description: "Débloquez cette action pour 0,99 $. Sans abonnement ni prélèvement récurrent.", buy: "Débloquer pour 0,99 $", starting: "Ouverture de PayPal…", failed: "Impossible de lancer l’achat. Veuillez réessayer.", unavailable: "Aucune publicité n’est disponible pour le moment. Choisissez un accès ponctuel ou un abonnement.",
    returnTitle: "Votre accès ponctuel", confirming: "Confirmation de votre paiement PayPal…", completed: "Paiement confirmé. Ouverture de votre sélection…", cancelled: "Achat annulé. Aucun frais n’a été facturé.", expired: "Ce contenu du jour a expiré avant la capture du paiement. Aucun frais n’a été prélevé.", retry: "Réessayer la confirmation", back: "Retour",
  },
  it: {
    title: "Sblocco una tantum", description: "Sblocca solo questa azione per 0,99 $. Nessun abbonamento né addebiti ricorrenti.", buy: "Sblocca per 0,99 $", starting: "Apertura di PayPal…", failed: "Impossibile avviare l'acquisto. Riprova.", unavailable: "Nessun annuncio disponibile al momento. Scegli uno sblocco una tantum o un abbonamento.",
    returnTitle: "Il tuo sblocco una tantum", confirming: "Conferma del pagamento PayPal…", completed: "Pagamento confermato. Apertura della tua scelta…", cancelled: "Acquisto annullato. Nessun addebito effettuato.", expired: "Questo contenuto giornaliero è scaduto prima dell'addebito. Non è stato addebitato nulla.", retry: "Riprova la conferma", back: "Indietro",
  },
};
