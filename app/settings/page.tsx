"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";
import { t } from "@/lib/i18n";

export default function SettingsPage() {
  const { lang, update, user, logout, nodb, familyCode } = useApp();
  return (
    <div className="stack">
      <section className="hero">
        <h1>⚙️ {t("settings", lang)}</h1>
      </section>
      <div className="card">
        <h2 className="section-title">{t("explainIn", lang)}</h2>
        <div className="seg">
          {(["en", "af"] as const).map((l) => (
            <button
              key={l}
              className={lang === l ? "active" : ""}
              onClick={() => update((p) => ({ ...p, settings: { ...p.settings, explain: l } }))}
            >
              {l === "en" ? "English" : "Afrikaans"}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">{lang === "af" ? "Rekening" : "Account"}</h2>
        {user ? (
          <>
            <p>
              {lang === "af" ? "Aangeteken as" : "Logged in as"} <strong>{user.name}</strong>
              {user.admin && <span className="pill">admin</span>}
            </p>
            {user.admin && familyCode && (
              <p>
                {lang === "af" ? "Familiekode (deel dit met jou familie):" : "Family code (share it with your family):"}{" "}
                <code className="code">{familyCode}</code>
              </p>
            )}
            <button className="btn ghost" onClick={logout}>
              {t("logout", lang)}
            </button>
          </>
        ) : nodb ? (
          <p className="muted">{t("nodbNote", lang)}</p>
        ) : (
          <Link className="btn primary" href="/login">
            {t("login", lang)}
          </Link>
        )}
      </div>

      <div className="card">
        <h2 className="section-title">📱 {lang === "af" ? "Op jou foon" : "On your phone"}</h2>
        <p className="small">{t("install", lang)}</p>
        <p className="small muted">
          {lang === "af"
            ? "Op 'n iPhone: maak dit oop in Safari, tik die Deel-knoppie en dan \"Voeg by tuisskerm\"."
            : "On iPhone: open it in Safari, tap the Share button, then \"Add to Home Screen\"."}
        </p>
      </div>

      <div className="card">
        <h2 className="section-title">ℹ️ {lang === "af" ? "Oor Bua" : "About Bua"}</h2>
        <p className="small">
          {lang === "af"
            ? "Bua beteken \"praat\" in Sesotho. Die lesse gebruik die Suid-Afrikaanse spelling van Sesotho. Dit is 'n eerste weergawe; vra 'n moedertaalspreker om dit na te gaan en gebruik \"Lyk iets verkeerd?\" om foute aan te meld."
            : "Bua means \"speak\" in Sesotho. The lessons use South African Sesotho spelling. This is a first draft; ask a first-language speaker to check it, and use \"Something looks wrong?\" to report mistakes."}
        </p>
      </div>
    </div>
  );
}
