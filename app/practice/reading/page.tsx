import Link from "next/link";
import { listTests } from "@/lib/seed";

export default function ReadingPracticePage() {
  const tests = listTests();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-2xl font-bold">Reading practice</h1>
      <p className="mt-3 text-muted dark:text-mutedDark">
        Full Reading tests, timed at 60 minutes. Read the passages, answer all
        40 questions, and get your band score with a question-by-question
        review.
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
              40 questions · 60 minutes
            </p>
            <p className="mt-1 text-sm text-muted dark:text-mutedDark">
              {test.reading.passages.length} passages
            </p>
            <Link
              href={`/practice/reading/${test.id}`}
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
