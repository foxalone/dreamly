#!/usr/bin/env node

import { youtubeDownloads } from "../lib/youtubeDownloads.mjs";
import { brandRender } from "./dreamly-stardust.mjs";
import { randomUUID } from "node:crypto";
import { createWriteStream, existsSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { hostname, homedir } from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";
import {
  buildPickPrompt,
  chaptersFromSrt,
  buildPool,
  downloadCandidate,
  expandSearchTerms,
  fileDigest,
  gatherCandidates,
  heuristicPick,
  loadHistory,
  normalizeProviders,
  POOL_PICK_SCHEMA,
  resolvePicks,
  saveHistory,
  sectionedPick,
  sectionSearchPlan,
  words,
} from "./stockPool.mjs";
import { buildYoutubeKit } from "./youtubeKit.mjs";

// Model for all OpenAI text calls in this worker - change it here (keep in sync with lib/aiModels.ts).
const OPENAI_MODEL = "gpt-5.6-terra";
// Keep in sync with OPENAI_REASONING_EFFORT in lib/aiModels.ts (gpt-5.6 rejects "minimal").
const OPENAI_REASONING_EFFORT = "none";

const MAX_DURATION_SECONDS = 45;
const POLL_INTERVAL_MS = 4_000;
const JOBS_COLLECTION = "adminVideoJobs";
const WORKER_DOCUMENT = "adminSystem/videoWorker";
// edge-tts (en-US-AriaNeural) is broken globally since 2026-10-10: Microsoft changed
// the endpoint/token (rany2/edge-tts#490) and every request times out, which failed the
// nightly cycles of 2026-10-11/12. OpenAI TTS (via MoneyPrinterTurbo's openai: provider,
// billed to the config.toml OpenAI key) until edge-tts ships a fix - then restore Aria.
const ENGLISH_VOICE = env("ENGLISH_TTS_VOICE") || "openai:nova";
const SCRIPT_GENERATION_ATTEMPTS = 3;
const POOL_CLIP_COUNT = 10;
// Stock Pool · YouTube 16:9 (mode "pool_wide"): a regular horizontal YouTube
// video that explores one topic section by section, up to 5 minutes.
const WIDE_MAX_DURATION_SECONDS = 300;
const WIDE_CLIP_SECONDS = 8;
const WIDE_WORDS_PER_SECOND = 2.5; // edge-tts AriaNeural at normal rate
const TELEGRAM_BOT_VIDEO_LIMIT_BYTES = 49 * 1024 * 1024;
const POOL_SHORTLIST_SIZE = 30;
const YOUTUBE_SITE_URL = "https://dreamly.art/";
const YOUTUBE_SITE_LINK_LINE = `Get your dream meaning → ${YOUTUBE_SITE_URL}`;

function withYoutubeSiteLink(description) {
  const body = String(description ?? "")
    .trim()
    .replace(/^Get your dream meaning[^\n]*\n+/i, "")
    .replace(/^https?:\/\/(?:www\.)?dreamly\.art\/?\S*\s*/i, "")
    .replace(/\n*Get your dream meaning(?: free)? → https:\/\/dreamly\.art\/?\S*/gi, "")
    .trim();
  const combined = body ? `${YOUTUBE_SITE_LINK_LINE}\n\n${body}` : YOUTUBE_SITE_LINK_LINE;
  return youtubeDownloads(combined);
}

const VIDEO_PACKAGE_SCHEMA = {
  name: "oneiro_video_package",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      script: { type: "string" },
      searchTerms: { type: "array", items: { type: "string" } },
      youtube: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          description: { type: "string" },
          tags: { type: "array", items: { type: "string" } },
          hashtags: { type: "array", items: { type: "string" } },
          thumbnailText: { type: "string" },
          pinnedComment: { type: "string" },
          category: { type: "string" },
        },
        required: ["title", "description", "tags", "hashtags", "thumbnailText", "pinnedComment", "category"],
      },
    },
    required: ["script", "searchTerms", "youtube"],
  },
};

function env(name) {
  const value = process.env[name]?.trim() ?? "";
  return value.replace(/^"([\s\S]*)"$/, "$1").replace(/^'([\s\S]*)'$/, "$1");
}

