"use client";

import Link from "next/link";
import { use } from "react";
import { useApp } from "@/components/AppProvider";
import { AudioButton, FlagButton, ReferenceRecorder } from "@/components/Audio";
import { DialogueView } from "@/components/Session";
import { sesotho } from "@/lib/content/sesotho";
import { unitParts } from "@/lib/parts";
import { strength } from "@/lib/srs";
import { t } from "@/lib/i18n";

export default function UnitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { ready, progress, lang } = useApp();
  const unit = sesotho.units.find((u) => u.id === id);
  if (!unit) return <div className="card">Not found</div>;
  if (!ready) return <div className="loader">Bua…</div>;

  const parts = unitParts(unit);
  const done = new Set(progress.parts[unit.id] || []);
  const lessons = [
    ...parts.map((p, i) => ({ i, label: `${t("part", lang)} ${i + 1}`, sub: p.map((x) => x.st).slice(0, 3).join(", ") + "…" })),
    { i: parts.length, label: t("final", lang), sub: unit.dialogue.title[lang] },
  ];
  const nextLesson = lessons.find((l) => !done.has(l.i)) ?? lessons[0];

  return (
    <div className="stack">
      <Link href="/" className="link small">
        ← {t("home", lang)}
      </Link>
      <section className="hero unit-hero">
        <div className="unit-icon big">{unit.icon}</div>
        <div>
          <div className="unit-num">
            {lang === "af" ? "Eenheid" : "Unit"} {unit.num}
          </div>
          <h1 className="st">{unit.title.st}</h1>
          <p>{unit.title[lang]}</p>
        </div>
      </section>
      <p>{unit.intro[lang]}</p>

      <div className="card">
        <h2 className="section-title">{t("lesson", lang)}</h2>
        <div className="lessons">
          {lessons.map((l) => (
            <Link key={l.i} href={`/unit/${unit.id}/learn?part=${l.i}`} className={`lesson ${done.has(l.i) ? "done" : ""} ${l.i === nextLesson.i ? "next" : ""}`}>
              <span className="lesson-dot">{done.has(l.i) ? "✓" : l.i + 1}</span>
              <span>
                <strong>{l.label}</strong>
                <span className="muted small block">{l.sub}</span>
              </span>
            </Link>
          ))}
        </div>
        <Link href={`/unit/${unit.id}/learn?part=${nextLesson.i}`} className="btn primary wide">
          {done.size ? t("continue", lang) : t("start", lang)} →
        </Link>
      </div>

      <div className="card">
        <h2 className="section-title">{t("grammar", lang)}</h2>
        {unit.grammar.map((g, i) => (
          <details key={i} className="grammar" open={i === 0}>
            <summary>{g.title[lang]}</summary>
            <p>{g.body[lang]}</p>
            {g.examples && (
              <ul className="examples">
                {g.examples.map((e, j) => (
                  <li key={j}>
                    <span className="st">{e.st}</span> <span className="muted">— {e[lang]}</span>
                  </li>
                ))}
              </ul>
            )}
          </details>
        ))}
      </div>

      <div className="card">
        <h2 className="section-title">{t("words", lang)}</h2>
        <ul className="wordlist">
          {unit.items.map((it) => {
            const s = strength(progress.items[it.id]);
            return (
              <li key={it.id}>
                <div className="word-main">
                  <div className="row">
                    <span className="st strong">{it.st}</span>
                    <AudioButton itemId={it.id} />
                  </div>
                  <div className="muted small">{it[lang]}</div>
                  <div className="small say-inline">
                    <em>{it.say}</em>
                  </div>
                  <ReferenceRecorder itemId={it.id} />
                  <FlagButton itemId={it.id} />
                </div>
                <div className="meter" title={`${Math.round(s * 100)}%`}>
                  <div style={{ height: `${s * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card">
        <DialogueView unit={unit} lang={lang} />
      </div>
    </div>
  );
}
