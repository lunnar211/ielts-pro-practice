"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import type { QuizQ } from "@/lib/learn-english";
import RichText from "./RichText";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Renders every "____" in a question as a visible blank line. */
function QuestionText({ text }: { text: string }) {
  const parts = text.split("____");
  if (parts.length === 1) return <RichText text={text} />;
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          <RichText text={part} />
          {i < parts.length - 1 && (
            <span className="mx-1 inline-block min-w-16 border-b-2 border-accent align-middle dark:border-accent-light">
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </>
  );
}

function resultMessage(score: number, total: number): string {
  if (score === total) return "Perfect!";
  if (score >= 12) return "Excellent!";
  if (score >= 9) return "Good — keep practising";
  return "Keep going — review the tense lessons";
}

interface QuizGameProps {
  title: string;
  intro: string;
  questions: QuizQ[];
}

/**
 * Shared quiz engine for the Tense Quiz and Fill in the Blank games.
 * One question at a time, instant right/wrong feedback with an
 * explanation, then a results screen with a full review list.
 */
export default function QuizGame({ title, intro, questions }: QuizGameProps) {
  const total = questions.length;
  const [order, setOrder] = useState<number[]>(() => questions.map((_, i) => i));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    questions.map(() => null),
  );
  const [finished, setFinished] = useState(false);

  // Shuffle once on the client after mount (keeps server HTML identical).
  useEffect(() => {
    setOrder(shuffle(questions.map((_, i) => i)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playAgain = useCallback(() => {
    setOrder(shuffle(questions.map((_, i) => i)));
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswers(questions.map(() => null));
    setFinished(false);
  }, [questions]);

  if (finished) {
    return (
      <div aria-label={title}>
        <div className="card-sand text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
            <Trophy className="h-7 w-7" aria-hidden />
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-ink dark:text-inkDark">
            {resultMessage(score, total)}
          </h2>
          <p className="mt-2 text-lg text-muted dark:text-mutedDark">
            You scored <span className="font-bold text-ink dark:text-inkDark">{score} out of {total}</span>.
          </p>
          <button type="button" onClick={playAgain} className="btn-primary mt-5">
            <RotateCcw className="h-4 w-4" aria-hidden /> Play again
          </button>
        </div>

        <h2 className="mt-10 text-xl font-extrabold text-ink dark:text-inkDark">Review your answers</h2>
        <div className="mt-4 space-y-4">
          {order.map((qi, i) => {
            const q = questions[qi];
            const picked = answers[qi];
            return (
              <div key={i} className="card">
                <p className="font-semibold leading-7 text-ink dark:text-inkDark">
                  <span className="mr-2 text-muted dark:text-mutedDark">{i + 1}.</span>
                  <QuestionText text={q.question} />
                </p>
                <p className="mt-2 text-sm leading-6">
                  <span className="font-bold text-okText dark:text-okTextDark">
                    Correct answer: {q.options[q.answer]}
                  </span>
                  {picked !== null && picked !== q.answer && (
                    <span className="block text-errText dark:text-errTextDark">
                      Your answer: {q.options[picked]}
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted dark:text-mutedDark">{q.explain}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const question = questions[order[current]];
  const revealed = selected !== null;

  function pick(optionIndex: number) {
    if (revealed) return;
    setSelected(optionIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[order[current]] = optionIndex;
      return next;
    });
    if (optionIndex === question.answer) setScore((s) => s + 1);
  }

  function next() {
    if (current + 1 >= total) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }

  return (
    <div aria-label={title}>
      <p className="max-w-3xl leading-7 text-muted dark:text-mutedDark">{intro}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-ink dark:text-inkDark">
          Question {current + 1} of {total}
        </p>
        <p className="text-sm font-semibold text-muted dark:text-mutedDark">
          Score: {score} / {total}
        </p>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand dark:bg-sandDark" aria-hidden>
        <div
          className="h-full rounded-full bg-accent dark:bg-accent-light"
          style={{ width: `${((current + (revealed ? 1 : 0)) / total) * 100}%` }}
        />
      </div>

      <div className="card mt-6">
        <h2 className="text-lg font-extrabold leading-7 text-ink dark:text-inkDark">
          <QuestionText text={question.question} />
        </h2>
        <div className="mt-4 grid gap-2">
          {question.options.map((option, oi) => {
            const isAnswer = oi === question.answer;
            const isSelected = selected === oi;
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
                onClick={() => pick(oi)}
                aria-pressed={isSelected}
                className={`flex min-h-[52px] items-center gap-2 rounded-[10px] border px-4 py-3 text-left font-medium transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring disabled:cursor-default ${style}`}
              >
                {revealed && isAnswer && <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />}
                {revealed && isSelected && !isAnswer && (
                  <XCircle className="h-5 w-5 shrink-0" aria-hidden />
                )}
                <RichText text={option} />
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className="mt-4">
            <p className="rounded-[10px] bg-sand px-4 py-3 text-sm leading-6 text-muted dark:bg-sandDark dark:text-mutedDark">
              <span className="font-bold text-ink dark:text-inkDark">
                {selected === question.answer ? "Correct. " : "Not quite. "}
              </span>
              {question.explain}
            </p>
            <button type="button" onClick={next} className="btn-primary mt-4 w-full sm:w-auto">
              {current + 1 >= total ? "See your results" : "Next question"}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
