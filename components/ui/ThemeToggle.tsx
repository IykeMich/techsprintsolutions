"use client";

import { useEffect, useState } from "react";
import { cn } from "@/components/lib/cn";

type Theme = "blue" | "teal";

const STORAGE_KEY = "ts-theme";

const themes: { id: Theme; label: string; swatch: string; ring: string }[] = [
  {
    id: "blue",
    label: "Modern Blue",
    swatch: "bg-blue-500",
    ring: "ring-blue-400/80",
  },
  {
    id: "teal",
    label: "Teal Forest",
    swatch: "bg-teal-500",
    ring: "ring-teal-400/80",
  },
];

export default function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("blue");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored =
      (typeof window !== "undefined"
        ? (localStorage.getItem(STORAGE_KEY) as Theme | null)
        : null) ?? null;
    if (stored === "blue" || stored === "teal") {
      setTheme(stored);
    } else {
      const current = document.documentElement.dataset.theme;
      if (current === "blue" || current === "teal") setTheme(current);
    }
    setMounted(true);
  }, []);

  const select = (next: Theme) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage may be unavailable (private mode) — ignore
    }
  };

  return (
    <div
      role="group"
      aria-label="Theme selector"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-night-border bg-night-card/70 p-1 backdrop-blur-sm",
        className,
      )}
    >
      {themes.map((t) => {
        const active = mounted && theme === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => select(t.id)}
            aria-pressed={active}
            aria-label={`Switch to ${t.label} theme`}
            title={t.label}
            className={cn(
              "relative inline-flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300",
              active
                ? cn("ring-1", t.ring, "bg-night-elev")
                : "hover:bg-night-elev/60",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-3 w-3 rounded-full transition-transform duration-300",
                t.swatch,
                active ? "scale-110" : "scale-90 opacity-70",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
