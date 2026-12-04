// Server-only helpers for the admin inbox. Never import this from client code; load it with
// `await import("@/lib/admin-auth.server")` inside server function handlers.
//
// Access is controlled by two secrets set in the hosting environment (never committed):
//   ADMIN_PASSWORD        required – the password for /admin
//   ADMIN_SESSION_SECRET  optional – extra signing key for the session cookie
import { deleteCookie, getCookie, getRequestIP, setCookie } from "@tanstack/react-start/server";

const COOKIE_NAME = "uzomuta_admin";
const SESSION_HOURS = 8;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(message: string) {
  const password = process.env["ADMIN_PASSWORD"] ?? "";
  const secret = `${process.env["ADMIN_SESSION_SECRET"] ?? ""}::${password}`;
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return toBase64Url(new Uint8Array(signature));
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1)
    diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return diff === 0;
}

export function isAdminConfigured() {
  return Boolean(process.env["ADMIN_PASSWORD"]);
}

// Best-effort brute-force protection. Memory is per server instance, which is fine for a
// single-owner inbox; the password itself is the real protection.
const failedAttempts = new Map<string, { count: number; firstAt: number }>();

function clientKey() {
  try {
    return getRequestIP({ xForwardedFor: true }) ?? "unknown";
  } catch {
    return "unknown";
  }
}

export function isLockedOut() {
  const entry = failedAttempts.get(clientKey());
  if (!entry) return false;
  if (Date.now() - entry.firstAt > LOCKOUT_MS) {
    failedAttempts.delete(clientKey());
    return false;
  }
  return entry.count >= MAX_FAILED_ATTEMPTS;
}

export async function verifyPassword(candidate: string) {
  const expected = process.env["ADMIN_PASSWORD"] ?? "";
  // Compare digests so length differences do not leak through timing.
  const [a, b] = await Promise.all([hmac(`pw:${candidate}`), hmac(`pw:${expected}`)]);
  const ok = expected.length > 0 && safeEqual(a, b);

  const key = clientKey();
  if (ok) {
    failedAttempts.delete(key);
  } else {
    const entry = failedAttempts.get(key);
    failedAttempts.set(
      key,
      entry && Date.now() - entry.firstAt <= LOCKOUT_MS
        ? { ...entry, count: entry.count + 1 }
        : { count: 1, firstAt: Date.now() },
    );
  }
  return ok;
}

export async function startAdminSession() {
  const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  const payload = String(expires);
  const signature = await hmac(`session:${payload}`);
  setCookie(COOKIE_NAME, `${payload}.${signature}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env["NODE_ENV"] === "production",
    path: "/",
    maxAge: SESSION_HOURS * 60 * 60,
  });
}

export function endAdminSession() {
  deleteCookie(COOKIE_NAME, { path: "/" });
}

export async function hasAdminSession() {
  if (!isAdminConfigured()) return false;
  const value = getCookie(COOKIE_NAME);
  if (!value) return false;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return false;
  const expires = Number(payload);
  if (!Number.isFinite(expires) || expires < Date.now()) return false;
  return safeEqual(signature, await hmac(`session:${payload}`));
}
