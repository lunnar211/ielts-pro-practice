import { Check, Lightbulb, X } from "lucide-react";
import {
  COMMON_MISTAKES,
  IRREGULAR_VERBS,
  MODALS,
  PHRASAL_VERBS,
  type LessonSection,
} from "@/lib/learn-english";
import RichText from "./RichText";

/** Table styled like the band-descriptors tables: rounded border, header row, horizontal scroll on mobile. */
export function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface dark:border-lineDark dark:bg-surfaceDark">
      <table className="w-full min-w-[420px] text-sm">
        <thead>
          <tr className="border-b border-line text-left text-muted dark:border-lineDark dark:text-mutedDark">
            {headers.map((h) => (
              <th key={h} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-line last:border-0 odd:bg-sand/60 dark:border-lineDark dark:odd:bg-sandDark/40">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-2 align-top text-ink dark:text-mutedDark ${j === 0 ? "font-semibold text-ink dark:text-inkDark" : ""}`}
                >
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Wrong sentence struck through in red, right sentence in green, plus why. */
export function MistakesList({
  mistakes,
}: {
  mistakes: { wrong: string; right: string; why: string }[];
}) {
  return (
    <ul className="mt-4 space-y-3">
      {mistakes.map((m, i) => (
        <li
          key={i}
          className="rounded-[10px] border border-line bg-surface px-4 py-3 dark:border-lineDark dark:bg-surfaceDark"
        >
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-6">
            <span className="inline-flex items-center gap-1 font-bold text-errText dark:text-errTextDark">
              <X className="h-4 w-4 shrink-0" aria-hidden />
              <span className="line-through">{m.wrong}</span>
            </span>
            <span className="text-muted dark:text-mutedDark" aria-hidden>→</span>
            <span className="inline-flex items-center gap-1 font-bold text-okText dark:text-okTextDark">
              <Check className="h-4 w-4 shrink-0" aria-hidden />
              {m.right}
            </span>
          </p>
          <p className="mt-1 text-sm leading-6 text-muted dark:text-mutedDark">{m.why}</p>
        </li>
      ))}
    </ul>
  );
}

/** One lesson section: heading, paragraphs, examples, optional table, tip and mistakes. */
export function LessonSectionBlock({ section }: { section: LessonSection }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-extrabold text-ink dark:text-inkDark">{section.heading}</h2>
      {section.body.map((paragraph, i) => (
        <p key={i} className="mt-3 leading-7 text-ink dark:text-inkDark">
          <RichText text={paragraph} />
        </p>
      ))}
      {section.examples && section.examples.length > 0 && (
        <ul className="mt-4 space-y-2">
          {section.examples.map((example, i) => (
            <li
              key={i}
              className="rounded-[10px] border border-line bg-surface px-4 py-3 leading-7 dark:border-lineDark dark:bg-surfaceDark"
            >
              <RichText text={example.text} />
              {example.note && (
                <span className="block text-sm text-muted dark:text-mutedDark">{example.note}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {section.table && <DataTable headers={section.table.headers} rows={section.table.rows} />}
      {section.tip && (
        <p className="mt-4 flex gap-2 rounded-[10px] border border-accent/30 bg-accent-tint px-4 py-3 text-sm leading-6 text-ink dark:border-accent-light/30 dark:bg-accent-tintDark dark:text-inkDark">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent dark:text-accent-light" aria-hidden />
          <span>
            <span className="font-bold">Tip: </span>
            {section.tip}
          </span>
        </p>
      )}
      {section.mistakes && section.mistakes.length > 0 && (
        <MistakesList mistakes={section.mistakes} />
      )}
    </section>
  );
}

const IRREGULAR_GROUPS: { key: string; heading: string; tip: string }[] = [
  { key: "same", heading: "All three forms are the same", tip: "All three forms are the same — easy!" },
  { key: "t-ending", heading: "The past ends in -t", tip: "The past ends in -t" },
  { key: "vowel-change", heading: "Only the vowel changes", tip: "Only the vowel changes" },
  { key: "n-ending", heading: "The third form ends in -n or -en", tip: "The third form ends in -n or -en" },
  { key: "other", heading: "Learn these one by one", tip: "Learn these one by one" },
];

/**
 * Extra reference tables shown below the sections of four lessons:
 * the full 60-verb irregular table (grouped), the modals table,
 * the phrasal-verbs table, and the common-mistakes list.
 * All other lessons render nothing here.
 */
export function LessonExtras({ slug }: { slug: string }) {
  if (slug === "irregular-verbs") {
    return (
      <section className="mt-10" aria-label="All 60 irregular verbs">
        <h2 className="text-xl font-extrabold text-ink dark:text-inkDark">
          All 60 irregular verbs
        </h2>
        <p className="mt-2 leading-7 text-muted dark:text-mutedDark">
          Learn them in groups. Verbs in the same group follow the same pattern.
        </p>
        {IRREGULAR_GROUPS.map((group) => {
          const verbs = IRREGULAR_VERBS.filter((v) => v.group === group.key);
          if (verbs.length === 0) return null;
          return (
            <div key={group.key} className="mt-8">
              <h3 className="text-lg font-extrabold text-ink dark:text-inkDark">{group.heading}</h3>
              <p className="mt-1 text-sm leading-6 text-muted dark:text-mutedDark">{group.tip}</p>
              <DataTable
                headers={["Base (V1)", "Past (V2)", "Past participle (V3)"]}
                rows={verbs.map((v) => [v.base, v.past, v.participle])}
              />
            </div>
          );
        })}
      </section>
    );
  }

  if (slug === "modal-verbs") {
    return (
      <section className="mt-10" aria-label="All modal verbs">
        <h2 className="text-xl font-extrabold text-ink dark:text-inkDark">All 8 modal verbs</h2>
        <DataTable
          headers={["Modal", "Meaning", "Example"]}
          rows={MODALS.map((m) => [m.modal, m.meaning, m.example])}
        />
      </section>
    );
  }

  if (slug === "phrasal-verbs") {
    return (
      <section className="mt-10" aria-label="All phrasal verbs">
        <h2 className="text-xl font-extrabold text-ink dark:text-inkDark">All 24 phrasal verbs</h2>
        <DataTable
          headers={["Phrasal verb", "Meaning", "Example"]}
          rows={PHRASAL_VERBS.map((p) => [p.verb, p.meaning, p.example])}
        />
      </section>
    );
  }

  if (slug === "common-mistakes") {
    return (
      <section className="mt-10" aria-label="All common mistakes">
        <h2 className="text-xl font-extrabold text-ink dark:text-inkDark">
          All 15 common mistakes
        </h2>
        <MistakesList mistakes={COMMON_MISTAKES} />
      </section>
    );
  }

  return null;
}
