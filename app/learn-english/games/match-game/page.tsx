import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MATCH_PAIRS } from "@/lib/learn-english";
import MatchGame from "@/components/learn-english/MatchGame";

export const metadata: Metadata = {
  title: "Match Game | Learn English | IELTS Pro Practice",
  description:
    "Flip the cards and pair 12 base verbs with their past forms. Free, no sign-in.",
};

export default function MatchGamePage() {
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
        <span className="text-muted dark:text-mutedDark">Match Game</span>
      </nav>
      <p className="eyebrow mt-6">Learn by playing</p>
      <h1 className="mt-2 text-3xl font-black leading-tight text-ink sm:text-4xl dark:text-inkDark">
        Match Game
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-7 text-muted dark:text-mutedDark">
        Flip the cards and match each base verb with its past form. Find all
        12 pairs as fast as you can.
      </p>
      <div className="mt-6">
        <MatchGame pairs={MATCH_PAIRS} />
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
