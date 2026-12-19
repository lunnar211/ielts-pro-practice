"use client";

import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";

/** Course progress from the same localStorage keys MarkDoneButton writes. */
export default function CourseProgress({ slugs }: { slugs: string[] }) {
  const [done, setDone] = useState<number | null>(null);

  useEffect(() => {
    try {
      setDone(slugs.filter((s) => localStorage.getItem(`ielts-learn-done:${s}`) === "1").length);
    } catch {
      setDone(0);
    }
  }, [slugs]);

  const total = slugs.length;
  const pct = done === null || total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="card mt-8" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 font-extrabold text-ink dark:text-inkDark">
          <Trophy className="h-5 w-5 text-terra dark:text-terra-light" aria-hidden />
          Your progress
        </p>
        <p className="text-sm font-semibold text-muted dark:text-mutedDark">
          {done === null ? "Loading…" : `${done} of ${total} lessons done (${pct}%)`}
        </p>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-line dark:bg-lineDark" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-accent transition-all duration-500 dark:bg-accent-light" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 text-sm text-muted dark:text-mutedDark">
        {done === total && total > 0
          ? "Course complete — now practise Speaking and Writing every day. राम्रो काम!"
          : "Finish a lesson, tap “Mark as done”, and your progress saves on this device. एक-एक गरेर अगाडि बढ्नुहोस्।"}
      </p>
    </div>
  );
}
