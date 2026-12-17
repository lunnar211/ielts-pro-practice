"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2, ChevronRight, Mic, Play, RotateCcw, Square,
  Timer, Volume2, XCircle,
} from "lucide-react";
import {
  estimateScore, normalizeAnswer, wordSimilarity,
  type ExamInfo, type ExamTask,
} from "@/lib/exams";
import { NO_VOICE_MESSAGE, waitForVoices } from "@/lib/tts";

interface Result { taskId: string; correct: boolean | null; detail: string }
interface Attempt { date: string; percent: number; estimate: string }
const progressKey = (id: string) => `exam-progress-${id}`;
function loadAttempts(id: string): Attempt[] {
  try { return JSON.parse(localStorage.getItem(progressKey(id)) || "[]"); } catch { return []; }
}

function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

export default function ExamPractice({ exam }: { exam: ExamInfo }) {
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [choice, setChoice] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [wordAnswers, setWordAnswers] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState<Result | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [plays, setPlays] = useState(0);
  const [voiceMsg, setVoiceMsg] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackBusy, setFeedbackBusy] = useState(false);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const savedRef = useRef(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const task: ExamTask | undefined = exam.tasks[index];
  useEffect(() => { setAttempts(loadAttempts(exam.id)); }, [exam.id]);

  useEffect(() => {
    if (!started || finished || !task) return;
    setSecondsLeft(task.timeSec);
    const id = window.setInterval(
      () => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [started, finished, index]); // eslint-disable-line react-hooks/exhaustive-deps

  const resetTask = useCallback(() => {
    setChoice(null); setText(""); setWordAnswers({}); setChecked(null);
    setPlays(0); setTranscript(""); setFeedback(null); setVoiceMsg(null);
  }, []);

  const playTts = useCallback(async () => {
    if (!task?.tts) return;
    const voices = await waitForVoices();
    if (voices.length === 0) { setVoiceMsg(NO_VOICE_MESSAGE); return; }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(task.tts);
    const lang = task.ttsLang || "en-US";
    utter.lang = lang;
    utter.rate = 0.95;
    const voice = voices.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
    setPlays((p) => p + 1);
  }, [task]);

  const toggleRecording = useCallback(async () => {
    if (recording) { recorderRef.current?.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        setRecording(false);
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        const ext = (recorder.mimeType || "").includes("mp4") ? "mp4" : "webm";
        const form = new FormData();
        form.append("file", blob, `answer.${ext}`);
        setTranscript("Transcribing…");
        try {
          const res = await fetch("/api/ai/transcribe", { method: "POST", body: form });
          const data = await res.json().catch(() => ({}));
          setTranscript(data.text || data.message || "Could not transcribe — type your answer instead.");
        } catch {
          setTranscript("Transcription failed — type your answer instead.");
        }
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      setVoiceMsg("Microphone blocked. Allow microphone permission, or type your answer below.");
    }
  }, [recording]);

  const getFeedback = useCallback(async () => {
    if (!task) return;
    const answer = (transcript && !transcript.startsWith("Transcribing") ? transcript : text).trim();
    if (answer.length < 3) { setFeedback("Record or type an answer first."); return; }
    setFeedbackBusy(true); setFeedback(null);
    try {
      const res = await fetch("/api/ai/exam-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exam: exam.id, taskType: task.type, prompt: task.prompt || task.passage || "", answer }),
      });
      const data = await res.json().catch(() => ({}));
      setFeedback(data.feedback || data.message || "AI feedback is unavailable right now.");
    } catch {
      setFeedback("AI feedback is unavailable right now — try again in a minute.");
    } finally { setFeedbackBusy(false); }
  }, [task, transcript, text, exam.id]);

  const check = useCallback(() => {
    if (!task) return;
    let result: Result;
    if (task.kind === "mcq") {
      const ok = choice === task.answer;
      result = { taskId: task.id, correct: ok, detail: ok ? "Correct." : `Correct answer: ${task.answer}. ${task.explanation || ""}` };
    } else if (task.kind === "fill") {
      const ok = normalizeAnswer(text) === normalizeAnswer(task.answer || "");
      result = { taskId: task.id, correct: ok, detail: ok ? "Correct." : `Correct answer: ${task.answer}` };
    } else if (task.kind === "dictation") {
      const sim = wordSimilarity(task.answer || "", text);
      result = { taskId: task.id, correct: sim >= 0.9, detail: `${Math.round(sim * 100)}% of words correct. Sentence: “${task.answer}”` };
    } else if (task.kind === "words") {
      const total = task.words?.length || 0;
      const right = (task.words || []).filter((w) => wordAnswers[w.word] === w.real).length;
      result = { taskId: task.id, correct: right === total, detail: `${right} / ${total} correct.` };
    } else if (task.kind === "readaloud") {
      const sim = wordSimilarity(task.prompt || "", transcript);
      result = { taskId: task.id, correct: sim >= 0.85, detail: transcript ? `${Math.round(sim * 100)}% of words matched the text.` : "Record your reading first, then check." };
    } else {
      const words = (text || transcript).trim().split(/\s+/).filter(Boolean).length;
      const min = task.minWords || 0;
      result = { taskId: task.id, correct: null, detail: `${words} words${min ? ` (aim for at least ${min})` : ""}. Use AI feedback for a practice estimate.` };
    }
    setChecked(result);
    setResults((prev) => [...prev.filter((r) => r.taskId !== task.id), result]);
  }, [task, choice, text, wordAnswers, transcript]);

  const next = useCallback(() => {
    if (index + 1 >= exam.tasks.length) { setFinished(true); return; }
    setIndex(index + 1); resetTask();
  }, [index, exam.tasks.length, resetTask]);

  useEffect(() => {
    if (!finished || savedRef.current) return;
    savedRef.current = true;
    const scored = results.filter((r) => r.correct !== null);
    const right = scored.filter((r) => r.correct).length;
    const percent = scored.length ? Math.round((right / scored.length) * 100) : 0;
    const attempt: Attempt = { date: new Date().toLocaleDateString(), percent, estimate: estimateScore(exam.id, percent) };
    const all = [...loadAttempts(exam.id), attempt].slice(-20);
    try { localStorage.setItem(progressKey(exam.id), JSON.stringify(all)); } catch {}
    setAttempts(all);
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!started) {
    return (
      <div className="card">
        <h2 className="text-xl font-extrabold">{exam.name} practice set</h2>
        <p className="mt-2 leading-7 text-muted dark:text-mutedDark">
          {exam.tasks.length} tasks covering the real question types, with timers,
          audio, recording and instant checking. Scores are practice estimates only —
          not official {exam.short} results.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-line dark:border-lineDark">
              <th className="py-2 pr-3">Part</th><th className="py-2 pr-3">Time</th><th className="py-2">Question types</th>
            </tr></thead>
            <tbody>
              {exam.format.map((f) => (
                <tr key={f.part} className="border-b border-line/60 align-top dark:border-lineDark/60">
                  <td className="py-2 pr-3 font-bold">{f.part}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">{f.time}</td>
                  <td className="py-2 text-muted dark:text-mutedDark">{f.tasks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm font-semibold">Official score scale: {exam.scoreScale}</p>
        {attempts.length > 0 && (
          <div className="mt-5 rounded-xl bg-sand p-4 dark:bg-sandDark">
            <p className="font-bold">Your progress ({attempts.length} attempt{attempts.length > 1 ? "s" : ""})</p>
            <p className="mt-1 text-sm">Best: {Math.max(...attempts.map((a) => a.percent))}% · Last: {attempts[attempts.length - 1].estimate} on {attempts[attempts.length - 1].date}</p>
            <div className="mt-2 flex items-end gap-1" aria-hidden>
              {attempts.slice(-10).map((a, i) => (
                <div key={i} className="w-6 rounded-t bg-accent" style={{ height: `${Math.max(6, a.percent * 0.5)}px` }} title={`${a.percent}%`} />
              ))}
            </div>
          </div>
        )}
        <details className="mt-5 rounded-xl border border-line p-4 dark:border-lineDark">
          <summary className="cursor-pointer font-bold">Tips to get a good {exam.short} score</summary>
          {exam.tips.map((t) => (
            <div key={t.section} className="mt-3">
              <p className="font-bold">{t.section}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6 text-muted dark:text-mutedDark">
                {t.tips.map((tip) => <li key={tip}>{tip}</li>)}
              </ul>
            </div>
          ))}
        </details>
        <button type="button" className="btn-primary mt-5 min-h-[52px] px-7"
          onClick={() => { setStarted(true); resetTask(); }}>
          <Play className="h-4 w-4" /> Start practice
        </button>
      </div>
    );
  }

  if (finished) {
    const scored = results.filter((r) => r.correct !== null);
    const right = scored.filter((r) => r.correct).length;
    const percent = scored.length ? (right / scored.length) * 100 : 0;
    return (
      <div className="card text-center">
        <h2 className="text-2xl font-extrabold">{exam.name} practice complete</h2>
        <p className="mt-3 text-lg">
          Objective tasks: <strong>{right} / {scored.length}</strong> correct
        </p>
        <p className="mt-2 text-3xl font-black text-accent dark:text-accent-light">
          Practice estimate: {estimateScore(exam.id, percent)}
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted dark:text-mutedDark">
          {exam.scoreNote} Speaking and writing are not included in this estimate —
          use AI feedback on those tasks for guidance.
        </p>
        <div className="mx-auto mt-6 max-w-lg space-y-3 text-left">
          {[...new Set(exam.tasks.map((t) => t.section))].map((section) => {
            const secTasks = exam.tasks.filter((t) => t.section === section);
            const secScored = secTasks.map((t) => results.find((r) => r.taskId === t.id)).filter((r) => r && r.correct !== null);
            const secRight = secScored.filter((r) => r!.correct).length;
            const secPercent = secScored.length ? Math.round((secRight / secScored.length) * 100) : null;
            return (
              <div key={section}>
                <p className="flex justify-between text-sm font-bold"><span>{section}</span><span>{secPercent === null ? "AI feedback tasks" : `${secRight}/${secScored.length} · ${secPercent}%`}</span></p>
                <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-sand dark:bg-sandDark">
                  <div className="h-full bg-accent" style={{ width: `${secPercent ?? 0}%` }} />
                </div>
              </div>
            );
          })}
          <p className="text-center text-sm text-muted dark:text-mutedDark">Score report saved to your progress on this device. Practice estimate only — not an official {exam.short} result.</p>
        </div>
        <ul className="mx-auto mt-6 max-w-lg space-y-2 text-left text-sm">
          {exam.tasks.map((t) => {
            const r = results.find((x) => x.taskId === t.id);
            return (
              <li key={t.id} className="flex items-start gap-2">
                {r?.correct === true ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-okText" />
                  : r?.correct === false ? <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                  : <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-muted" />}
                <span><strong>{t.type}</strong> — {r ? r.detail : "Skipped"}</span>
              </li>
            );
          })}
        </ul>
        <button type="button" className="btn-primary mt-6 min-h-[52px] px-7"
          onClick={() => { setIndex(0); setResults([]); setFinished(false); savedRef.current = false; resetTask(); }}>
          <RotateCcw className="h-4 w-4" /> Practise again
        </button>
      </div>
    );
  }

  if (!task) return null;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const maxChart = task.chart ? Math.max(...task.chart.bars.map((b) => b.value)) : 0;

  return (
    <div className="card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow">{task.section} · Task {index + 1} of {exam.tasks.length}</p>
        <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold ${secondsLeft === 0 ? "bg-red-100 text-red-700" : "bg-sand dark:bg-sandDark"}`}>
          <Timer className="h-4 w-4" /> Task {fmt(secondsLeft)} · Section {fmt(exam.tasks.slice(index).filter((t) => t.section === task.section).reduce((a, t) => a + t.timeSec, 0) - (task.timeSec - secondsLeft))}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand dark:bg-sandDark">
        <div className="h-full bg-accent transition-all" style={{ width: `${((index) / exam.tasks.length) * 100}%` }} />
      </div>
      <h2 className="mt-4 text-xl font-extrabold">{task.type}</h2>
      <p className="mt-1 leading-7 text-muted dark:text-mutedDark">{task.instruction}</p>

      {task.passage && (
        <blockquote className="mt-4 rounded-xl bg-sand p-4 leading-7 dark:bg-sandDark">{task.passage}</blockquote>
      )}
      {task.chart && (
        <div className="mt-4 rounded-xl bg-sand p-4 dark:bg-sandDark">
          <p className="mb-3 font-bold">{task.chart.title}</p>
          <div className="flex items-end gap-2 sm:gap-4" role="img" aria-label={task.chart.title}>
            {task.chart.bars.map((b) => (
              <div key={b.label} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs font-bold">{b.value}</span>
                <div className="w-full rounded-t bg-accent" style={{ height: `${Math.max(12, (b.value / maxChart) * 140)}px` }} />
                <span className="text-xs">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {task.prompt && <p className="mt-4 text-lg font-semibold leading-8">{task.prompt}</p>}

      {task.tts && (
        <button type="button" className="btn-secondary mt-4 min-h-[48px] px-5" onClick={playTts}>
          <Volume2 className="h-4 w-4" /> Play audio{plays > 0 ? ` (played ${plays}×)` : ""}
        </button>
      )}
      {voiceMsg && <p className="mt-3 text-sm font-semibold text-red-600">{voiceMsg}</p>}

      {task.kind === "mcq" && (
        <div className="mt-5 space-y-2">
          {(task.options || []).map((opt) => (
            <button key={opt} type="button" onClick={() => setChoice(opt)}
              className={`block w-full rounded-xl border p-4 text-left font-semibold min-h-[52px] ${choice === opt ? "border-accent bg-accent-tint dark:bg-accent-tintDark" : "border-line dark:border-lineDark"}`}>
              {opt}
            </button>
          ))}
        </div>
      )}

      {task.kind === "words" && (
        <div className="mt-5 space-y-2">
          {(task.words || []).map((w) => (
            <div key={w.word} className="flex items-center justify-between gap-3 rounded-xl border border-line p-3 dark:border-lineDark">
              <span className="text-lg font-bold">{w.word}</span>
              <span className="flex gap-2">
                {[true, false].map((v) => (
                  <button key={String(v)} type="button"
                    onClick={() => setWordAnswers((p) => ({ ...p, [w.word]: v }))}
                    className={`min-h-[44px] rounded-lg px-4 font-bold ${wordAnswers[w.word] === v ? "bg-accent text-white" : "bg-sand dark:bg-sandDark"}`}>
                    {v ? "Real" : "Fake"}
                  </button>
                ))}
              </span>
            </div>
          ))}
        </div>
      )}

      {(task.kind === "fill" || task.kind === "dictation") && (
        <input className="input mt-5 w-full" value={text} onChange={(e) => setText(e.target.value)}
          placeholder={task.kind === "dictation" ? "Type the sentence you hear…" : "Type your answer…"}
          aria-label="Your answer" />
      )}

      {task.kind === "write" && (
        <div className="mt-5">
          <textarea className="input w-full" rows={8} value={text}
            onChange={(e) => setText(e.target.value)} placeholder="Write here…"
            aria-label="Your writing" />
          <p className="mt-1 text-sm text-muted dark:text-mutedDark">
            {wordCount} words{task.minWords ? ` · aim ${task.minWords}${task.maxWords ? `–${task.maxWords}` : "+"}` : ""}
          </p>
        </div>
      )}

      {(task.kind === "speak" || task.kind === "readaloud") && (
        <div className="mt-5">
          <button type="button" onClick={toggleRecording}
            className={`${recording ? "bg-red-600 text-white" : "btn-primary"} inline-flex min-h-[52px] items-center gap-2 rounded-xl px-6 font-bold`}>
            {recording ? <><Square className="h-4 w-4" /> Stop recording</> : <><Mic className="h-4 w-4" /> Record answer</>}
          </button>
          {transcript && (
            <p className="mt-3 rounded-xl bg-sand p-4 leading-7 dark:bg-sandDark">
              <strong>Transcript:</strong> {transcript}
            </p>
          )}
          <textarea className="input mt-3 w-full" rows={3} value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Or type your spoken answer here (if microphone is not available)…"
            aria-label="Typed answer" />
        </div>
      )}

      {checked && (
        <p className={`mt-5 rounded-xl p-4 font-semibold ${checked.correct === false ? "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200" : "bg-okBg text-okText dark:bg-okBgDark dark:text-okTextDark"}`}>
          {checked.detail}
        </p>
      )}
      {feedback && (
        <div className="mt-4 whitespace-pre-wrap rounded-xl bg-sand p-4 leading-7 dark:bg-sandDark">
          <strong>AI feedback (practice estimate only):</strong>{"\n"}{feedback}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn-primary min-h-[52px] px-6" onClick={check}>
          Check answer
        </button>
        {(task.kind === "speak" || task.kind === "write" || task.kind === "readaloud") && (
          <button type="button" className="btn-secondary min-h-[52px] px-6"
            onClick={getFeedback} disabled={feedbackBusy}>
            {feedbackBusy ? "AI is marking…" : "Get AI feedback"}
          </button>
        )}
        <button type="button" className="btn-secondary min-h-[52px] px-6" onClick={next}>
          {index + 1 >= exam.tasks.length ? "See result" : "Next task"} <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
