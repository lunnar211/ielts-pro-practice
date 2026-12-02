import Link from "next/link";
import { BookOpen, Headphones, Mic, PenLine } from "lucide-react";

const MODULES = [
  {
    href: "/practice/listening",
    name: "Listening",
    time: "30 + 10 min",
    icon: Headphones,
    tile: "bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light",
    description:
      "4 sections, 40 questions. Each recording plays once, then 10 minutes to transfer your answers — just like the real test.",
  },
  {
    href: "/practice/reading",
    name: "Reading",
    time: "60 min",
    icon: BookOpen,
    tile: "bg-terra-tint text-terra dark:bg-terra-tintDark dark:text-terra-light",
    description:
      "3 passages, 40 questions. Highlight the text, take notes, and get instant marking with evidence for every answer.",
  },
  {
    href: "/practice/writing",
    name: "Writing",
    time: "60 min",
    icon: PenLine,
    tile: "bg-warnBg text-warnText dark:bg-warnBgDark dark:text-warnTextDark",
    description:
      "Task 1 (20 min) + Task 2 essay (40 min). AI marking with per-criterion bands, corrections and a model answer. Handwriting upload included.",
  },
  {
    href: "/practice/speaking",
    name: "Speaking",
    time: "11–14 min",
    icon: Mic,
    tile: "bg-okBg text-okText dark:bg-okBgDark dark:text-okTextDark",
    description:
      "Parts 1, 2 and 3 with a cue card and 1-minute preparation. Record or upload your answers and get an AI report with fluency stats.",
  },
];

export default function PracticePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="eyebrow">Choose a module</p>
      <h1 className="mt-2 text-3xl font-black tracking-[-0.5px]">Practice</h1>
      <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
        Practise one module at a time, or sit the full mock test. Every test
        uses one of the two free sample tests — Sample Test 1 (Academic) and
        Sample Test 2 (General Training).
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {MODULES.map((module) => (
          <article
            key={module.href}
            className="card flex flex-col transition-shadow duration-200 hover:shadow-[0_4px_16px_rgba(28,25,23,0.08)]"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${module.tile}`}
              >
                <module.icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="chip shrink-0 bg-sand text-muted dark:bg-sandDark dark:text-mutedDark">
                {module.time}
              </span>
            </div>
            <h2 className="mt-4 text-xl font-extrabold">{module.name}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted dark:text-mutedDark">
              {module.description}
            </p>
            <Link href={module.href} className="btn-primary mt-5 w-fit">
              Practise {module.name}
            </Link>
          </article>
        ))}
      </div>

      <article className="mt-6 rounded-2xl border border-accent bg-accent-tint p-6 dark:border-accent-tintDark dark:bg-accent-tintDark">
        <h2 className="text-xl font-extrabold">Full Mock Test</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted dark:text-mutedDark">
          All four modules back to back in real test order — Listening, then
          Reading, then Writing, then Speaking — with one combined overall
          band at the end. Set aside about 2 hours 45 minutes and treat it
          like the real exam: no pausing, no replaying the audio.
        </p>
        <Link href="/practice/mock" className="btn-primary mt-4">
          Take a full mock test
        </Link>
      </article>

      <p className="mt-8 text-sm leading-6 text-muted dark:text-mutedDark">
        Your attempts are saved on this device. See your progress on the{" "}
        <Link
          href="/dashboard"
          className="font-semibold text-accent hover:underline dark:text-accent-light"
        >
          dashboard
        </Link>{" "}
        — and work out what your marks mean with the{" "}
        <Link
          href="/calculator"
          className="font-semibold text-accent hover:underline dark:text-accent-light"
        >
          score calculator
        </Link>
        .
      </p>
    </div>
  );
}
