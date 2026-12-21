const heading = "Download Dreamly";
const stores = [
  "Google Play: https://play.google.com/store/apps/details?id=art.dreamly.app",
  "App Store: https://apps.apple.com/app/id6839565591",
];

// Preserve complete links even when a long multilingual description reaches YouTube's byte limit.
export function youtubeDownloads(text, limit = 5000) {
  const body = text.split("\n").filter(line => line.trim() !== heading && !stores.includes(line.trim())).join("\n").trim();
  const missing = stores.filter(line => !body.includes(line.split(": ")[1]));
  let suffix = missing.length ? [heading, ...missing].join("\n") : "";
  if (Buffer.byteLength(body + "\n\n" + suffix) <= limit) return [body, suffix].filter(Boolean).join("\n\n");
  suffix = [heading, ...stores].join("\n");
  const clean = body.split("\n").filter(line => !stores.some(s => line.includes(s.split(": ")[1]))).join("\n");
  const prefix = Buffer.from(clean).subarray(0, limit - Buffer.byteLength(suffix) - 2).toString().replace(/�$/, "").trimEnd();
  return [prefix, suffix].filter(Boolean).join("\n\n");
}
