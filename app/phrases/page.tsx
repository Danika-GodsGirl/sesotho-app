"use client";

import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { AudioButton } from "@/components/Audio";
import { sesotho } from "@/lib/content/sesotho";
import { normalize } from "@/lib/check";

export default function PhrasesPage() {
  const { lang } = useApp();
  const [q, setQ] = useState("");
  const nq = normalize(q);
  return (
    <div className="stack">
      <section className="hero">
        <h1>📖 {lang === "af" ? "Fraseboek" : "Phrasebook"}</h1>
        <p>{lang === "af" ? "Soek enige woord in Sesotho, Engels of Afrikaans." : "Search any word in Sesotho, English or Afrikaans."}</p>
      </section>
      <input
        className="text-input"
        placeholder={lang === "af" ? "Soek… bv. dankie, water, Dumela" : "Search… e.g. thank you, water, Dumela"}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {sesotho.units.map((u) => {
        const items = u.items.filter((i) => !nq || normalize(`${i.st} ${i.en} ${i.af}`).includes(nq));
        if (!items.length) return null;
        return (
          <div className="card" key={u.id}>
            <h2 className="section-title">
              {u.icon} {u.title.st} · {u.title[lang]}
            </h2>
            <ul className="wordlist">
              {items.map((it) => (
                <li key={it.id}>
                  <div className="word-main">
                    <div className="row">
                      <span className="st strong">{it.st}</span>
                      <AudioButton itemId={it.id} />
                    </div>
                    <div className="muted small">{it[lang]}</div>
                    <div className="small say-inline"><em>{it.say}</em></div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
