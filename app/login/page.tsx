"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/AppProvider";
import { t } from "@/lib/i18n";

const errors: Record<string, { en: string; af: string }> = {
  login: { en: "Wrong username or password.", af: "Verkeerde gebruikersnaam of wagwoord." },
  code: { en: "That family code isn't right. Ask the family admin for it.", af: "Daardie familiekode is nie reg nie. Vra die familie-admin daarvoor." },
  taken: { en: "That username is already taken.", af: "Daardie gebruikersnaam is reeds geneem." },
  username: { en: "Username: 3–30 letters or numbers, no spaces.", af: "Gebruikersnaam: 3–30 letters of syfers, geen spasies nie." },
  password: { en: "Password must be at least 6 characters.", af: "Wagwoord moet ten minste 6 karakters wees." },
  name: { en: "Please enter your name.", af: "Vul asseblief jou naam in." },
  nodb: { en: "Family accounts aren't switched on yet (no database connected).", af: "Familie-rekenings is nog nie aangeskakel nie (geen databasis gekoppel nie)." },
  server: { en: "Something went wrong. Try again.", af: "Iets het verkeerd geloop. Probeer weer." },
};

export default function LoginPage() {
  const { lang, firstUser, refreshMe, nodb } = useApp();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">(firstUser ? "signup" : "login");
  const [form, setForm] = useState({ name: "", username: "", password: "", code: "" });
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (firstUser) setMode("signup");
  }, [firstUser]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    const r = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : { error: "server" };
    setBusy(false);
    if (r && r.ok) {
      await refreshMe();
      router.push("/");
    } else setErr(j.error || "server");
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="stack narrow">
      <section className="hero">
        <h1>{mode === "login" ? t("login", lang) : t("signup", lang)}</h1>
        {mode === "signup" && firstUser && (
          <p>
            {lang === "af"
              ? "Jy is die eerste lid. Jy word die familie-admin en kry 'n familiekode om met die ander te deel."
              : "You're the first member. You'll become the family admin and get a family code to share with the others."}
          </p>
        )}
      </section>
      {nodb && <div className="banner">{errors.nodb[lang]}</div>}
      <form className="card form" onSubmit={submit}>
        {mode === "signup" && (
          <label>
            {lang === "af" ? "Jou naam" : "Your name"}
            <input value={form.name} onChange={set("name")} autoComplete="given-name" required />
          </label>
        )}
        <label>
          {lang === "af" ? "Gebruikersnaam" : "Username"}
          <input value={form.username} onChange={set("username")} autoCapitalize="off" autoComplete="username" required />
        </label>
        <label>
          {lang === "af" ? "Wagwoord" : "Password"}
          <input type="password" value={form.password} onChange={set("password")} autoComplete={mode === "login" ? "current-password" : "new-password"} required />
        </label>
        {mode === "signup" && !firstUser && (
          <label>
            {lang === "af" ? "Familiekode" : "Family code"}
            <input value={form.code} onChange={set("code")} autoCapitalize="characters" placeholder="BUA-XXXXXX" required />
          </label>
        )}
        {err && <p className="bad small">{(errors[err] || errors.server)[lang]}</p>}
        <button className="btn primary wide" disabled={busy || nodb}>
          {busy ? "…" : mode === "login" ? t("login", lang) : t("signup", lang)}
        </button>
        <button type="button" className="link small center" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
          {mode === "login"
            ? lang === "af" ? "Nuut hier? Skep 'n rekening" : "New here? Create an account"
            : lang === "af" ? "Het reeds 'n rekening? Teken aan" : "Already have an account? Log in"}
        </button>
      </form>
    </div>
  );
}
