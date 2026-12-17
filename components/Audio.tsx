"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "./AppProvider";
import { t } from "@/lib/i18n";

export function playUrl(url: string) {
  const a = new Audio(url);
  a.play().catch(() => {});
}

export function AudioButton({ itemId, big = false }: { itemId: string; big?: boolean }) {
  const { audio, lang } = useApp();
  const v = audio.get(itemId);
  if (!v) return big ? <span className="muted small">{t("noAudio", lang)}</span> : null;
  return (
    <button
      type="button"
      className={big ? "btn round big" : "icon-btn"}
      aria-label={t("playModel", lang)}
      onClick={() => playUrl(`/api/audio/${itemId}?v=${v}`)}
    >
      🔊
    </button>
  );
}

export function useRecorder() {
  const [recording, setRecording] = useState(false);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (url) URL.revokeObjectURL(url);
  }, [url]);

  async function start() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const types = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg"];
      const mimeType = types.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(m));
      const r = new MediaRecorder(stream, mimeType ? { mimeType, audioBitsPerSecond: 48000 } : undefined);
      chunks.current = [];
      r.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const b = new Blob(chunks.current, { type: r.mimeType || "audio/webm" });
        setBlob(b);
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(b);
        });
        setRecording(false);
      };
      rec.current = r;
      r.start();
      setRecording(true);
      timer.current = setTimeout(() => stop(), 8000); // max 8 seconds
    } catch {
      setError("mic");
    }
  }

  function stop() {
    if (timer.current) clearTimeout(timer.current);
    if (rec.current && rec.current.state !== "inactive") rec.current.stop();
  }

  return { recording, blob, url, error, start, stop };
}

/** Lets a logged-in family member record the reference audio for an item. */
export function ReferenceRecorder({ itemId }: { itemId: string }) {
  const { user, nodb, lang, refreshAudio } = useApp();
  const r = useRecorder();
  const [status, setStatus] = useState<"" | "saving" | "saved" | "error">("");
  if (!user || nodb) return null;

  async function save() {
    if (!r.blob) return;
    setStatus("saving");
    const res = await fetch(`/api/audio/${itemId}`, {
      method: "POST",
      headers: { "Content-Type": r.blob.type.split(";")[0] || "audio/webm" },
      body: r.blob,
    }).catch(() => null);
    if (res && res.ok) {
      setStatus("saved");
      refreshAudio();
    } else setStatus("error");
  }

  return (
    <details className="refrec">
      <summary>🎙️ {t("recordRef", lang)}</summary>
      <p className="small muted">{t("recordRefHelp", lang)}</p>
      <div className="row">
        {!r.recording ? (
          <button className="btn small" onClick={r.start}>● {t("record", lang)}</button>
        ) : (
          <button className="btn small danger" onClick={r.stop}>■ {t("stop", lang)}</button>
        )}
        {r.url && !r.recording && (
          <>
            <button className="btn small ghost" onClick={() => playUrl(r.url!)}>▶</button>
            <button className="btn small primary" onClick={save} disabled={status === "saving"}>
              {status === "saving" ? "…" : lang === "af" ? "Stoor" : "Save"}
            </button>
          </>
        )}
        {status === "saved" && <span className="small ok">✓</span>}
        {status === "error" && <span className="small bad">✗</span>}
        {r.error && <span className="small bad">{lang === "af" ? "Mikrofoon nie beskikbaar nie" : "Microphone not available"}</span>}
      </div>
    </details>
  );
}

export function FlagButton({ itemId }: { itemId: string }) {
  const { user, nodb, lang } = useApp();
  const [done, setDone] = useState(false);
  if (!user || nodb) return null;
  async function report() {
    const note = window.prompt(t("flagPrompt", lang));
    if (!note || !note.trim()) return;
    const r = await fetch("/api/flag", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, note }),
    }).catch(() => null);
    if (r && r.ok) setDone(true);
  }
  return done ? (
    <span className="small muted">{t("flagThanks", lang)}</span>
  ) : (
    <button type="button" className="link small" onClick={report}>
      ⚑ {t("flag", lang)}
    </button>
  );
}
