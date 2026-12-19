import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { GUIDES, DISCLAIMER } from "@/lib/zero-to-hero";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ module: g.slug }));
}

export function generateMetadata({ params }: { params: { module: string } }): Metadata {
  const g = GUIDES.find((x) => x.slug === params.module);
  if (!g) return {};
  return {
    title: `${g.title} Zero to Hero Guide | IELTS Pro Practice`,
    description: `How to start IELTS ${g.title} as a beginner, daily practice, Band 5 to 7.5 path, strategies and mistakes to avoid.`,
  };
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default function ModuleGuidePage({ params }: { params: { module: string } }) {
  const g = GUIDES.find((x) => x.slug === params.module);
  if (!g) notFound();
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/zero-to-hero" className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent hover:underline dark:text-accent-light">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All module guides
      </Link>
      <h1 className="mt-4 text-4xl font-black leading-[1.1] sm:text-5xl">
        {g.title}: <span className="text-accent dark:text-accent-light">Zero to Hero</span>
      </h1>
      <p className="mt-4 text-lg leading-7 text-muted dark:text-mutedDark">{g.format}</p>
      <p className="mt-2 leading-7 text-muted dark:text-mutedDark">{g.nepali}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={g.practiceHref} className="btn-primary min-h-[52px] px-7 text-base">
          Practise {g.title} now <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <a href="/zero-to-hero-ielts-guide.pdf" download className="btn-secondary min-h-[52px] px-7 text-base">
          <Download className="h-4 w-4" aria-hidden /> PDF guide
        </a>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">1. Beginner start — your first week</h2>
        <List items={g.beginnerStart} />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">2. Daily practice</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div className="card">
            <h3 className="text-lg font-extrabold">30 minutes a day</h3>
            <List items={g.daily30} />
          </div>
          <div className="card">
            <h3 className="text-lg font-extrabold">60 minutes a day</h3>
            <List items={g.daily60} />
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">3. Step path: Band 5 → 6.5 → 7.5</h2>
        <div className="mt-4 grid gap-6">
          {g.path.map((p) => (
            <div key={p.band} className="card">
              <h3 className="text-lg font-extrabold">
                <span className="text-terra dark:text-terra-light">{p.band}</span> — {p.goal}
              </h3>
              <List items={p.actions} />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">4. Strategies that work</h2>
        <List items={g.strategies} />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">5. Mistakes that cost bands</h2>
        <List items={g.mistakes} />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">6. Weekly plan</h2>
        <List items={g.weekly} />
      </section>

      <p className="mt-12 text-sm leading-6 text-muted dark:text-mutedDark">{DISCLAIMER}</p>

      <nav className="mt-10 flex flex-wrap gap-3" aria-label="Other module guides">
        {others.map((o) => (
          <Link key={o.slug} href={`/zero-to-hero/${o.slug}`} className="btn-secondary min-h-[48px] px-6">
            {o.title} guide <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        ))}
      </nav>
    </div>
  );
}
