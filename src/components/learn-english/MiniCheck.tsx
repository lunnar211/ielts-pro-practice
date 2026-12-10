"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { MiniCheck as MiniCheckQ } from "@/lib/learn-english";
import RichText from "./RichText";

/**
 * "Check yourself" — 3 quick questions at the end of a lesson.
 * Tapping an option shows instantly if it is right or wrong, with the
 * explanation. "Try again" resets all three questions.
 */
export default function MiniCheck({ questions }: { questions: MiniCheckQ[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(() =>
    questions.map(() => null),
  );

  const answered = picked.filter((p) => p !== null).length;
  const correct = picked.filter((p, i) => p === questions[i].answer).length;

  function reset() {
    setPicked(questions.map(() => null));
  }

  return (
    <section aria-label="Check yourself" className="mt-10">
      <h2 className="text-xl font-extrabold text-ink dark:text-inkDark">Check yourself</h2>
      {answered === questions.length && (
        <p className="mt-2 text-sm font-semibold text-accent dark:text-accent-light">
          You got {correct} out of {questions.length} right.
        </p>
      )}
      <div className="mt-4 space-y-6">
        {questions.map((q, qi) => {
          const selected = picked[qi];
          return (
            <div key={qi} className="card">
              <p className="font-semibold leading-7 text-ink dark:text-inkDark">
                <RichText text={q.question} />
              </p>
              <div className="mt-3 grid gap-2">
                {q.options.map((option, oi) => {
                  const isAnswer = oi === q.answer;
                  const isSelected = selected === oi;
                  const revealed = selected !== null;
                  let style =
                    "border-line bg-surface text-ink hover:border-accent dark:border-lineDark dark:bg-surfaceDark dark:text-inkDark dark:hover:border-accent-light";
                  if (revealed && isAnswer) {
                    style =
                      "border-okBorder bg-okBg text-okText dark:border-okBorderDark dark:bg-okBgDark dark:text-okTextDark";
                  } else if (revealed && isSelected) {
                    style =
                      "border-errBorder bg-errBg text-errText dark:border-errBorderDark dark:bg-errBgDark dark:text-errTextDark";
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={revealed}
                      onClick={() => {
                        const next = [...picked];
                        next[qi] = oi;
                        setPicked(next);
                      }}
                      aria-pressed={isSelected}
                      className={`flex min-h-[44px] items-center gap-2 rounded-[10px] border px-4 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring disabled:cursor-default ${style}`}
                    >
                      {revealed && isAnswer && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />}
                      {revealed && isSelected && !isAnswer && (
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden />
                      )}
                      <RichText text={option} />
                    </button>
                  );
                })}
              </div>
              {selected !== null && (
                <p className="mt-3 rounded-[10px] bg-sand px-4 py-3 text-sm leading-6 text-muted dark:bg-sandDark dark:text-mutedDark">
                  <span className="font-bold text-ink dark:text-inkDark">
                    {selected === q.answer ? "Correct. " : "Not quite. "}
                  </span>
                  {q.explain}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {answered > 0 && (
        <button type="button" onClick={reset} className="btn-secondary mt-4">
          <RotateCcw className="h-4 w-4" aria-hidden /> Try again
        </button>
      )}
    </section>
  );
}