function requiredEnv(name) {
  const value = env(name);
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function jsonFromEnvFile(name) {
  const filePath = path.join(process.cwd(), ".env.local");
  if (!existsSync(filePath)) return null;
  const source = readFileSync(filePath, "utf8");
  const match = source.match(new RegExp(`^${name}=(.*)$`, "m"));
  if (!match) return null;
  const start = match.index + match[0].indexOf("=") + 1;
  const candidate = source.slice(start).trimStart();
  if (!candidate.startsWith("{")) return null;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = 0; index < candidate.length; index += 1) {
    const character = candidate[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') inString = true;
    else if (character === "{") depth += 1;
    else if (character === "}") {
      depth -= 1;
      if (depth === 0) return JSON.parse(candidate.slice(0, index + 1));
    }
  }
  return null;
}

function serviceAccount() {
  const json = env("FIREBASE_SERVICE_ACCOUNT_JSON");
  if (json) {
    try { return JSON.parse(json); }
    catch {
      const parsed = jsonFromEnvFile("FIREBASE_SERVICE_ACCOUNT_JSON");
      if (parsed) return parsed;
    }
  }
  const configuredPath = env("FIREBASE_SERVICE_ACCOUNT_PATH");
  if (!configuredPath) throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_JSON or FIREBASE_SERVICE_ACCOUNT_PATH");
  const absolutePath = path.isAbsolute(configuredPath) ? configuredPath : path.join(process.cwd(), configuredPath);
  return JSON.parse(readFileSync(absolutePath, "utf8"));
}

function initializeFirebase() {
  const account = serviceAccount();
  const storageBucket = requiredEnv("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET");
  if (!getApps().length) initializeApp({ credential: cert(account), storageBucket });
  return { db: getFirestore(), bucket: getStorage().bucket(storageBucket) };
}

const { db, bucket } = initializeFirebase();
let stopping = false;

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function cleanError(error) {
  const message = error instanceof Error ? error.message : String(error);
  return message
    .replace(/sk-[A-Za-z0-9_-]+/g, "[redacted]")
    .replace(/bot\d+:[A-Za-z0-9_-]+/g, "bot[redacted]")
    .slice(0, 2_000);
}

async function heartbeat(state = "idle", currentJobId = "") {
  await db.doc(WORKER_DOCUMENT).set(
    { state, currentJobId, host: hostname(), lastSeenAt: FieldValue.serverTimestamp() },
    { merge: true },
  );
}

async function claimNextJob() {
  const snapshot = await db.collection(JOBS_COLLECTION).where("status", "==", "queued").limit(10).get();
  if (snapshot.empty) return null;
  const candidates = [...snapshot.docs].sort((left, right) => {
    const leftTime = left.get("createdAt")?.toMillis?.() ?? 0;
    const rightTime = right.get("createdAt")?.toMillis?.() ?? 0;
    return leftTime - rightTime;
  });
  for (const candidate of candidates) {
    let claimed = false;
    await db.runTransaction(async (transaction) => {
      const fresh = await transaction.get(candidate.ref);
      if (!fresh.exists || fresh.get("status") !== "queued") return;
      transaction.update(candidate.ref, {
        status: "processing",
        stage: "writing-script",
        language: "en-US",
        startedAt: FieldValue.serverTimestamp(),
        error: "",
      });
      claimed = true;
    });
    if (claimed) return { id: candidate.id, ...candidate.data(), language: "en-US" };
  }
  return null;
}

function parseJsonContent(content) {
  const text = String(content ?? "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const parsed = JSON.parse(text);
  const script = typeof parsed.script === "string" ? parsed.script.trim() : "";
  const searchTerms = Array.isArray(parsed.searchTerms)
    ? parsed.searchTerms.map((term) => String(term).trim()).filter(Boolean).slice(0, 8)
    : [];
  const youtube = parsed.youtube && typeof parsed.youtube === "object" ? parsed.youtube : {};
  const youtubeMetadata = {
    title: String(youtube.title ?? "").trim().slice(0, 100),
    description: withYoutubeSiteLink(youtube.description),
    tags: Array.isArray(youtube.tags) ? youtube.tags.map((tag) => String(tag).trim()).filter(Boolean).slice(0, 20) : [],
    hashtags: Array.isArray(youtube.hashtags)
      ? youtube.hashtags.map((tag) => String(tag).trim().replace(/^#/, "")).filter(Boolean).slice(0, 5)
      : [],
    thumbnailText: String(youtube.thumbnailText ?? "").trim().slice(0, 50),
    pinnedComment: String(youtube.pinnedComment ?? "").trim().slice(0, 1_000),
    category: String(youtube.category ?? "Education").trim().slice(0, 80),
  };
  const missing = [];
  if (!script) missing.push("script");
  if (searchTerms.length < 3) missing.push("at least 3 search terms");
  if (!youtubeMetadata.title) missing.push("YouTube title");
  if (!youtubeMetadata.description) missing.push("YouTube description");
  if (youtubeMetadata.tags.length < 5) missing.push("at least 5 YouTube tags");
  if (missing.length) throw new Error(`Incomplete model response: missing ${missing.join(", ")}`);
  return { script, searchTerms, youtubeMetadata };
}

async function createScript(topic) {
  const apiKey = env("ONEIRO_OPENAI_API_KEY") || requiredEnv("OPENAI_API_KEY");
  const model = OPENAI_MODEL;
  const baseUrl = (env("VIDEO_OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/$/, "");
  const usage = { prompt: 0, completion: 0, total: 0, model };
  let validationError = "The model did not return a usable response";

  for (let attempt = 1; attempt <= SCRIPT_GENERATION_ATTEMPTS; attempt += 1) {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        reasoning_effort: OPENAI_REASONING_EFFORT,
        response_format: { type: "json_schema", json_schema: VIDEO_PACKAGE_SCHEMA },
        messages: [
          {
            role: "system",
            content:
              "Create a concise English vertical-video script and a complete English YouTube Shorts publishing package. " +
              "The narration must be natural, engaging, and accurate, with no markdown, scene labels, unsupported certainty, " +
              "or misleading clickbait. searchTerms must contain 5 to 8 short English stock-footage queries of 1 to 3 visual words, " +
              "such as \"sleeping dog\", \"puppy close up\", or \"person sleeping\". Never use abstract phrases like " +
              "\"dream meaning\", \"interpretation\", \"symbolism\", or \"analysis\". The title must be accurate " +
              "and at most 70 characters. The description must summarize the value, include natural search phrases, and end " +
              "with 3 hashtags. Do not include any website URLs in the description or pinned comment — the publishing system adds the site link. " +
              "Provide 10 to 15 comma-free tags, 3 to 5 hashtags without #, thumbnail text of 2 to 4 words, " +
              "a short pinned question, and the best YouTube category.",
          },
          {
            role: "user",
            content:
              `Topic: ${topic}\nLanguage: English only.\n` +
              "Write 75 to 90 spoken words designed to finish comfortably within 45 seconds. Open with the strongest useful detail.",
          },
        ],
      }),
      signal: AbortSignal.timeout(120_000),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(`OpenAI ${response.status}: ${payload?.error?.message ?? "generation failed"}`);

    const prompt = Number(payload?.usage?.prompt_tokens ?? 0);
    const completion = Number(payload?.usage?.completion_tokens ?? 0);
    usage.prompt += prompt;
    usage.completion += completion;
    usage.total += Number(payload?.usage?.total_tokens ?? prompt + completion);
    usage.model = String(payload?.model ?? model);

    const choice = payload?.choices?.[0];
    const refusal = choice?.message?.refusal;
    try {
      if (refusal) throw new Error(`The model refused the request: ${refusal}`);
      if (choice?.finish_reason && choice.finish_reason !== "stop") {
        throw new Error(`The model stopped with finish reason: ${choice.finish_reason}`);
      }
      return { ...parseJsonContent(choice?.message?.content), usage };
    } catch (error) {
      validationError = cleanError(error);
      if (attempt < SCRIPT_GENERATION_ATTEMPTS) {
        console.warn(`[oneiro-video-worker] incomplete script package; retrying (${attempt}/${SCRIPT_GENERATION_ATTEMPTS})`);
      }
    }
  }

  throw new Error(`${validationError} after ${SCRIPT_GENERATION_ATTEMPTS} attempts`);
}

const WIDE_VIDEO_PACKAGE_SCHEMA = {
  name: "oneiro_wide_video_package",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      sections: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            title: { type: "string" },
            narration: { type: "string" },
            searchTerms: { type: "array", items: { type: "string" } },
          },
          required: ["title", "narration", "searchTerms"],
        },
      },
      youtube: VIDEO_PACKAGE_SCHEMA.schema.properties.youtube,
    },
    required: ["sections", "youtube"],
  },
};

