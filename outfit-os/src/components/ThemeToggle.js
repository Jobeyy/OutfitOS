"use client";

import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggle() {
  const { theme, setTheme, mounted } = useTheme();

  if (!mounted) return null; // avoids mismatch on first render

  const next =
    theme === "dark" ? "light" :
    theme === "light" ? "system" :
    "dark";

  return (
    <button
      onClick={() => setTheme(next)}
      className="rounded-xl border border-black/10 bg-background px-3 py-2 text-sm text-text hover:opacity-90"
      title="Toggle theme (Light → System → Dark)"
    >
      Theme: {theme}
    </button>
  );
}
