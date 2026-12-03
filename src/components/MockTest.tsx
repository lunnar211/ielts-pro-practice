"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import ListeningExam, { type ModuleResult } from "@/components/ListeningExam";
import ReadingExam from "@/components/ReadingExam";
import SpeakingExam from "@/components/SpeakingExam";
import WritingExam from "@/components/WritingExam";
import { overallBand } from "@/lib/bands";
import { MOCK_PREFIX } from "@/lib/attempts";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { IELTSTest } from "@/lib/types";

const STEPS = [
  { module: "listening", label: "Listening", time: "30 + 10 min" },
  { module: "reading", label: "Reading", time: "60 min" },
  { module: "writing", label: "Writing", time: "60 min" },
  { module: "speaking", label: "Speaking", time: "11–14 min" },
] as const;

type ModuleKey = "listening" | "reading" | "writing" | "speaking";

export default function MockTest({ test }: { test: IELTSTest }) {
  const [step, setStep] = useState(0);
  const [bands, setBands] = useState<Partial<Record<ModuleKey, number>>>({});
  const [finished, setFinished] = useState(false);
  const bandsRef = useRef<Partial<Record<ModuleKey, number>>>({});

  const handleComplete = useCallback(
    async (result: ModuleResult) => {
      const next = { ...bandsRef.current, [result.module]: result.band };
      bandsRef.current = next;
      setBands(next);
      if (
        next.listening !== undefined &&
        next.reading !== undefined &&
        next.writing !== undefined &&
        next.speaking !== undefined
      ) {
        const overall = overallBand(
          next.listening,
          next.reading,
          next.writing,
          next.speaking
        );
        try {
          window.localStorage.setItem(
            `${MOCK_PREFIX}${test.id}`,
            JSON.stringify({
              testId: test.id,
              module: "mock",
              band: overall,
              bands: next,
              savedAt: new Date().toISOString(),
            })
          );
        } catch {
          // The per-module attempts are already saved; the mock summary is a bonus.
        }
        // Logged-in users: also save the mock summary to the account, so
        // it appears in the dashboard alongside the module attempts.
        try {
          if (isSupabaseConfigured()) {
            const supabase = createClient();
            const {
              data: { session },
            } = await supabase.auth.getSession();
            if (session?.user) {
              await supabase.from("test_attempts").insert({
                user_id: session.user.id,
                test_id: test.id,
                module: "mock",
                band: overall,
                answers: {},
                feedback: { bands: next },
              });
            }
          }
        } catch {
          // Local copy above is the backup; a failed account save is not fatal.
        }
        setFinished(true);
        return;
      }
      setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    },
    [test.id]
  );

  if (finished && bands.listening !== undefined && bands.reading !== undefined && bands.writing !== undefined && bands.speaking !== undefined) {
    const overall = overallBand(bands.listening, bands.reading, bands.writing, bands.speaking);
    const rows: { label: string; band: number }[] = [
      { label: "Listening", band: bands.listening },
      { label: "Reading", band: bands.reading },
      { label: "Writing", band: bands.writing },
      { label: "Speaking", band: bands.speaking },
    ];
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl font-bold text-ink dark:text-inkDark">
          Mock test complete — {test.title}
        </h1>
        <p className="mt-1 text-muted dark:text-mutedDark">
          {test.track === "academic" ? "Academic" : "General Training"} · all four modules
        </p>

        <div className="mt-6 rounded-2xl border border-line bg-surface p-6 text-center dark:border-lineDark dark:bg-surfaceDark">
          <p className="text-sm text-muted dark:text-mutedDark">Overall band</p>
          <p className="mt-1 font-mono text-5xl font-bold">{overall.toFixed(1)}</p>
          <p className="mt-2 text-sm text-muted dark:text-mutedDark">
            Mean of the four module bands, rounded to the nearest half band.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {rows.map((row) => (
            <div
              key={row.label}
              className="rounded-2xl border border-line bg-surface p-4 text-center dark:border-lineDark dark:bg-surfaceDark"
            >
              <p className="text-sm text-muted dark:text-mutedDark">{row.label}</p>
              <p className="mt-1 font-mono text-2xl font-bold">{row.band.toFixed(1)}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 rounded-[10px] border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          AI estimate for practice only, not an official IELTS result. Writing
          and Speaking bands are AI estimates; Listening and Reading are marked
          against the answer key.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="btn-primary"
          >
            View my dashboard
          </Link>
          <Link
            href="/practice/mock"
            className="btn-secondary"
          >
            Take another mock test
          </Link>
        </div>
      </div>
    );
  }

  const current = STEPS[step];
  return (
    <div>
      <div className="mx-auto max-w-4xl px-4 pt-8">
        <p className="text-sm font-medium text-muted dark:text-mutedDark">
          Full mock test — {test.title} · about 2h 45m in total, no pausing
        </p>
        <ol className="mt-3 flex flex-wrap gap-2" aria-label="Mock test progress">
          {STEPS.map((item, index) => {
            const done = bands[item.module] !== undefined;
            const active = index === step;
            return (
              <li
                key={item.module}
                className={`flex-1 min-w-28 rounded-[10px] border px-3 py-2 text-sm ${
                  active
                    ? "border-accent bg-accent-tint font-semibold text-accent-hover dark:border-accent-light dark:bg-accent-tintDark dark:text-accent-light"
                    : done
                      ? "border-green-300 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-950/40 dark:text-green-300"
                      : "border-line bg-surface text-muted dark:border-lineDark dark:bg-surfaceDark dark:text-mutedDark"
                }`}
                aria-current={active ? "step" : undefined}
              >
                Step {index + 1} of {STEPS.length} — {item.label}
                <span className="block text-xs font-normal">
                  {item.time}
                  {done ? ` · Band ${bands[item.module]?.toFixed(1)}` : ""}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-sm text-muted dark:text-mutedDark">
          Each module submits straight into the next one. Your per-module
          results are saved as usual — review them on your dashboard after the
          mock.
        </p>
      </div>

      {current.module === "listening" && (
        <ListeningExam test={test} onComplete={handleComplete} />
      )}
      {current.module === "reading" && (
        <ReadingExam test={test} onComplete={handleComplete} />
      )}
      {current.module === "writing" && (
        <WritingExam test={test} onComplete={handleComplete} />
      )}
      {current.module === "speaking" && (
        <SpeakingExam test={test} onComplete={handleComplete} />
      )}
    </div>
  );
}