function wordCount(text) {
  return String(text ?? "").split(/\s+/).filter(Boolean).length;
}

function parseWideContent(content) {
  const text = String(content ?? "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const parsed = JSON.parse(text);
  const sections = (Array.isArray(parsed.sections) ? parsed.sections : [])
    .map((section) => ({
      title: String(section?.title ?? "").trim().slice(0, 80),
      narration: String(section?.narration ?? "").trim(),
      searchTerms: Array.isArray(section?.searchTerms)
        ? section.searchTerms.map((term) => String(term).trim()).filter(Boolean).slice(0, 4)
        : [],
    }))
    .filter((section) => section.narration);
  const script = sections.map((section) => section.narration).join("\n\n");
  const spokenWords = wordCount(script);
  // Reuse the Shorts validator for the YouTube block by handing it a stub script/terms.
  const { youtubeMetadata } = parseJsonContent(JSON.stringify({
    script: "stub",
    searchTerms: ["a", "b", "c"],
    youtube: parsed.youtube,
  }));
  const missing = [];
  if (sections.length < 5) missing.push("at least 5 sections");
  if (spokenWords < 450) missing.push(`450+ spoken words (got ${spokenWords})`);
  if (spokenWords > 760) missing.push(`at most 760 spoken words (got ${spokenWords})`);
  if (sections.some((section) => section.searchTerms.length < 2)) missing.push("2+ search terms per section");
  if (missing.length) throw new Error(`Incomplete long-form response: ${missing.join(", ")}`);
  return { script, sections, searchTerms: sections.flatMap((section) => section.searchTerms), youtubeMetadata };
}

async function createWideScript(topic) {
  const apiKey = env("ONEIRO_OPENAI_API_KEY") || requiredEnv("OPENAI_API_KEY");
  const model = OPENAI_MODEL;
  const baseUrl = (env("VIDEO_OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/$/, "");
  const usage = { prompt: 0, completion: 0, total: 0, model };
  let validationError = "The model did not return a usable response";

  for (let attempt = 1; attempt <= SCRIPT_GENERATION_ATTEMPTS; attempt += 1) {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        reasoning_effort: OPENAI_REASONING_EFFORT,
        response_format: { type: "json_schema", json_schema: WIDE_VIDEO_PACKAGE_SCHEMA },
        messages: [
          {
            role: "system",
            content:
              "You write English narration for a horizontal 16:9 YouTube video (a regular video, not a Short) for Dreamly, " +
              "a dream-interpretation site, plus its complete YouTube publishing package. The video must truly open up the topic " +
              "from many angles instead of repeating one idea. Structure it as 6 or 7 sections: a hook section that opens with the " +
              "strongest, most specific detail and says what the viewer will learn; then separate sections for different aspects, " +
              "for example the most common interpretations, the psychological view, emotions and life situations it often reflects, " +
              "common variations of the dream and how their meaning shifts, cultural and historical perspectives, and what the dreamer " +
              "can reflect on or do next; and a short closing section with a question for the viewer. Each section title is a short " +
              "chapter name (2 to 5 words). Narration must be natural spoken English, accurate, without markdown, lists, scene labels, " +
              "unsupported certainty or medical claims, and must flow from section to section. Each section has 2 to 4 searchTerms: " +
              "short English stock-footage queries of 1 to 3 concrete visual words that show that section's subject (\"stormy sea\", " +
              "\"woman journaling\", \"ancient temple\"); never abstract phrases like \"dream meaning\", \"interpretation\", " +
              "\"symbolism\" or \"analysis\". YouTube package: accurate title of at most 70 characters, a description that summarizes " +
              "what each part covers with natural search phrases and ends with 3 hashtags (never #Shorts), no website URLs anywhere " +
              "(the publishing system adds the site link), 10 to 15 comma-free tags, 3 to 5 hashtags without #, thumbnail text of 2 " +
              "to 4 words, a short pinned question, and the best YouTube category.",
          },
          {
            role: "user",
            content:
              `Topic: ${topic}\nLanguage: English only.\n` +
              "Total narration: 550 to 700 spoken words, so the video runs about 4 to 4.5 minutes and never exceeds 5 minutes.",
          },
        ],
      }),
      signal: AbortSignal.timeout(180_000),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(`OpenAI ${response.status}: ${payload?.error?.message ?? "generation failed"}`);
    const prompt = Number(payload?.usage?.prompt_tokens ?? 0);
    const completion = Number(payload?.usage?.completion_tokens ?? 0);
    usage.prompt += prompt;
    usage.completion += completion;
    usage.total += Number(payload?.usage?.total_tokens ?? prompt + completion);
    usage.model = String(payload?.model ?? model);
    const choice = payload?.choices?.[0];
    try {
      if (choice?.message?.refusal) throw new Error(`The model refused the request: ${choice.message.refusal}`);
      if (choice?.finish_reason && choice.finish_reason !== "stop") {
        throw new Error(`The model stopped with finish reason: ${choice.finish_reason}`);
      }
      return { ...parseWideContent(choice?.message?.content), usage };
    } catch (error) {
      validationError = cleanError(error);
      if (attempt < SCRIPT_GENERATION_ATTEMPTS) {
        console.warn(`[oneiro-video-worker] incomplete long-form package; retrying (${attempt}/${SCRIPT_GENERATION_ATTEMPTS}): ${validationError}`);
      }
    }
  }
  throw new Error(`${validationError} after ${SCRIPT_GENERATION_ATTEMPTS} attempts`);
}

/** "0:00 Title" lines from the rendered subtitles, so YouTube shows real chapters. */
function chaptersFromSubtitles(srtPath, sections) {
  if (!existsSync(srtPath)) return "";
  return chaptersFromSrt(readFileSync(srtPath, "utf8"), sections, WIDE_MAX_DURATION_SECONDS);
}

function runProcess(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: options.cwd,
      env: options.env ?? process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderrTail = "";
    const log = options.logPath ? createWriteStream(options.logPath, { flags: "a" }) : null;
    child.stdout.on("data", (chunk) => {
      const text = chunk.toString();
      stdout = (stdout + text).slice(-100_000);
      log?.write(text);
    });
    child.stderr.on("data", (chunk) => {
      const text = chunk.toString();
      stderrTail = (stderrTail + text).slice(-8_000);
      log?.write(text);
    });
    child.on("error", (error) => { log?.end(); reject(error); });
    child.on("close", (code) => {
      log?.end();
      if (code === 0) resolve({ stdout, stderrTail });
      else reject(new Error(`${path.basename(command)} exited with ${code}: ${stderrTail.slice(-2_000)}`));
    });
  });
}

