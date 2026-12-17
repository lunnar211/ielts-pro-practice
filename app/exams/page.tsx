import Link from "next/link";
import { ArrowRight, Clock3, Gauge } from "lucide-react";
import { EXAMS } from "@/lib/exams";

export const metadata = {
  title: "PTE, Duolingo, TOEFL & German Practice — Free | IELTS Pro Practice",
  description:
    "Free PTE Academic, Duolingo English Test, TOEFL iBT and German A1-B1 practice with real question types, timers, audio, recording and AI feedback.",
};

export default function ExamsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="eyebrow">Choose your exam</p>
      <h1 className="mt-2 text-3xl font-black tracking-[-0.5px]">
        IELTS, PTE, Duolingo, TOEFL or German?
      </h1>
      <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
        Universities accept different English tests. Practise the exact question
        types of each exam here, free — then choose the test that fits you best.
        Practice scores are estimates only, not official results.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="card flex flex-col">
          <h2 className="text-xl font-extrabold">IELTS</h2>
          <p className="mt-2 flex-1 leading-7 text-muted dark:text-mutedDark">
            Listening, Reading, Writing and Speaking mock tests with band scores
            and AI marking — Academic and General Training.
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
            <Clock3 className="h-4 w-4" /> About 2h 45m
            <Gauge className="ml-3 h-4 w-4" /> Band 0–9
          </p>
          <Link href="/practice" className="btn-primary mt-5 min-h-[52px] px-6">
            IELTS practice <ArrowRight className="h-4 w-4" />
          </Link>
        </article>

        <article className="card flex flex-col">
          <h2 className="text-xl font-extrabold">English Quest game</h2>
          <p className="mt-2 flex-1 leading-7 text-muted dark:text-mutedDark">
            Build exam vocabulary step by step: IELTS, PTE, Duolingo and TOEFL
            units with XP, streak and a score-readiness estimate for each exam.
          </p>
          <Link href="/learn-game" className="btn-primary mt-5 min-h-[52px] px-6">
            Play English Quest <ArrowRight className="h-4 w-4" />
          </Link>
        </article>

        {EXAMS.map((exam) => (
          <article key={exam.id} className="card flex flex-col">
            <h2 className="text-xl font-extrabold">{exam.name}</h2>
            <p className="mt-2 flex-1 leading-7 text-muted dark:text-mutedDark">
              {exam.tagline} {exam.tasks.length} practice tasks with timers,
              audio, recording and AI feedback.
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold">
              <Clock3 className="h-4 w-4" /> {exam.duration}
              <Gauge className="ml-3 h-4 w-4" /> {exam.scoreScale}
            </p>
            <Link href={`/exams/${exam.id}`} className="btn-primary mt-5 min-h-[52px] px-6">
              {exam.short} practice <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
