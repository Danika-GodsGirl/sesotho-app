import { getFlags, saveFlags } from "@/lib/db";
import { handleError, json, requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const flags = (await getFlags()).filter((f) => !f.resolved).reverse().slice(0, 200);
    return json({ flags });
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
    const flags = await getFlags();
    const id = flags.reduce((m, f) => Math.max(m, f.id), 0) + 1;
    flags.push({ id, item_id: itemId, note, user_id: s.uid, name: s.name, resolved: false, created_at: new Date().toISOString() });
    await saveFlags(flags.slice(-500));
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
    const flags = await getFlags();
    const f = flags.find((x) => x.id === Number(body.id));
    if (f) f.resolved = true;
    await saveFlags(flags);
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
