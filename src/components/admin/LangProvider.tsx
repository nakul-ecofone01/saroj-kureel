"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import type { AdminLang } from "@/lib/adminFormat";
import { getAdminCopy, type AdminCopy } from "@/lib/adminI18n";

const STORAGE_KEY = "karyalaya_admin_lang";
const LANG_EVENT = "karyalaya-admin-lang-change";

interface LangContextValue {
  lang: AdminLang;
  setLang: (next: AdminLang) => void;
  t: AdminCopy;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  t: getAdminCopy("en"),
});

function subscribeLang(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(LANG_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(LANG_EVENT, cb);
  };
}

export function LangProvider({
  children,
  initialLang = "en",
}: {
  children: React.ReactNode;
  initialLang?: AdminLang;
}) {
  const lang = useSyncExternalStore<AdminLang>(
    subscribeLang,
    () => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "en" || saved === "hi") return saved;
      } catch {
        // Ignore storage access errors
      }
      return initialLang;
    },
    () => initialLang
  );

  const setLang = (next: AdminLang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: getAdminCopy(lang) }}>
      {children}
    </LangContext.Provider>
  );
}

export function useAdminLang(): LangContextValue {
  return useContext(LangContext);
}
