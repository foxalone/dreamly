"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "firebase/auth";
import { X } from "lucide-react";
import { LOCALE_META, type Locale } from "@/lib/i18n/config";
import { analysisPromoVideo, ANALYSIS_PROMO_WATCH_MS } from "@/lib/analysisPromo";

type Phase = "ready" | "loading" | "playing" | "confirming";

function canClose(video: HTMLVideoElement) {
  return video.currentTime >= ANALYSIS_PROMO_WATCH_MS / 1000;
}

export default function AnalysisPromoVideo({
  user, sessionId, attemptId, locale, close, watch, retry, back, error, waiting, onPlay, onEarned, onContinue, onDailyLimit, onCancel, onFailure, onCloseClick, onLeaveWithoutClick,
}: {
  user: User | null; sessionId: string; attemptId?: string;
  locale: Locale; close: string; watch: string; retry: string; back: string; error: string; waiting: string;
  onPlay: () => void; onEarned: () => void; onContinue: () => void; onDailyLimit: () => void; onCancel: () => void; onFailure: (status: number) => void;
  onCloseClick: () => void; onLeaveWithoutClick: () => void;
}) {
  const [endCard, setEndCard] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closeClicked = useRef(false);
  const started = useRef(false);
  const shown = useRef<Promise<boolean> | null>(null);
  const pending = useRef(false);
  const [phase, setPhase] = useState<Phase>("loading");
  const [failed, setFailed] = useState(false);
  const [closeAvailable, setCloseAvailable] = useState(false);

  const requestReward = useCallback(async (action: "start" | "shown" | "confirm") => {
    const idToken = await user?.getIdToken();
    return fetch("/api/dreams/analysis-promo", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ platform: "web", sessionId, action, idToken, attemptId }),
      keepalive: action === "confirm",
      signal: AbortSignal.timeout(15_000),
    });
  }, [user, sessionId, attemptId]);

  const play = useCallback(async () => {
    const element = video.current;
    if (!element || document.hidden || !element.paused || element.ended || pending.current) return;
    pending.current = true;
    setPhase("loading");
    setFailed(false);
    try {
      if (!started.current) {
        const response = await requestReward("start");
        const result = await response.json();
        if (video.current !== element) return;
        if (result.code === "YOURFIT_DAILY_LIMIT") {
          onDailyLimit();
          return;
        }
        if (response.ok && result.state === "granted") {
          onEarned();
          onContinue();
          return;
        }
        if (!response.ok || result.state !== "playing") {
          if (!response.ok) onFailure(response.status);
          throw new Error("PROMO_UNAVAILABLE");
        }
        started.current = true;
        element.src = analysisPromoVideo(locale);
      }
      if (document.hidden || video.current !== element) return;
      if (element.error) element.load();
      await element.play();
    } catch {
      if (!document.hidden && video.current === element) {
        setFailed(true);
        setPhase("ready");
      }
    } finally {
      pending.current = false;
    }
  }, [locale, onContinue, onDailyLimit, onEarned, onFailure, requestReward]);

  const recordPlayback = useCallback(() => {
    if (shown.current) return shown.current;
    const request = requestReward("shown").then(async (response) => {
      if (response.ok) {
        onPlay();
        return true;
      }
      const result = await response.json().catch(() => ({}));
      if (result.code === "YOURFIT_DAILY_LIMIT") {
        video.current?.pause();
        onDailyLimit();
        return false;
      }
      onFailure(response.status);
      throw new Error("PROMO_PLAYBACK_NOT_CONFIRMED");
    }).catch(() => {
      video.current?.pause();
      setFailed(true);
      setPhase("ready");
      return false;
    });
    shown.current = request;
    void request.then((recorded) => {
      if (!recorded && shown.current === request) shown.current = null;
    });
    return request;
  }, [onDailyLimit, onFailure, onPlay, requestReward]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) video.current?.pause();
      else void play();
    };
    const initialPlayback = window.setTimeout(onVisibility, 0);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(initialPlayback);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [play]);

  useEffect(() => {
    const leave = () => {
      if (closeButton.current && !closeClicked.current) onLeaveWithoutClick();
    };
    window.addEventListener("pagehide", leave);
    return () => window.removeEventListener("pagehide", leave);
  }, [onLeaveWithoutClick]);

  const earnReward = useCallback(async () => {
    const element = video.current;
    if (!element || !canClose(element) || closeAvailable || pending.current) return;
    pending.current = true;
    setPhase("confirming");
    setFailed(false);
    try {
      if (!await recordPlayback()) return;
      let response = await requestReward("confirm");
      if (response.status === 409) {
        const { retryAfterMs } = await response.json();
        if (typeof retryAfterMs === "number" && retryAfterMs > 0 && retryAfterMs <= ANALYSIS_PROMO_WATCH_MS) {
          await new Promise<void>(resolve => window.setTimeout(resolve, retryAfterMs));
          if (video.current !== element) return;
          response = await requestReward("confirm");
        }
      }
      if (!response.ok) {
        onFailure(response.status);
        throw new Error("PROMO_REWARD_FAILED");
      }
      onEarned();
      // A visible close button means the server has already booked the reward.
      setCloseAvailable(true);
      setPhase(element.paused ? "ready" : "playing");
    } catch {
      element.pause();
      setFailed(true);
      setPhase("ready");
    } finally {
      pending.current = false;
    }
  }, [closeAvailable, onEarned, onFailure, recordPlayback, requestReward]);

  useEffect(() => {
    if (phase !== "playing" || closeAvailable || failed) return;
    let frame: number;
    function checkPlayback() {
      if (video.current && canClose(video.current)) void earnReward();
      else frame = window.requestAnimationFrame(checkPlayback);
    }
    frame = window.requestAnimationFrame(checkPlayback);
    return () => window.cancelAnimationFrame(frame);
  }, [phase, closeAvailable, failed, earnReward]);

  return (
    <main lang={locale} dir={LOCALE_META[locale].dir} className="fixed inset-0 z-50 overflow-hidden bg-black text-white">
      <div style={{position:"absolute",inset:0,margin:"auto",width:"min(100vw,56.25dvh)",aspectRatio:"9 / 16",height:"fit-content"}}>
      <video onTimeUpdate={e=>setEndCard(e.currentTarget.currentTime >= 10.65)} ref={video} aria-label="YourFit" muted playsInline
        disablePictureInPicture disableRemotePlayback preload="metadata"
        className="block w-full aspect-[9/16] object-contain"
        onPlaying={() => { setPhase((before) => before === "confirming" ? before : "playing"); void recordPlayback(); }}
        onPause={() => setPhase((before) => before === "playing" ? "ready" : before)}
        onEnded={() => { if (!failed) void earnReward(); }}
        onError={() => { setFailed(true); setPhase("ready"); }}
      />
      {endCard && !failed && <YourFitLinks />}
      </div>
      {closeAvailable ? (
        <button ref={closeButton} type="button" aria-label={close} disabled={phase === "confirming"}
          className="absolute z-10 grid size-12 place-items-center rounded-full bg-black/75 text-white [inset-inline-end:max(1rem,env(safe-area-inset-right),env(safe-area-inset-left))] [inset-block-start:max(1rem,env(safe-area-inset-top))]"
          onClick={() => {
            if (closeClicked.current) return;
            closeClicked.current = true;
            onCloseClick();
            onContinue();
          }}>
          <X size={24} aria-hidden="true" />
        </button>
      ) : null}
      {phase === "loading" || phase === "confirming" ? (
        <p role="status" className="pointer-events-none absolute inset-x-4 bottom-6 text-center text-sm drop-shadow">{waiting}</p>
      ) : null}
      {(failed || (phase === "ready" && !closeAvailable)) ? (
        <div className="absolute inset-x-4 bottom-6 text-center">
          {failed ? <p role="alert" className="mx-auto mb-2 w-fit rounded-lg bg-black/80 px-3 py-2 text-sm">{error}</p> : null}
          {phase === "ready" && !closeAvailable ? (
            <button type="button" className="dream-primary-btn px-4 py-2" onClick={() => {
              if (video.current && canClose(video.current)) void earnReward();
              else void play();
            }}>{failed ? retry : watch}</button>
          ) : null}
          {failed ? <button type="button" className="dream-btn dream-btn--neutral px-4 py-2" onClick={onCancel}>{back}</button> : null}
        </div>
      ) : null}
    </main>
  );
}

export function YourFitLinks() {
  return <>{[
    ["Google Play","https://play.google.com/store/apps/details?id=com.dbokov.gymapp"],
    ["App Store","https://apps.apple.com/app/id6840541200"],
    ["yourfit.space","https://yourfit.space/"],
  ].map(([name,url],i)=><a key={name} href={url} aria-label={name} target="_blank" rel="noopener noreferrer"
    style={{position:"absolute",left:"29.166667%",width:"41.666667%",top:(1240+i*170)/19.2+"%",height:"7.8125%",borderRadius:"8px"}} />)}</>;
}
