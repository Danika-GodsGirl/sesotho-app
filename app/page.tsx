"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";
import { sesotho } from "@/lib/content/sesotho";
import { lessonCount } from "@/lib/parts";
import { isDue } from "@/lib/srs";
import { t } from "@/lib/i18n";

export default function Home() {
  const { ready, user, nodb, progress, lang } = useApp();
  if (!ready) return <div className="loader">Bua…</div>;

  const due = Object.values(progress.items).filter((s) => isDue(s)).length;
  const learned = Object.keys(progress.items).length;
  const greeting = user ? `Dumela, ${user.name}!` : "Dumela!";

  return (
    <div className="stack">
      <section className="hero">
        <h1>{greeting}</h1>
        <p>
          🔥 {progress.streak.count} {t("streak", lang)} · 📚 {learned} {t("learned", lang)}
        </p>
      </section>

      {nodb && <div className="banner">{t("nodbNote", lang)}</div>}
      {!nodb && !user && (
        <div className="banner">
          {t("guestNote", lang)}{" "}
          <Link href="/login" className="link">
            {t("login", lang)} →
          </Link>
        </div>
      )}

      <Link href="/review" className={`card review-card ${due ? "hot" : ""}`}>
        <div>
          <strong>🔁 {t("review", lang)}</strong>
          <div className="muted small">{due ? `${due} ${t("reviewDue", lang)}` : t("nothingDue", lang)}</div>
        </div>
        {due > 0 && <span className="btn primary small">{t("start", lang)}</span>}
      </Link>

      <h2 className="section-title">{t("units", lang)}</h2>
      <div className="units">
        {sesotho.units.map((u) => {
          const done = (progress.parts[u.id] || []).length;
          const total = lessonCount(u);
          const pct = Math.round((done / total) * 100);
          return (
            <Link key={u.id} href={`/unit/${u.id}`} className="card unit-card">
              <div className="unit-icon">{u.icon}</div>
              <div className="unit-body">
                <div className="unit-num">
                  {lang === "af" ? "Eenheid" : "Unit"} {u.num}
                </div>
                <div className="unit-title st">{u.title.st}</div>
                <div className="muted small">{u.title[lang]}</div>
                <div className="bar">
                  <div style={{ width: `${pct}%` }} />
                </div>
              </div>
              <div className="unit-pct">{pct === 100 ? "✅" : `${done}/${total}`}</div>
            </Link>
          );
        })}
      </div>

      <p className="small muted center">{t("draftNote", lang)}</p>
    </div>
  );
}
