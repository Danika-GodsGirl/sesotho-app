import { db } from "@/lib/db";
import { handleError, json, requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

type P = { xp?: number; streak?: { count?: number; last?: string }; items?: Record<string, unknown>; weekXp?: Record<string, number> };

export async function GET() {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const sql = await db();
    const rows = await sql`SELECT u.id, u.name, p.data FROM users u LEFT JOIN progress p ON p.user_id = u.id ORDER BY u.id`;
    const members = rows.map((r) => {
      const d = (r.data || {}) as P;
      return {
        uid: Number(r.id),
        name: String(r.name),
        xp: d.xp || 0,
        streak: d.streak?.count || 0,
        lastDay: d.streak?.last || null,
        words: d.items ? Object.keys(d.items).length : 0,
        weekXp: d.weekXp || {},
      };
    });
    return json({ members, me: s.uid });
  } catch (e) {
    return handleError(e);
  }
}
