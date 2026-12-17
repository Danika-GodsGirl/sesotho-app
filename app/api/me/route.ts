import { db, hasDb } from "@/lib/db";
import { getSession, handleError, json } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!hasDb()) return json({ user: null, nodb: true });
    const sql = await db();
    const count = Number((await sql`SELECT COUNT(*)::int AS c FROM users`)[0].c);
    const s = await getSession();
    if (!s) return json({ user: null, nodb: false, firstUser: count === 0 });
    const rows = await sql`SELECT id, name, is_admin FROM users WHERE id = ${s.uid}`;
    if (!rows.length) return json({ user: null, nodb: false, firstUser: count === 0 });
    const admin = !!rows[0].is_admin;
    let familyCode: string | undefined;
    if (admin) {
      const r = (await sql`SELECT value FROM settings WHERE key = 'family_code'`)[0];
      familyCode = r ? String(r.value) : undefined;
    }
    return json({ user: { uid: s.uid, name: String(rows[0].name), admin }, familyCode, nodb: false });
  } catch (e) {
    return handleError(e);
  }
}
