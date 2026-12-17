"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/lib/content/types";
import type { ItemState } from "@/lib/srs";

export type Progress = {
  version: 1;
  updatedAt: number;
  xp: number;
  streak: { count: number; last: string | null };
  weekXp: Record<string, number>;
  items: Record<string, ItemState>;
  parts: Record<string, number[]>;
  settings: { explain: Lang };
};

export type User = { uid: number; name: string; admin: boolean };

const empty = (): Progress => ({
  version: 1,
  updatedAt: 0,
  xp: 0,
  streak: { count: 0, last: null },
  weekXp: {},
  items: {},
  parts: {},
  settings: { explain: "en" },
});

export function dayKey(d = new Date()) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}

type Ctx = {
  ready: boolean;
  user: User | null;
  nodb: boolean;
  firstUser: boolean;
  familyCode?: string;
  progress: Progress;
  lang: Lang;
  update: (fn: (p: Progress) => Progress) => void;
  addXp: (n: number) => void;
  audio: Map<string, number>;
  refreshAudio: () => Promise<void>;
  refreshMe: () => Promise<void>;
  logout: () => Promise<void>;
};

const AppCtx = createContext<Ctx | null>(null);

const keyFor = (uid: number | null) => `bua:progress:${uid ?? "guest"}`;

function load(uid: number | null): Progress {
  try {
    const raw = localStorage.getItem(keyFor(uid));
    if (raw) return { ...empty(), ...JSON.parse(raw) };
  } catch {}
  return empty();
}

function store(uid: number | null, p: Progress) {
  try {
    localStorage.setItem(keyFor(uid), JSON.stringify(p));
  } catch {}
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [nodb, setNodb] = useState(false);
  const [firstUser, setFirstUser] = useState(false);
  const [familyCode, setFamilyCode] = useState<string | undefined>();
  const [progress, setProgress] = useState<Progress>(empty);
  const [audio, setAudio] = useState<Map<string, number>>(new Map());
  const uidRef = useRef<number | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef<Progress>(progress);

  const pushToServer = useCallback(async (p: Progress) => {
    if (uidRef.current == null) return;
    try {
      const r = await fetch("/api/progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: p }),
      });
      const j = await r.json().catch(() => null);
      if (j && j.ok === false && j.data) {
        // server has newer data (e.g. from the other device)
        const merged = { ...empty(), ...j.data } as Progress;
        latest.current = merged;
        setProgress(merged);
        store(uidRef.current, merged);
      }
    } catch {}
  }, []);

  const refreshAudio = useCallback(async () => {
    try {
      const r = await fetch("/api/audio", { cache: "no-store" });
      const j = await r.json();
      setAudio(new Map((j.ids || []) as [string, number][]));
    } catch {}
  }, []);

  const refreshMe = useCallback(async () => {
    let me: { user: User | null; nodb?: boolean; firstUser?: boolean; familyCode?: string } = { user: null };
    try {
      const r = await fetch("/api/me", { cache: "no-store" });
      me = await r.json();
    } catch {
      // offline: keep whatever we had
      me = { user: user, nodb: nodb };
    }
    setNodb(!!me.nodb);
    setFirstUser(!!me.firstUser);
    setFamilyCode(me.familyCode);
    const u = me.user ?? null;
    setUser(u);
    uidRef.current = u?.uid ?? null;

    let local = load(u?.uid ?? null);
    if (u) {
      try {
        const r = await fetch("/api/progress", { cache: "no-store" });
        const j = await r.json();
        const server = j.data as Progress | null;
        if (server && (server.updatedAt || 0) >= (local.updatedAt || 0)) {
          local = { ...empty(), ...server };
        } else if (!server) {
          // first login on this account: bring along practice done as a guest
          const guest = load(null);
          if ((guest.updatedAt || 0) > (local.updatedAt || 0)) local = { ...guest, updatedAt: Date.now() };
          if (local.updatedAt) pushToServer(local);
        } else {
          pushToServer(local);
        }
      } catch {}
    }
    latest.current = local;
    setProgress(local);
    store(u?.uid ?? null, local);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pushToServer]);

  useEffect(() => {
    refreshMe();
    refreshAudio();
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    const onFocus = () => {
      if (uidRef.current != null) refreshMe();
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refreshMe, refreshAudio]);

  const update = useCallback(
    (fn: (p: Progress) => Progress) => {
      const next = { ...fn(latest.current), updatedAt: Date.now() };
      latest.current = next;
      setProgress(next);
      store(uidRef.current, next);
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => pushToServer(latest.current), 1200);
    },
    [pushToServer]
  );

  const addXp = useCallback(
    (n: number) => {
      update((p) => {
        const today = dayKey();
        const y = new Date();
        y.setDate(y.getDate() - 1);
        const yesterday = dayKey(y);
        let streak = p.streak;
        if (p.streak.last !== today) {
          streak = { count: p.streak.last === yesterday ? p.streak.count + 1 : 1, last: today };
        }
        const weekXp = { ...p.weekXp, [today]: (p.weekXp[today] || 0) + n };
        // keep only the last 14 days
        const keys = Object.keys(weekXp).sort().slice(-14);
        const trimmed: Record<string, number> = {};
        keys.forEach((k) => (trimmed[k] = weekXp[k]));
        return { ...p, xp: p.xp + n, streak, weekXp: trimmed };
      });
    },
    [update]
  );

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    await refreshMe();
  }, [refreshMe]);

  const value = useMemo<Ctx>(
    () => ({
      ready,
      user,
      nodb,
      firstUser,
      familyCode,
      progress,
      lang: progress.settings?.explain || "en",
      update,
      addXp,
      audio,
      refreshAudio,
      refreshMe,
      logout,
    }),
    [ready, user, nodb, firstUser, familyCode, progress, update, addXp, audio, refreshAudio, refreshMe, logout]
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error("useApp outside provider");
  return c;
}
