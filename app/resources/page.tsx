import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import ResourceQuiz from "@/components/ResourceQuiz";
import {
  PREP_PLACE, PREP_MOVEMENT, PREP_TIME_CORE, PREP_TIME_MORE, PREP_QUIZ,
  GRAPHIC_VOCAB, MAP_VOCAB, PROCESS_VOCAB, WRITING_TASK1, SPEAKING_BANDS,
  PTE_REPEAT, LISTENING_DIAGRAMS, IDIOMS, PRONUNCIATION, UPPER_VOCAB,
  type PrepRow,
} from "@/lib/resources";

export const metadata: Metadata = {
  title: "Free IELTS Resources — Prepositions, Writing Task 1, Speaking Bands, PTE, Vocabulary | IELTS Pro Practice",
  description:
    "Original free resources: prepositions of place, movement and time with exercises, Writing Task 1 guide with graphic/map/process vocabulary, speaking band summary, PTE repeat sentence, listening diagrams, idioms, pronunciation and upper-intermediate topic vocabulary.",
};

const NAV = [
  ["#prepositions", "Prepositions"], ["#quiz", "Exercise"], ["#writing", "Writing Task 1"],
  ["#speaking-bands", "Speaking Bands"], ["#pte", "PTE Repeat"], ["#listening", "Listening Diagrams"],
  ["#idioms", "Idioms"], ["#pronunciation", "Pronunciation"], ["#vocabulary", "Topic Vocabulary"],
] as const;

