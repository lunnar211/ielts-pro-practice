import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, Sigma } from "lucide-react";
import { LESSONS, type Lesson } from "@/lib/learn-english";
import { NEPALI_SUMMARIES } from "@/lib/basics-course";
import MarkDoneButton from "@/components/learn-english/MarkDoneButton";
import MiniCheck from "@/components/learn-english/MiniCheck";
import TenseTimeline from "@/components/learn-english/TenseTimeline";
import { LessonExtras, LessonSectionBlock } from "@/components/learn-english/LessonSections";

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ lesson: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { lesson: string };
}): Promise<Metadata> {
  const lesson = LESSONS.find((l) => l.slug === params.lesson);
  if (!lesson) return { title: "Lesson not found | IELTS Pro Practice" };
  return {
    title: `${lesson.title} — Step ${lesson.step} | Learn English | IELTS Pro Practice`,
    description: lesson.short,
  };
}

function getLesson(slug: string): Lesson {
  const lesson = LESSONS.find((l) => l.slug === slug);
  if (!lesson) notFound();
  return lesson;
}

export default function LessonPage({ params }: { params: { lesson: string } }) {
  const lesson = getLesson(params.lesson);
  const prev = LESSONS.find((l) => l.step === lesson.step - 1);
  const next = LESSONS.find((l) => l.step === lesson.step + 1);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm">
        <Link
          href="/learn-english"
          className="inline-flex min-h-[44px] items-center font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
        >
          Learn English
        </Link>
        <ChevronRight className="h-4 w-4 text-muted dark:text-mutedDark" aria-hidden />
        <span className="text-muted dark:text-mutedDark">{lesson.title}</span>
      </nav>

      <p className="eyebrow mt-6">
        Step {lesson.step} of {LESSONS.length}
      </p>
      <h1 className="mt-2 text-3xl font-black leading-tight text-ink sm:text-4xl dark:text-inkDark">
        {lesson.title}
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-7 text-muted dark:text-mutedDark">
        {lesson.intro}
      </p>

      {NEPALI_SUMMARIES[lesson.slug] && (
        <div className="card-sand mt-6">
          <p className="text-sm font-bold uppercase tracking-wide text-terra dark:text-terra-light">नेपालीमा छोटकरीमा</p>
          <p className="mt-1 leading-7 text-ink dark:text-inkDark">{NEPALI_SUMMARIES[lesson.slug]}</p>
        </div>
      )}

      <div className="mt-6">
        <MarkDoneButton slug={lesson.slug} />
      </div>

      {lesson.formula && (
        <div className="card-sand mt-8">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-terra dark:text-terra-light">
            <Sigma className="h-4 w-4" aria-hidden /> The formula
          </p>
          <p className="mt-2 font-display text-lg font-extrabold text-ink dark:text-inkDark">
            {lesson.formula}
          </p>
        </div>
      )}

      {lesson.timeline && (
        <div className="mt-8">
          <TenseTimeline timeline={lesson.timeline} />
        </div>
      )}

      {lesson.sections.map((section) => (
        <LessonSectionBlock key={section.heading} section={section} />
      ))}

      <LessonExtras slug={lesson.slug} />

      <MiniCheck questions={lesson.miniCheck} />

      {/* Prev / Next */}
      <nav className="mt-12 grid gap-3 border-t border-line pt-8 sm:grid-cols-2 dark:border-lineDark" aria-label="Lesson navigation">
        {prev ? (
          <Link href={`/learn-english/${prev.slug}`} className="card group">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-muted dark:text-mutedDark">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Previous step
            </span>
            <span className="mt-1 block font-extrabold text-ink group-hover:text-accent dark:text-inkDark dark:group-hover:text-accent-light">
              Step {prev.step}: {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/learn-english/${next.slug}`} className="card group text-right">
            <span className="flex items-center justify-end gap-1.5 text-sm font-semibold text-muted dark:text-mutedDark">
              Next step <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
            <span className="mt-1 block font-extrabold text-ink group-hover:text-accent dark:text-inkDark dark:group-hover:text-accent-light">
              Step {next.step}: {next.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
      <p className="mt-6 text-center">
        <Link
          href="/learn-english"
          className="inline-flex min-h-[44px] items-center font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
        >
          Back to the full path
        </Link>
      </p>
    </div>
  );
}