function resolveFfmpeg(root) {
  const configured = env("VIDEO_FFMPEG_BIN");
  if (configured && existsSync(configured)) return configured;
  const binaries = path.join(root, ".venv", "lib", "python3.11", "site-packages", "imageio_ffmpeg", "binaries");
  if (existsSync(binaries)) {
    const binary = readdirSync(binaries).find((name) => name.startsWith("ffmpeg-") && !name.endsWith(".md"));
    if (binary) return path.join(binaries, binary);
  }
  throw new Error("MoneyPrinterTurbo ffmpeg binary was not found");
}

function parseCliResult(stdout) {
  const lines = stdout.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  for (let index = lines.length - 1; index >= 0; index -= 1) {
    try {
      const payload = JSON.parse(lines[index]);
      const video = payload?.result?.videos?.[0];
      if (typeof video === "string" && video) return { taskId: payload.task_id, video };
    } catch {}
  }
  throw new Error("MoneyPrinterTurbo completed without returning a video path");
}

function parseMixedMaterialsResult(stdout) {
  const lines = stdout.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  for (let index = lines.length - 1; index >= 0; index -= 1) {
    try {
      const payload = JSON.parse(lines[index]);
      const materials = payload?.result?.materials;
      const sources = payload?.result?.sources;
      if (Array.isArray(materials) && materials.length >= 2 && Array.isArray(sources)) {
        return { materials, sources };
      }
    } catch {}
  }
  throw new Error("Free Mix completed without returning stock materials");
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CLI_MATERIAL_PREFIX = "cli-material-";

// Local disk hygiene. Once the final MP4 is in Firebase Storage nothing reads the
// MoneyPrinterTurbo scratch again (the app, every social publisher and the
// Telegram retry all use videoUrl), so the task folders, the Free Mix material
// folder and the `cli-material-*` copies that cli.py drops into
// storage/local_videos are pure leftovers. Everything removed here is regenerable.
function listCliMaterials(root) {
  const directory = path.join(root, "storage", "local_videos");
  if (!existsSync(directory)) return new Set();
  return new Set(readdirSync(directory).filter((name) => name.startsWith(CLI_MATERIAL_PREFIX)));
}

function removeQuietly(target, label) {
  try {
    rmSync(target, { recursive: true, force: true });
    return true;
  } catch (error) {
    console.warn(`[oneiro-video-worker] could not remove ${label}: ${cleanError(error)}`);
    return false;
  }
}

function cleanupLocalScratch({ root, taskIds = [], materialsBefore = new Set() }) {
  const removed = [];
  const tasksDirectory = path.join(root, "storage", "tasks");
  for (const taskId of taskIds) {
    // Only folders this worker created (random UUIDs) are ever touched.
    if (!UUID_PATTERN.test(String(taskId ?? ""))) continue;
    const directory = path.join(tasksDirectory, taskId);
    if (existsSync(directory) && removeQuietly(directory, `task folder ${taskId}`)) removed.push(directory);
  }
  const localVideos = path.join(root, "storage", "local_videos");
  for (const name of listCliMaterials(root)) {
    if (materialsBefore.has(name)) continue;
    const file = path.join(localVideos, name);
    if (removeQuietly(file, `material copy ${name}`)) removed.push(file);
  }
  if (removed.length) console.log(`[oneiro-video-worker] cleaned ${removed.length} local scratch item(s)`);
  return removed;
}

function moneyPrinterRuntime() {
  const root = env("MONEYPRINTERTURBO_ROOT") || path.join(homedir(), "MoneyPrinterTurbo");
  const uv = env("UV_BIN") || path.join(homedir(), ".local", "bin", "uv");
  if (!existsSync(path.join(root, "cli.py"))) throw new Error(`MoneyPrinterTurbo is not installed at ${root}`);
  if (!existsSync(uv)) throw new Error(`uv is not installed at ${uv}`);
  return { root, uv };
}

async function renderVideo(job, script, searchTerms) {
  const { root, uv } = moneyPrinterRuntime();
  const taskId = randomUUID();
  const logPath = path.join(root, ".agent-logs", "moneyprinterturbo-video", `oneiro-${job.id}.log`);
  const args = [
    "run", "python", "cli.py",
    "--video-script", script,
    "--video-terms", searchTerms.join(","),
    "--video-language", "en-US",
    "--voice-name", ENGLISH_VOICE,
    "--video-aspect", "9:16",
    "--video-count", "1",
    "--video-clip-duration", "5",
    "--bgm-type", "random",
    "--subtitle-enabled",
    "--task-id", taskId,
  ];
  const result = await runProcess(uv, args, {
    cwd: root,
    logPath,
    env: { ...process.env, PATH: `${path.dirname(uv)}:${process.env.PATH ?? ""}` },
  });
  return { ...parseCliResult(result.stdout), root, logPath, localTaskIds: [taskId] };
}

async function renderMixedVideo(job, script, searchTerms) {
  const { root, uv } = moneyPrinterRuntime();
  const logPath = path.join(root, ".agent-logs", "moneyprinterturbo-video", `oneiro-${job.id}.log`);
  const materialsTaskId = randomUUID();
  const helperPath = path.join(process.cwd(), "scripts", "mixed-stock-materials.py");
  if (!existsSync(helperPath)) throw new Error(`Free Mix helper was not found at ${helperPath}`);

  const downloaded = await runProcess(uv, [
    "run", "python", helperPath,
    "--task-id", materialsTaskId,
    "--terms-json", JSON.stringify(searchTerms),
    "--topic", job.topic || "",
    "--target-seconds", "50",
    "--clip-duration", "5",
  ], {
    cwd: root,
    logPath,
    env: { ...process.env, PATH: `${path.dirname(uv)}:${process.env.PATH ?? ""}` },
  });
  const mixed = parseMixedMaterialsResult(downloaded.stdout);

  const taskId = randomUUID();
  const rendered = await runProcess(uv, [
    "run", "python", "cli.py",
    "--video-script", script,
    "--video-language", "en-US",
    "--voice-name", ENGLISH_VOICE,
    "--video-source", "local",
    "--video-materials", mixed.materials.join(","),
    "--video-aspect", "9:16",
    "--video-count", "1",
    "--video-clip-duration", "5",
    "--video-concat-mode", "sequential",
    "--bgm-type", "random",
    "--subtitle-enabled",
    "--task-id", taskId,
  ], {
    cwd: root,
    logPath,
    env: { ...process.env, PATH: `${path.dirname(uv)}:${process.env.PATH ?? ""}` },
  });
  return {
    ...parseCliResult(rendered.stdout),
    root,
    logPath,
    materialSources: mixed.sources,
    localTaskIds: [materialsTaskId, taskId],
    materialsTaskId,
  };
}

function moneyPrinterConfigKey(root, name) {
  const configPath = path.join(root, "config.toml");
  if (!existsSync(configPath)) return "";
  const match = readFileSync(configPath, "utf8").match(new RegExp(`^${name}\\s*=\\s*\\[\\s*["']([^"']+)["']`, "m"));
  return match?.[1]?.trim() ?? "";
}

function stockKeys(root) {
  return {
    pexels: env("PEXELS_API_KEY") || env("VIDEO_PEXELS_API_KEY") || moneyPrinterConfigKey(root, "pexels_api_keys"),
    pixabay: env("PIXABAY_API_KEY") || moneyPrinterConfigKey(root, "pixabay_api_keys"),
    coverr: env("COVERR_API_KEY"),
  };
}

// Stock Pool: the model sees the whole cross-library shortlist and edits the
// sequence; if the call fails the heuristic ranking alone is used.
async function pickPoolClips(script, shortlist, count, orientation, sections = null, fallback = null) {
  const apiKey = env("ONEIRO_OPENAI_API_KEY") || env("OPENAI_API_KEY");
  const model = OPENAI_MODEL;
  const baseUrl = (env("VIDEO_OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/$/, "");
  const usage = { prompt: 0, completion: 0, total: 0 };
  if (!apiKey) return { ...resolvePicks([], shortlist, count, fallback), usage, pickError: "no OpenAI key" };
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        reasoning_effort: OPENAI_REASONING_EFFORT,
        response_format: { type: "json_schema", json_schema: POOL_PICK_SCHEMA },
        messages: buildPickPrompt(script, shortlist, count, orientation, sections),
      }),
      signal: AbortSignal.timeout(90_000),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(`OpenAI ${response.status}: ${payload?.error?.message ?? "pick failed"}`);
    usage.prompt = Number(payload?.usage?.prompt_tokens ?? 0);
    usage.completion = Number(payload?.usage?.completion_tokens ?? 0);
    usage.total = Number(payload?.usage?.total_tokens ?? usage.prompt + usage.completion);
    const parsed = JSON.parse(String(payload?.choices?.[0]?.message?.content ?? "{}"));
    return { ...resolvePicks(parsed.picks, shortlist, count, fallback), usage, pickError: "" };
  } catch (error) {
    console.warn(`[oneiro-video-worker] stock pool AI pick failed, using ranking: ${cleanError(error)}`);
    return { ...resolvePicks([], shortlist, count, fallback), usage, pickError: cleanError(error) };
  }
}