function PrepTable({ title, rows }: { title: string; rows: PrepRow[] }) {
  return (
    <div className="mt-8">
      <h3 className="text-xl font-extrabold">{title}</h3>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone-300 dark:border-teal-900">
              <th className="py-2 pr-3">Preposition</th><th className="py-2 pr-3">Example</th>
              <th className="py-2 pr-3">Meaning</th><th className="py-2">Nepali</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.word} className="border-b border-stone-200 dark:border-teal-950">
                <td className="py-2 pr-3 font-bold">{r.word}</td>
                <td className="py-2 pr-3">{r.example}</td>
                <td className="py-2 pr-3 text-muted dark:text-mutedDark">{r.meaning}</td>
                <td className="py-2 text-muted dark:text-mutedDark">{r.nepali}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function VocabGroups({ title, groups }: { title: string; groups: { group: string; words: string; example?: string }[] }) {
  return (
    <div className="mt-8">
      <h3 className="text-xl font-extrabold">{title}</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {groups.map((g) => (
          <article key={g.group} className="card">
            <h4 className="font-extrabold">{g.group}</h4>
            <p className="mt-2 leading-7">{g.words}</p>
            {g.example && <p className="mt-2 text-sm italic leading-6 text-muted dark:text-mutedDark">“{g.example}”</p>}
          </article>
        ))}
      </div>
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <p className="eyebrow">Free Resources</p>
      <h1 className="mt-4 text-4xl font-black leading-[1.1] sm:text-5xl">
        Original IELTS resources, <span className="text-accent dark:text-accent-light">all in one place</span>.
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-7 text-muted dark:text-mutedDark">
        Prepositions with exercises, a full Writing Task 1 guide, speaking band
        summary, PTE repeat-sentence practice, listening diagram skills, idioms,
        pronunciation and upper-intermediate topic vocabulary. Every example and
        exercise here was written originally for this site — free to study, no
        score is guaranteed, practice is what raises your band.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="/ielts-resources-original-guide.pdf" download className="btn-primary min-h-[52px] px-7 text-base">
          <Download className="h-4 w-4" aria-hidden /> Download PDF guide (free)
        </a>
        <Link href="/practice" className="btn-secondary min-h-[52px] px-7 text-base">Practise now</Link>
      </div>
      <nav aria-label="Resource sections" className="mt-8 flex flex-wrap gap-2">
        {NAV.map(([href, label]) => (
          <a key={href} href={href} className="chip bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">{label}</a>
        ))}
      </nav>

      <section id="prepositions" className="mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">Prepositions — place, movement, time</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted dark:text-mutedDark">
          Prepositions are small words that show where, which direction, and when.
          Learn them in groups with examples, then test yourself in the exercise below.
          Nepali meaning haru pani diyeko chha sajilo ko lagi.
        </p>
        <PrepTable title="Prepositions of place (where?)" rows={PREP_PLACE} />
        <PrepTable title="Prepositions of movement (which direction?)" rows={PREP_MOVEMENT} />
        <div className="mt-8">
          <h3 className="text-xl font-extrabold">Prepositions of time — at / in / on</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {PREP_TIME_CORE.map((t) => (
              <article key={t.prep} className="card">
                <h4 className="text-2xl font-black text-accent dark:text-accent-light">{t.prep}</h4>
                <p className="mt-1 font-semibold">{t.use}</p>
                <p className="mt-2 leading-7 text-muted dark:text-mutedDark">{t.examples}</p>
              </article>
            ))}
          </div>
        </div>
        <PrepTable title="More prepositions of time" rows={PREP_TIME_MORE} />
      </section>

      <section id="quiz" className="card-sand mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">Exercise — prepositions</h2>
        <p className="mt-3 leading-7 text-muted dark:text-mutedDark">
          Choose the correct answer. You see the result and the reason immediately.
        </p>
        <div className="mt-6"><ResourceQuiz questions={PREP_QUIZ} /></div>
      </section>

      <section id="writing" className="mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">Writing Task 1 — complete original guide</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted dark:text-mutedDark">
          Academic Task 1: at least 150 words in about 20 minutes. Types you may get:{" "}
          {WRITING_TASK1.types.join(" · ")}.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {WRITING_TASK1.steps.map((s) => (
            <article key={s.title} className="card">
              <h3 className="font-extrabold">{s.title}</h3>
              <p className="mt-2 leading-7 text-muted dark:text-mutedDark">{s.body}</p>
            </article>
          ))}
        </div>
        <VocabGroups title="Graphic vocabulary (charts & graphs)" groups={GRAPHIC_VOCAB} />
        <VocabGroups title="Map vocabulary" groups={MAP_VOCAB} />
        <VocabGroups title="Process vocabulary" groups={PROCESS_VOCAB} />
        <article className="card-sand mt-8">
          <h3 className="text-xl font-extrabold">{WRITING_TASK1.sampleTitle}</h3>
          <p className="mt-3 leading-7"><strong>Data:</strong> {WRITING_TASK1.sampleData}</p>
          <p className="mt-3 leading-7"><strong>Model answer (original):</strong> {WRITING_TASK1.sampleAnswer}</p>
          <p className="mt-3 text-sm leading-6 text-muted dark:text-mutedDark">
            Notice: paraphrase → overview without numbers → grouped details with data → comparison words (whereas, meanwhile).
          </p>
        </article>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-extrabold">Practice prompts (write 150+ words each)</h3>
            <ol className="mt-3 list-decimal space-y-3 pl-5 leading-7">
              {WRITING_TASK1.prompts.map((p) => <li key={p}>{p}</li>)}
            </ol>
          </div>
          <div>
            <h3 className="text-xl font-extrabold">Mistakes that lose marks</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
              {WRITING_TASK1.mistakes.map((m) => <li key={m}>{m}</li>)}
            </ul>
            <Link href="/practice/writing" className="btn-primary mt-5 min-h-[48px] px-6">Practise Writing</Link>
          </div>
        </div>
      </section>

      <section id="speaking-bands" className="mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">Speaking band descriptors — plain-English summary</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted dark:text-mutedDark">
          Examiners judge four things equally: fluency, vocabulary, grammar and
          pronunciation. This is our own summary of what each band looks like —
          use it to find your current level and your next step.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-stone-300 dark:border-teal-900">
                <th className="py-2 pr-3">Band</th><th className="py-2 pr-3">Fluency</th>
                <th className="py-2 pr-3">Vocabulary</th><th className="py-2 pr-3">Grammar</th>
                <th className="py-2">Pronunciation</th>
              </tr>
            </thead>
            <tbody>
              {SPEAKING_BANDS.map((b) => (
                <tr key={b.band} className="border-b border-stone-200 align-top dark:border-teal-950">
                  <td className="py-3 pr-3 font-black">{b.band}</td>
                  <td className="py-3 pr-3">{b.fluency}</td>
                  <td className="py-3 pr-3">{b.vocab}</td>
                  <td className="py-3 pr-3">{b.grammar}</td>
                  <td className="py-3">{b.pronunciation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-7 text-muted dark:text-mutedDark">
          Band 6 → 7 jump: fewer pauses, some idioms used naturally, more error-free
          complex sentences, and stress/intonation that helps meaning.
        </p>
        <Link href="/practice/speaking" className="btn-primary mt-5 min-h-[48px] px-6">Practise Speaking</Link>
      </section>

      <section id="pte" className="mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">PTE Speaking — Repeat Sentence</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
          {PTE_REPEAT.strategy.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <h3 className="mt-6 text-xl font-extrabold">Original practice sentences</h3>
        <p className="mt-2 text-sm leading-6 text-muted dark:text-mutedDark">
          Read each sentence once, cover it, repeat it aloud from memory, then check.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7">
          {PTE_REPEAT.sentences.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <Link href="/exams" className="btn-secondary mt-5 min-h-[48px] px-6">More exams (PTE / TOEFL / Duolingo)</Link>
      </section>

      <section id="listening" className="mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">Listening — maps, processes & diagrams</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {LISTENING_DIAGRAMS.map((d) => (
            <article key={d.title} className="card">
              <h3 className="font-extrabold">{d.title}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted dark:text-mutedDark">
                {d.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <Link href="/practice/listening" className="btn-primary mt-5 min-h-[48px] px-6">Practise Listening</Link>
      </section>

      <section id="idioms" className="mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">Idioms for natural speaking</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted dark:text-mutedDark">
          One or two natural idioms help Band 7 vocabulary. Ten forced idioms hurt.
          Learn the meaning, then use each in your own sentence about your life.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {IDIOMS.map((i) => (
            <article key={i.idiom} className="card">
              <h3 className="font-extrabold">{i.idiom}</h3>
              <p className="mt-1 text-sm font-semibold text-accent dark:text-accent-light">{i.meaning}</p>
              <p className="mt-2 italic leading-7 text-muted dark:text-mutedDark">“{i.example}”</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pronunciation" className="mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">Pronunciation — sounds, stress, linking</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PRONUNCIATION.map((p) => (
            <article key={p.title} className="card">
              <h3 className="font-extrabold">{p.title}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted dark:text-mutedDark">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="vocabulary" className="mt-16 scroll-mt-24">
        <h2 className="text-3xl font-black">Upper-intermediate topic vocabulary</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted dark:text-mutedDark">
          Band 6.5–7.5 topic words for Writing Task 2 and Speaking Part 3, written
          originally for this site. Learn 6 words a day: meaning, example, then your
          own sentence.
        </p>
        {UPPER_VOCAB.map((t) => (
          <div key={t.topic} className="mt-8">
            <h3 className="text-xl font-extrabold">{t.topic}</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.words.map((w) => (
                <article key={w.w} className="card">
                  <h4 className="font-extrabold">{w.w}</h4>
                  <p className="mt-1 text-sm font-semibold text-accent dark:text-accent-light">{w.m}</p>
                  <p className="mt-2 italic leading-7 text-muted dark:text-mutedDark">“{w.ex}”</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="card-sand mt-16">
        <h2 className="text-2xl font-extrabold">Keep going</h2>
        <p className="mt-2 leading-7 text-muted dark:text-mutedDark">
          Basics first, then module guides, then daily practice. Sabai free chha —
          daily practice nai band badhaune bato ho.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/learn-english" className="btn-primary min-h-[48px] px-6">English from Basics</Link>
          <Link href="/zero-to-hero" className="btn-secondary min-h-[48px] px-6">Zero to Hero guides</Link>
          <Link href="/dictionary" className="btn-secondary min-h-[48px] px-6">Dictionary</Link>
        </div>
      </section>
    </div>
  );
}
