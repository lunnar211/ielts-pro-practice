import Link from "next/link";
import { listTests } from "@/lib/seed";

export default function ListeningPracticePage() {
  const tests = listTests();
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-2xl font-bold text-ink dark:text-inkDark">
        Listening practice
      </h1>
      <p className="mt-3 text-muted dark:text-mutedDark">
        Each test has 4 sections and 40 questions: 30 minutes of listening
        plus 10 minutes to transfer your answers. Each recording plays once,
        just like the real test.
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
              40 questions · 30 min + 10 min transfer
            </p>
            <Link
              href={`/practice/listening/${test.id}`}
              className="mt-4 inline-block rounded-[10px] bg-accent px-4 py-2 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring"
            >
              Start Listening test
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
