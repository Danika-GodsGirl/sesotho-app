import bcrypt from "bcryptjs";
import { getUsers } from "@/lib/db";
import { createSession, handleError, json } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");
    const u = (await getUsers()).find((x) => x.username === username);
    const ok = u ? await bcrypt.compare(password, u.pass) : false;
    if (!u || !ok) {
      await new Promise((r) => setTimeout(r, 400));
      return json({ error: "login" }, 401);
    }
    const s = { uid: u.id, name: u.name, admin: u.is_admin };
    const res = json({ ok: true, user: s });
    await createSession(res, s);
    return res;
  } catch (e) {
    return handleError(e);
  }
}
