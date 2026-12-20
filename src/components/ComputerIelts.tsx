"use client";
import { useEffect, useMemo, useState } from "react";
import { COMPUTER_STEPS, COMPUTER_QUIZ, TYPING_SENTENCES } from "@/lib/computer-ielts";

const KEY = "computer-ielts-progress-v1";

export default function ComputerIelts() {
  const [done, setDone] = useState<boolean[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>(COMPUTER_QUIZ.map(() => null));
  const [typed, setTyped] = useState("");
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [startAt, setStartAt] = useState<number | null>(null);
  const [wpm, setWpm] = useState<number | null>(null);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setDone(JSON.parse(raw)); } catch {}
  }, []);
  const toggle = (i: number) => {
    const next = COMPUTER_STEPS.map((_, j) => (j === i ? !done[j] : !!done[j]));
    setDone(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  };
  const doneCount = done.filter(Boolean).length;
  const score = answers.filter((a, i) => a === COMPUTER_QUIZ[i].answer).length;
  const sentence = TYPING_SENTENCES[sentenceIdx];
  const correctChars = useMemo(() => typed.split("").filter((c, i) => c === sentence[i]).length, [typed, sentence]);

  const onType = (v: string) => {
    if (!startAt && v.length === 1) setStartAt(Date.now());
    setTyped(v);
    if (v === sentence && startAt) {
      const mins = (Date.now() - startAt) / 60000;
      setWpm(Math.round(sentence.split(" ").length / Math.max(mins, 0.01)));
    }
  };
  const nextSentence = () => { setSentenceIdx((sentenceIdx + 1) % TYPING_SENTENCES.length); setTyped(""); setStartAt(null); setWpm(null); };

  return (
    <div>
      <div className="card-sand mt-8" role="status">
        <strong>Your progress: {doneCount}/{COMPUTER_STEPS.length} steps done</strong>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
          <div className="h-full bg-accent transition-all" style={{ width: `${(doneCount / COMPUTER_STEPS.length) * 100}%` }} />
        </div>
        <p className="mt-2 text-sm">Tick each step after you understand and practise it. Progress saves on this device.</p>
      </div>

      <ol className="mt-10 space-y-6">
        {COMPUTER_STEPS.map((s, i) => (
          <li key={s.title} className="card">
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" checked={!!done[i]} onChange={() => toggle(i)} className="mt-1.5 h-6 w-6 shrink-0 accent-emerald-600" aria-label={`Mark ${s.title} done`} />
              <span>
                <span className="block text-2xl font-extrabold">{s.title}</span>
                <span className="mt-1 block text-sm text-muted dark:text-mutedDark">{s.nepali}</span>
              </span>
            </label>
            <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7">
              {s.steps.map((x) => <li key={x}>{x}</li>)}
            </ol>
            <p className="mt-4 rounded-xl bg-accent-tint px-4 py-3 font-semibold dark:bg-accent-tintDark">💡 {s.tip}</p>
          </li>
        ))}
      </ol>

      <section className="card mt-12" aria-label="Computer IELTS quiz">
        <h2 className="text-2xl font-extrabold">Check yourself — 6 questions</h2>
        <p className="mt-1 text-sm text-muted dark:text-mutedDark">Score: {score}/{COMPUTER_QUIZ.length}</p>
        <div className="mt-5 space-y-6">
          {COMPUTER_QUIZ.map((item, qi) => (
            <fieldset key={item.q}>
              <legend className="font-bold">{qi + 1}. {item.q}</legend>
              <div className="mt-2 flex flex-col gap-2">
                {item.options.map((opt, oi) => {
                  const picked = answers[qi] === oi;
                  const cls = picked ? (oi === item.answer ? "border-emerald-500 bg-emerald-500/10" : "border-red-500 bg-red-500/10") : "border-black/15 dark:border-white/20";
                  return (
                    <button key={opt} type="button" onClick={() => setAnswers(answers.map((a, j) => (j === qi ? oi : a)))}
                      className={`min-h-[48px] rounded-xl border px-4 text-left font-semibold ${cls}`}>{opt}</button>
                  );
                })}
              </div>
              {answers[qi] !== null && <p className="mt-2 text-sm">{answers[qi] === item.answer ? "✅ Correct. " : "❌ Try again. "}{item.why}</p>}
            </fieldset>
          ))}
        </div>
      </section>

      <section className="card mt-8" aria-label="Typing practice">
        <h2 className="text-2xl font-extrabold">⌨️ Typing practice (Writing speed)</h2>
        <p className="mt-2 leading-7">Type this sentence exactly. Target: <strong>25–30 words per minute</strong> for comfortable Writing.</p>
        <p className="mt-4 rounded-xl bg-black/5 px-4 py-3 text-lg font-semibold leading-8 dark:bg-white/10">{sentence}</p>
        <textarea value={typed} onChange={(e) => onType(e.target.value)} rows={3} aria-label="Type the sentence here"
          placeholder="Start typing here…" className="mt-3 w-full rounded-xl border border-black/15 bg-transparent px-4 py-3 text-lg dark:border-white/20" />
        <p className="mt-2 text-sm" role="status">
          Correct characters: {correctChars}/{sentence.length}
          {wpm !== null && <> · ✅ Finished at <strong>{wpm} wpm</strong>{wpm >= 25 ? " — exam-ready speed!" : " — keep practising daily."}</>}
        </p>
        <button type="button" onClick={nextSentence} className="btn-secondary mt-4 min-h-[48px] px-6">Next sentence</button>
      </section>
    </div>
  );
}
