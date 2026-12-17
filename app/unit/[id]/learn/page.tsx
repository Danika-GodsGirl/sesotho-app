"use client";

import Link from "next/link";
import { Suspense, use, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/components/AppProvider";
import { Session, buildFinal, buildLesson } from "@/components/Session";
import { sesotho } from "@/lib/content/sesotho";
import { unitParts } from "@/lib/parts";
import { t } from "@/lib/i18n";

function Learn({ id }: { id: string }) {
  const sp = useSearchParams();
  const part = Number(sp.get("part") || 0);
  const { ready, audio, update, lang } = useApp();
  const unit = sesotho.units.find((u) => u.id === id);

  const exercises = useMemo(() => {
    if (!unit || !ready) return [];
    const parts = unitParts(unit);
    if (part >= parts.length) return buildFinal(unit);
    return buildLesson(parts[part], unit, (iid) => audio.has(iid));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit, part, ready]);

  if (!unit) return <div className="card">Not found</div>;
  if (!ready) return <div className="loader">Bua…</div>;

  return (
    <div className="stack">
      <div className="row between">
        <Link href={`/unit/${unit.id}`} className="link small">
          ✕ {unit.title.st}
        </Link>
        <span className="muted small">
          {part >= unitParts(unit).length ? t("final", lang) : `${t("part", lang)} ${part + 1}`}
        </span>
      </div>
      <Session
        exercises={exercises}
        doneHref={`/unit/${unit.id}`}
        doneLabel={t("backToUnit", lang)}
        onFinish={() =>
          update((p) => {
            const cur = new Set(p.parts[unit.id] || []);
            cur.add(part);
            return { ...p, parts: { ...p.parts, [unit.id]: [...cur].sort((a, b) => a - b) } };
          })
        }
      />
    </div>
  );
}

export default function LearnPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <Suspense fallback={<div className="loader">Bua…</div>}>
      <Learn id={id} />
    </Suspense>
  );
}
