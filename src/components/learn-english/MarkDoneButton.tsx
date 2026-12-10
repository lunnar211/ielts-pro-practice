"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2 } from "lucide-react";

/**
 * "Mark as done" toggle for a lesson. Persists in localStorage under
 * ielts-learn-done:<slug>. Guarded like the Header's localStorage use
 * — if storage is unavailable, the toggle is session-only.
 */
export default function MarkDoneButton({ slug }: { slug: string }) {
  const key = `ielts-learn-done:${slug}`;
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      setDone(localStorage.getItem(key) === "1");
    } catch {
      // localStorage unavailable — toggle is session-only.
    }
  }, [key]);

  function toggle() {
    const next = !done;
    setDone(next);
    try {
      if (next) {
        localStorage.setItem(key, "1");
      } else {
        localStorage.removeItem(key);
      }
    } catch {
      // localStorage unavailable — toggle is session-only.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={done}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring ${
        done
          ? "border-okBorder bg-okBg text-okText dark:border-okBorderDark dark:bg-okBgDark dark:text-okTextDark"
          : "border-line bg-surface text-accent hover:bg-accent-tint dark:border-lineDark dark:bg-surfaceDark dark:text-accent-light dark:hover:bg-accent-tintDark"
      }`}
    >
      {done ? (
        <>
          <CheckCircle2 className="h-4 w-4" aria-hidden /> Done — tap to undo
        </>
      ) : (
        <>
          <Check className="h-4 w-4" aria-hidden /> Mark as done
        </>
      )}
    </button>
  );
}
