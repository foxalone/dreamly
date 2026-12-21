import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { rename, unlink } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const overlay = fileURLToPath(new URL("./dreamly-stardust.mov", import.meta.url));
const marker = "Dreamly Stardust v1";
const animationSeconds = 6.7; // 201 frames at 30 fps, including the transparent tail.
const ffprobe = process.env.FFPROBE_BIN || process.env.FFPROBE_PATH || "ffprobe";
const ffmpeg = process.env.FFMPEG_BIN || process.env.VIDEO_FFMPEG_BIN || process.env.FFMPEG_PATH || "ffmpeg";

async function probe(path) {
  const { stdout } = await run(ffprobe, [
    "-v", "error", "-show_entries", "stream=codec_type,width,height,duration:format_tags=comment",
    "-of", "json", path,
  ]);
  const { streams, format } = JSON.parse(stdout);
  return {
    ...streams.find(s => s.codec_type === "video"),
    audio: streams.some(s => s.codec_type === "audio"),
    marked: format?.tags?.comment === marker,
  };
}

function buildOverlay(width, height, duration) {
  const landscape = width > height;
  const size = Math.round((landscape ? width * 0.42 : width) / 2) * 2;
  const y = Math.round(height * (landscape ? 0.02 : 1 / 24));
  const second = duration >= 2 * animationSeconds;
  const offset = (duration - animationSeconds).toFixed(3);
  const draw = "overlay=(W-w)/2:" + y + ":eof_action=pass";
  const filters = ["[1:v]format=rgba,scale=" + size + ":-2" + (second ? ",split[a][b]" : "[a]")];
  if (second) filters.push("[b]setpts=PTS+" + offset + "/TB[c]");
  filters.push("[0:v][a]" + draw + (second ? "[d]" : "[out]"));
  if (second) filters.push("[d][c]" + draw + "[out]");
  return filters.join(";");
}

// Only call on a local scratch render. Atomic replacement allows safe upload retries.
export async function brandRender(input) {
  const src = await probe(input);
  if (src.marked) return;
  const { width, height } = src;
  const duration = Number(src.duration);
  if (!(duration > 0 && width && height)) throw Error("Invalid Dreamly video");
  const staged = input + "." + randomUUID() + ".mp4";
  try {
    await run(ffmpeg, [
      "-v", "error", "-nostdin", "-i", input, "-i", overlay,
      "-filter_complex", buildOverlay(width, height, duration),
      "-map", "[out]", "-map", "0:a?", "-c:a", "copy",
      "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
      "-metadata", "comment=" + marker, "-movflags", "+faststart", staged,
    ], { timeout: 900000 });
    const result = await probe(staged);
    if (!result.marked || width !== result.width || height !== result.height ||
        src.audio !== result.audio || !(Math.abs(result.duration - duration) < 0.1)) {
      throw Error("Stardust validation failed");
    }
    await rename(staged, input);
  } finally {
    await unlink(staged).catch(() => {});
  }
}
