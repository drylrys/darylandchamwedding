import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "rsvp_admin_session";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 8;

function getSecret() {
  return process.env.ADMIN_SESSION_SECRET || "";
}

export function isAdminAuthConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && getSecret());
}

export function verifyAdminPassword(candidate) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof candidate !== "string") return false;

  const expectedBuffer = Buffer.from(expected);
  const candidateBuffer = Buffer.from(candidate);
  return (
    expectedBuffer.length === candidateBuffer.length &&
    timingSafeEqual(expectedBuffer, candidateBuffer)
  );
}

export function createAdminSessionToken() {
  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE;
  const payload = String(expiresAt);
  const signature = createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export function isValidAdminSession(token) {
  const [expiresAt, signature, extra] = (token || "").split(".");
  if (!expiresAt || !signature || extra || !/^\d+$/.test(expiresAt)) {
    return false;
  }

  if (Number(expiresAt) <= Math.floor(Date.now() / 1000) || !getSecret()) {
    return false;
  }

  const expectedSignature = createHmac("sha256", getSecret())
    .update(expiresAt)
    .digest("base64url");
  const expectedBuffer = Buffer.from(expectedSignature);
  const candidateBuffer = Buffer.from(signature);

  return (
    expectedBuffer.length === candidateBuffer.length &&
    timingSafeEqual(expectedBuffer, candidateBuffer)
  );
}
