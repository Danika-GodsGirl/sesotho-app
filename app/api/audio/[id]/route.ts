import { getAudioIndex, readBinary, remove, saveAudioIndex, writeBinary } from "@/lib/db";
import { handleError, json, requireUser } from "@/lib/auth";
import { itemById } from "@/lib/content/sesotho";

export const dynamic = "force-dynamic";

const MAX = 400_000; // ~400 KB per clip
const pathFor = (id: string) => `audio/${id}`;

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    if (!itemById.has(id)) return new Response("Not found", { status: 404 });
    const f = await readBinary(pathFor(id));
    if (!f) return new Response("Not found", { status: 404 });
    return new Response(f.data, { headers: { "Content-Type": f.type, "Cache-Control": "public, max-age=60" } });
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
    await writeBinary(pathFor(id), ab, mime);
    const idx = await getAudioIndex();
    idx[id] = { v: Date.now(), by: s.uid, mime };
    await saveAudioIndex(idx);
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
    const idx = await getAudioIndex();
    if (!idx[id] || (!s.admin && idx[id].by !== s.uid)) return json({ error: "forbidden" }, 403);
    delete idx[id];
    await saveAudioIndex(idx);
    await remove(pathFor(id));
    return json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}
