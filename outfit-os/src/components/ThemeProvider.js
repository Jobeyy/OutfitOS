"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);

function applyTheme(theme) {
  const root = document.documentElement; // <html>
  if (theme === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}

export function ThemeProvider({ children, defaultTheme = "system" }) {
  const [theme, setTheme] = useState(defaultTheme); // "light" | "dark" | "system"
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Load saved theme preference
    const saved = localStorage.getItem("theme");
    const initial = saved || defaultTheme;
    setTheme(initial);
    setMounted(true);
  }, [defaultTheme]);

  useEffect(() => {
    if (!mounted) return;

    localStorage.setItem("theme", theme);

    if (theme === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");

      const setFromSystem = () => applyTheme(mq.matches ? "dark" : "light");
      setFromSystem();

      const handler = () => setFromSystem();
      mq.addEventListener?.("change", handler);

      return () => mq.removeEventListener?.("change", handler);
    }

    applyTheme(theme);
  }, [theme, mounted]);

  const value = useMemo(() => ({ theme, setTheme, mounted }), [theme, mounted]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
