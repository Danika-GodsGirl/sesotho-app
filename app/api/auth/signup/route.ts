import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { getSettings, getUsers, saveSettings, saveUsers } from "@/lib/db";
import { createSession, handleError, json } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = String(body.name || "").trim().slice(0, 40);
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");
    const code = String(body.code || "").trim().toUpperCase();

    if (!name) return json({ error: "name" }, 400);
    if (!/^[a-z0-9._-]{3,30}$/.test(username)) return json({ error: "username" }, 400);
    if (password.length < 6) return json({ error: "password" }, 400);

    const users = await getUsers();
    const isFirst = users.length === 0;
    const settings = await getSettings();

    if (!isFirst && settings.family_code !== code) return json({ error: "code" }, 403);
    if (users.some((u) => u.username === username)) return json({ error: "taken" }, 409);

    const hash = await bcrypt.hash(password, 10);
    const uid = users.reduce((m, u) => Math.max(m, u.id), 0) + 1;
    users.push({ id: uid, username, name, pass: hash, is_admin: isFirst, created_at: new Date().toISOString() });
    await saveUsers(users);

    if (isFirst) {
      settings.family_code = "BUA-" + randomBytes(3).toString("hex").toUpperCase();
      await saveSettings(settings);
    }

    const res = json({ ok: true, user: { uid, name, admin: isFirst } });
    await createSession(res, { uid, name, admin: isFirst });
    return res;
  } catch (e) {
    return handleError(e);
  }
}
