import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Gamepad2, PenLine, Play, Trophy } from "lucide-react";
import { LESSONS } from "@/lib/learn-english";
import CourseProgress from "@/components/learn-english/CourseProgress";

export const metadata: Metadata = {
  title: "Learn English — Zero to Hero | IELTS Pro Practice",
  description:
    "Verbs, tenses, modals and phrasal verbs, step by step from zero — with pictures, timelines and games. Free, no sign-in.",
};

const GROUPS: { heading: string; steps: [number, number] }[] = [
  { heading: "The basics", steps: [1, 2] },
  { heading: "Tenses", steps: [3, 11] },
  { heading: "Go further", steps: [12, 17] },
  { heading: "Use it: sentences, speaking & Band 6+", steps: [18, 20] },
];

const GAMES = [
  {
    icon: Trophy,
    href: "/learn-english/games/tense-quiz",
    title: "Tense Quiz",
    description: "15 questions — pick the right tense for every sentence.",
    tile: "bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light",
  },
  {
    icon: PenLine,
    href: "/learn-english/games/fill-in-the-blank",
    title: "Fill in the Blank",
    description: "Complete 15 sentences with the correct verb form.",
    tile: "bg-terra-tint text-terra dark:bg-terra-tintDark dark:text-terra-light",
  },
  {
    icon: Gamepad2,
    href: "/learn-english/games/match-game",
    title: "Match Game",
    description: "Flip the cards and pair 12 base verbs with their past forms.",
    tile: "bg-okBg text-okText dark:bg-okBgDark dark:text-okTextDark",
  },
];

export default function LearnEnglishPage() {
  return (
    <div>
      {/* Hero */}
      <section className="dot-grid">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Learn English — Zero to Hero</p>
              <h1 className="mt-4 text-4xl font-black leading-[1.1] tracking-[-0.5px] text-ink sm:text-5xl dark:text-inkDark">
                Learn English verbs,{" "}
                <span className="text-accent dark:text-accent-light">step by step</span>.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-7 text-muted dark:text-mutedDark">
                Start from zero and build up to the tenses, modals and phrasal
                verbs you need for IELTS. {LESSONS.length} short lessons with pictures,
                timelines, games and simple Nepali explanations (नेपालीमा पनि बुझाइएको छ). Free, no sign-in — start at Step 1.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/learn-english/what-is-a-verb" className="btn-primary min-h-[52px] px-7 text-base">
                  <Play className="h-4 w-4" aria-hidden /> Start Step 1
                </Link>
                <Link href="#games" className="btn-secondary min-h-[52px] px-7 text-base">
                  <Gamepad2 className="h-4 w-4" aria-hidden /> Play a game
                </Link>
                <Link href="/zero-to-hero" className="btn-secondary min-h-[52px] px-7 text-base">
                  IELTS module guides <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line dark:border-lineDark">
              <Image
                src="/learn-english/hero.webp"
                alt="A student at a desk with a past, now and future timeline chart"
                width={1920}
                height={1280}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Your path */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Your path</h2>
        <CourseProgress slugs={LESSONS.map((l) => l.slug)} />
        <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
          {LESSONS.length} steps, in order. Each one takes a few minutes — read it, look at
          the examples, then check yourself.
        </p>
        {GROUPS.map((group) => {
          const lessons = LESSONS.filter(
            (l) => l.step >= group.steps[0] && l.step <= group.steps[1],
          );
          return (
            <div key={group.heading} className="mt-10">
              <h3 className="text-lg font-extrabold text-ink dark:text-inkDark">
                <span className="text-terra dark:text-terra-light">Steps {group.steps[0]}–{group.steps[1]}</span>{" "}
                — {group.heading}
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {lessons.map((lesson) => (
                  <Link
                    key={lesson.slug}
                    href={`/learn-english/${lesson.slug}`}
                    className="card group flex flex-col transition-shadow duration-200 hover:shadow-[0_4px_16px_rgba(28,25,23,0.08)]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-tint font-display text-base font-extrabold text-accent dark:bg-accent-tintDark dark:text-accent-light">
                      {lesson.step}
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-2">
                      <span className="text-lg font-extrabold leading-6 text-ink group-hover:text-accent dark:text-inkDark dark:group-hover:text-accent-light">
                        {lesson.title}
                      </span>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 dark:text-mutedDark"
                        aria-hidden
                      />
                    </span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-muted dark:text-mutedDark">
                      {lesson.short}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Learn by playing */}
      <section id="games" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Learn by playing</h2>
        <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
          Finished a few lessons? Test what you know with a game — no score is
          saved, just play and learn.
        </p>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-line dark:border-lineDark">
            <Image
              src="/learn-english/games.webp"
              alt="Three game cards and a trophy"
              width={1920}
              height={1280}
              className="h-auto w-full"
            />
          </div>
          <div className="grid gap-4">
            {GAMES.map((game) => (
              <Link
                key={game.href}
                href={game.href}
                className="card group flex items-start gap-4 transition-shadow duration-200 hover:shadow-[0_4px_16px_rgba(28,25,23,0.08)]"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${game.tile}`}
                >
                  <game.icon className="h-6 w-6" aria-hidden />
                </span>
                <span>
                  <span className="flex items-center gap-1.5 text-lg font-extrabold text-ink group-hover:text-accent dark:text-inkDark dark:group-hover:text-accent-light">
                    {game.title}
                    <ArrowRight className="h-4 w-4 text-muted dark:text-mutedDark" aria-hidden />
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted dark:text-mutedDark">
                    {game.description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why verbs matter for IELTS */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="card-sand flex flex-col gap-6 sm:flex-row sm:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
            <BookOpen className="h-7 w-7" aria-hidden />
          </span>
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold">Why verbs matter for IELTS</h2>
            <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
              Grammar is 25% of your Writing score, and Band 7 needs frequent
              error-free sentences — most of those errors are verb errors. Get
              the verbs right and your band goes up.
            </p>
          </div>
          <Link href="/learn-english/what-is-a-verb" className="btn-primary min-h-[52px] shrink-0 px-7 text-base">
            Start Step 1 <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
