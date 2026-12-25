"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ChevronDown, GraduationCap, Moon, Sun, Type } from "lucide-react";

const PRIMARY_LINKS = [
  { href: "/practice", label: "Practice" },
  { href: "/learn-english", label: "Learn English" },
  { href: "/speaking-rooms", label: "Speaking" },
  { href: "/calculator", label: "Calculator" },
  { href: "/dashboard", label: "Dashboard" },
];
const MORE_LINKS = [
  { href: "/exams", label: "More Exams" },
  { href: "/learn-game", label: "English Quest" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/ai-speaking-partner", label: "AI Partner" },
  { href: "/resources", label: "Resources" },
  { href: "/band-descriptors", label: "Band Guide" },
];
const NAV_LINKS = [...PRIMARY_LINKS, ...MORE_LINKS];

const iconBtn =
  "flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] border border-line p-3 text-muted hover:bg-sand focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:border-lineDark dark:text-mutedDark dark:hover:bg-sandDark";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      setLargeText(localStorage.getItem("ielts-large-text") === "1");
    } catch {
      // localStorage unavailable — large-text stays off.
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("large-text", largeText);
    try {
      localStorage.setItem("ielts-large-text", largeText ? "1" : "0");
    } catch {
      // localStorage unavailable — preference is session-only.
    }
  }, [largeText]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur dark:border-lineDark dark:bg-paperDark/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 rounded-[10px] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white dark:bg-accent-light dark:text-[#042F2E]">
            <GraduationCap className="h-6 w-6" aria-hidden />
          </span>
          <span className="font-display text-lg font-extrabold leading-6 text-ink dark:text-inkDark">
            IELTS{" "}
            <span className="text-accent dark:text-accent-light">Pro Practice</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {PRIMARY_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center rounded-[10px] px-3 text-sm font-semibold text-muted hover:bg-sand hover:text-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-mutedDark dark:hover:bg-sandDark dark:hover:text-accent-light"
            >
              {link.label}
            </Link>
          ))}
          <details className="group relative">
            <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1 rounded-[10px] px-3 text-sm font-semibold text-muted hover:bg-sand hover:text-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-mutedDark dark:hover:bg-sandDark dark:hover:text-accent-light [&::-webkit-details-marker]:hidden">
              More <ChevronDown className="h-4 w-4" aria-hidden />
            </summary>
            <div className="absolute right-0 top-full z-50 mt-1 min-w-48 rounded-xl border border-line bg-paper p-1.5 shadow-lg dark:border-lineDark dark:bg-paperDark">
              {MORE_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="flex min-h-[44px] items-center rounded-[10px] px-3 text-sm font-semibold text-muted hover:bg-sand hover:text-accent dark:text-mutedDark dark:hover:bg-sandDark dark:hover:text-accent-light">
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLargeText((v) => !v)}
            aria-pressed={largeText}
            aria-label="Toggle large text"
            title="Large text (accessibility)"
            className={iconBtn}
          >
            <Type className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle dark mode"
            title="Toggle dark / light mode"
            className={iconBtn}
          >
            {mounted && theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <nav
        className="flex items-center gap-1 overflow-x-auto border-t border-line px-4 py-1.5 lg:hidden dark:border-lineDark"
        aria-label="Main navigation (mobile)"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-[10px] px-3 text-sm font-semibold text-muted hover:bg-sand hover:text-accent dark:text-mutedDark dark:hover:bg-sandDark dark:hover:text-accent-light"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
