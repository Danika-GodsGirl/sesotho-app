import { db } from "@/lib/db";
import { handleError, json, requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const sql = await db();
    const rows = await sql`SELECT f.id, f.item_id, f.note, f.created_at, u.name FROM flags f LEFT JOIN users u ON u.id = f.user_id WHERE f.resolved = FALSE ORDER BY f.created_at DESC LIMIT 200`;
    return json({ flags: rows });
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const body = await req.json().catch(() => ({}));
    const itemId = String(body.itemId || "").slice(0, 60);
    const note = String(body.note || "").trim().slice(0, 1000);
    if (!itemId || !note) return json({ error: "bad" }, 400);
    const sql = await db();
    await sql`INSERT INTO flags (item_id, note, user_id) VALUES (${itemId}, ${note}, ${s.uid})`;
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}

export async function PATCH(req: Request) {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    if (!s.admin) return json({ error: "admin" }, 403);
    const body = await req.json().catch(() => ({}));
    const sql = await db();
    await sql`UPDATE flags SET resolved = TRUE WHERE id = ${Number(body.id)}`;
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
