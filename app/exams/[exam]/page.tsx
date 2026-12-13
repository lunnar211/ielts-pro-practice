import Link from "next/link";
import { notFound } from "next/navigation";
import ExamPractice from "@/components/ExamPractice";
import { EXAMS, getExam } from "@/lib/exams";

export function generateStaticParams() {
  return EXAMS.map((e) => ({ exam: e.id }));
}

export function generateMetadata({ params }: { params: { exam: string } }) {
  const exam = getExam(params.exam);
  if (!exam) return {};
  return {
    title: `${exam.name} Practice — Free Question Types & AI Feedback`,
    description: `Free ${exam.name} practice: ${exam.tagline} Timers, audio, recording and practice score estimates.`,
  };
}

export default function ExamPage({ params }: { params: { exam: string } }) {
  const exam = getExam(params.exam);
  if (!exam) notFound();
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="eyebrow">
        <Link href="/exams" className="underline">All exams</Link> · {exam.duration} · {exam.scoreScale}
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-[-0.5px]">
        {exam.name} practice
      </h1>
      <p className="mt-2 leading-7 text-muted dark:text-mutedDark">{exam.tagline}</p>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Exam selector">
        <Link href="/practice" className="btn-secondary min-h-[48px] px-5">IELTS</Link>
        {EXAMS.map((e) => (
          <Link
            key={e.id}
            href={`/exams/${e.id}`}
            aria-current={e.id === exam.id ? "page" : undefined}
            className={`${e.id === exam.id ? "btn-primary" : "btn-secondary"} min-h-[48px] px-5`}
          >
            {e.short}
          </Link>
        ))}
      </nav>

      <div className="mt-6">
        <ExamPractice exam={exam} />
      </div>

      <p className="mt-6 text-sm leading-6 text-muted dark:text-mutedDark">
        Format facts follow the official provider ({exam.id === "pte" ? "Pearson" : exam.id === "duolingo" ? "Duolingo" : "ETS"}).
        All practice questions here are original. This site is not affiliated with
        or endorsed by the exam provider, and practice estimates are not official scores.
      </p>
    </div>
  );
}
