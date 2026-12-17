import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { db } from "@/lib/db";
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

    const sql = await db();
    const count = Number((await sql`SELECT COUNT(*)::int AS c FROM users`)[0].c);
    const isFirst = count === 0;

    if (!isFirst) {
      const row = (await sql`SELECT value FROM settings WHERE key = 'family_code'`)[0];
      if (!row || row.value !== code) return json({ error: "code" }, 403);
    }

    const exists = await sql`SELECT id FROM users WHERE username = ${username}`;
    if (exists.length) return json({ error: "taken" }, 409);

    const hash = await bcrypt.hash(password, 10);
    const rows = await sql`INSERT INTO users (username, name, pass, is_admin) VALUES (${username}, ${name}, ${hash}, ${isFirst}) RETURNING id`;
    const uid = Number(rows[0].id);

    if (isFirst) {
      const fam = "BUA-" + randomBytes(3).toString("hex").toUpperCase();
      await sql`INSERT INTO settings (key, value) VALUES ('family_code', ${fam}) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`;
    }

    const res = json({ ok: true, user: { uid, name, admin: isFirst } });
    await createSession(res, { uid, name, admin: isFirst });
    return res;
  } catch (e) {
    return handleError(e);
  }
}
