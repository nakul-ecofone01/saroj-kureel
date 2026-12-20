"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Locale } from "@/data/site";

type FontScale = "sm" | "md" | "lg";

interface PortalContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  fontScale: FontScale;
  setFontScale: (s: FontScale) => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

const SCALE_MAP: Record<FontScale, string> = {
  sm: "90%",
  md: "100%",
  lg: "112.5%",
};

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === "sk-locale" || e.key === "sk-font-scale") cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}
function notify() {
  for (const cb of listeners) cb();
}

function getLocaleSnapshot(): Locale {
  try {
    const val = localStorage.getItem("sk-locale");
    return val === "en" ? "en" : "hi";
  } catch {
    return "hi";
  }
}

function getFontScaleSnapshot(): FontScale {
  try {
    const val = localStorage.getItem("sk-font-scale");
    return val === "sm" || val === "lg" ? val : "md";
  } catch {
    return "md";
  }
}

export function PortalProviders({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getLocaleSnapshot, () => "hi" as Locale);
  const fontScale = useSyncExternalStore(subscribe, getFontScaleSnapshot, () => "md" as FontScale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.style.fontSize = SCALE_MAP[fontScale];
  }, [fontScale]);

  const setLocale = (next: Locale) => {
    try {
      localStorage.setItem("sk-locale", next);
    } catch {
      // noop
    }
    notify();
  };

  const setFontScale = (next: FontScale) => {
    try {
      localStorage.setItem("sk-font-scale", next);
    } catch {
      // noop
    }
    notify();
  };

  return (
    <PortalContext.Provider value={{ locale, setLocale, fontScale, setFontScale }}>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error("usePortal must be used within PortalProviders");
  return ctx;
}
