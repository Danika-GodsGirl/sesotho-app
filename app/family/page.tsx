"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp, dayKey } from "@/components/AppProvider";
import { itemById } from "@/lib/content/sesotho";
import { t } from "@/lib/i18n";

type Member = { uid: number; name: string; xp: number; streak: number; lastDay: string | null; words: number; weekXp: Record<string, number> };
type Flag = { id: number; item_id: string; note: string; name: string | null; created_at: string };

function weekTotal(w: Record<string, number>) {
  let sum = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    sum += w[dayKey(d)] || 0;
  }
  return sum;
}

export default function FamilyPage() {
  const { user, nodb, lang, ready, familyCode } = useApp();
  const [members, setMembers] = useState<Member[] | null>(null);
  const [flags, setFlags] = useState<Flag[]>([]);

  async function load() {
    const [m, f] = await Promise.all([
      fetch("/api/family", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("/api/flag", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]);
    if (m) setMembers(m.members);
    if (f) setFlags(f.flags);
  }

  useEffect(() => {
    if (user) load();
  }, [user]);

  if (!ready) return <div className="loader">Bua…</div>;

  if (!user) {
    return (
      <div className="stack">
        <section className="hero">
          <h1>👨‍👩‍👧 {t("family", lang)}</h1>
        </section>
        <div className="card center">
          <p>{nodb ? t("nodbNote", lang) : lang === "af" ? "Teken aan om jou familie se vordering te sien." : "Log in to see your family's progress."}</p>
          {!nodb && (
            <Link className="btn primary" href="/login">
              {t("login", lang)}
            </Link>
          )}
        </div>
      </div>
    );
  }

  const today = dayKey();
  const sorted = (members || []).slice().sort((a, b) => weekTotal(b.weekXp) - weekTotal(a.weekXp));

  return (
    <div className="stack">
      <section className="hero">
        <h1>👨‍👩‍👧 {t("family", lang)}</h1>
        <p>{lang === "af" ? "Hierdie week se ranglys" : "This week's leaderboard"}</p>
      </section>

      <div className="card">
        {!members && <p className="muted">…</p>}
        <ol className="board">
          {sorted.map((m, i) => (
            <li key={m.uid} className={m.uid === user.uid ? "me" : ""}>
              <span className="rank">{["🥇", "🥈", "🥉"][i] || i + 1}</span>
              <span className="avatar">{m.name.slice(0, 1).toUpperCase()}</span>
              <span className="grow">
                <strong>{m.name}</strong>
                <span className="muted small block">
                  🔥 {m.lastDay === today || m.streak ? m.streak : 0} · 📚 {m.words} · ⭐ {m.xp}
                  {m.lastDay === today && " · ✅"}
                </span>
              </span>
              <span className="week">{weekTotal(m.weekXp)} XP</span>
            </li>
          ))}
        </ol>
        {user.admin && familyCode && (
          <p className="small">
            {lang === "af" ? "Nooi familie met hierdie kode:" : "Invite family with this code:"} <code className="code">{familyCode}</code>
          </p>
        )}
      </div>

      <div className="card">
        <h2 className="section-title">⚑ {lang === "af" ? "Aangemelde foute" : "Reported mistakes"}</h2>
        {flags.length === 0 && <p className="muted small">{lang === "af" ? "Nog niks aangemeld nie." : "Nothing reported yet."}</p>}
        <ul className="flags">
          {flags.map((f) => {
            const it = itemById.get(f.item_id);
            return (
              <li key={f.id}>
                <div>
                  <span className="st strong">{it?.st || f.item_id}</span> <span className="muted small">({it?.en})</span>
                </div>
                <div className="small">“{f.note}” <span className="muted">— {f.name || "?"}</span></div>
                {user.admin && (
                  <button
                    className="link small"
                    onClick={async () => {
                      await fetch("/api/flag", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: f.id }) });
                      load();
                    }}
                  >
                    ✓ {lang === "af" ? "Reggemaak" : "Mark fixed"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
