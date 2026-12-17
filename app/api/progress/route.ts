import { db } from "@/lib/db";
import { handleError, json, requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const sql = await db();
    const rows = await sql`SELECT data FROM progress WHERE user_id = ${s.uid}`;
    return json({ data: rows[0]?.data ?? null });
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(req: Request) {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const body = await req.json().catch(() => null);
    if (!body || typeof body.data !== "object") return json({ error: "bad" }, 400);
    const text = JSON.stringify(body.data);
    if (text.length > 500_000) return json({ error: "too big" }, 413);
    const sql = await db();
    const incoming = Number(body.data.updatedAt || 0);
    const cur = await sql`SELECT data FROM progress WHERE user_id = ${s.uid}`;
    const curAt = Number((cur[0]?.data as { updatedAt?: number } | undefined)?.updatedAt || 0);
    if (cur.length && curAt > incoming) return json({ ok: false, data: cur[0].data });
    await sql`INSERT INTO progress (user_id, data, updated_at) VALUES (${s.uid}, ${text}::jsonb, now())
      ON CONFLICT (user_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`;
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
