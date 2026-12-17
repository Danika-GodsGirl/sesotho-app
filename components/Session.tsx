"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "./AppProvider";
import { AudioButton, FlagButton, playUrl, useRecorder } from "./Audio";
import type { Item, Lang, Unit } from "@/lib/content/types";
import { allItems } from "@/lib/content/sesotho";
import { checkAnswer, shuffle } from "@/lib/check";
import { grade } from "@/lib/srs";
import { t } from "@/lib/i18n";

export type Ex =
  | { kind: "intro"; item: Item }
  | { kind: "mcMeaning"; item: Item; options: Item[] }
  | { kind: "mcSesotho"; item: Item; options: Item[] }
  | { kind: "type"; item: Item }
  | { kind: "listen"; item: Item; options: Item[] }
  | { kind: "speak"; item: Item }
  | { kind: "recall"; item: Item }
  | { kind: "build"; sentence: { st: string; en: string; af: string }; tiles: string[] }
  | { kind: "dialogue"; unit: Unit };

const meaning = (i: Item, lang: Lang) => i[lang];

export function distractors(item: Item, pool: Item[], n = 3): Item[] {
  const seen = new Set([item.st.toLowerCase(), item.en.toLowerCase()]);
  const out: Item[] = [];
  for (const c of shuffle(pool)) {
    if (out.length >= n) break;
    if (c.id === item.id || seen.has(c.st.toLowerCase()) || seen.has(c.en.toLowerCase())) continue;
    seen.add(c.st.toLowerCase());
    seen.add(c.en.toLowerCase());
    out.push(c);
  }
  if (out.length < n) {
    for (const c of shuffle(allItems)) {
      if (out.length >= n) break;
      if (c.id === item.id || seen.has(c.st.toLowerCase()) || seen.has(c.en.toLowerCase())) continue;
      seen.add(c.st.toLowerCase());
      seen.add(c.en.toLowerCase());
      out.push(c);
    }
  }
  return shuffle([item, ...out]);
}

const typeable = (i: Item) => !i.noType && i.st.length <= 32;

/** Builds a lesson for a set of new items. */
export function buildLesson(items: Item[], unit: Unit, hasAudio: (id: string) => boolean): Ex[] {
  const pool = unit.items;
  const ex: Ex[] = [];
  // introduce in pairs, then quiz the pair
  for (let i = 0; i < items.length; i += 2) {
    const pair = items.slice(i, i + 2);
    pair.forEach((it) => ex.push({ kind: "intro", item: it }));
    pair.forEach((it) => ex.push({ kind: "mcMeaning", item: it, options: distractors(it, pool) }));
  }
  const mixed: Ex[] = [];
  items.forEach((it) => {
    mixed.push({ kind: "mcSesotho", item: it, options: distractors(it, pool) });
    if (typeable(it)) mixed.push({ kind: "type", item: it });
    if (hasAudio(it.id)) mixed.push({ kind: "listen", item: it, options: distractors(it, pool) });
  });
  ex.push(...shuffle(mixed));
  shuffle(items)
    .slice(0, 2)
    .forEach((it) => ex.push({ kind: "speak", item: it }));
  return ex;
}

export function buildFinal(unit: Unit): Ex[] {
  const ex: Ex[] = [];
  unit.sentences.forEach((s) => {
    const words = s.st.split(/\s+/);
    const extra = shuffle(unit.items.flatMap((i) => i.st.replace(/[?!.,]/g, "").split(/\s+/)))
      .filter((w) => !words.includes(w) && w !== "...")
      .slice(0, 2);
    ex.push({ kind: "build", sentence: s, tiles: shuffle([...words, ...extra]) });
  });
  ex.push({ kind: "dialogue", unit });
  return ex;
}

export function buildSpeakDrill(items: Item[]): Ex[] {
  return shuffle(items).map((it): Ex => ({ kind: "recall", item: it }));
}

export function buildReview(items: Item[]): Ex[] {
  return shuffle(
    items.map((it): Ex => {
      const r = Math.random();
      if (r < 0.35) return { kind: "mcMeaning", item: it, options: distractors(it, allItems) };
      if (r < 0.7 || !typeable(it)) return { kind: "mcSesotho", item: it, options: distractors(it, allItems) };
      return { kind: "type", item: it };
    })
  );
}

type Props = { exercises: Ex[]; onFinish: () => void; doneHref: string; doneLabel: string };

