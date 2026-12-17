import { getAudioIndex, hasDb } from "@/lib/db";
import { handleError, json } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!hasDb()) return json({ ids: [] });
    const idx = await getAudioIndex();
    return json({ ids: Object.entries(idx).map(([id, a]) => [id, a.v]) });
  } catch (e) {
    return handleError(e);
  }
}
