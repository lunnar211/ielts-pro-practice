import Link from "next/link";
import { listTests } from "@/lib/seed";

export default function MockPickerPage() {
  const tests = listTests();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold text-ink dark:text-inkDark">
        Full Mock Test
      </h1>
      <p className="mt-2 max-w-2xl text-muted dark:text-mutedDark">
        All four modules back to back in real test order — Listening, Reading,
        Writing, Speaking — with one combined overall band at the end.
      </p>
      <p className="mt-2 max-w-2xl rounded-[10px] border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        The full mock takes about 2h 45m. Set aside uninterrupted time and
        treat it like the real exam: no pausing, no replaying the audio, and
        each module submits straight into the next one.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {tests.map((test) => (
          <article
            key={test.id}
            className="rounded-2xl border border-line bg-surface p-6 dark:border-lineDark dark:bg-surfaceDark"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-accent dark:text-accent-light">
              {test.track === "academic" ? "Academic" : "General Training"}
            </p>
            <h2 className="mt-2 text-lg font-semibold text-ink dark:text-inkDark">
              {test.title}
            </h2>
            <p className="mt-2 text-sm text-muted dark:text-mutedDark">
              Listening 30 + 10 min · Reading 60 min · Writing 60 min ·
              Speaking 11–14 min
            </p>
            <Link
              href={`/practice/mock/${test.id}`}
              className="mt-4 inline-block rounded-[10px] bg-accent px-4 py-2 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring"
            >
              Start full mock test
            </Link>
          </article>
        ))}
      </div>

      <Link
        href="/practice"
        className="mt-8 inline-block text-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring dark:text-accent-light"
      >
        ← Back to Practice
      </Link>
    </div>
  );
}