export function Session({ exercises, onFinish, doneHref, doneLabel }: Props) {
  const { lang, update, addXp } = useApp();
  const [queue, setQueue] = useState<Ex[]>(exercises);
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState<null | "exact" | "close" | "wrong">(null);
  const [finished, setFinished] = useState(false);
  const [rightCount, setRightCount] = useState(0);
  const total = queue.length;
  const ex = queue[idx];

  function record(item: Item | null, r: "exact" | "close" | "wrong") {
    setResult(r);
    const ok = r !== "wrong";
    if (ok) setRightCount((c) => c + 1);
    if (item) {
      update((p) => ({ ...p, items: { ...p.items, [item.id]: grade(p.items[item.id], ok) } }));
      if (ok) addXp(2);
      else setQueue((q) => [...q, { ...q[idx] }]); // try again later
    } else if (ok) addXp(2);
  }

  function next() {
    setResult(null);
    if (idx + 1 >= queue.length) {
      setFinished(true);
      addXp(10);
      onFinish();
    } else setIdx(idx + 1);
  }

  if (finished) {
    return (
      <div className="card center done">
        <div className="big-emoji">🎉</div>
        <h2>{t("done", lang)}</h2>
        <p className="muted">
          {rightCount} ✓ · +{rightCount * 2 + 10} XP
        </p>
        <Link className="btn primary" href={doneHref}>
          {doneLabel}
        </Link>
      </div>
    );
  }
  if (!ex) return null;

  return (
    <div className="session">
      <div className="progressbar">
        <div style={{ width: `${(idx / total) * 100}%` }} />
      </div>
      <div className="card exercise" key={idx}>
        <ExerciseView ex={ex} lang={lang} result={result} onResult={record} onNext={next} />
      </div>
    </div>
  );
}

function Feedback({ result, answer, lang, onNext, itemId }: { result: "exact" | "close" | "wrong"; answer: string; lang: Lang; onNext: () => void; itemId?: string }) {
  return (
    <div className={`feedback ${result === "wrong" ? "bad" : "ok"}`}>
      <div>
        <strong>{result === "exact" ? t("correct", lang) : result === "close" ? t("close", lang) : t("wrong", lang)}</strong>
        {result !== "exact" && <div className="answer">{answer}</div>}
        {itemId && (
          <div>
            <FlagButton itemId={itemId} />
          </div>
        )}
      </div>
      <button className="btn primary" onClick={onNext} autoFocus>
        {t("next", lang)} →
      </button>
    </div>
  );
}

function ExerciseView({
  ex,
  lang,
  result,
  onResult,
  onNext,
}: {
  ex: Ex;
  lang: Lang;
  result: null | "exact" | "close" | "wrong";
  onResult: (item: Item | null, r: "exact" | "close" | "wrong") => void;
  onNext: () => void;
}) {
  switch (ex.kind) {
    case "intro":
      return <Intro item={ex.item} lang={lang} onNext={onNext} />;
    case "mcMeaning":
      return (
        <MC
          prompt={t("whatMeans", lang)}
          head={<SesothoHead item={ex.item} />}
          options={ex.options.map((o) => ({ id: o.id, label: meaning(o, lang) }))}
          correctId={ex.item.id}
          answer={meaning(ex.item, lang)}
          lang={lang}
          result={result}
          onPick={(ok) => onResult(ex.item, ok ? "exact" : "wrong")}
          onNext={onNext}
          itemId={ex.item.id}
        />
      );
    case "mcSesotho":
      return (
        <MC
          prompt={t("howSay", lang)}
          head={<h2 className="prompt-text">{meaning(ex.item, lang)}</h2>}
          options={ex.options.map((o) => ({ id: o.id, label: o.st, st: true }))}
          correctId={ex.item.id}
          answer={ex.item.st}
          lang={lang}
          result={result}
          onPick={(ok) => onResult(ex.item, ok ? "exact" : "wrong")}
          onNext={onNext}
          itemId={ex.item.id}
        />
      );
    case "listen":
      return (
        <MC
          prompt={t("listen", lang)}
          head={
            <div className="center">
              <AudioButton itemId={ex.item.id} big />
            </div>
          }
          options={ex.options.map((o) => ({ id: o.id, label: o.st, st: true }))}
          correctId={ex.item.id}
          answer={`${ex.item.st} — ${meaning(ex.item, lang)}`}
          lang={lang}
          result={result}
          onPick={(ok) => onResult(ex.item, ok ? "exact" : "wrong")}
          onNext={onNext}
          itemId={ex.item.id}
        />
      );
    case "type":
      return <TypeIt item={ex.item} lang={lang} result={result} onResult={onResult} onNext={onNext} />;
    case "speak":
      return <Speak item={ex.item} lang={lang} onDone={() => onNext()} />;
    case "recall":
      return <Recall item={ex.item} lang={lang} result={result} onResult={onResult} onNext={onNext} />;
    case "build":
      return <Build ex={ex} lang={lang} result={result} onResult={onResult} onNext={onNext} />;
    case "dialogue":
      return <DialogueView unit={ex.unit} lang={lang} onNext={onNext} />;
  }
}

function SesothoHead({ item }: { item: Item }) {
  return (
    <div className="st-head">
      <h2 className="st">{item.st}</h2>
      <AudioButton itemId={item.id} />
    </div>
  );
}

