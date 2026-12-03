"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { markListening, type ListeningResult } from "@/lib/listening";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { waitForVoices } from "@/lib/tts";
import type { IELTSTest, ListeningSection } from "@/lib/types";

const LISTENING_SECONDS = 30 * 60;
const TRANSFER_SECONDS = 10 * 60;

type Phase = "listening" | "transfer" | "results";

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/** Split a transcript into speakable chunks (sentence groups) so long readings do not stall. */
function chunkTranscript(text: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) ?? [text];
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;
    if (current.length + trimmed.length > 900 && current) {
      chunks.push(current);
      current = trimmed;
    } else {
      current = current ? `${current} ${trimmed}` : trimmed;
    }
  }
  if (current) chunks.push(current);
  return chunks.length > 0 ? chunks : [text];
}

export type ModuleResult = {
  module: "listening" | "reading" | "writing" | "speaking";
  band: number;
};

export default function ListeningExam({
  test,
  onComplete,
}: {
  test: IELTSTest;
  onComplete?: (result: ModuleResult) => void;
}) {
  const [phase, setPhase] = useState<Phase>("listening");
  const [secondsLeft, setSecondsLeft] = useState(LISTENING_SECONDS);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [played, setPlayed] = useState<Record<string, boolean>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);
  const [result, setResult] = useState<ListeningResult | null>(null);
  const [saveNote, setSaveNote] = useState<string | null>(null);
  const [ttsError, setTtsError] = useState<{
    sectionId: string;
    message: string;
  } | null>(null);
  // True once this browser proves it has no audio path at all: neither
  // browser speech nor the server voice can play, so the transfer gate
  // must not wait on playback (BUG-4). A browser with no voices alone
  // does NOT set this — the server voice plays instead.
  const [ttsUnavailable, setTtsUnavailable] = useState(false);
  // Server voice (Gemini TTS via /api/ai/speak): which section is playing
  // through it, and whether a chunk is still being fetched ("Loading
  // audio…"). The transcript is fetched chunk by chunk (the same ≤900-char
  // sentence groups as browser TTS) and played through the same <audio>
  // element — never a second player.
  const [serverVoiceId, setServerVoiceId] = useState<string | null>(null);
  const [serverLoadingId, setServerLoadingId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const furthestTimeRef = useRef(0);
  const submittedRef = useRef(false);
  const ttsChunksLeftRef = useRef(0);
  const ttsWatchdogRef = useRef<number | null>(null);
  // Server-voice playback: an epoch that invalidates the chunk loop when
  // playback is stopped, the in-flight fetch (aborted on stop), and a flag
  // the <audio> element's handlers read so a chunk ending does not clear
  // the playing state mid-section.
  const serverGenRef = useRef(0);
  const serverAbortRef = useRef<AbortController | null>(null);
  const serverVoiceActiveRef = useRef(false);

  const sections = test.listening.sections;
  // All sections played — or this browser has no voice at all, in which
  // case playback is impossible and the student answers from the
  // transcripts instead of waiting 30 minutes.
  const allPlayed = sections.every(
    (s) => played[s.id] || ttsUnavailable
  );
  const answeredCount = Object.values(answers).filter(
    (a) => a.trim().length > 0
  ).length;
  const totalQuestions = sections.reduce((n, s) => n + s.questions.length, 0);

  const stopPlayback = useCallback(() => {
    // Abort any server-voice chunk loop / in-flight fetch first: the loop
    // checks the epoch after every await and stops on its own.
    serverGenRef.current += 1;
    serverAbortRef.current?.abort();
    serverAbortRef.current = null;
    serverVoiceActiveRef.current = false;
    setServerVoiceId(null);
    setServerLoadingId(null);
    if (ttsWatchdogRef.current !== null) {
      window.clearTimeout(ttsWatchdogRef.current);
      ttsWatchdogRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    ttsChunksLeftRef.current = 0;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    furthestTimeRef.current = 0;
    setPlayingId(null);
  }, []);

  // Stop any playback when the component unmounts.
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      serverGenRef.current += 1;
      serverAbortRef.current?.abort();
      serverAbortRef.current = null;
      serverVoiceActiveRef.current = false;
      if (ttsWatchdogRef.current !== null) {
        window.clearTimeout(ttsWatchdogRef.current);
        ttsWatchdogRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (audio) audio.pause();
    };
  }, []);

  const saveAttempt = useCallback(
    async (marking: ListeningResult) => {
      const payload = {
        module: "listening",
        raw_score: marking.raw,
        band: marking.band,
        answers,
        feedback: { perQuestion: marking.perQuestion },
      };
      const localKey = `ielts-attempt-listening-${test.id}`;
      try {
        if (isSupabaseConfigured()) {
          const supabase = createClient();
          const {
            data: { session },
          } = await supabase.auth.getSession();
          if (session?.user) {
            // RLS requires auth.uid() = user_id — without it the insert
            // fails and the attempt silently fell back to local storage.
            const { error } = await supabase.from("test_attempts").insert({
              user_id: session.user.id,
              test_id: test.id,
              ...payload,
            });
            if (error) throw error;
            setSaveNote("Attempt saved to your account.");
            return;
          }
        }
      } catch {
        // Fall through to the localStorage backup below.
      }
      try {
        window.localStorage.setItem(
          localKey,
          JSON.stringify({ ...payload, savedAt: new Date().toISOString() })
        );
        setSaveNote("Attempt saved on this device.");
      } catch {
        setSaveNote("Could not save this attempt.");
      }
    },
    [answers, test.id]
  );

  const submit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    stopPlayback();
    const marking = markListening(test, answers);
    setResult(marking);
    setPhase("results");
    setConfirmingSubmit(false);
    void saveAttempt(marking);
    onComplete?.({ module: "listening", band: marking.band });
  }, [answers, saveAttempt, stopPlayback, test, onComplete]);

  // Countdown: one interval while the exam is running.
  useEffect(() => {
    if (phase === "results") return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Phase transitions when the clock hits zero.
  useEffect(() => {
    if (secondsLeft !== 0 || phase === "results") return;
    if (phase === "listening") {
      stopPlayback();
      setPhase("transfer");
      setSecondsLeft(TRANSFER_SECONDS);
    } else if (phase === "transfer") {
      submit();
    }
  }, [secondsLeft, phase, stopPlayback, submit]);

  const beginTransfer = useCallback(() => {
    stopPlayback();
    setPhase("transfer");
    setSecondsLeft(TRANSFER_SECONDS);
  }, [stopPlayback]);

  const playWithAudio = useCallback(
    (section: ListeningSection) => {
      const audio = audioRef.current;
      if (!audio || !section.audioUrl) return;
      furthestTimeRef.current = 0;
      audio.src = section.audioUrl;
      setPlayed((prev) => ({ ...prev, [section.id]: true }));
      setPlayingId(section.id);
      void audio.play().catch(() => setPlayingId(null));
    },
    []
  );

  /**
   * Server voice: speak a section through /api/ai/speak (Gemini TTS) when
   * this browser has no speech voices, or when browser speech never
   * starts. Chunks are the same ≤900-char sentence groups as browser TTS,
   * so one section costs at most 5 requests — inside the route's 10/min
   * budget — and sections are played minutes apart in a real exam. Each
   * chunk is fetched, then played through the shared <audio> element; the
   * loop stops on its own if playback is stopped (epoch check) or a chunk
   * fails (plain message, section stays unplayed so the student can retry).
   */
  const playWithServerVoice = useCallback(async (section: ListeningSection) => {
    const audio = audioRef.current;
    if (!audio) {
      setPlayingId(null);
      return;
    }
    const gen = ++serverGenRef.current;
    const stale = () => gen !== serverGenRef.current;
    serverVoiceActiveRef.current = true;
    setServerVoiceId(section.id);
    setTtsError(null);
    furthestTimeRef.current = 0;
    const chunks = chunkTranscript(section.transcript);

    const fail = (message: string, unavailable = false) => {
      serverVoiceActiveRef.current = false;
      setServerVoiceId(null);
      setServerLoadingId(null);
      setPlayingId(null);
      if (unavailable) setTtsUnavailable(true);
      setTtsError({ sectionId: section.id, message });
    };

    let playedFirst = false;
    for (const chunk of chunks) {
      if (stale()) return;
      setServerLoadingId(section.id);
      const controller = new AbortController();
      serverAbortRef.current = controller;
      let response: Response;
      try {
        response = await fetch("/api/ai/speak", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: chunk }),
          signal: controller.signal,
        });
      } catch {
        if (stale()) return;
        fail(
          "The server voice could not be reached — check your connection and tap Play again."
        );
        return;
      }
      if (stale()) return;
      if (!response.ok) {
        let code = "";
        try {
          const data = (await response.json()) as { error?: string };
          code = data.error ?? "";
        } catch {
          // Ignore — a non-JSON error body still means "try again".
        }
        if (code === "AI_MARKING_NOT_CONFIGURED") {
          // Permanent: no server voice exists at all, so do not trap the
          // student behind the transfer gate.
          fail(
            "Audio is not available right now — read the transcript in the review at the end and answer from it. You can still start answer transfer.",
            true
          );
        } else if (
          response.status === 429 ||
          code === "AI_QUOTA_EXHAUSTED"
        ) {
          fail(
            "Too many voice requests — please wait a minute, then tap Play again."
          );
        } else {
          fail(
            "The server voice could not play this section — please tap Play again."
          );
        }
        return;
      }
      const blob = await response.blob();
      if (stale()) return;
      const url = URL.createObjectURL(blob);
      try {
        audio.src = url;
        setServerLoadingId(null);
        await audio.play();
        if (stale()) return;
        if (!playedFirst) {
          playedFirst = true;
          // Mark as played as soon as playback starts: there is no replay.
          setPlayed((prev) => ({ ...prev, [section.id]: true }));
          setPlayingId(section.id);
        }
        await new Promise<void>((resolve) => {
          const done = () => {
            audio.removeEventListener("ended", done);
            audio.removeEventListener("error", done);
            resolve();
          };
          audio.addEventListener("ended", done);
          audio.addEventListener("error", done);
        });
      } catch {
        URL.revokeObjectURL(url);
        if (stale()) return;
        fail(
          "The server voice could not play this section — please tap Play again."
        );
        return;
      }
      URL.revokeObjectURL(url);
      if (stale()) return;
    }
    serverVoiceActiveRef.current = false;
    setServerVoiceId(null);
    setServerLoadingId(null);
    setPlayingId(null);
  }, []);

  const playWithTts = useCallback(async (section: ListeningSection) => {
    // Claim the slot synchronously, BEFORE awaiting voices: otherwise a
    // second tap during the voices wait slips past the playingId guard
    // in playSection and two sections speak at once.
    setPlayingId(section.id);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      // No browser speech at all (very old browser): the server voice
      // plays instead — never a "cannot play" dead end.
      void playWithServerVoice(section);
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    // Chrome reports no voices until they finish loading; wait briefly.
    // Without this check, speak() silently does nothing in a voiceless
    // browser: no onstart/onend/onerror ever fires, and the section
    // stays "Not played yet" with no explanation.
    const voices = await waitForVoices();
    if (voices.length === 0) {
      // This browser has no voice (iPhone Safari): the server voice
      // plays instead. The transfer gate is NOT lifted — the section can
      // still be played, so the student is not stuck.
      void playWithServerVoice(section);
      return;
    }
    setTtsError(null);
    const chunks = chunkTranscript(section.transcript);
    ttsChunksLeftRef.current = chunks.length;
    const voice =
      voices.find((v) => v.lang.toLowerCase().startsWith("en-gb")) ??
      voices.find((v) => v.lang.toLowerCase().startsWith("en")) ??
      null;

    // Mark as played as soon as playback starts: there is no replay.
    let started = false;
    // Safety net: if speak() silently never starts, fall back to the
    // server voice instead of leaving the button looking dead.
    if (ttsWatchdogRef.current !== null) {
      window.clearTimeout(ttsWatchdogRef.current);
    }
    ttsWatchdogRef.current = window.setTimeout(() => {
      if (!started) {
        synth.cancel();
        void playWithServerVoice(section);
      }
    }, 5000);
    chunks.forEach((chunk, index) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.rate = 0.95;
      if (voice) utterance.voice = voice;
      utterance.onstart = () => {
        if (!started) {
          started = true;
          if (ttsWatchdogRef.current !== null) {
            window.clearTimeout(ttsWatchdogRef.current);
            ttsWatchdogRef.current = null;
          }
          setPlayed((prev) => ({ ...prev, [section.id]: true }));
          setPlayingId(section.id);
        }
      };
      utterance.onend = () => {
        ttsChunksLeftRef.current -= 1;
        if (ttsChunksLeftRef.current <= 0 && index === chunks.length - 1) {
          setPlayingId(null);
        }
      };
      utterance.onerror = () => {
        ttsChunksLeftRef.current -= 1;
        if (ttsChunksLeftRef.current <= 0) setPlayingId(null);
      };
      synth.speak(utterance);
    });
  }, [playWithServerVoice]);

  const playSection = useCallback(
    (section: ListeningSection) => {
      if (phase !== "listening" || played[section.id] || playingId !== null) return;
      if (section.audioUrl) {
        playWithAudio(section);
      } else {
        void playWithTts(section);
      }
    },
    [phase, played, playingId, playWithAudio, playWithTts]
  );

  const setAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  // ---- Results view ----
  if (phase === "results" && result) {
    const resultById = new Map(result.perQuestion.map((p) => [p.id, p]));
    let questionNumber = 0;
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <Link
          href="/practice/listening"
          className="text-sm font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring dark:text-accent-light"
        >
          ← Back to Listening tests
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-ink dark:text-inkDark">
          Listening results — {test.title}
        </h1>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:max-w-md">
          <div className="rounded-2xl border border-line bg-surface p-4 dark:border-lineDark dark:bg-surfaceDark">
            <p className="text-sm text-muted dark:text-mutedDark">Raw score</p>
            <p className="mt-1 text-3xl font-bold text-ink dark:text-inkDark">
              {result.raw} / 40
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4 dark:border-lineDark dark:bg-surfaceDark">
            <p className="text-sm text-muted dark:text-mutedDark">Band score</p>
            <p className="mt-1 text-3xl font-bold text-ink dark:text-inkDark">
              {result.band}
            </p>
          </div>
        </div>
        {saveNote && (
          <p className="mt-4 text-sm text-muted dark:text-mutedDark">{saveNote}</p>
        )}

        {sections.map((section) => (
          <section
            key={section.id}
            className="mt-10 rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark"
          >
            <h2 className="text-lg font-semibold text-ink dark:text-inkDark">
              Section {section.number}: {section.title}
            </h2>
            <ol className="mt-4 space-y-4">
              {section.questions.map((question) => {
                questionNumber += 1;
                const item = resultById.get(question.id);
                return (
                  <li
                    key={question.id}
                    className="rounded-[10px] border border-line p-4 dark:border-lineDark"
                  >
                    <p className="font-medium text-ink dark:text-inkDark">
                      <span className="mr-2 text-muted dark:text-mutedDark">
                        Q{questionNumber}
                      </span>
                      {question.prompt}
                    </p>
                    <p className="mt-2 text-sm">
                      <span
                        className={
                          item?.correct
                            ? "font-semibold text-green-700 dark:text-green-400"
                            : "font-semibold text-red-700 dark:text-red-400"
                        }
                      >
                        {item?.correct ? "Correct" : "Incorrect"}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-ink dark:text-mutedDark">
                      Your answer:{" "}
                      <span className="font-medium">
                        {item?.userAnswer?.trim() ? item.userAnswer : "— no answer —"}
                      </span>
                    </p>
                    {!item?.correct && (
                      <p className="mt-1 text-sm text-ink dark:text-mutedDark">
                        Correct answer:{" "}
                        <span className="font-medium">{item?.correctAnswer}</span>
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <details className="mt-5" open>
              <summary className="cursor-pointer text-sm font-medium text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring dark:text-accent-light">
                Transcript for review
              </summary>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink dark:text-mutedDark">
                {section.transcript}
              </p>
            </details>
          </section>
        ))}
      </div>
    );
  }

  // ---- Exam view ----
  const timerUrgent = secondsLeft <= 60;
  let questionNumber = 0;
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Hidden audio element: real recordings play once, with no controls and no seeking. */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audioRef}
        className="hidden"
        preload="auto"
        onEnded={() => {
          // During server-voice playback each chunk ends on its own: the
          // chunk loop advances it, and clearing playingId here would end
          // the section after the first chunk.
          if (!serverVoiceActiveRef.current) setPlayingId(null);
        }}
        onTimeUpdate={(e) => {
          if (serverVoiceActiveRef.current) return;
          furthestTimeRef.current = Math.max(
            furthestTimeRef.current,
            e.currentTarget.currentTime
          );
        }}
        onSeeking={(e) => {
          if (serverVoiceActiveRef.current) return;
          // No rewind (and no skipping ahead): pin playback to the furthest point reached.
          if (e.currentTarget.currentTime < furthestTimeRef.current) {
            e.currentTarget.currentTime = furthestTimeRef.current;
          }
        }}
      />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink dark:text-inkDark">
            Listening — {test.title}
          </h1>
          <p className="mt-1 text-sm text-muted dark:text-mutedDark">
            {phase === "listening"
              ? "Listen to each section once, then answer the questions."
              : "Answer transfer time — you can still edit your answers, but no audio will play."}
          </p>
        </div>
        <div
          className={`rounded-2xl border px-4 py-2 text-center ${
            timerUrgent
              ? "border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950"
              : "border-line bg-surface dark:border-lineDark dark:bg-surfaceDark"
          }`}
          role="timer"
          aria-live="off"
          aria-label={
            phase === "listening"
              ? "Listening time remaining"
              : "Answer transfer time remaining"
          }
        >
          <p className="text-xs font-medium uppercase tracking-wide text-muted dark:text-mutedDark">
            {phase === "listening" ? "Listening" : "Answer transfer"}
          </p>
          <p
            className={`text-2xl font-bold tabular-nums ${
              timerUrgent
                ? "text-red-700 dark:text-red-400"
                : "text-ink dark:text-inkDark"
            }`}
          >
            {formatTime(secondsLeft)}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted dark:text-mutedDark">
        Answered: {answeredCount} / {totalQuestions} · Sections played:{" "}
        {sections.filter((s) => played[s.id]).length} / {sections.length}
      </p>

      {sections.map((section) => {
        const isPlayed = Boolean(played[section.id]);
        const isPlaying = playingId === section.id;
        const playDisabled =
          phase !== "listening" || isPlayed || playingId !== null;
        return (
          <section
            key={section.id}
            aria-labelledby={`section-${section.id}-heading`}
            className="mt-8 rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2
                id={`section-${section.id}-heading`}
                className="text-lg font-semibold text-ink dark:text-inkDark"
              >
                Section {section.number}: {section.title}
              </h2>
              <span className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-ink dark:bg-sandDark dark:text-mutedDark">
                {isPlaying
                  ? "Playing…"
                  : isPlayed
                    ? "Played — no replay"
                    : "Not played yet"}
              </span>
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => playSection(section)}
                disabled={playDisabled}
                className="rounded-[10px] bg-accent px-4 py-2 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPlaying
                  ? serverLoadingId === section.id
                    ? "Loading audio…"
                    : "Playing…"
                  : isPlayed
                    ? "Played"
                    : phase === "transfer"
                      ? "Audio closed — transfer time"
                      : `Play Section ${section.number}`}
              </button>
              {!section.audioUrl && (
                <p className="mt-2 text-sm text-muted dark:text-mutedDark">
                  Practice audio — text-to-speech reading of the transcript.
                </p>
              )}
              {serverVoiceId === section.id && (
                <p className="mt-2 text-sm text-muted dark:text-mutedDark">
                  Playing with the built-in server voice — no voice needed in
                  this browser.
                </p>
              )}
              {ttsError?.sectionId === section.id && (
                <p
                  role="alert"
                  className="mt-2 rounded-[10px] border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  {ttsError.message}
                </p>
              )}
              {phase === "transfer" && (
                <p className="mt-2 text-sm text-muted dark:text-mutedDark">
                  Transfer time: check and edit your answers below.
                </p>
              )}
            </div>

            <ol className="mt-6 space-y-6">
              {section.questions.map((question) => {
                questionNumber += 1;
                const value = answers[question.id] ?? "";
                const labelId = `${question.id}-label`;
                return (
                  <li key={question.id}>
                    <p
                      id={labelId}
                      className="font-medium text-ink dark:text-inkDark"
                    >
                      <span className="mr-2 text-muted dark:text-mutedDark">
                        Q{questionNumber}
                      </span>
                      {question.prompt}
                    </p>

                    {question.type === "mcq" && question.options && (
                      <fieldset className="mt-3">
                        <legend className="sr-only">
                          Question {questionNumber} options
                        </legend>
                        <div className="space-y-2">
                          {question.options.map((option) => (
                            <label
                              key={option}
                              className="flex cursor-pointer items-start gap-2 rounded-[10px] border border-line px-3 py-2 text-ink hover:border-accent-ring has-[:checked]:border-accent has-[:checked]:bg-accent-tint dark:border-lineDark dark:text-inkDark dark:hover:border-accent-light dark:has-[:checked]:border-accent-light dark:has-[:checked]:bg-accent-tintDark"
                            >
                              <input
                                type="radio"
                                name={question.id}
                                value={option}
                                checked={value === option}
                                onChange={() => setAnswer(question.id, option)}
                                className="mt-1 accent-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring"
                              />
                              <span>{option}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    )}

                    {question.type === "completion" && (
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => setAnswer(question.id, e.target.value)}
                        aria-labelledby={labelId}
                        placeholder="Type your answer"
                        autoComplete="off"
                        className="mt-3 w-full max-w-md rounded-[10px] border border-line bg-surface px-3 py-2 text-ink placeholder:text-muted focus:border-accent focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring dark:border-lineDark dark:bg-sandDark dark:text-inkDark"
                      />
                    )}

                    {(question.type === "matching" ||
                      question.type === "labelling") &&
                      question.options && (
                        <select
                          value={value}
                          onChange={(e) => setAnswer(question.id, e.target.value)}
                          aria-labelledby={labelId}
                          className="mt-3 w-full max-w-md rounded-[10px] border border-line bg-surface px-3 py-2 text-ink focus:border-accent focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring dark:border-lineDark dark:bg-sandDark dark:text-inkDark"
                        >
                          <option value="">Choose an answer</option>
                          {question.options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      )}
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}

      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark">
        {phase === "listening" && (
          <button
            type="button"
            onClick={beginTransfer}
            disabled={!allPlayed}
            title={
              allPlayed
                ? "Start the 10-minute answer transfer time"
                : "Play all 4 sections first"
            }
            className="rounded-[10px] bg-ink px-4 py-2 font-semibold text-white hover:bg-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50 dark:bg-inkDark dark:text-ink dark:hover:bg-surface"
          >
            Begin answer transfer
          </button>
        )}
        {phase === "listening" && !allPlayed && (
          <p className="text-sm text-muted dark:text-mutedDark">
            Play all 4 sections to start transfer time early — or wait for the
            30-minute clock to finish.
          </p>
        )}
        {phase === "listening" && ttsUnavailable && (
          <p className="text-sm text-muted dark:text-mutedDark">
            Audio is not available in this browser — read the transcripts in
            the review at the end and answer from them.
          </p>
        )}
        {phase === "transfer" && (
          <p className="text-sm text-muted dark:text-mutedDark">
            Transfer time ends automatically at 0:00. You can submit early.
          </p>
        )}

        {!confirmingSubmit ? (
          <button
            type="button"
            onClick={() => setConfirmingSubmit(true)}
            className="ml-auto rounded-[10px] bg-accent px-5 py-2 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring"
          >
            Submit
          </button>
        ) : (
          <div
            className="ml-auto flex flex-wrap items-center gap-3"
            role="group"
            aria-label="Confirm submission"
          >
            <p className="text-sm font-medium text-ink dark:text-inkDark">
              Submit now? You cannot change answers after submitting.
            </p>
            <button
              type="button"
              onClick={submit}
              className="rounded-[10px] bg-accent px-4 py-2 font-semibold text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring"
            >
              Yes, submit
            </button>
            <button
              type="button"
              onClick={() => setConfirmingSubmit(false)}
              className="rounded-[10px] border border-line px-4 py-2 font-semibold text-ink hover:bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring dark:border-lineDark dark:text-inkDark dark:hover:bg-sandDark"
            >
              Keep working
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
