import { getProgress, getUsers } from "@/lib/db";
import { handleError, json, requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

type P = { xp?: number; streak?: { count?: number; last?: string }; items?: Record<string, unknown>; weekXp?: Record<string, number> };

export async function GET() {
  try {
    const s = await requireUser();
    if (!s) return json({ error: "auth" }, 401);
    const users = await getUsers();
    const members = await Promise.all(
      users.map(async (u) => {
        const d = ((await getProgress(u.id)) || {}) as P;
        return {
          uid: u.id,
          name: u.name,
          xp: d.xp || 0,
          streak: d.streak?.count || 0,
          lastDay: d.streak?.last || null,
          words: d.items ? Object.keys(d.items).length : 0,
          weekXp: d.weekXp || {},
        };
      })
    );
    return json({ members, me: s.uid });
  } catch (e) {
    return handleError(e);
  }
}
