"use client";

import { useState } from "react";
import type { QuizQ } from "@/lib/resources";

export default function ResourceQuiz({ questions }: { questions: QuizQ[] }) {
  const [picked, setPicked] = useState<Record<number, string>>({});
  const answered = Object.keys(picked).length;
  const score = questions.filter((q, i) => picked[i] === q.answer).length;

  return (
    <div>
      <p className="mb-4 text-sm font-bold text-muted dark:text-mutedDark" aria-live="polite">
        Score: {score} / {answered} answered ({questions.length} questions)
      </p>
      <ol className="space-y-5">
        {questions.map((q, i) => {
          const choice = picked[i];
          const correct = choice === q.answer;
          return (
            <li key={i} className="rounded-xl border border-stone-200 p-4 dark:border-teal-900">
              <p className="font-semibold">{i + 1}. {q.q}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {q.options.map((opt) => {
                  const isPicked = choice === opt;
                  const isAnswer = opt === q.answer;
                  const cls = !choice
                    ? "btn-secondary"
                    : isAnswer
                      ? "btn-primary"
                      : isPicked
                        ? "btn-secondary opacity-60 line-through"
                        : "btn-secondary opacity-60";
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`${cls} min-h-[44px] px-4`}
                      onClick={() => setPicked((p) => ({ ...p, [i]: opt }))}
                      aria-pressed={isPicked}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {choice && (
                <p className={`mt-3 text-sm leading-6 ${correct ? "text-accent dark:text-accent-light" : "text-muted dark:text-mutedDark"}`}>
                  {correct ? "✓ Correct. " : `✗ Answer: ${q.answer}. `}{q.why}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {answered === questions.length && (
        <p className="mt-5 font-extrabold">
          Finished: {score}/{questions.length}. {score >= questions.length * 0.8 ? "Excellent — move to Writing Task 1 below." : "Review the tables above and try the wrong ones again."}
        </p>
      )}
    </div>
  );
}