async function renderPoolVideo(job, script, searchTerms, onStage) {
  const { root, uv } = moneyPrinterRuntime();
  const logPath = path.join(root, ".agent-logs", "moneyprinterturbo-video", `oneiro-${job.id}.log`);
  const wide = job.mode === "pool_wide";
  const orientation = wide ? "landscape" : "portrait";
  const providers = normalizeProviders(job.stockProviders);
  const keys = stockKeys(root);
  const missing = providers.filter((provider) => !keys[provider]);
  const active = providers.filter((provider) => keys[provider]);
  if (!active.length) throw new Error(`No API key for ${missing.join(", ")}`);
  const plan = wide && job.sections?.length ? sectionSearchPlan(job.sections) : null;
  const terms = plan ? plan.terms : expandSearchTerms(searchTerms, job.topic);
  const clipSeconds = wide ? WIDE_CLIP_SECONDS : 5;
  const log = (line) => console.log(`[oneiro-video-worker] ${line}`);

  await onStage("searching-stock-pool", { stockProviders: providers, poolSearchTerms: terms });
  const { candidates, stats } = await gatherCandidates({
    providers: active, terms, keys, root, log, orientation, coverrSearchBudget: wide ? 8 : 5,
  });
  for (const provider of missing) stats[provider] = { searches: 0, cached: 0, found: 0, error: "no API key" };
  const history = loadHistory(root);
  const scriptWords = new Set([...words(script), ...words(job.topic)]);
  const pool = buildPool(candidates, { scriptWords, clipDuration: clipSeconds, history });
  if (pool.length < 3) throw new Error(`Stock pool found only ${pool.length} usable ${orientation} clips`);
  // Long video: enough distinct clips to cover the narration once (MoneyPrinterTurbo loops if short).
  const neededClips = wide
    ? Math.min(40, Math.max(12, Math.ceil(wordCount(script) / WIDE_WORDS_PER_SECOND / clipSeconds) + 2))
    : POOL_CLIP_COUNT;
  const shortlist = plan
    ? sectionedPick(pool, plan.sections, Math.min(pool.length, Math.max(60, neededClips * 2)))
    : heuristicPick(pool, POOL_SHORTLIST_SIZE);

  await onStage("picking-best-clips", { poolStats: stats, poolSize: pool.length });
  const count = Math.min(neededClips, shortlist.length);
  const fallback = plan ? sectionedPick(shortlist, plan.sections, count) : null;
  const { chosen, aiCount, usage, pickError } = await pickPoolClips(script, shortlist, count, orientation, plan?.sections ?? null, fallback);

  await onStage("downloading-best-clips", {});
  const materialsTaskId = randomUUID();
  const directory = path.join(root, "storage", "tasks", materialsTaskId);
  const materials = [];
  const sources = [];
  const digests = new Set();
  // Walk the chosen order first, then the rest of the shortlist as backups for failed downloads.
  const queue = [...chosen, ...shortlist.filter((item) => !chosen.some((pick) => pick.key === item.key))];
  for (const candidate of queue) {
    if (materials.length >= count) break;
    try {
      const file = await downloadCandidate(candidate, directory, { keys });
      const digest = fileDigest(file);
      if (digests.has(digest)) { rmSync(file, { force: true }); continue; }
      digests.add(digest);
      materials.push(file);
      const now = Date.now() / 1000;
      history[candidate.key] = now;
      history[digest] = now;
      sources.push({
        provider: candidate.provider,
        assetId: candidate.assetId,
        sourcePage: candidate.sourcePage,
        searchTerm: candidate.term,
        score: candidate.score,
        reason: candidate.reason || "",
        localFile: path.basename(file),
      });
    } catch (error) {
      log(`stock pool download failed ${candidate.key}: ${cleanError(error)}`);
    }
  }
  if (materials.length < 2) {
    rmSync(directory, { recursive: true, force: true });
    throw new Error(`Stock pool downloaded only ${materials.length} clips`);
  }
  saveHistory(root, history);

  await onStage("rendering-stock-pool", {
    materialSources: sources,
    poolPick: { aiPicked: aiCount, total: materials.length, error: pickError },
  });
  const taskId = randomUUID();
  const rendered = await runProcess(uv, [
    "run", "python", "cli.py",
    "--video-script", script,
    "--video-language", "en-US",
    "--voice-name", ENGLISH_VOICE,
    "--video-source", "local",
    "--video-materials", materials.join(","),
    "--video-aspect", wide ? "16:9" : "9:16",
    "--video-count", "1",
    "--video-clip-duration", String(clipSeconds),
    "--video-concat-mode", "sequential",
    "--bgm-type", "random",
    "--subtitle-enabled",
    "--task-id", taskId,
  ], {
    cwd: root,
    logPath,
    env: { ...process.env, PATH: `${path.dirname(uv)}:${process.env.PATH ?? ""}` },
  }).catch((error) => {
    rmSync(directory, { recursive: true, force: true });
    throw error;
  });
  return {
    ...parseCliResult(rendered.stdout),
    root,
    logPath,
    materialSources: sources,
    pickUsage: usage,
    subtitlePath: path.join(root, "storage", "tasks", taskId, "subtitle.srt"),
    thumbnailSource: materials[0],
    localTaskIds: [materialsTaskId, taskId],
    materialsTaskId,
  };
}

