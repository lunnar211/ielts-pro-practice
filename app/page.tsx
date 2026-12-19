import Image from "next/image";
import Link from "next/link";
import InstallAppSection from "@/components/InstallAppSection";
import {
  Headphones,
  BookOpen,
  PenLine,
  Mic,
  Bot,
  CheckCircle2,
  BarChart3,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const MODULES = [
  {
    icon: Headphones,
    href: "/practice/listening",
    title: "Listening",
    description:
      "Four sections, 40 questions, real exam timing. Audio, transcripts and instant band conversion.",
    tile: "bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light",
  },
  {
    icon: BookOpen,
    href: "/practice/reading",
    title: "Reading",
    description:
      "Academic and General Training passages with True / False / Not Given, matching and completion questions.",
    tile: "bg-terra-tint text-terra dark:bg-terra-tintDark dark:text-terra-light",
  },
  {
    icon: PenLine,
    href: "/practice/writing",
    title: "Writing",
    description:
      "Task 1 charts, maps and letters plus Task 2 essays — marked by AI against the four official criteria.",
    tile: "bg-warnBg text-warnText dark:bg-warnBgDark dark:text-warnTextDark",
  },
  {
    icon: Mic,
    href: "/practice/speaking",
    title: "Speaking",
    description:
      "Parts 1, 2 and 3 with a recorder, transcript and AI feedback on fluency, vocabulary and grammar.",
    tile: "bg-okBg text-okText dark:bg-okBgDark dark:text-okTextDark",
  },
];

const FEATURES = [
  {
    icon: CheckCircle2,
    title: "Instant band scores",
    description: "Listening and Reading convert to bands with the official tables.",
  },
  {
    icon: Sparkles,
    title: "AI marking",
    description: "Writing and Speaking marked with criterion scores and a model answer.",
  },
  {
    icon: BarChart3,
    title: "Progress dashboard",
    description: "Track every attempt, see your weakest module and watch your band climb.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero — warm paper with a dotted texture, no gradient */}
      <section className="dot-grid">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
          <p className="eyebrow">
            Free IELTS practice — Academic &amp; General Training
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-black leading-[1.1] tracking-[-0.5px] text-ink sm:text-6xl dark:text-inkDark">
            Practise like the real exam. Know{" "}
            <span className="text-accent dark:text-accent-light">your band</span>{" "}
            before test day.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-muted dark:text-mutedDark">
            Full mock tests for all four modules, instant band scores, AI marking
            for Writing and Speaking, and a dashboard that shows exactly what to
            improve next.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/practice" className="btn-primary min-h-[52px] px-7 text-base">
              Take a practice test <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/practice" className="btn-secondary min-h-[52px] px-7 text-base">
              Browse all practice tests
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted dark:text-mutedDark">
            No card, no sign-in. Every test here is free.
          </p>
        </div>
      </section>

      {/* Modules */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
          All four modules, one place
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map((mod) => (
            <article
              key={mod.title}
              className="card flex flex-col transition-shadow duration-200 hover:shadow-[0_4px_16px_rgba(28,25,23,0.08)]"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${mod.tile}`}
              >
                <mod.icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-extrabold">{mod.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted dark:text-mutedDark">
                {mod.description}
              </p>
              <Link
                href={mod.href}
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
              >
                Practise {mod.title} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Learn English — Zero to Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="card-sand flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="w-full shrink-0 overflow-hidden rounded-2xl border border-line sm:w-64 dark:border-lineDark">
            <Image
              src="/learn-english/hero.webp"
              alt="A student at a desk with a past, now and future timeline chart"
              width={1920}
              height={1280}
              className="h-auto w-full"
            />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold">Learn English — Zero to Hero</h2>
            <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
              English from basics: verbs, helping verbs, tenses, sentence building,
              speaking drills and Band 6 mistake drills — with simple Nepali
              explanations, quizzes and progress. Free, no sign-in.
            </p>
          </div>
          <Link
            href="/learn-english"
            className="btn-primary min-h-[52px] shrink-0 px-7 text-base"
          >
            Start learning <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Zero to Hero module guides */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="card-sand flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold">IELTS Zero to Hero — module guides</h2>
            <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
              Beginner start, daily practice and Band 5 → 6.5 → 7.5 step path for
              Listening, Reading, Writing and Speaking — strategies, mistakes and
              a free downloadable PDF guide.
            </p>
          </div>
          <Link href="/zero-to-hero" className="btn-primary min-h-[52px] shrink-0 px-7 text-base">
            Read the guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Study Plan — daily plan to the test date */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="card-sand flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold">
              A study plan to your test date
            </h2>
            <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
              When is your test? How much time do you have each day? Get a
              simple day-by-day plan for the next two weeks — your weakest
              module gets extra time. Free, no sign-in, saved on your device.
            </p>
          </div>
          <Link
            href="/study-plan"
            className="btn-primary min-h-[52px] shrink-0 px-7 text-base"
          >
            Make my plan <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* AI Speaking Partner */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="card-sand flex flex-col gap-6 sm:flex-row sm:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
            <Bot className="h-7 w-7" aria-hidden />
          </span>
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold">
              Talk with an AI speaking partner
            </h2>
            <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
              No one in the speaking rooms right now? Practise out loud with
              an AI examiner that talks back by voice — Parts 1, 2 and 3, with
              band feedback at the end. Free, no sign-in.
            </p>
          </div>
          <Link
            href="/ai-speaking-partner"
            className="btn-primary min-h-[52px] shrink-0 px-7 text-base"
          >
            Start talking with AI <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* English Quest game */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="card flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold sm:text-3xl">English Quest — learn like a game</h2>
            <p className="mt-2 leading-7 text-muted dark:text-mutedDark">
              Step-by-step lessons with XP, daily streak, hearts, gems and achievements.
              Nepali explanations, listening and speaking practice — free, no sign-up.
            </p>
          </div>
          <Link href="/learn-game" className="btn-primary min-h-[52px] shrink-0 px-7 text-base">
            Play English Quest <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Other English exams */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
          Also free: PTE, Duolingo, TOEFL &amp; German practice
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center leading-7 text-muted dark:text-mutedDark">
          Not sure which English test your university wants? Practise the real
          question types of each one — timers, audio, recording and AI feedback. German A1–B1 is here too, for study in Germany.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/exams/pte", name: "PTE Academic", desc: "Read Aloud, Repeat Sentence, Describe Image, dictation and essay — scored 10–90." },
            { href: "/exams/duolingo", name: "Duolingo English Test", desc: "Read and Select, Listen and Type, interactive reading/listening — scored 10–160." },
            { href: "/exams/toefl", name: "TOEFL iBT", desc: "Academic reading/listening, email, academic discussion and interview — scored 0–120." },
            { href: "/exams/german", name: "German A1–B1", desc: "Hören, Lesen, Schreiben, Sprechen in Goethe style — with German audio, for study in Germany." },
          ].map((exam) => (
            <article key={exam.href} className="card flex flex-col">
              <h3 className="text-lg font-extrabold">{exam.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted dark:text-mutedDark">{exam.desc}</p>
              <Link href={exam.href} className="btn-secondary mt-4 min-h-[48px] px-5">
                Start practice <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Get the app — always-visible install entry point */}
      <InstallAppSection />

      {/* Features — sand band */}
      <section className="border-y border-line bg-sand py-16 dark:border-lineDark dark:bg-sandDark">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
            Why practise here?
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {FEATURES.map((f) => (
              <article key={f.title} className="card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
                  <f.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted dark:text-mutedDark">
                  {f.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Practice CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Try a practice test now</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted dark:text-mutedDark">
          Four modules, real test questions, and an estimated band — no
          account needed to start.
        </p>
        <Link href="/practice" className="btn-primary mt-6 min-h-[52px] px-7 text-base">
          Start a practice test <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Understand your score */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
          Understand your score
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-muted dark:text-mutedDark">
          Know how IELTS turns your answers into a band — and what each band
          means — before test day.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <article className="card-sand">
            <h3 className="text-lg font-extrabold">Score Calculator</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted dark:text-mutedDark">
              Turn your practice marks into bands with the official conversion
              tables, see what you need for your target band, and learn how
              the overall band is rounded.
            </p>
            <Link
              href="/calculator"
              className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
            >
              Open the calculator <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
          <article className="card-sand">
            <h3 className="text-lg font-extrabold">Band Descriptors Guide</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted dark:text-mutedDark">
              The four marking criteria for Writing and Speaking, explained in
              plain words for Bands 5 to 9 — plus a Band 7 sample essay with
              examiner-style comments.
            </p>
            <Link
              href="/band-descriptors"
              className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
            >
              Read the guide <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </div>
      </section>

      {/* Free practice CTA — deep classroom green band */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-3xl bg-chalk px-6 py-12 text-center sm:px-12">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Ready to reach your target band?
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-chalkMuted">
            Everything here is free — practise all four modules, get instant
            band scores and AI marking on every Writing and Speaking task. No
            account needed.
          </p>
          <Link
            href="/practice"
            className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-[10px] bg-white px-7 py-3 text-base font-semibold text-chalk hover:bg-accent-tint focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-light"
          >
            Start practising free
          </Link>
        </div>
      </section>
    </div>
  );
}
