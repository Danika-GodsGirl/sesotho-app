import { db } from "@/lib/db";
import { handleError, json, requireUser } from "@/lib/auth";
import { itemById } from "@/lib/content/sesotho";

export const dynamic = "force-dynamic";

const MAX = 400_000; // ~400 KB per clip

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    const sql = await db();
    const rows = await sql`SELECT data, mime FROM audio WHERE item_id = ${id}`;
    if (!rows.length) return new Response("Not found", { status: 404 });
    const buf = Buffer.from(String(rows[0].data), "base64");
    return new Response(buf, {
      headers: { "Content-Type": String(rows[0].mime), "Cache-Control": "public, max-age=60" },
    });
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const { id } = await ctx.params;
    if (!itemById.has(id)) return json({ error: "item" }, 404);
    const mime = (req.headers.get("content-type") || "audio/webm").split(";")[0];
    if (!mime.startsWith("audio/")) return json({ error: "type" }, 400);
    const ab = await req.arrayBuffer();
    if (ab.byteLength === 0 || ab.byteLength > MAX) return json({ error: "size" }, 413);
    const b64 = Buffer.from(ab).toString("base64");
    const sql = await db();
    await sql`INSERT INTO audio (item_id, data, mime, by_user, created_at) VALUES (${id}, ${b64}, ${mime}, ${s.uid}, now())
      ON CONFLICT (item_id) DO UPDATE SET data = EXCLUDED.data, mime = EXCLUDED.mime, by_user = EXCLUDED.by_user, created_at = now()`;
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const { id } = await ctx.params;
    const sql = await db();
    if (s.admin) await sql`DELETE FROM audio WHERE item_id = ${id}`;
    else await sql`DELETE FROM audio WHERE item_id = ${id} AND by_user = ${s.uid}`;
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