async function enforceDuration(jobId, rendered, maxSeconds = MAX_DURATION_SECONDS) {
  const ffmpeg = resolveFfmpeg(rendered.root);
  const output = path.join(path.dirname(rendered.video), `oneiro-${jobId}-max-${maxSeconds}s.mp4`);
  await runProcess(ffmpeg, [
    "-y", "-i", rendered.video, "-t", String(maxSeconds),
    "-c:v", "libx264", "-preset", "medium", "-crf", "25",
    "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", output,
  ], { cwd: rendered.root, logPath: rendered.logPath });
  return output;
}

// YouTube 16:9 thumbnail: a frame of the opening clip (no burned-in subtitles)
// + the thumbnail text, rendered by scripts/youtube-thumbnail.py in MoneyPrinterTurbo's venv.
async function makeThumbnail(root, uv, clipPath, text, logPath) {
  const directory = path.dirname(clipPath);
  const frame = path.join(directory, "thumbnail-frame.jpg");
  const output = path.join(directory, "youtube-thumbnail.jpg");
  await runProcess(resolveFfmpeg(root), ["-y", "-ss", "2", "-i", clipPath, "-frames:v", "1", "-q:v", "2", frame], { cwd: root, logPath });
  const fonts = path.join(root, "resource", "fonts");
  const font = ["BeVietnamPro-Bold.ttf", "MicrosoftYaHeiBold.ttc"].map((name) => path.join(fonts, name)).find(existsSync);
  if (!font) throw new Error(`No thumbnail font in ${fonts}`);
  await runProcess(uv, [
    "run", "python", path.join(process.cwd(), "scripts", "youtube-thumbnail.py"),
    "--frame", frame, "--text", text, "--out", output, "--font", font,
  ], { cwd: root, logPath, env: { ...process.env, PATH: `${path.dirname(uv)}:${process.env.PATH ?? ""}` } });
  return output;
}

