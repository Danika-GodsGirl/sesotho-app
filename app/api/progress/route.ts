import { getProgress, saveProgress } from "@/lib/db";
import { handleError, json, requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    return json({ data: await getProgress(s.uid) });
  } catch (e) {
    return handleError(e);
  }
}

export async function PUT(req: Request) {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const body = await req.json().catch(() => null);
    if (!body || typeof body.data !== "object" || !body.data) return json({ error: "bad" }, 400);
    if (JSON.stringify(body.data).length > 500_000) return json({ error: "too big" }, 413);
    const cur = (await getProgress(s.uid)) as { updatedAt?: number } | null;
    if (cur && Number(cur.updatedAt || 0) > Number(body.data.updatedAt || 0)) return json({ ok: false, data: cur });
    await saveProgress(s.uid, body.data);
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
