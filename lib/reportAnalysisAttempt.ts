import type { AttemptEvent } from "@/lib/analysisAttempts";
import { peekAdUnlockPending } from "@/lib/adUnlock";
import { readHomeDreamQueue } from "@/lib/homeDreamPending";

/** Best-effort diagnostics only: never delays the ad, navigation or sign-in. */
export function reportAnalysisAttempt(event: AttemptEvent, dreamText?: string, explicitAttemptId?: string, idToken?: string, details?: { httpStatus?: number }) {
  const attemptId = explicitAttemptId ?? pendingAnalysisAttemptId(dreamText);
  if (!attemptId) return;
  void fetch("/api/dreams/attempt-event", {
    method: "POST", credentials: "same-origin", keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ attemptId, event, details, ...(idToken ? { idToken } : {}) }),
  }).catch(() => {});
}


/** Find the attempt for the selected pending dream only. */
export function pendingAnalysisAttemptId(dreamText?: string) {
  const action = peekAdUnlockPending("analysis");
  if (action?.attemptId && (dreamText === undefined || action.dreamText === dreamText)) return action.attemptId;
  const text = dreamText ?? action?.dreamText;
  return text ? readHomeDreamQueue().find((item) => item.text === text)?.analysisAttemptId : undefined;
}

/** Capture the ID before sign-in/import/navigation removes the pending dream. */
export function analysisAttemptReporter(dreamText?: string, getIdToken?: () => Promise<string | undefined>) {
  const id = dreamText !== undefined || peekAdUnlockPending("analysis") ? pendingAnalysisAttemptId(dreamText)
    : readHomeDreamQueue().find((item) => item.resumeAnalysis && item.analysisAttemptId && !item.analysis)?.analysisAttemptId;
  const token = id && getIdToken ? Promise.resolve().then(getIdToken).catch(() => undefined) : undefined;
  return (event: AttemptEvent, details?: { httpStatus?: number }) => {
    if (!id) return;
    if (token) void token.then((idToken) => reportAnalysisAttempt(event, undefined, id, idToken, details));
    else reportAnalysisAttempt(event, undefined, id, undefined, details);
  };
}
