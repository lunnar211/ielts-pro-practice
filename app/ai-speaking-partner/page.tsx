"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Bot,
  CheckCircle2,
  Mic,
  RefreshCw,
  Send,
  Square,
  Timer,
  Volume2,
} from "lucide-react";
import { NO_VOICE_MESSAGE, waitForVoices } from "@/lib/tts";
import {
  PARTNER_MODE_LABELS,
  type PartnerMode,
} from "@/lib/prompts";

/* Minimal Web Speech API types — TypeScript has no built-in types for
   SpeechRecognition (it is still a draft API in most browsers). */
interface SpeechRecognitionResultItem {
  transcript: string;
  isFinal: boolean;
}
interface SpeechRecognitionResult {
  [index: number]: SpeechRecognitionResultItem;
  length: number;
  isFinal: boolean;
}
interface SpeechRecognitionEventLike {
  results: SpeechRecognitionResult[];
  resultIndex: number;
}
interface SpeechRecognitionErrorEventLike {
  error: string;
}
interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  }
}

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

interface FeedbackCriterion {
  name: string;
  band: number;
  justification: string;
}

interface FeedbackResult {
  criteria: FeedbackCriterion[];
  overallBand: number;
  strengths: string[];
  weaknesses: string[];
  correctedSentences: {
    original: string;
    corrected: string;
    explanation: string;
  }[];
  improvementPlan: string[];
  modelAnswer?: string;
  pronunciationNote: string;
  disclaimer: string;
}

