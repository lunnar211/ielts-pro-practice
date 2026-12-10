import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TENSE_QUIZ } from "@/lib/learn-english";
import QuizGame from "@/components/learn-english/QuizGame";

export const metadata: Metadata = {
  title: "Verb Tense Quiz | Learn English | IELTS Pro Practice",
  description:
    "15 questions — pick the right tense for every sentence. Free, no sign-in.",
};

export default function TenseQuizPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm">
        <Link
          href="/learn-english"
          className="inline-flex min-h-[44px] items-center font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
        >
          Learn English
        </Link>
        <ChevronRight className="h-4 w-4 text-muted dark:text-mutedDark" aria-hidden />
        <span className="text-muted dark:text-mutedDark">Tense Quiz</span>
      </nav>
      <p className="eyebrow mt-6">Learn by playing</p>
      <h1 className="mt-2 text-3xl font-black leading-tight text-ink sm:text-4xl dark:text-inkDark">
        Verb Tense Quiz
      </h1>
      <div className="mt-6">
        <QuizGame
          title="Verb Tense Quiz"
          intro="15 questions, one at a time. Choose the right tense for each sentence — you will see the answer and the reason straight away."
          questions={TENSE_QUIZ}
        />
      </div>
      <p className="mt-8 text-center">
        <Link
          href="/learn-english"
          className="inline-flex min-h-[44px] items-center font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
        >
          Back to Learn English
        </Link>
      </p>
    </div>
  );
}