async function uploadThumbnail(jobId, filePath) {
  const destination = `admin-videos/${jobId}-thumbnail.jpg`;
  const downloadToken = randomUUID();
  await bucket.upload(filePath, {
    destination,
    resumable: false,
    metadata: {
      contentType: "image/jpeg",
      cacheControl: "private, max-age=3600",
      contentDisposition: `attachment; filename="youtube-thumbnail-${jobId}.jpg"`,
      metadata: { firebaseStorageDownloadTokens: downloadToken },
    },
  });
  return `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(destination)}?alt=media&token=${downloadToken}`;
}

async function sendTelegramText(text) {
  const token = env("TELEGRAM_BOT_TOKEN");
  const chatId = env("TELEGRAM_PERSONAL_CHAT_ID");
  if (!token || !chatId) throw new Error("Telegram credentials are not configured");
  // Telegram messages max out at 4096 characters: split on blank lines.
  const chunks = [];
  let current = "";
  for (const part of text.split("\n\n")) {
    if (current && current.length + part.length + 2 > 3_900) { chunks.push(current); current = ""; }
    current = current ? `${current}\n\n${part}` : part.slice(0, 3_900);
  }
  if (current) chunks.push(current);
  for (const chunk of chunks) {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: chunk, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(60_000),
    });
    const payload = await response.json();
    if (!response.ok || !payload?.ok) throw new Error(`Telegram ${response.status}: ${payload?.description ?? "send failed"}`);
  }
}

async function uploadVideo(jobId, filePath) {
  const destination = `admin-videos/${jobId}.mp4`;
  const downloadToken = randomUUID();
  await bucket.upload(filePath, {
    destination,
    resumable: false,
    metadata: {
      contentType: "video/mp4",
      cacheControl: "private, max-age=3600",
      metadata: { firebaseStorageDownloadTokens: downloadToken },
    },
  });
  return `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(destination)}?alt=media&token=${downloadToken}`;
}

// Bots can upload at most 50 MB; a 5-minute 1080p video is usually bigger.
async function sendTelegramLink(videoUrl, caption) {
  const token = env("TELEGRAM_BOT_TOKEN");
  const chatId = env("TELEGRAM_PERSONAL_CHAT_ID");
  if (!token || !chatId) throw new Error("Telegram credentials are not configured");
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: `${caption}\n(видео больше 50 МБ — ссылка)\n${videoUrl}`.slice(0, 4_000) }),
    signal: AbortSignal.timeout(60_000),
  });
  const payload = await response.json();
  if (!response.ok || !payload?.ok) throw new Error(`Telegram ${response.status}: ${payload?.description ?? "send failed"}`);
  return Number(payload?.result?.message_id ?? 0);
}

async function sendTelegram(filePath, caption) {
  const token = env("TELEGRAM_BOT_TOKEN");
  const chatId = env("TELEGRAM_PERSONAL_CHAT_ID");
  if (!token || !chatId) throw new Error("Telegram credentials are not configured");
  const form = new FormData();
  form.append("chat_id", chatId);
  form.append("caption", caption.slice(0, 1024));
  form.append("supports_streaming", "true");
  form.append("video", new Blob([readFileSync(filePath)], { type: "video/mp4" }), "oneiro-short.mp4");
  const response = await fetch(`https://api.telegram.org/bot${token}/sendVideo`, {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(180_000),
  });
  const payload = await response.json();
  if (!response.ok || !payload?.ok) throw new Error(`Telegram ${response.status}: ${payload?.description ?? "send failed"}`);
  return Number(payload?.result?.message_id ?? 0);
}

