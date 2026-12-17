import { getSettings, getUsers, hasDb } from "@/lib/db";
import { getSession, handleError, json } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!hasDb()) return json({ user: null, nodb: true });
    const users = await getUsers();
    const s = await getSession();
    const u = s ? users.find((x) => x.id === s.uid) : undefined;
    if (!u) return json({ user: null, nodb: false, firstUser: users.length === 0 });
    const familyCode = u.is_admin ? (await getSettings()).family_code : undefined;
    return json({ user: { uid: u.id, name: u.name, admin: u.is_admin }, familyCode, nodb: false });
  } catch (e) {
    return handleError(e);
  }
}
