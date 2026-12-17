"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "./AppProvider";
import { t } from "@/lib/i18n";

export function Nav() {
  const path = usePathname();
  const { lang } = useApp();
  const links = [
    { href: "/", icon: "🏠", label: t("home", lang) },
    { href: "/review", icon: "🔁", label: t("review", lang) },
    { href: "/phrases", icon: "📖", label: lang === "af" ? "Frases" : "Phrases" },
    { href: "/family", icon: "👨‍👩‍👧", label: t("family", lang) },
    { href: "/settings", icon: "⚙️", label: t("settings", lang) },
  ];
  if (path.includes("/learn")) return null;
  return (
    <nav className="tabbar">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={path === l.href ? "active" : ""}>
          <span className="ti">{l.icon}</span>
          <span className="tl">{l.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export function TopBar() {
  const { progress, user, lang } = useApp();
  return (
    <header className="topbar">
      <Link href="/" className="brand">
        <span className="logo">Bua</span>
        <span className="tag">{t("appTagline", lang)}</span>
      </Link>
      <div className="stats">
        <span title={t("streak", lang)}>🔥 {progress.streak.count}</span>
        <span title="XP">⭐ {progress.xp}</span>
        {user && <span className="avatar" title={user.name}>{user.name.slice(0, 1).toUpperCase()}</span>}
      </div>
    </header>
  );
}
