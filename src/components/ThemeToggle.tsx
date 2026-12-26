"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains("dark"));
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const followSystem = () => {
      let saved = null;
      try { saved = localStorage.getItem("soto-theme"); } catch {}
      if (saved !== "light" && saved !== "dark") {
        document.documentElement.classList.toggle("dark", media.matches);
      }
      sync();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === "soto-theme" || event.key === null) {
        followSystem();
        if (event.newValue === "light" || event.newValue === "dark") {
          document.documentElement.classList.toggle("dark", event.newValue === "dark");
          sync();
        }
      }
    };
    sync();
    media.addEventListener("change", followSystem);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", followSystem);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.add("theme-changing");
    document.documentElement.classList.toggle("dark", next);
    window.setTimeout(() => document.documentElement.classList.remove("theme-changing"), 300);
    setDark(next);
    try { localStorage.setItem("soto-theme", next ? "dark" : "light"); } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Dark mode active. Switch to light mode" : "Light mode active. Switch to dark mode"}
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="theme-toggle relative h-10 w-10 shrink-0 rounded-xl border border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 hover:border-[#FF6B00]/60 hover:text-[#FF6B00] dark:hover:text-[#FF8533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 active:scale-95"
    >
      <Sun aria-hidden="true" className="theme-sun absolute left-2.5 top-2.5 h-[18px] w-[18px]" />
      <Moon aria-hidden="true" className="theme-moon absolute left-2.5 top-2.5 h-[18px] w-[18px]" />
    </button>
  );
}
