import Link from "next/link";
import { listTests } from "@/lib/seed";

export default function WritingPracticePage() {
  const tests = listTests();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-2xl font-bold">Writing practice</h1>
      <p className="mt-3 text-muted dark:text-mutedDark">
        Full Writing tests, timed at 60 minutes: Task 1 (at least 150 words,
        about 20 minutes) and Task 2 (at least 250 words, about 40 minutes).
        Get an AI examiner report with a band for each criterion, corrections,
        vocabulary upgrades and a Band 7+ model answer.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {tests.map((test) => (
          <article
            key={test.id}
            className="rounded-2xl border border-line bg-surface p-6 dark:border-lineDark dark:bg-surfaceDark"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-accent dark:text-accent-light">
              {test.track === "academic" ? "Academic" : "General Training"}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{test.title}</h2>
            <p className="mt-2 text-sm text-muted dark:text-mutedDark">
              Task 1 · {test.writing.task1.type} · Task 2 · essay
            </p>
            <p className="mt-1 text-sm text-muted dark:text-mutedDark">
              2 tasks · 60 minutes · AI marking
            </p>
            <Link
              href={`/practice/writing/${test.id}`}
              className="mt-5 inline-block rounded-[10px] bg-accent px-4 py-2 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring"
            >
              Start test
            </Link>
          </article>
        ))}
      </div>

      <Link
        href="/practice"
        className="mt-8 inline-block text-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring dark:text-accent-light"
      >
        ← Back to practice
      </Link>
    </div>
  );
}
