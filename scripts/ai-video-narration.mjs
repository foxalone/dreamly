import { setTimeout as delay } from "node:timers/promises";
import WebSocket from "ws";

const DEFAULT_MODEL = "gpt-realtime-2.1-mini";
const RETIRED_MODELS = new Set([
  "tts-1",
  "tts-1-hd",
  "gpt-4o-mini-tts",
  "gpt-4o-mini-tts-2025-03-20",
  "gpt-4o-mini-tts-2025-12-15",
]);
const LEGACY_VOICES = new Map([["nova", "marin"], ["onyx", "cedar"], ["fable", "ballad"]]);
const RETRYABLE_HTTP_STATUS = new Set([408, 409, 429, 500, 502, 503, 504]);
const CONNECT_TIMEOUT_MS = 20_000;
const NARRATION_TIMEOUT_MS = 180_000;
const MAX_PCM_BYTES = 6 * 1024 * 1024;
export const NARRATION_SAMPLE_RATE = 24_000;

function connectionError(message, retryable) {
  return Object.assign(new Error(message), { retryable });
}

async function requestNarration(url, apiKey, request) {
  const socket = new WebSocket(url, {
    headers: { Authorization: `Bearer ${apiKey}` },
    handshakeTimeout: CONNECT_TIMEOUT_MS,
    maxPayload: 1024 * 1024,
  });
  let deadline;
  let narrationRequested = false;
  try {
    return await new Promise((resolve, reject) => {
      const chunks = [];
      let bytes = 0;
      deadline = setTimeout(() => {
        reject(connectionError("OpenAI Realtime connection timed out", true));
      }, CONNECT_TIMEOUT_MS);
      socket.once("unexpected-response", (_request, response) => {
        response.destroy();
        reject(connectionError(
          `OpenAI Realtime connection returned HTTP ${response.statusCode}`,
          RETRYABLE_HTTP_STATUS.has(response.statusCode),
        ));
      });
      socket.on("error", () => {
        reject(connectionError("OpenAI Realtime WebSocket failed", !narrationRequested));
      });
      socket.once("close", () => {
        reject(connectionError("OpenAI Realtime closed before narration completed", !narrationRequested));
      });
      socket.on("message", (message) => {
        let event;
        try { event = JSON.parse(message.toString()); }
        catch { reject(new Error("OpenAI Realtime returned an invalid event")); return; }
        if (event?.type === "error") {
          const code = event.error?.code;
          const label = typeof code === "string" && /^[a-z_]{1,60}$/.test(code) ? ` (${code})` : "";
          reject(connectionError(
            `OpenAI Realtime could not generate narration${label}`,
            !narrationRequested && code === "rate_limit_exceeded",
          ));
          return;
        }
        if (event?.type === "session.created" && !narrationRequested) {
          narrationRequested = true;
          clearTimeout(deadline);
          deadline = setTimeout(() => reject(new Error("OpenAI Realtime narration timed out")), NARRATION_TIMEOUT_MS);
          socket.send(request, (error) => {
            if (error) reject(new Error("OpenAI Realtime could not send narration request"));
          });
          return;
        }
        if (!narrationRequested) return;
        if (event?.type === "response.output_audio.delta" && typeof event.delta === "string") {
          const chunk = Buffer.from(event.delta, "base64");
          bytes += chunk.length;
          if (bytes > MAX_PCM_BYTES) reject(new Error("OpenAI Realtime returned too much narration audio"));
          else if (chunk.length) chunks.push(chunk);
        }
        if (event?.type === "response.done") {
          if (event.response?.status !== "completed") reject(new Error("OpenAI Realtime narration did not complete"));
          else if (!bytes || bytes % 2 !== 0) reject(new Error("OpenAI Realtime returned empty or invalid PCM audio"));
          else resolve(Buffer.concat(chunks, bytes));
        }
      });
    });
  } finally {
    clearTimeout(deadline);
    socket.terminate();
  }
}

export async function synthesizeNarrationPcm({ apiKey, baseUrl, model, voice, script }) {
  const url = new URL(baseUrl);
  url.pathname = `${url.pathname.replace(/\/+$/, "")}/realtime`;
  if (url.protocol === "https:") url.protocol = "wss:";
  if (url.protocol === "http:") url.protocol = "ws:";
  url.searchParams.set("model", !model || RETIRED_MODELS.has(model) ? DEFAULT_MODEL : model);

  const request = JSON.stringify({
    type: "response.create",
    response: {
      conversation: "none",
      output_modalities: ["audio"],
      audio: {
        output: {
          format: { type: "audio/pcm", rate: NARRATION_SAMPLE_RATE },
          voice: LEGACY_VOICES.get(voice) ?? (voice || "marin"),
        },
      },
      instructions: "Read the user text verbatim in English as a narration script. Do not add, omit, or paraphrase words. Read naturally at a steady pace.",
      input: [{ type: "message", role: "user", content: [{ type: "input_text", text: script }] }],
    },
  });

  // Retry transport failures only before response.create can start a paid response.
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await requestNarration(url, apiKey, request);
    } catch (error) {
      if (!error.retryable || attempt === 7) throw error;
      await delay(Math.min(30_000, 1_000 * (2 ** attempt)));
    }
  }
}