async function processJob(job) {
  const reference = db.collection(JOBS_COLLECTION).doc(job.id);
  let usage = null;
  const keepAlive = setInterval(() => {
    void heartbeat("processing", job.id);
  }, 20_000);
  let runtime = null;
  try { runtime = moneyPrinterRuntime(); } catch {}
  const materialsBefore = runtime ? listCliMaterials(runtime.root) : new Set();
  let rendered = null;
  try {
    await heartbeat("processing", job.id);
    const isPool = job.mode === "pool" || job.mode === "pool_wide";
    const maxSeconds = job.mode === "pool_wide" ? WIDE_MAX_DURATION_SECONDS : MAX_DURATION_SECONDS;
    const generated = job.mode === "pool_wide" ? await createWideScript(job.topic) : await createScript(job.topic);
    if (generated.sections) job.sections = generated.sections;
    usage = generated.usage;
    await reference.update({
      stage: job.mode === "mixed" ? "downloading-pexels-and-pixabay" : isPool ? "searching-stock-pool" : "rendering",
      tokenUsage: usage,
      script: generated.script,
      searchTerms: generated.searchTerms,
      youtubeMetadata: generated.youtubeMetadata,
      ...(generated.sections ? { outline: generated.sections.map((section) => section.title) } : {}),
    });
    rendered = job.mode === "mixed"
      ? await renderMixedVideo(job, generated.script, generated.searchTerms)
      : isPool
        ? await renderPoolVideo(job, generated.script, generated.searchTerms, (stage, fields) => reference.update({ stage, ...fields }))
        : await renderVideo(job, generated.script, generated.searchTerms);
    if (rendered.pickUsage?.total) {
      usage = {
        ...usage,
        prompt: usage.prompt + rendered.pickUsage.prompt,
        completion: usage.completion + rendered.pickUsage.completion,
        total: usage.total + rendered.pickUsage.total,
      };
    }
    if (job.mode === "mixed") {
      await reference.update({
        stage: "rendering-mixed-stock",
        stockProviders: ["pexels", "pixabay"],
        materialSources: rendered.materialSources,
      });
    }
    if (generated.sections) {
      const chapters = chaptersFromSubtitles(rendered.subtitlePath, generated.sections);
      if (chapters) {
        const youtubeMetadata = {
          ...generated.youtubeMetadata,
          description: `${generated.youtubeMetadata.description}\n\nChapters:\n${chapters}`.slice(0, 5_000),
        };
        await reference.update({ youtubeMetadata, chapters });
        generated.youtubeMetadata = youtubeMetadata;
      }
    }
    let thumbnailPath = "";
    let thumbnailError = "";
    if (job.mode === "pool_wide" && rendered.thumbnailSource) {
      await reference.update({ stage: "making-thumbnail" });
      try {
        thumbnailPath = await makeThumbnail(
          rendered.root,
          moneyPrinterRuntime().uv,
          rendered.thumbnailSource,
          generated.youtubeMetadata.thumbnailText || job.topic,
          rendered.logPath,
        );
      } catch (error) {
        thumbnailError = cleanError(error);
        console.warn(`[oneiro-video-worker] thumbnail failed: ${thumbnailError}`);
      }
    }
    await reference.update({ stage: `enforcing-${maxSeconds}-second-limit`, localTaskId: rendered.taskId });
    const finalPath = await enforceDuration(job.id, rendered, maxSeconds);
    await brandRender(finalPath);
    await reference.update({ stage: "uploading" });
    const videoUrl = await uploadVideo(job.id, finalPath);
    let thumbnailUrl = "";
    if (thumbnailPath) {
      try { thumbnailUrl = await uploadThumbnail(job.id, thumbnailPath); }
      catch (error) { thumbnailError = cleanError(error); }
    }
    const youtubeKit = job.mode === "pool_wide"
      ? buildYoutubeKit({ topic: job.topic, metadata: generated.youtubeMetadata, videoUrl, thumbnailUrl })
      : "";
    if (youtubeKit) await reference.update({ youtubeKit, thumbnailUrl, thumbnailError });
    let telegramMessageId = null;
    let telegramError = "";
    if (job.sendToTelegram !== false) {
      await reference.update({ stage: "sending-telegram" });
      try {
        telegramMessageId = statSync(finalPath).size > TELEGRAM_BOT_VIDEO_LIMIT_BYTES
          ? await sendTelegramLink(videoUrl, `${job.topic} — English`)
          : await sendTelegram(finalPath, `${job.topic} — English`);
        if (youtubeKit) await sendTelegramText(youtubeKit);
      }
      catch (error) { telegramError = cleanError(error); }
    }
    // The upload succeeded and Telegram has read the file, so the local render
    // (task folders + downloaded stock clips) is no longer needed by anything.
    await reference.update({ stage: "cleaning-local-files" });
    const removed = cleanupLocalScratch({ root: rendered.root, taskIds: rendered.localTaskIds, materialsBefore });
    await reference.update({
      status: "completed",
      stage: "completed",
      completedAt: FieldValue.serverTimestamp(),
      tokenUsage: usage,
      videoUrl,
      telegramMessageId,
      telegramError,
      localVideoPath: "",
      localCleanup: { removedCount: removed.length, cleanedAt: new Date().toISOString() },
      error: "",
    });
  } catch (error) {
    const message = cleanError(error);
    console.error(`[oneiro-video-worker] job ${job.id} failed: ${message}`);
    // A failed job still drops the downloaded stock material; the render folder
    // (if any) is kept so a failed upload can be inspected or re-uploaded by hand.
    if (runtime) {
      cleanupLocalScratch({
        root: runtime.root,
        taskIds: rendered?.materialsTaskId ? [rendered.materialsTaskId] : [],
        materialsBefore,
      });
    }
    await reference.update({
      status: "failed",
      stage: "failed",
      completedAt: FieldValue.serverTimestamp(),
      ...(usage ? { tokenUsage: usage } : {}),
      error: message,
    });
  } finally {
    clearInterval(keepAlive);
    await heartbeat("idle", "");
  }
}

async function main() {
  if (process.argv.includes("--check")) {
    if (!(env("ONEIRO_OPENAI_API_KEY") || env("OPENAI_API_KEY"))) throw new Error("Missing Oneiro OpenAI API key");
    requiredEnv("TELEGRAM_BOT_TOKEN");
    requiredEnv("TELEGRAM_PERSONAL_CHAT_ID");
    const root = env("MONEYPRINTERTURBO_ROOT") || path.join(homedir(), "MoneyPrinterTurbo");
    const uv = env("UV_BIN") || path.join(homedir(), ".local", "bin", "uv");
    if (!existsSync(path.join(root, "cli.py"))) throw new Error(`MoneyPrinterTurbo is not installed at ${root}`);
    if (!existsSync(uv)) throw new Error(`uv is not installed at ${uv}`);
    resolveFfmpeg(root);
    await heartbeat("idle", "");
    console.log(JSON.stringify({
      ok: true,
      firebaseProject: env("NEXT_PUBLIC_FIREBASE_PROJECT_ID"),
      storageBucket: bucket.name,
      moneyPrinterTurbo: root,
      model: OPENAI_MODEL,
      telegram: "configured",
      language: "English only",
      maxDurationSeconds: MAX_DURATION_SECONDS,
    }));
    return;
  }
  console.log(`[oneiro-video-worker] ready on ${hostname()}, English only · Shorts max ${MAX_DURATION_SECONDS}s · YouTube 16:9 max ${WIDE_MAX_DURATION_SECONDS / 60} min · Stock Pool: Pexels + Pixabay + Coverr${env("COVERR_API_KEY") ? "" : " (no COVERR_API_KEY!)"}`);
  await heartbeat();
  while (!stopping) {
    const job = await claimNextJob();
    if (job) {
      console.log(`[oneiro-video-worker] processing ${job.id}: ${job.topic}`);
      await processJob(job);
      continue;
    }
    await heartbeat();
    await delay(POLL_INTERVAL_MS);
  }
  await heartbeat("offline", "");
}

process.on("SIGINT", () => { stopping = true; });
process.on("SIGTERM", () => { stopping = true; });

main().catch((error) => {
  console.error(`[oneiro-video-worker] fatal: ${cleanError(error)}`);
  process.exitCode = 1;
});
