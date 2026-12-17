import { clearSession, json } from "@/lib/auth";

export async function POST() {
  const res = json({ ok: true });
  clearSession(res);
  return res;
}
