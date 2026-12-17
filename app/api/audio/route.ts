import { db, hasDb } from "@/lib/db";
import { handleError, json } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!hasDb()) return json({ ids: [] });
    const sql = await db();
    const rows = await sql`SELECT item_id, extract(epoch from created_at)::bigint AS v FROM audio`;
    return json({ ids: rows.map((r) => [String(r.item_id), Number(r.v)]) });
  } catch (e) {
    return handleError(e);
  }
}
