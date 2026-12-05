import { createHash, sign } from "node:crypto";
import { JWT } from "google-auth-library";

export type PurchasePlatform = "android" | "ios";
const BUNDLE = "art.dreamly.app";
const DEFAULT_PRODUCT = "dreamly_single_analysis";
const GOOGLE_PUBLISHER = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications";

function appleCredentials() {
  const issuer = process.env.DREAMLY_APP_STORE_IAP_ISSUER_ID?.trim();
  const keyId = process.env.DREAMLY_APP_STORE_IAP_KEY_ID?.trim();
  const key = process.env.DREAMLY_APP_STORE_IAP_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();
  return issuer && keyId && key ? { issuer, keyId, key } : null;
}

function googleCredentials() {
  try {
    const parsed = JSON.parse(process.env.DREAMLY_GOOGLE_PLAY_IAP_SERVICE_ACCOUNT_JSON ?? "");
    const email = parsed?.client_email;
    const key = parsed?.private_key;
    return typeof email === "string" && typeof key === "string" ? { email, key } : null;
  } catch {
    return null;
  }
}

export function nativeAnalysisProduct(platform: PurchasePlatform) {
  const credentials = platform === "ios" ? appleCredentials() : googleCredentials();
  const configured = platform === "ios" ? process.env.DREAMLY_APP_STORE_ANALYSIS_PRODUCT_ID : process.env.DREAMLY_GOOGLE_PLAY_ANALYSIS_PRODUCT_ID;
  const product = configured?.trim() || DEFAULT_PRODUCT;
  return credentials && /^[A-Za-z0-9_.-]{1,100}$/.test(product) ? product : null;
}

export function nativePurchaseReceiptId(platform: PurchasePlatform, proof: string) {
  return createHash("sha256").update(`${platform}:${proof}`).digest("hex");
}

export function isNativePurchaseProof(platform: PurchasePlatform, value: unknown): value is string {
  return typeof value === "string" && (platform === "ios" ? /^\d{1,30}$/.test(value) : /^[A-Za-z0-9._~+=/-]{8,1024}$/.test(value));
}

function encode(input: object) {
  return Buffer.from(JSON.stringify(input)).toString("base64url");
}

async function appleTransaction(transactionId: string) {
  const credentials = appleCredentials();
  if (!credentials) throw new Error("STORE_UNAVAILABLE");
  const now = Math.floor(Date.now() / 1000);
  const jwt = `${encode({ alg: "ES256", kid: credentials.keyId, typ: "JWT" })}.${encode({
    iss: credentials.issuer, iat: now, exp: now + 300, aud: "appstoreconnect-v1", bid: BUNDLE,
  })}`;
  const signature = sign("sha256", Buffer.from(jwt), { key: credentials.key, dsaEncoding: "ieee-p1363" }).toString("base64url");
  const sandbox = process.env.DREAMLY_APP_STORE_IAP_SANDBOX === "true";
  const origin = sandbox ? "https://api.storekit-sandbox.apple.com" : "https://api.storekit.apple.com";
  const response = await fetch(`${origin}/inApps/v1/transactions/${transactionId}`, {
    headers: { Authorization: `Bearer ${jwt}.${signature}` }, cache: "no-store", signal: AbortSignal.timeout(10_000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("STORE_UNAVAILABLE");
  const body = await response.json();
  // This JWS comes directly from Apple's authenticated HTTPS API, never from the device.
  const jws = typeof body.signedTransactionInfo === "string" ? body.signedTransactionInfo.split(".") : [];
  if (jws.length !== 3) return null;
  const transaction = JSON.parse(Buffer.from(jws[1], "base64url").toString("utf8"));
  const environment = sandbox ? "Sandbox" : "Production";
  return transaction.environment === environment ? transaction : null;
}

let playClient: JWT | null = null;
async function googlePurchase(proof: string) {
  const credentials = googleCredentials();
  if (!credentials) throw new Error("STORE_UNAVAILABLE");
  playClient ??= new JWT({ ...credentials, scopes: ["https://www.googleapis.com/auth/androidpublisher"] });
  const auth = await playClient.getAccessToken();
  if (!auth.token) throw new Error("STORE_UNAVAILABLE");
  const response = await fetch(`${GOOGLE_PUBLISHER}/${BUNDLE}/purchases/productsv2/tokens/${encodeURIComponent(proof)}`, {
    headers: { Authorization: `Bearer ${auth.token}` }, cache: "no-store", signal: AbortSignal.timeout(10_000),
  });
  if (response.status === 400 || response.status === 404) return null;
  if (!response.ok) throw new Error("STORE_UNAVAILABLE");
  return response.json();
}

export function matchesAppleAnalysisPurchase(value: unknown, transactionId: string, productId: string, sessionId: string) {
  if (!value || typeof value !== "object") return false;
  const purchase = value as Record<string, unknown>;
  return purchase.transactionId === transactionId && purchase.productId === productId && purchase.bundleId === BUNDLE &&
    purchase.type === "Consumable" && purchase.revocationDate == null && purchase.quantity === 1 &&
    typeof purchase.appAccountToken === "string" && purchase.appAccountToken.toLowerCase() === sessionId;
}

export function matchesGoogleAnalysisPurchase(value: unknown, productId: string, sessionId: string) {
  if (!value || typeof value !== "object") return false;
  const purchase = value as {
    purchaseStateContext?: { purchaseState?: string };
    productLineItem?: Array<{ productId?: string; productOfferDetails?: { quantity?: number } }>;
    obfuscatedExternalAccountId?: string;
  };
  const items = purchase.productLineItem;
  return purchase.purchaseStateContext?.purchaseState === "PURCHASED" && purchase.obfuscatedExternalAccountId === sessionId &&
    Array.isArray(items) && items.length === 1 && items[0]?.productId === productId &&
    (items[0].productOfferDetails?.quantity ?? 1) === 1;
}

export async function verifyNativeAnalysisPurchase(platform: PurchasePlatform, proof: string, productId: string, sessionId: string) {
  return platform === "ios"
    ? matchesAppleAnalysisPurchase(await appleTransaction(proof), proof, productId, sessionId)
    : matchesGoogleAnalysisPurchase(await googlePurchase(proof), productId, sessionId);
}