function Intro({ item, lang, onNext }: { item: Item; lang: Lang; onNext: () => void }) {
  const { audio } = useApp();
  const v = audio.get(item.id);
  return (
    <div className="intro">
      <span className="pill">{t("newWord", lang)}</span>
      <div className="st-head">
        <h2 className="st xl">{item.st}</h2>
        <AudioButton itemId={item.id} />
      </div>
      <p className="meaning">{meaning(item, lang)}</p>
      <p className="say">
        <span className="muted">{t("pronounce", lang)}:</span> <em>{item.say}</em>
      </p>
      {item.note && <p className="note">💡 {item.note[lang]}</p>}
      <div className="row between">
        <FlagButton itemId={item.id} />
        <button
          className="btn primary"
          onClick={() => {
            if (v) playUrl(`/api/audio/${item.id}?v=${v}`);
            onNext();
          }}
        >
          {t("continue", lang)} →
        </button>
      </div>
    </div>
  );
}

function MC(props: {
  prompt: string;
  head: React.ReactNode;
  options: { id: string; label: string; st?: boolean }[];
  correctId: string;
  answer: string;
  lang: Lang;
  result: null | "exact" | "close" | "wrong";
  onPick: (ok: boolean) => void;
  onNext: () => void;
  itemId: string;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div>
      <p className="prompt">{props.prompt}</p>
      {props.head}
      <div className="options">
        {props.options.map((o) => {
          const state =
            picked == null ? "" : o.id === props.correctId ? "right" : o.id === picked ? "wrongpick" : "dim";
          return (
            <button
              key={o.id}
              className={`option ${o.st ? "st" : ""} ${state}`}
              disabled={picked != null}
              onClick={() => {
                setPicked(o.id);
                props.onPick(o.id === props.correctId);
              }}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {props.result && <Feedback result={props.result} answer={props.answer} lang={props.lang} onNext={props.onNext} itemId={props.itemId} />}
    </div>
  );
}

function TypeIt({
  item,
  lang,
  result,
  onResult,
  onNext,
}: {
  item: Item;
  lang: Lang;
  result: null | "exact" | "close" | "wrong";
  onResult: (item: Item, r: "exact" | "close" | "wrong") => void;
  onNext: () => void;
}) {
  const [val, setVal] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (result) return onNext();
        if (val.trim()) onResult(item, checkAnswer(val, item.st));
      }}
    >
      <p className="prompt">{t("typeIt", lang)}</p>
      <h2 className="prompt-text">{meaning(item, lang)}</h2>
      <input
        className="text-input"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        autoFocus
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        spellCheck={false}
        disabled={!!result}
        placeholder="Sesotho…"
      />
      {!result && (
        <button className="btn primary wide" type="submit" disabled={!val.trim()}>
          {t("check", lang)}
        </button>
      )}
      {result && <Feedback result={result} answer={item.st} lang={lang} onNext={onNext} itemId={item.id} />}
    </form>
  );
}

function Speak({ item, lang, onDone }: { item: Item; lang: Lang; onDone: () => void }) {
  const r = useRecorder();
  const { audio, addXp } = useApp();
  const v = audio.get(item.id);
  return (
    <div className="speak">
      <p className="prompt">{t("speak", lang)}</p>
      <div className="st-head">
        <h2 className="st xl">{item.st}</h2>
      </div>
      <p className="meaning">{meaning(item, lang)}</p>
      <p className="say">
        <span className="muted">{t("pronounce", lang)}:</span> <em>{item.say}</em>
      </p>
      <p className="small muted">{t("speakHelp", lang)}</p>
      <div className="row wrap center-row">
        {v && (
          <button className="btn ghost" onClick={() => playUrl(`/api/audio/${item.id}?v=${v}`)}>
            🔊 {t("playModel", lang)}
          </button>
        )}
        {!r.recording ? (
          <button className="btn rec" onClick={r.start}>
            🎙️ {t("record", lang)}
          </button>
        ) : (
          <button className="btn danger pulse" onClick={r.stop}>
            ■ {t("stop", lang)}
          </button>
        )}
        {r.url && !r.recording && (
          <button className="btn ghost" onClick={() => playUrl(r.url!)}>
            ▶ {t("playMine", lang)}
          </button>
        )}
      </div>
      {r.error && <p className="small bad">{lang === "af" ? "Die mikrofoon is nie beskikbaar nie. Sê dit net hardop!" : "The microphone isn't available. Just say it out loud!"}</p>}
      <div className="row between">
        <button className="link" onClick={onDone}>
          {t("skip", lang)}
        </button>
        <button
          className="btn primary"
          onClick={() => {
            addXp(3);
            onDone();
          }}
        >
          ✓ {t("gotIt", lang)}
        </button>
      </div>
    </div>
  );
}

function Recall({
  item,
  lang,
  result,
  onResult,
  onNext,
}: {
  item: Item;
  lang: Lang;
  result: null | "exact" | "close" | "wrong";
  onResult: (item: Item, r: "exact" | "close" | "wrong") => void;
  onNext: () => void;
}) {
  const [shown, setShown] = useState(false);
  const r = useRecorder();
  return (
    <div className="speak">
      <p className="prompt">{lang === "af" ? "Sê dit hardop in Sesotho" : "Say it out loud in Sesotho"}</p>
      <h2 className="prompt-text">{meaning(item, lang)}</h2>
      <div className="row wrap center-row">
        {!r.recording ? (
          <button className="btn rec" onClick={r.start}>🎙️ {t("record", lang)}</button>
        ) : (
          <button className="btn danger pulse" onClick={r.stop}>■ {t("stop", lang)}</button>
        )}
        {r.url && !r.recording && (
          <button className="btn ghost" onClick={() => playUrl(r.url!)}>▶ {t("playMine", lang)}</button>
        )}
      </div>
      {!shown ? (
        <button className="btn primary wide" onClick={() => setShown(true)}>
          {lang === "af" ? "Wys die antwoord" : "Show the answer"}
        </button>
      ) : (
        <div className="reveal">
          <div className="st-head">
            <h2 className="st xl">{item.st}</h2>
            <AudioButton itemId={item.id} />
          </div>
          <p className="say"><span className="muted">{t("pronounce", lang)}:</span> <em>{item.say}</em></p>
          {!result ? (
            <div className="row">
              <button className="btn danger grow" onClick={() => onResult(item, "wrong")}>
                {lang === "af" ? "Nog nie" : "Not yet"}
              </button>
              <button className="btn primary grow" onClick={() => onResult(item, "exact")}>
                {lang === "af" ? "Ek het dit reg gesê" : "I got it"}
              </button>
            </div>
          ) : (
            <button className="btn primary wide" onClick={onNext} autoFocus>{t("next", lang)} →</button>
          )}
        </div>
      )}
    </div>
  );
}

function Build({
  ex,
  lang,
  result,
  onResult,
  onNext,
}: {
  ex: Extract<Ex, { kind: "build" }>;
  lang: Lang;
  result: null | "exact" | "close" | "wrong";
  onResult: (item: Item | null, r: "exact" | "close" | "wrong") => void;
  onNext: () => void;
}) {
  const tiles = useMemo(() => ex.tiles.map((w, i) => ({ w, i })), [ex.tiles]);
  const [chosen, setChosen] = useState<number[]>([]);
  const sentence = chosen.map((i) => tiles[i].w).join(" ");
  return (
    <div>
      <p className="prompt">{t("build", lang)}</p>
      <h2 className="prompt-text">{ex.sentence[lang]}</h2>
      <div className="build-line">
        {chosen.map((i) => (
          <button key={i} className="tile st" disabled={!!result} onClick={() => setChosen(chosen.filter((c) => c !== i))}>
            {tiles[i].w}
          </button>
        ))}
      </div>
      <div className="tiles">
        {tiles.map(({ w, i }) => (
          <button key={i} className="tile st" disabled={chosen.includes(i) || !!result} onClick={() => setChosen([...chosen, i])}>
            {w}
          </button>
        ))}
      </div>
      {!result && (
        <button
          className="btn primary wide"
          disabled={!chosen.length}
          onClick={() => onResult(null, checkAnswer(sentence, ex.sentence.st) === "exact" ? "exact" : "wrong")}
        >
          {t("check", lang)}
        </button>
      )}
      {result && <Feedback result={result} answer={ex.sentence.st} lang={lang} onNext={onNext} />}
    </div>
  );
}

export function DialogueView({ unit, lang, onNext }: { unit: Unit; lang: Lang; onNext?: () => void }) {
  const [shown, setShown] = useState<Record<number, boolean>>({});
  return (
    <div className="dialogue">
      <p className="prompt">
        {t("dialogue", lang)}: {unit.dialogue.title[lang]}
      </p>
      {unit.dialogue.lines.map((l, i) => (
        <div key={i} className={`bubble ${i % 2 ? "right" : ""}`} onClick={() => setShown({ ...shown, [i]: !shown[i] })}>
          <div className="who">{l.who}</div>
          <div className="st">{l.st}</div>
          <div className={`trans ${shown[i] ? "" : "hidden"}`}>{l[lang]}</div>
        </div>
      ))}
      <p className="small muted center">{lang === "af" ? "Tik 'n borrel vir die vertaling." : "Tap a bubble to see the translation."}</p>
      {onNext && (
        <button className="btn primary wide" onClick={onNext}>
          {t("continue", lang)} →
        </button>
      )}
    </div>
  );
}
