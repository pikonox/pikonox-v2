import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { countAdmins, findAdmin, storeKind } from "./store";

// Admin sign-in with an email and a password.
//
// Admin accounts live in the database (collection "admins") with the password
// stored only as a salted scrypt hash. Create or reset one with
// `npm run seed:admin` (see scripts/seed-admin.mjs).
//
// Until the first account exists, the ADMIN_PASSWORD from .env.local still
// signs you in, so a fresh database never locks you out. Once an account
// exists that password stops working.
//
// The session is a signed, http-only cookie; SESSION_SECRET signs it.
const COOKIE = "pikonox_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) {
    throw new Error("SESSION_SECRET is missing or too short. See env.example.");
  }
  return s;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string) {
  const x = createHash("sha256").update(a).digest();
  const y = createHash("sha256").update(b).digest();
  return timingSafeEqual(x, y);
}

export const normaliseEmail = (email: string) => email.trim().toLowerCase();

// ---------- Passwords ----------

const KEY_LENGTH = 64;

/** Turns a password into the text stored in the database: "scrypt:<salt>:<hash>". */
export function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `scrypt:${salt.toString("hex")}:${scryptSync(password, salt, KEY_LENGTH).toString("hex")}`;
}

export function verifyPassword(password: string, stored: string) {
  const [scheme, saltHex, hashHex] = stored.split(":");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  if (expected.length !== KEY_LENGTH) return false;
  return timingSafeEqual(scryptSync(password, Buffer.from(saltHex, "hex"), KEY_LENGTH), expected);
}

// Checked when the email is unknown, so a wrong email takes as long as a wrong password.
const DUMMY_HASH = hashPassword(randomBytes(12).toString("hex"));

/** True when admin accounts are kept in the database, rather than the single password in .env.local. */
export async function usesAccounts() {
  return storeKind() === "mongodb" && (await countAdmins()) > 0;
}

/**
 * Checks a sign-in attempt. Returns the email to sign in as, or null.
 * `setup` is set when nothing is configured to sign in with.
 */
export async function checkLogin(email: string, password: string): Promise<{ email: string | null; setup?: boolean }> {
  const address = normaliseEmail(email);
  if (await usesAccounts()) {
    const account = await findAdmin(address);
    const ok = verifyPassword(password, account?.passwordHash ?? DUMMY_HASH);
    return { email: account && ok ? account.email : null };
  }
  // No accounts yet: the single password from .env.local.
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return { email: null, setup: true };
  return { email: safeEqual(password, expected) ? address || "admin" : null };
}

// ---------- Session ----------

const encode = (text: string) => Buffer.from(text, "utf8").toString("base64url");
const decode = (text: string) => Buffer.from(text, "base64url").toString("utf8");

export async function startSession(email: string) {
  const payload = `${Date.now() + MAX_AGE * 1000}.${encode(email)}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/** The email of the signed-in admin, or null when nobody is signed in. */
export async function currentAdmin(): Promise<string | null> {
  await connection(); // always checked per request, never prerendered
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return null;
  const [expires, who, signature] = value.split(".");
  if (!expires || !who || !signature) return null;
  if (!safeEqual(signature, sign(`${expires}.${who}`))) return null;
  if (!(Number(expires) > Date.now())) return null;
  return decode(who);
}

export async function isAdmin() {
  return (await currentAdmin()) !== null;
}

/** Call at the top of every admin page and every admin server action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
