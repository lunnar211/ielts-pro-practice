"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, Check, Copy } from "lucide-react";
import {
  MODULE_HREF,
  buildStudyPlan,
  type ModuleKey,
} from "@/lib/study-plan";

const STORAGE_KEY = "ielts-study-plan-inputs";
const BANDS = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
const MODULES: { key: ModuleKey; label: string }[] = [
  { key: "listening", label: "Listening" },
  { key: "reading", label: "Reading" },
  { key: "writing", label: "Writing" },
  { key: "speaking", label: "Speaking" },
];

function todayISO(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function defaultTestDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 56);
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

const inputClass =
  "mt-1.5 w-full min-h-[48px] rounded-[10px] border border-line bg-surface px-3 py-2.5 text-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:border-lineDark dark:bg-surfaceDark dark:text-inkDark";
const labelClass = "block text-sm font-semibold text-ink dark:text-inkDark";

export default function StudyPlanPage() {
  const [testDate, setTestDate] = useState(defaultTestDate);
  const [minutes, setMinutes] = useState(60);
  const [currentBand, setCurrentBand] = useState(5.5);
  const [targetBand, setTargetBand] = useState(6.5);
  const [weakest, setWeakest] = useState<ModuleKey>("writing");
  const [copied, setCopied] = useState(false);
  const [today, setToday] = useState(todayISO);

  // Restore saved inputs (device-only, like attempts and target band).
  useEffect(() => {
    setToday(todayISO());
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Record<string, unknown>;
      if (typeof saved.testDate === "string") setTestDate(saved.testDate);
      if (typeof saved.minutes === "number") setMinutes(saved.minutes);
      if (typeof saved.currentBand === "number") setCurrentBand(saved.currentBand);
      if (typeof saved.targetBand === "number") setTargetBand(saved.targetBand);
      if (
        saved.weakest === "listening" ||
        saved.weakest === "reading" ||
        saved.weakest === "writing" ||
        saved.weakest === "speaking"
      ) {
        setWeakest(saved.weakest);
      }
    } catch {
      // Saved plan unreadable — defaults are fine.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ testDate, minutes, currentBand, targetBand, weakest })
      );
    } catch {
      // localStorage unavailable — plan still works for this visit.
    }
  }, [testDate, minutes, currentBand, targetBand, weakest]);

  const plan = useMemo(
    () =>
      buildStudyPlan({
        testDate,
        minutesPerDay: minutes,
        currentBand,
        targetBand,
        weakest,
        today,
      }),
    [testDate, minutes, currentBand, targetBand, weakest, today]
  );

  async function copyPlan() {
    if (!plan) return;
    const lines = [
      `My IELTS study plan — test ${testDate}, ${plan.daysLeft} days left, target Band ${targetBand.toFixed(1)}`,
      `Phase: ${plan.phase}. ${plan.phaseNote}`,
      "",
      ...plan.days.flatMap((day) => [
        `${day.label} (${day.date}) — ${day.minutes} min`,
        ...day.tasks.map((t) => `  - ${t}`),
      ]),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="eyebrow">Free · no sign-in · saved on this device</p>
      <h1 className="mt-2 flex items-center gap-3 text-3xl font-black tracking-[-0.5px]">
        <CalendarDays className="h-8 w-8 text-accent dark:text-accent-light" aria-hidden />
        IELTS Study Plan
      </h1>
      <p className="mt-3 max-w-3xl leading-7 text-muted dark:text-mutedDark">
        Tell us your test date and how much time you have each day. You get a
        simple plan: what to practise today, tomorrow, and the next two
        weeks. Your weakest module gets extra time. The plan is made on your
        device — nothing is sent anywhere.
      </p>

      <section className="card mt-8" aria-label="Your details">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="test-date" className={labelClass}>
              Test date
            </label>
            <input
              id="test-date"
              type="date"
              value={testDate}
              min={today}
              onChange={(e) => setTestDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="minutes" className={labelClass}>
              Study time each day
            </label>
            <select
              id="minutes"
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              className={inputClass}
            >
              <option value={30}>30 minutes</option>
              <option value={60}>1 hour</option>
              <option value={120}>2 hours</option>
              <option value={180}>3 hours</option>
            </select>
          </div>
          <div>
            <label htmlFor="current-band" className={labelClass}>
              Your band now (guess is OK)
            </label>
            <select
              id="current-band"
              value={currentBand}
              onChange={(e) => setCurrentBand(Number(e.target.value))}
              className={inputClass}
            >
              {BANDS.map((b) => (
                <option key={b} value={b}>
                  Band {b.toFixed(1)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="target-band-plan" className={labelClass}>
              Target band
            </label>
            <select
              id="target-band-plan"
              value={targetBand}
              onChange={(e) => setTargetBand(Number(e.target.value))}
              className={inputClass}
            >
              {BANDS.map((b) => (
                <option key={b} value={b}>
                  Band {b.toFixed(1)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="weakest" className={labelClass}>
              Weakest module
            </label>
            <select
              id="weakest"
              value={weakest}
              onChange={(e) => setWeakest(e.target.value as ModuleKey)}
              className={inputClass}
            >
              {MODULES.map((m) => (
                <option key={m.key} value={m.key}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {!plan ? (
        <p className="card-sand mt-6 leading-7 text-muted dark:text-mutedDark" role="alert">
          Please choose a test date that is today or later, and your plan will
          appear here.
        </p>
      ) : (
        <>
          <section className="card-sand mt-6" aria-label="Plan summary">
            <h2 className="text-xl font-extrabold">
              {plan.daysLeft} day{plan.daysLeft === 1 ? "" : "s"} to your test
              {plan.weeksLeft > 0
                ? ` — about ${plan.weeksLeft} week${plan.weeksLeft === 1 ? "" : "s"}`
                : ""}
            </h2>
            <p className="mt-2 leading-7 text-muted dark:text-mutedDark">
              <strong className="text-ink dark:text-inkDark">{plan.phase}.</strong>{" "}
              {plan.phaseNote}
            </p>
            {plan.honestNote && (
              <p className="mt-3 rounded-[10px] border border-line bg-surface p-4 leading-7 text-muted dark:border-lineDark dark:bg-surfaceDark dark:text-mutedDark">
                {plan.honestNote}
              </p>
            )}
            <button
              type="button"
              onClick={copyPlan}
              className="btn-secondary mt-4 min-h-[48px]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden /> Copy my plan
                </>
              )}
            </button>
          </section>

          <section className="mt-8" aria-label="Day by day plan">
            <h2 className="text-2xl font-extrabold">Your next {plan.days.length} days</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {plan.days.map((day) => (
                <article key={day.date} className="card">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-extrabold">
                      {day.label}
                      <span className="ml-2 text-sm font-semibold text-muted dark:text-mutedDark">
                        {day.date}
                      </span>
                    </h3>
                    <span className="chip shrink-0 bg-sand text-muted dark:bg-sandDark dark:text-mutedDark">
                      {day.minutes} min
                    </span>
                  </div>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted dark:text-mutedDark">
                    {day.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                  {(day.focus === "listening" ||
                    day.focus === "reading" ||
                    day.focus === "writing" ||
                    day.focus === "speaking") && (
                    <Link
                      href={MODULE_HREF[day.focus]}
                      className="mt-4 inline-flex min-h-[44px] items-center font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
                    >
                      Start {day.focus} practice →
                    </Link>
                  )}
                  {day.focus === "mock" && (
                    <Link
                      href="/practice/mock"
                      className="mt-4 inline-flex min-h-[44px] items-center font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
                    >
                      Start the full mock →
                    </Link>
                  )}
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-6 text-muted dark:text-mutedDark">
              After two weeks, come back — the plan moves forward with you.
              Track your bands on the{" "}
              <Link href="/dashboard" className="font-semibold text-accent hover:underline dark:text-accent-light">
                dashboard
              </Link>{" "}
              and check what marks you need with the{" "}
              <Link href="/calculator" className="font-semibold text-accent hover:underline dark:text-accent-light">
                score calculator
              </Link>
              .
            </p>
          </section>
        </>
      )}
    </div>
  );
}
