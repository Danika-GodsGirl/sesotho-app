// Storage for family accounts and progress, using a private Vercel Blob store.
// Each record is a small JSON file. That is plenty for a family-sized app.
import { get, put, del } from "@vercel/blob";

export class NoDbError extends Error {
  constructor() {
    super("No storage connected yet");
  }
}

export function hasDb() {
  return !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

function need() {
  if (!hasDb()) throw new NoDbError();
}

async function readText(path: string): Promise<string | null> {
  need();
  const r = await get(path, { access: "private", useCache: false }).catch((e) => {
    if (String(e?.message || e).toLowerCase().includes("not found")) return null;
    throw e;
  });
  if (!r || r.statusCode !== 200 || !r.stream) return null;
  return await new Response(r.stream).text();
}

export async function readJSON<T>(path: string, fallback: T): Promise<T> {
  const txt = await readText(path);
  if (txt == null) return fallback;
  try {
    return JSON.parse(txt) as T;
  } catch {
    return fallback;
  }
}

export async function writeJSON(path: string, data: unknown) {
  need();
  await put(path, JSON.stringify(data), {
    access: "private",
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

export async function readBinary(path: string): Promise<{ data: ArrayBuffer; type: string } | null> {
  need();
  const r = await get(path, { access: "private", useCache: false }).catch(() => null);
  if (!r || r.statusCode !== 200 || !r.stream) return null;
  const data = await new Response(r.stream).arrayBuffer();
  return { data, type: r.blob.contentType || "application/octet-stream" };
}

export async function writeBinary(path: string, data: ArrayBuffer, contentType: string) {
  need();
  await put(path, Buffer.from(data), { access: "private", allowOverwrite: true, addRandomSuffix: false, contentType, cacheControlMaxAge: 60 });
}

export async function remove(path: string) {
  need();
  await del(path).catch(() => {});
}

// ── typed records ───────────────────────────────────────────
export type UserRec = { id: number; username: string; name: string; pass: string; is_admin: boolean; created_at: string };
export type FlagRec = { id: number; item_id: string; note: string; user_id: number; name: string; resolved: boolean; created_at: string };
export type AudioIndex = Record<string, { v: number; by: number; mime: string }>;

export const getUsers = () => readJSON<UserRec[]>("data/users.json", []);
export const saveUsers = (u: UserRec[]) => writeJSON("data/users.json", u);
export const getSettings = () => readJSON<Record<string, string>>("data/settings.json", {});
export const saveSettings = (s: Record<string, string>) => writeJSON("data/settings.json", s);
export const getFlags = () => readJSON<FlagRec[]>("data/flags.json", []);
export const saveFlags = (f: FlagRec[]) => writeJSON("data/flags.json", f);
export const getAudioIndex = () => readJSON<AudioIndex>("data/audio-index.json", {});
export const saveAudioIndex = (a: AudioIndex) => writeJSON("data/audio-index.json", a);
export const getProgress = (uid: number) => readJSON<Record<string, unknown> | null>(`data/progress/${uid}.json`, null);
export const saveProgress = (uid: number, d: unknown) => writeJSON(`data/progress/${uid}.json`, d);