const MODES: {
  mode: PartnerMode;
  title: string;
  description: string;
}[] = [
  {
    mode: "part1",
    title: "Part 1 — Everyday questions",
    description:
      "Short questions about your home, work, hobbies and daily life. Good for warming up.",
  },
  {
    mode: "part2",
    title: "Part 2 — Cue card talk",
    description:
      "The AI gives you a topic card. You get 1 minute to prepare, then talk for up to 2 minutes.",
  },
  {
    mode: "part3",
    title: "Part 3 — Deeper discussion",
    description:
      "Why and how questions, opinions and comparisons. Good for Band 7 and above.",
  },
  {
    mode: "tutor",
    title: "Ask AI Anything — Open tutor",
    description:
      "Ask anything — grammar, words, writing, speaking tips. A friendly tutor that corrects you gently and helps your band score grow.",
  },
];

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default function AiSpeakingPartnerPage() {
  const [mode, setMode] = useState<PartnerMode | null>(null);
  const [phase, setPhase] = useState<"pick" | "chatting" | "feedback">("pick");
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURI] = useState("");
  const [rate, setRate] = useState(1);
  const [noVoice, setNoVoice] = useState(false);
  const [notConfigured, setNotConfigured] = useState(false);
  const [aiError, setAiError] = useState("");
  const [micError, setMicError] = useState("");
  const [typedInput, setTypedInput] = useState("");
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [part2Stage, setPart2Stage] = useState<"cue" | "prep" | "talk" | "done">(
    "cue"
  );
  const [secondsLeft, setSecondsLeft] = useState(60);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const finalSentRef = useRef(false);
  const transcriptRef = useRef<HTMLDivElement | null>(null);

  const recognitionSupported =
    typeof window !== "undefined" &&
    (Boolean(window.SpeechRecognition) ||
      Boolean(window.webkitSpeechRecognition));

  /* Load the browser's voices once (Chrome loads them asynchronously). */
  useEffect(() => {
    let cancelled = false;
    void waitForVoices().then((loaded) => {
      if (cancelled) return;
      setVoices(loaded);
      if (loaded.length === 0) {
        setNoVoice(true);
        return;
      }
      const preferred =
        loaded.find((v) => v.lang.toLowerCase().startsWith("en-gb")) ??
        loaded.find((v) => v.lang.toLowerCase().startsWith("en-us")) ??
        loaded.find((v) => v.lang.toLowerCase().startsWith("en")) ??
        loaded[0];
      setVoiceURI(preferred.voiceURI);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  /* Stop any speech / recognition when the page is left. */
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        // Recognition was not running.
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  /* Keep the transcript scrolled to the newest message. */
  useEffect(() => {
    const el = transcriptRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, interim]);

  /* Part 2 timers: 1 minute to prepare, then up to 2 minutes to talk. */
  useEffect(() => {
    if (phase !== "chatting" || mode !== "part2") return;
    if (part2Stage !== "prep" && part2Stage !== "talk") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((left) => {
        if (left <= 1) {
          window.clearInterval(timer);
          if (part2Stage === "prep") {
            setPart2Stage("talk");
            return 120;
          }
          setPart2Stage("done");
          stopListening();
          return 0;
        }
        return left - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, mode, part2Stage]);

  function speak(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setNoVoice(true);
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.find((v) => v.voiceURI === voiceURI);
    if (voice) utterance.voice = voice;
    utterance.lang = "en-GB";
    utterance.rate = rate;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    synth.speak(utterance);
  }

  function stopSpeaking() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function stopListening() {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Recognition was not running.
    }
    setListening(false);
  }

  function handleApiError(data: { error?: string; message?: string }) {
    if (data.error === "AI_MARKING_NOT_CONFIGURED") {
      setNotConfigured(true);
    } else {
      setAiError(
        data.message ??
          "The AI partner is unavailable right now — please try again in a few minutes."
      );
    }
  }

  async function startConversation(chosenMode: PartnerMode) {
    setMode(chosenMode);
    setBusy(true);
    setNotConfigured(false);
    setAiError("");
    setMicError("");
    setMessages([]);
    setFeedback(null);
    setPart2Stage("cue");
    setSecondsLeft(60);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start", mode: chosenMode }),
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        handleApiError(data);
        return;
      }
      const first = data.reply ?? "";
      setMessages([{ role: "assistant", text: first }]);
      setPhase("chatting");
      if (chosenMode === "part2") setPart2Stage("prep");
      speak(first);
    } catch {
      setAiError(
        "Could not reach the AI partner — check your connection and try again."
      );
    } finally {
      setBusy(false);
    }
  }

  async function sendUserMessage(text: string) {
    if (!mode || busy) return;
    const next: ChatMsg[] = [...messages, { role: "user", text }];
    setMessages(next);
    setBusy(true);
    setAiError("");
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          mode,
          // Prior turns only — the server appends `message` itself, so
          // sending `next` here would deliver the new turn twice.
          history: messages,
          message: text,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        handleApiError(data);
        return;
      }
      const reply = data.reply ?? "";
      setMessages([...next, { role: "assistant", text: reply }]);
      speak(reply);
    } catch {
      setAiError(
        "Could not reach the AI partner — check your connection and try again."
      );
    } finally {
      setBusy(false);
    }
  }

  function startListening() {
    if (!recognitionSupported || listening || speaking || busy) return;
    const Ctor = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "en-GB";
    rec.interimResults = true;
    rec.continuous = false;
    finalSentRef.current = false;
    rec.onresult = (event) => {
      let finalText = "";
      let interimText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript;
        else interimText += result[0].transcript;
      }
      if (interimText) setInterim(interimText);
      if (finalText.trim() && !finalSentRef.current) {
        finalSentRef.current = true;
        setInterim("");
        try {
          rec.stop();
        } catch {
          // Already stopping.
        }
        void sendUserMessage(finalText.trim());
      }
    };
    rec.onerror = (event) => {
      setListening(false);
      if (event.error === "not-allowed") {
        setMicError(
          "Microphone is blocked — tap the lock icon in the address bar, allow the microphone, then try again."
        );
      } else if (event.error !== "aborted") {
        setMicError("I could not hear you — please tap the microphone and try again.");
      }
    };
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    setMicError("");
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  }

  async function endConversation() {
    if (!mode) return;
    stopListening();
    stopSpeaking();
    setPart2Stage("done");
    setPhase("feedback");
    setBusy(true);
    setAiError("");
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "feedback", mode, history: messages }),
      });
      const data = (await res.json()) as FeedbackResult & {
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        handleApiError(data);
        return;
      }
      setFeedback(data);
    } catch {
      setAiError(
        "Could not get your feedback — check your connection and try again."
      );
    } finally {
      setBusy(false);
    }
  }

  function resetAll() {
    stopListening();
    stopSpeaking();
    setMode(null);
    setPhase("pick");
    setMessages([]);
    setFeedback(null);
    setNotConfigured(false);
    setAiError("");
    setMicError("");
    setInterim("");
    setTypedInput("");
    setPart2Stage("cue");
    setSecondsLeft(60);
  }

  const englishVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith("en")
  );
  const voiceOptions = englishVoices.length > 0 ? englishVoices : voices;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <p className="eyebrow">AI Speaking Partner</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
        Talk with an AI speaking partner
      </h1>
      <p className="mt-3 max-w-[65ch] leading-7 text-muted dark:text-mutedDark">
        Talk out loud, like a real IELTS Speaking test. The AI asks the
        questions and talks back by voice — just like ChatGPT voice mode or
        Gemini Live. Or pick Ask AI Anything and ask your own questions:
        grammar, words, writing, speaking tips — anything that helps your
        band score grow. No sign-in, no payment. Your microphone only turns on
        when you tap the button, and only the words you say (as text) are sent
        to the AI — no audio is recorded or sent.
      </p>

      {notConfigured && (
        <div className="card mt-8 border-2 border-warnText">
          <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
            <AlertCircle className="h-6 w-6 text-warnText" aria-hidden />
            The AI partner needs a free key first
          </h2>
          <p className="mt-3 leading-7 text-muted dark:text-mutedDark">
            This page is ready, but the AI brain is not switched on yet. It
            takes about 2 minutes, and the key is free:
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-7">
            <li>
              Get a free key — Groq (fast, recommended) at{" "}
              <a
                className="font-semibold text-accent underline dark:text-accent-light"
                href="https://console.groq.com/keys"
                target="_blank"
                rel="noreferrer"
              >
                console.groq.com
              </a>{" "}
              or Gemini at{" "}
              <a
                className="font-semibold text-accent underline dark:text-accent-light"
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
              >
                aistudio.google.com
              </a>
              .
            </li>
            <li>
              In the Vercel dashboard, open this project
              (ielts-pro-practice), go to Settings, then Environment
              Variables, and add <code>GROQ_API_KEY</code> (or{" "}
              <code>GEMINI_API_KEY</code>).
            </li>
            <li>
              Redeploy the site (Deployments, then Redeploy) — the AI partner
              starts working straight away.
            </li>
          </ol>
          <button
            type="button"
            onClick={() => setNotConfigured(false)}
            className="btn-primary mt-5"
          >
            <RefreshCw className="h-4 w-4" aria-hidden /> I added the key — try again
          </button>
        </div>
      )}

      {phase === "pick" && !notConfigured && (
        <section className="mt-8" aria-label="Choose a speaking part">
          <h2 className="font-display text-2xl font-extrabold">
            Choose how to practise
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MODES.map((item) => (
              <article key={item.mode} className="card flex flex-col">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
                  <Bot className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted dark:text-mutedDark">
                  {item.description}
                </p>
                <button
                  type="button"
                  onClick={() => void startConversation(item.mode)}
                  disabled={busy}
                  className="btn-primary mt-4 w-full"
                >
                  {busy ? "Starting…" : "Start talking"}
                </button>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-muted dark:text-mutedDark">
            Voice listening works best in Chrome or Edge on a computer or
            Android phone. On iPhone and Safari it may not work — you can type
            your answers instead.
          </p>
        </section>
      )}

      {phase === "chatting" && mode && (
        <section className="mt-8" aria-label="Talk with the AI partner">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-extrabold">
              {PARTNER_MODE_LABELS[mode]}
            </h2>
            <span className="chip bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
              <Bot className="h-4 w-4" aria-hidden /> Live AI partner
            </span>
          </div>

          {mode === "part2" && part2Stage !== "cue" && (
            <div className="card-sand mt-5 flex items-center gap-3">
              <Timer className="h-6 w-6 shrink-0 text-accent dark:text-accent-light" aria-hidden />
              {part2Stage === "prep" && (
                <p className="font-semibold">
                  Prepare — {formatTime(secondsLeft)} left. Read the cue card,
                  then talk when you are ready.
                </p>
              )}
              {part2Stage === "talk" && (
                <p className="font-semibold">
                  Talk now — {formatTime(secondsLeft)} left.
                </p>
              )}
              {part2Stage === "done" && (
                <p className="font-semibold">
                  Time is up — tap “End and get feedback” when you are ready.
                </p>
              )}
            </div>
          )}

          <div
            ref={transcriptRef}
            aria-live="polite"
            className="card mt-5 max-h-[420px] space-y-4 overflow-y-auto"
          >
            {messages.length === 0 && (
              <p className="text-muted dark:text-mutedDark">
                The AI partner is thinking…
              </p>
            )}
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 leading-7 ${
                    msg.role === "user"
                      ? "bg-accent-tint text-ink dark:bg-accent-tintDark dark:text-inkDark"
                      : "bg-sand text-ink dark:bg-sandDark dark:text-inkDark"
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-muted dark:text-mutedDark">
                    {msg.role === "user" ? "You" : "AI partner"}
                  </p>
                  <p className="mt-1">{msg.text}</p>
                </div>
              </div>
            ))}
            {interim && (
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl bg-accent-tint px-4 py-3 italic leading-7 text-muted dark:bg-accent-tintDark dark:text-mutedDark">
                  {interim}…
                </div>
              </div>
            )}
            {busy && (
              <p className="text-sm text-muted dark:text-mutedDark">
                The AI partner is thinking…
              </p>
            )}
          </div>

          {aiError && (
            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-[#B91C1C] dark:text-[#FCA5A5]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              {aiError}
            </p>
          )}
          {micError && (
            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-[#B91C1C] dark:text-[#FCA5A5]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              {micError}
            </p>
          )}
          {noVoice && (
            <p className="mt-4 text-sm leading-6 text-muted dark:text-mutedDark">
              {NO_VOICE_MESSAGE} You can still read the AI partner&apos;s
              replies here.
            </p>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ai-voice" className="label">
                AI partner&apos;s voice
              </label>
              <select
                id="ai-voice"
                className="input"
                value={voiceURI}
                onChange={(event) => setVoiceURI(event.target.value)}
                disabled={voiceOptions.length === 0}
              >
                {voiceOptions.length === 0 && (
                  <option value="">No voices in this browser</option>
                )}
                {voiceOptions.map((voice) => (
                  <option key={voice.voiceURI} value={voice.voiceURI}>
                    {voice.name} ({voice.lang})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ai-rate" className="label">
                Speaking speed: {rate.toFixed(1)}×
              </label>
              <input
                id="ai-rate"
                className="mt-3 w-full accent-[#0F766E]"
                type="range"
                min={0.7}
                max={1.3}
                step={0.1}
                value={rate}
                onChange={(event) => setRate(Number(event.target.value))}
                aria-label="Speaking speed"
              />
              <p className="mt-1 text-sm text-muted dark:text-mutedDark">
                Slower is easier to follow; faster sounds more natural.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={startListening}
              disabled={listening || speaking || busy}
              aria-label={listening ? "Listening" : "Tap to talk"}
              className={`flex h-24 w-24 items-center justify-center rounded-full text-white shadow-lg transition focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring disabled:opacity-50 ${
                listening
                  ? "animate-pulse bg-[#C2410C]"
                  : "bg-accent hover:bg-[#115E59] dark:bg-accent-light dark:text-[#042F2E]"
              }`}
            >
              <Mic className="h-10 w-10" aria-hidden />
            </button>
            <p className="text-center font-semibold">
              {listening
                ? "Listening… speak now"
                : speaking
                  ? "The AI partner is talking…"
                  : busy
                    ? "Please wait…"
                    : "Tap the microphone and talk"}
            </p>
            {!recognitionSupported && (
              <p className="max-w-md text-center text-sm leading-6 text-muted dark:text-mutedDark">
                Voice listening is not available in this browser — type your
                answer below instead.
              </p>
            )}
          </div>

          <form
            className="mt-6 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const text = typedInput.trim();
              if (!text || busy) return;
              setTypedInput("");
              void sendUserMessage(text);
            }}
          >
            <label htmlFor="typed-answer" className="sr-only">
              Type your answer
            </label>
            <input
              id="typed-answer"
              className="input"
              type="text"
              value={typedInput}
              onChange={(event) => setTypedInput(event.target.value)}
              placeholder="Or type your answer here…"
              disabled={busy}
            />
            <button type="submit" disabled={busy || !typedInput.trim()} className="btn-primary shrink-0">
              <Send className="h-4 w-4" aria-hidden /> Send
            </button>
          </form>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => void endConversation()}
              disabled={busy || messages.filter((m) => m.role === "user").length === 0}
              className="btn-danger flex-1"
            >
              <Square className="h-4 w-4" aria-hidden /> End and get feedback
            </button>
            <button type="button" onClick={resetAll} className="btn-secondary flex-1">
              <RefreshCw className="h-4 w-4" aria-hidden /> Start a new talk
            </button>
          </div>
        </section>
      )}

      {phase === "feedback" && (
        <section className="mt-8" aria-label="Your feedback">
          <h2 className="font-display text-2xl font-extrabold">
            Your speaking feedback
          </h2>
          {busy && (
            <p className="mt-4 leading-7 text-muted dark:text-mutedDark">
              The AI partner is writing your feedback…
            </p>
          )}
          {aiError && (
            <p className="mt-4 flex items-start gap-2 leading-7 text-[#B91C1C] dark:text-[#FCA5A5]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              {aiError}
            </p>
          )}
          {feedback && (
            <div className="mt-5 space-y-5">
              <div className="card-sand text-center">
                <p className="eyebrow">Estimated overall band</p>
                <p className="mt-2 font-display text-6xl font-black text-accent dark:text-accent-light">
                  {feedback.overallBand.toFixed(1)}
                </p>
                <p className="mt-2 text-sm leading-6 text-muted dark:text-mutedDark">
                  {feedback.disclaimer}
                </p>
              </div>
              {feedback.criteria.map((criterion) => (
                <article key={criterion.name} className="card">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-extrabold">{criterion.name}</h3>
                    <span className="chip bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
                      Band {criterion.band.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-2 leading-7 text-muted dark:text-mutedDark">
                    {criterion.justification}
                  </p>
                </article>
              ))}
              {feedback.strengths.length > 0 && (
                <article className="card">
                  <h3 className="flex items-center gap-2 text-lg font-extrabold">
                    <CheckCircle2 className="h-5 w-5 text-accent dark:text-accent-light" aria-hidden />
                    What you did well
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-muted dark:text-mutedDark">
                    {feedback.strengths.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </article>
              )}
              {feedback.correctedSentences.length > 0 && (
                <article className="card">
                  <h3 className="text-lg font-extrabold">Corrections</h3>
                  <ul className="mt-3 space-y-3">
                    {feedback.correctedSentences.map((item, index) => (
                      <li key={index} className="leading-7">
                        <p className="text-muted line-through dark:text-mutedDark">
                          {item.original}
                        </p>
                        <p className="font-semibold">{item.corrected}</p>
                        <p className="text-sm text-muted dark:text-mutedDark">
                          {item.explanation}
                        </p>
                      </li>
                    ))}
                  </ul>
                </article>
              )}
              {feedback.improvementPlan.length > 0 && (
                <article className="card">
                  <h3 className="text-lg font-extrabold">
                    What to improve next
                  </h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-6 leading-7 text-muted dark:text-mutedDark">
                    {feedback.improvementPlan.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ol>
                </article>
              )}
              {feedback.modelAnswer && (
                <article className="card">
                  <h3 className="text-lg font-extrabold">
                    A Band 7+ sample answer
                  </h3>
                  <p className="mt-2 leading-7 text-muted dark:text-mutedDark">
                    {feedback.modelAnswer}
                  </p>
                </article>
              )}
              <p className="text-sm leading-6 text-muted dark:text-mutedDark">
                {feedback.pronunciationNote}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={resetAll}
                  className="btn-primary flex-1"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden /> Talk again
                </button>
                <Link href="/speaking-rooms" className="btn-secondary flex-1">
                  Practise with real people
                </Link>
              </div>
            </div>
          )}
        </section>
      )}

      <section className="card-sand mt-10">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <Volume2 className="h-5 w-5 text-accent dark:text-accent-light" aria-hidden />
          How it works
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-muted dark:text-mutedDark">
          <li>
            Pick Part 1, Part 2, Part 3 or Ask AI Anything, then tap the big
            microphone and talk — the AI partner listens and talks back by
            voice.
          </li>
          <li>
            Your voice never leaves your device: the browser turns your speech
            into text, and only that text is sent to the AI.
          </li>
          <li>
            Voice listening works best in Chrome or Edge. You can also type
            your answers. Pick a voice and speaking speed above the microphone.
          </li>
          <li>
            Want to talk with real people instead? Open a{" "}
            <Link href="/speaking-rooms" className="font-semibold text-accent underline dark:text-accent-light">
              speaking room
            </Link>
            .
          </li>
        </ul>
      </section>
    </div>
  );
}
