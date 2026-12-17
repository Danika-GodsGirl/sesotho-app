"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { Session, buildReview } from "@/components/Session";
import { allItems } from "@/lib/content/sesotho";
import { isDue } from "@/lib/srs";
import { t } from "@/lib/i18n";

export default function ReviewPage() {
  const { ready, progress, lang } = useApp();
  const [started, setStarted] = useState(false);
  const [mode, setMode] = useState<"due" | "all">("due");

  const pool = useMemo(() => {
    if (!ready) return [];
    const seen = allItems.filter((i) => progress.items[i.id]);
    const list = mode === "due" ? seen.filter((i) => isDue(progress.items[i.id])) : seen;
    return list.sort((a, b) => progress.items[a.id].due - progress.items[b.id].due).slice(0, 15);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, started, mode]);

  const exercises = useMemo(() => buildReview(pool), [pool]);

  if (!ready) return <div className="loader">Bua…</div>;
  const seenCount = Object.keys(progress.items).length;

  if (!started) {
    return (
      <div className="stack">
        <section className="hero">
          <h1>🔁 {t("review", lang)}</h1>
          <p>
            {lang === "af"
              ? "Woorde kom terug net voordat jy dit sou vergeet. 'n Paar minute elke dag maak die grootste verskil."
              : "Words come back just before you'd forget them. A few minutes every day makes the biggest difference."}
          </p>
        </section>
        {pool.length > 0 ? (
          <button className="btn primary wide" onClick={() => setStarted(true)}>
            {t("start", lang)} ({pool.length})
          </button>
        ) : (
          <div className="card center">
            <p>{t("nothingDue", lang)}</p>
            {seenCount > 0 && (
              <button className="btn ghost" onClick={() => setMode("all")}>
                {lang === "af" ? "Oefen in elk geval" : "Practise anyway"}
              </button>
            )}
            {seenCount === 0 && (
              <Link className="btn primary" href="/unit/u1">
                {lang === "af" ? "Begin met Eenheid 1" : "Start Unit 1"}
              </Link>
            )}
          </div>
        )}
      </div>
    );
  }

  return <Session exercises={exercises} onFinish={() => {}} doneHref="/" doneLabel={t("backHome", lang)} />;
}
