import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Monitor } from "lucide-react";
import ComputerIelts from "@/components/ComputerIelts";
import { DISCLAIMER } from "@/lib/zero-to-hero";

export const metadata: Metadata = {
  title: "IELTS on Computer — Zero to Hero Step by Step | IELTS Pro Practice",
  description:
    "Computer-delivered IELTS step by step: booking, test-day check-in, login, screen tools, Listening/Reading/Writing on screen, Speaking, results in 1–5 days, quiz and typing practice.",
};

export default function ComputerIeltsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/zero-to-hero" className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent hover:underline dark:text-accent-light">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Zero to Hero guides
      </Link>
      <p className="eyebrow mt-4 flex items-center gap-2"><Monitor className="h-4 w-4" aria-hidden /> IELTS on computer</p>
      <h1 className="mt-3 text-4xl font-black leading-[1.1] sm:text-5xl">
        Computer IELTS, <span className="text-accent dark:text-accent-light">zero to hero</span>
      </h1>
      <p className="mt-5 text-lg leading-7 text-muted dark:text-mutedDark">
        All steps in order: book → check-in → login → Listening, Reading, Writing on screen →
        Speaking face-to-face → results in 1–5 days. Same questions and marking as paper —
        only typing and screen tools are different. Tick each step, take the quiz, practise typing.
      </p>
      <p className="mt-3 leading-7 text-muted dark:text-mutedDark">
        नेपालीमा: computer test ma answer sidhai screen ma type garnu parchha. Listening ma pachhi
        sarne extra time hudaina, Writing ma word count screen mai dekhchha, result 1–5 din ma aauchha.
      </p>

      <ComputerIelts />

      <section className="card-sand mt-12">
        <h2 className="text-2xl font-extrabold">Now practise like the real computer test</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/practice/listening" className="btn-primary min-h-[48px] px-6">Listening practice <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <Link href="/practice/reading" className="btn-secondary min-h-[48px] px-6">Reading practice</Link>
          <Link href="/practice/writing" className="btn-secondary min-h-[48px] px-6">Writing practice</Link>
          <Link href="/exams" className="btn-secondary min-h-[48px] px-6">Full mock test</Link>
        </div>
        <p className="mt-5 text-sm leading-6 text-muted dark:text-mutedDark">{DISCLAIMER}</p>
      </section>
    </div>
  );
}
