import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { getUsers, NoDbError } from "./db";

const COOKIE = "bua_session";
const MAX_AGE = 60 * 60 * 24 * 90; // 90 days

function secret() {
  const s = process.env.AUTH_SECRET || createHash("sha256").update("bua:" + (process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL_PROJECT_ID || "")).digest("hex");
  return new TextEncoder().encode(s);
}

export type Session = { uid: number; name: string; admin: boolean };

export async function createSession(res: NextResponse, s: Session) {
  const token = await new SignJWT({ ...s })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export function clearSession(res: NextResponse) {
  res.cookies.set(COOKIE, "", { path: "/", maxAge: 0 });
}

export async function getSession(): Promise<Session | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { uid: Number(payload.uid), name: String(payload.name), admin: !!payload.admin };
  } catch {
    return null;
  }
}

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export function handleError(e: unknown) {
  if (e instanceof NoDbError) return json({ error: "nodb" }, 503);
  console.error(e);
  return json({ error: "server" }, 500);
}

export async function requireUser() {
  const s = await getSession();
  if (!s) return null;
  // make sure the user still exists
  const users = await getUsers();
  const u = users.find((x) => x.id === s.uid);
  return u ? { uid: u.id, name: u.name, admin: u.is_admin } : null;
}
