import { brandRender } from "./dreamly-stardust.mjs";
import { execFileSync as run } from "node:child_process";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import test from "node:test";

for (const size of ["360x640", "640x360"]) {
  test("Stardust timing, audio and retry " + size, async t => {
    const dir = mkdtempSync(join(tmpdir(), "dreamly-test-"));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const file = join(dir, "test.mp4");
    const ffmpeg = (...args) => run("ffmpeg", ["-v", "error", ...args]);
    ffmpeg("-f", "lavfi", "-i", "color=c=gray:s=" + size + ":r=25:d=15",
      "-f", "lavfi", "-i", "sine=d=15", "-c:v", "libx264", "-c:a", "aac", file);
    const audio = () => ffmpeg("-i", file, "-map", "0:a", "-c", "copy", "-f", "hash", "-").toString();
    const hash = audio();
    await brandRender(file);
    assert.equal(audio(), hash);
    const before = statSync(file);
    await brandRender(file);
    assert.equal(statSync(file).ino, before.ino);
    const banner = [0, 2, 7, 11, 14.8].map(time => {
      const pixels = ffmpeg("-ss", String(time), "-i", file, "-frames:v", "1",
        "-pix_fmt", "gray", "-f", "rawvideo", "-");
      return pixels.filter(x => x < 85).length > 300;
    });
    assert.deepEqual(banner, [false, true, false, true, false]);
  });
}
