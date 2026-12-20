import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Download, Headphones, Mic, Monitor, PenLine } from "lucide-react";
import { GUIDES, DISCLAIMER } from "@/lib/zero-to-hero";

export const metadata: Metadata = {
  title: "IELTS Zero to Hero — Module Guides | IELTS Pro Practice",
  description:
    "Beginner start, daily practice and Band 5 to 7.5 step path for Listening, Reading, Writing and Speaking. Free guides + downloadable PDF.",
};

const ICONS = { listening: Headphones, reading: BookOpen, writing: PenLine, speaking: Mic };

export default function ZeroToHeroPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <p className="eyebrow">IELTS Zero to Hero</p>
      <h1 className="mt-4 text-4xl font-black leading-[1.1] sm:text-5xl">
        Beginner to Band 7.5, <span className="text-accent dark:text-accent-light">step by step</span>.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-7 text-muted dark:text-mutedDark">
        How to start each module from zero, what to practise every day, and the
        exact step path from Band 5 to 6.5 to 7.5 — strategies, common mistakes
        and a weekly plan for Listening, Reading, Writing and Speaking.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="/zero-to-hero-ielts-guide.pdf" download className="btn-primary min-h-[52px] px-7 text-base">
          <Download className="h-4 w-4" aria-hidden /> Download PDF guide (free)
        </a>
        <Link href="/learn-english" className="btn-secondary min-h-[52px] px-7 text-base">
          English basics first <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {GUIDES.map((g) => {
          const Icon = ICONS[g.slug];
          return (
            <article key={g.slug} className="card flex flex-col">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold">{g.title} guide</h2>
              <p className="mt-2 flex-1 leading-7 text-muted dark:text-mutedDark">{g.format}</p>
              <p className="mt-2 text-sm leading-6 text-muted dark:text-mutedDark">{g.nepali}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/zero-to-hero/${g.slug}`} className="btn-primary min-h-[48px] px-6">
                  Read guide <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href={g.practiceHref} className="btn-secondary min-h-[48px] px-6">
                  Practise now
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <section className="card mt-12">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
          <Monitor className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="mt-4 text-2xl font-extrabold">IELTS on computer — step by step</h2>
        <p className="mt-2 leading-7 text-muted dark:text-mutedDark">
          Taking the computer test? Booking, check-in, login, screen tools, Listening/Reading/Writing
          on screen, results in 1–5 days — all 8 steps in order, with a quiz and typing-speed practice.
        </p>
        <Link href="/zero-to-hero/computer" className="btn-primary mt-5 min-h-[48px] px-6">
          Computer test guide <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>

      <section className="card-sand mt-12">
        <h2 className="text-2xl font-extrabold">Your daily routine (all modules)</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-7">
          <li><strong>Morning (30 min):</strong> Listening section + transcript study, or Reading passage timed.</li>
          <li><strong>Daytime (30 min):</strong> Writing — plan + one paragraph or full essay on alternate days.</li>
          <li><strong>Evening (30 min):</strong> Speaking recorded aloud + 10 new vocabulary words.</li>
          <li><strong>Saturday:</strong> one full timed mock test. <strong>Sunday:</strong> review mistakes only.</li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-muted dark:text-mutedDark">{DISCLAIMER}</p>
      </section>
    </div>
  );
}
