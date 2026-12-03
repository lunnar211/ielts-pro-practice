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
import { NO_VOICE_MESSAGE } from "@/lib/tts";
import {
  PARTNER_MODE_LABELS,
  type PartnerMode,
} from "@/lib/prompts";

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

/* Live-talk tuning. */
const SILENCE_MS = 1800; // stop a turn after ~1.8s of quiet
const SILENCE_RMS = 0.02; // speech is far louder than room noise
const MAX_TURN_MS = 60_000; // hard cap on one spoken turn
const MIN_TURN_MS = 700; // ignore accidental sub-second blips
const MIN_AUDIO_BYTES = 1000;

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
  const [liveActive, setLiveActive] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [busy, setBusy] = useState(false);
  // Which mode card was tapped — only that card shows "Starting…".
  // (The old global `busy` flipped ALL FOUR cards at once, which looked
  // like one tap had clicked every button.)
  const [startingMode, setStartingMode] = useState<PartnerMode | null>(null);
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

  /* Live-talk engine (getUserMedia + MediaRecorder + Whisper). The old
     Web Speech API path is gone on purpose: iOS Safari and Chrome on iOS
     do not have SpeechRecognition at all, so the microphone could never
     work on the user's iPhone. MediaRecorder works on iPhone, Android
     and desktop, and the audio is turned into text by the existing
     /api/ai/transcribe endpoint (Groq Whisper). */
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const analyserRafRef = useRef(0);
  const silenceStartRef = useRef<number | null>(null);
  const turnStartRef = useRef(0);
  const turnIdRef = useRef(0);
  const heardSpeechRef = useRef(false);
  const emptyTurnsRef = useRef(0);
  const discardRef = useRef(false);
  const recordingRef = useRef(false);
  const maxTurnTimerRef = useRef<number | null>(null);
  const speakFinishRef = useRef<(() => void) | null>(null);
  const speakGenRef = useRef(0);
  /* Server-voice fallback (<audio> element) and the speak-sentence queue
     used while a streamed reply is still arriving. */
  const fallbackAudioRef = useRef<HTMLAudioElement | null>(null);
  const speakQueueRef = useRef<string[]>([]);
  const speakQueueActiveRef = useRef(false);
  const speakQueueDoneRef = useRef<(() => void) | null>(null);
  const speakQueueGenRef = useRef(0);

  /* Refs that async voice-loop callbacks read, so they never see stale
     state from the render that created them. */
  const messagesRef = useRef<ChatMsg[]>([]);
  const modeRef = useRef<PartnerMode | null>(null);
  const busyRef = useRef(false);
  const liveActiveRef = useRef(false);
  const speakingRef = useRef(false);
  const transcriptRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    busyRef.current = busy;
  }, [busy]);

  /* Load the browser's voices, retrying — iOS Safari often returns [] at
     first and fires voiceschanged late (or never), so a single load is
     not enough. Never fatal: the server TTS fallback speaks when no
     browser voice is available. */
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      for (let attempt = 0; attempt < 3; attempt++) {
        const loaded = await refreshVoices(1500);
        if (cancelled) return;
        if (loaded.length > 0) {
          setVoices(loaded);
          setVoiceURI((current) => current || pickPreferredVoice(loaded).voiceURI);
          return;
        }
        await new Promise((resolve) => window.setTimeout(resolve, 1000));
      }
      if (!cancelled) setVoices([]);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  /* Stop all audio work when the page is left. */
  useEffect(() => {
    return () => {
      clearSpeakQueue();
      shutdownAudio();
      const audio = fallbackAudioRef.current;
      if (audio) {
        try {
          audio.pause();
        } catch {
          // Already paused.
        }
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Keep the transcript scrolled to the newest message. */
  useEffect(() => {
    const el = transcriptRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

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
          endLiveTalk();
          return 0;
        }
        return left - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, mode, part2Stage]);

  /* Part 2: when the talk stage starts, the live loop starts too (the
     microphone was already opened when the conversation started). */
  useEffect(() => {
    if (phase === "chatting" && mode === "part2" && part2Stage === "talk") {
      if (streamRef.current && !liveActiveRef.current) {
        liveActiveRef.current = true;
        setLiveActive(true);
        startRecordingTurn();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, mode, part2Stage]);

  /* ---------- speech output ---------- */

  /** Best English voice available, preferring en-GB then en-US. */
  function pickPreferredVoice(
    loaded: SpeechSynthesisVoice[]
  ): SpeechSynthesisVoice {
    return (
      loaded.find((v) => v.lang.toLowerCase().startsWith("en-gb")) ??
      loaded.find((v) => v.lang.toLowerCase().startsWith("en-us")) ??
      loaded.find((v) => v.lang.toLowerCase().startsWith("en")) ??
      loaded[0]
    );
  }

  /**
   * Voices currently available, waiting briefly for the browser to load
   * them. Re-checked fresh on every call — iOS Safari often returns []
   * on the first call and fires voiceschanged late (or never), so a
   * single load at page start is not enough.
   */
  function refreshVoices(timeoutMs = 1500): Promise<SpeechSynthesisVoice[]> {
    return new Promise((resolve) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        resolve([]);
        return;
      }
      const synth = window.speechSynthesis;
      const loaded = synth.getVoices();
      if (loaded.length > 0) {
        resolve(loaded);
        return;
      }
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        synth.removeEventListener("voiceschanged", finish);
        resolve(synth.getVoices());
      };
      synth.addEventListener("voiceschanged", finish);
      window.setTimeout(finish, timeoutMs);
    });
  }

  /** Remove markdown so the voice does not read asterisks aloud. */
  function stripMarkdownForSpeech(text: string): string {
    return text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_#>`~]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getFallbackAudio(): HTMLAudioElement {
    if (!fallbackAudioRef.current) {
      fallbackAudioRef.current = new Audio();
      fallbackAudioRef.current.preload = "auto";
    }
    return fallbackAudioRef.current;
  }

  /** 0.1s of silence as a WAV blob URL (generated, no literal bytes). */
  function silentWavUrl(): string {
    const samples = 2400; // 0.1s at 24 kHz
    const buffer = new ArrayBuffer(44 + samples * 2);
    const view = new DataView(buffer);
    const writeString = (offset: number, value: string) => {
      for (let i = 0; i < value.length; i++) {
        view.setUint8(offset + i, value.charCodeAt(i));
      }
    };
    writeString(0, "RIFF");
    view.setUint32(4, 36 + samples * 2, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, 24000, true);
    view.setUint32(28, 48000, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, samples * 2, true);
    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }

  /**
   * iOS Safari only lets a page make sound after a user tap. Play a
   * silent utterance and a silent audio clip inside the tap, so later
   * async speech (after a network reply) is allowed to sound. Best
   * effort — failures are ignored.
   */
  function unlockAudioInGesture() {
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        const synth = window.speechSynthesis;
        if (typeof synth.resume === "function") synth.resume();
        const unlock = new SpeechSynthesisUtterance(" ");
        unlock.volume = 0;
        synth.speak(unlock);
      }
    } catch {
      // Voice unlock is best-effort; the server fallback covers it.
    }
    try {
      const audio = getFallbackAudio();
      audio.src = silentWavUrl();
      const playing = audio.play();
      if (playing) playing.catch(() => undefined);
    } catch {
      // Audio unlock is best-effort.
    }
  }

  /**
   * Speak with the browser's voices. Resolves true when the voice
   * actually starts (then `finish` runs when it ends), false when it
   * never starts — iOS can silently swallow speak() calls made outside
   * a tap — so the caller can fall back to server audio instead of
   * leaving the student in silence.
   */
  function speakViaBrowser(
    clean: string,
    loaded: SpeechSynthesisVoice[],
    gen: number,
    finish: () => void
  ): Promise<boolean> {
    return new Promise((resolve) => {
      const synth = window.speechSynthesis;
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(clean);
      const voice =
        loaded.find((v) => v.voiceURI === voiceURI) ??
        pickPreferredVoice(loaded);
      if (voice) {
        utterance.voice = voice;
        // Use the voice's own language: a hardcoded en-GB made some
        // en-IN / en-US voices refuse to speak on iPhones.
        utterance.lang = voice.lang;
      } else {
        utterance.lang = "en-GB";
      }
      utterance.rate = rate;
      let started = false;
      // Safety net: on some phones onend never fires. Never leave the
      // conversation stuck in "speaking" — the watchdog ends it.
      const estimatedMs = Math.max(
        4000,
        (clean.length / 13) * 1000 / Math.max(rate, 0.5) + 8000
      );
      const watchdog = window.setTimeout(() => {
        if (gen === speakGenRef.current) finish();
      }, estimatedMs);
      const startTimer = window.setTimeout(() => {
        if (!started) {
          try {
            synth.cancel();
          } catch {
            // Already stopped.
          }
          resolve(false);
        }
      }, 2500);
      speakFinishRef.current = () => {
        window.clearTimeout(watchdog);
        window.clearTimeout(startTimer);
        finish();
      };
      utterance.onstart = () => {
        started = true;
        setSpeaking(true);
        speakingRef.current = true;
        resolve(true);
      };
      utterance.onend = () => {
        window.clearTimeout(watchdog);
        window.clearTimeout(startTimer);
        if (gen === speakGenRef.current) finish();
      };
      utterance.onerror = () => {
        window.clearTimeout(watchdog);
        window.clearTimeout(startTimer);
        if (!started) {
          resolve(false);
        } else if (gen === speakGenRef.current) {
          finish();
        }
      };
      synth.speak(utterance);
    });
  }

  /**
   * Speak with the server TTS fallback (/api/ai/speak, Gemini voice).
   * Used when the browser has no voices, or browser speech never
   * starts. Resolves true when the audio played, false on any failure.
   */
  async function speakViaServer(
    clean: string,
    gen: number,
    finish: () => void
  ): Promise<boolean> {
    try {
      const res = await fetch("/api/ai/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: clean }),
      });
      if (!res.ok || gen !== speakGenRef.current) return false;
      const blob = await res.blob();
      if (gen !== speakGenRef.current) return false;
      const url = URL.createObjectURL(blob);
      const audio = getFallbackAudio();
      audio.src = url;
      setSpeaking(true);
      speakingRef.current = true;
      speakFinishRef.current = () => {
        try {
          audio.pause();
        } catch {
          // Already paused.
        }
        URL.revokeObjectURL(url);
        finish();
      };
      const finished = new Promise<boolean>((resolve) => {
        const done = (ok: boolean) => {
          audio.onended = null;
          audio.onerror = null;
          URL.revokeObjectURL(url);
          resolve(ok);
        };
        audio.onended = () => {
          if (gen === speakGenRef.current) finish();
          done(true);
        };
        audio.onerror = () => done(false);
      });
      try {
        await audio.play();
      } catch {
        URL.revokeObjectURL(url);
        return false;
      }
      return await finished;
    } catch {
      return false;
    }
  }

  /**
   * Speak one reply aloud, then call onDone. Browser voices first
   * (re-checked fresh every time), server TTS when the browser has no
   * voice or its speech never starts, and only then give up — with a
   * plain message instead of silence.
   */
  function speak(text: string, onDone?: () => void) {
    void speakAsync(text, onDone);
  }

  async function speakAsync(text: string, onDone?: () => void) {
    const gen = ++speakGenRef.current;
    const clean = stripMarkdownForSpeech(text);
    let finished = false;
    const finish = () => {
      if (finished || gen !== speakGenRef.current) return;
      finished = true;
      speakFinishRef.current = null;
      setSpeaking(false);
      speakingRef.current = false;
      onDone?.();
    };
    speakFinishRef.current = finish;
    if (!clean) {
      finish();
      return;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const loaded = await refreshVoices(1500);
      if (gen !== speakGenRef.current) return;
      if (loaded.length > 0) {
        setVoices(loaded);
        setVoiceURI((current) => current || pickPreferredVoice(loaded).voiceURI);
        const started = await speakViaBrowser(clean, loaded, gen, finish);
        if (gen !== speakGenRef.current) return;
        if (started) return; // finish() runs when the voice ends
      }
    }
    const serverOk = await speakViaServer(clean, gen, finish);
    if (gen !== speakGenRef.current) return;
    if (serverOk) return; // finish() runs when the audio ends
    // Nothing could speak — say so plainly and keep the conversation
    // alive instead of leaving the student in silence.
    setNoVoice(true);
    finish();
  }

  function stopSpeaking() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    const audio = fallbackAudioRef.current;
    if (audio) {
      try {
        audio.pause();
      } catch {
        // Already paused.
      }
    }
    const finish = speakFinishRef.current;
    speakFinishRef.current = null;
    if (finish) {
      finish();
    } else {
      setSpeaking(false);
      speakingRef.current = false;
    }
  }

  /* ---------- speak queue (streaming replies) ---------- */

  /** Drop any queued sentences (new talk, live talk ended, interrupt). */
  function clearSpeakQueue() {
    speakQueueGenRef.current++;
    speakQueueRef.current = [];
    speakQueueActiveRef.current = false;
    speakQueueDoneRef.current = null;
  }

  /** Speak queued sentences one after another; onAllDone runs when the
      queue drains. */
  function pumpSpeakQueue() {
    if (speakQueueActiveRef.current) return;
    const gen = speakQueueGenRef.current;
    const next = speakQueueRef.current.shift();
    if (!next) {
      const done = speakQueueDoneRef.current;
      speakQueueDoneRef.current = null;
      done?.();
      return;
    }
    speakQueueActiveRef.current = true;
    speak(next, () => {
      speakQueueActiveRef.current = false;
      if (gen !== speakQueueGenRef.current) return; // queue was cleared
      pumpSpeakQueue();
    });
  }

  /** Queue one sentence and start speaking when the queue is idle. */
  function queueSpeakSentence(sentence: string) {
    const trimmed = sentence.trim();
    if (!trimmed) return;
    speakQueueRef.current.push(trimmed);
    pumpSpeakQueue();
  }

  /** Call when the reply is fully received: run onAllDone once the
      queued sentences have all been spoken. */
  function finishSpeakQueue(onAllDone: () => void) {
    speakQueueDoneRef.current = onAllDone;
    pumpSpeakQueue();
  }

  /**
   * Split streamed text into complete sentences. Returns the sentences
   * found and the still-unfinished tail (plus how many characters were
   * consumed, so the caller never queues the same sentence twice).
   */
  function extractSentences(buffer: string): {
    sentences: string[];
    rest: string;
    consumed: number;
  } {
    const sentences: string[] = [];
    const re = /[^.!?]+[.!?]+["')\]]?/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = re.exec(buffer)) !== null) {
      sentences.push(match[0].trim());
      lastIndex = re.lastIndex;
    }
    return { sentences, rest: buffer.slice(lastIndex), consumed: lastIndex };
  }

  /* ---------- live-talk engine ---------- */

  /** Ask the browser for the microphone. Returns the stream, or null with
      a plain message shown. Safe to call from any tap handler. */
  async function requestMicStream(): Promise<MediaStream | null> {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setMicError(
        "Voice talking is not available in this browser — type your answers below instead."
      );
      return null;
    }
    try {
      return await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });
    } catch (error) {
      const name = (error as DOMException)?.name;
      if (name === "NotAllowedError" || name === "SecurityError") {
        setMicError(
          "Microphone is blocked — allow it in the browser settings, then tap the microphone again. Or type your answer below."
        );
      } else if (name === "NotFoundError") {
        setMicError(
          "No microphone was found on this device — type your answer below instead."
        );
      } else {
        setMicError(
          "Could not open the microphone — type your answer below instead."
        );
      }
      return null;
    }
  }

  /** Silence detector for the open mic stream. Returns the analyser, or
      null when the browser cannot provide one (recording still works —
      only the silence auto-stop is missing, the 60-second cap remains). */
  function ensureAnalyser(): AnalyserNode | null {
    const stream = streamRef.current;
    if (!stream) return null;
    if (analyserRef.current) return analyserRef.current;
    try {
      let ctx = audioCtxRef.current;
      if (!ctx) {
        const AC =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        audioCtxRef.current = ctx;
      }
      if (ctx.state === "suspended") void ctx.resume();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;
      return analyser;
    } catch {
      return null;
    }
  }

  function startSilenceWatch() {
    const analyser = ensureAnalyser();
    if (!analyser) return;
    cancelAnimationFrame(analyserRafRef.current);
    const data = new Uint8Array(analyser.fftSize);
    const tick = () => {
      if (!recordingRef.current) return;
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / data.length);
      const now = Date.now();
      if (rms > SILENCE_RMS) {
        heardSpeechRef.current = true;
        silenceStartRef.current = null;
      } else if (heardSpeechRef.current) {
        if (silenceStartRef.current === null) {
          silenceStartRef.current = now;
        } else if (
          now - silenceStartRef.current >= SILENCE_MS &&
          now - turnStartRef.current >= 1500
        ) {
          stopRecordingTurn(true);
          return;
        }
      }
      analyserRafRef.current = requestAnimationFrame(tick);
    };
    analyserRafRef.current = requestAnimationFrame(tick);
  }

  function stopSilenceWatch() {
    cancelAnimationFrame(analyserRafRef.current);
    analyserRef.current = null;
  }

  /** Stop every audio object: recorder, mic tracks, analyser, timers. */
  function shutdownAudio() {
    discardRef.current = true;
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      try {
        recorder.stop();
      } catch {
        // Already stopped.
      }
    }
    recordingRef.current = false;
    stopSilenceWatch();
    if (maxTurnTimerRef.current) {
      window.clearTimeout(maxTurnTimerRef.current);
      maxTurnTimerRef.current = null;
    }
    const stream = streamRef.current;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    const ctx = audioCtxRef.current;
    if (ctx) {
      void ctx.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
  }

  /** End the hands-free loop (keeps the conversation open). */
  function endLiveTalk() {
    clearSpeakQueue();
    liveActiveRef.current = false;
    setLiveActive(false);
    emptyTurnsRef.current = 0;
    shutdownAudio();
    setListening(false);
    stopSpeaking();
  }

  /** Begin one recorded turn: listen until silence, the 60-second cap,
      or the user taps the microphone. */
  function startRecordingTurn() {
    const stream = streamRef.current;
    if (!stream || !liveActiveRef.current) return;
    if (typeof MediaRecorder === "undefined") {
      setMicError(
        "Recording is not available in this browser — type your answer below instead."
      );
      endLiveTalk();
      return;
    }
    if (recordingRef.current) stopRecordingTurn(false);
    const turnId = ++turnIdRef.current;
    let recorder: MediaRecorder;
    try {
      // No mimeType forced: the browser picks its own — mp4 on Safari
      // (iPhone), webm on Chrome. Both are accepted by /api/ai/transcribe.
      recorder = new MediaRecorder(stream);
    } catch {
      setMicError(
        "Recording is not available in this browser — type your answer below instead."
      );
      endLiveTalk();
      return;
    }
    chunksRef.current = [];
    discardRef.current = false;
    heardSpeechRef.current = false;
    silenceStartRef.current = null;
    turnStartRef.current = Date.now();
    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) chunksRef.current.push(event.data);
    };
    recorder.onstop = () => {
      // A newer turn superseded this one — ignore the stale stop.
      if (turnId !== turnIdRef.current) return;
      recordingRef.current = false;
      stopSilenceWatch();
      if (maxTurnTimerRef.current) {
        window.clearTimeout(maxTurnTimerRef.current);
        maxTurnTimerRef.current = null;
      }
      const chunks = chunksRef.current;
      chunksRef.current = [];
      const durationMs = Date.now() - turnStartRef.current;
      const heard = heardSpeechRef.current;
      const mime = recorder.mimeType;
      if (discardRef.current || !liveActiveRef.current) return;
      void handleRecordedTurn(chunks, mime, durationMs, heard);
    };
    recorderRef.current = recorder;
    recordingRef.current = true;
    setListening(true);
    try {
      recorder.start(250);
    } catch {
      recordingRef.current = false;
      setListening(false);
      return;
    }
    startSilenceWatch();
    maxTurnTimerRef.current = window.setTimeout(() => {
      stopRecordingTurn(true);
    }, MAX_TURN_MS);
  }

  /** Stop the current turn. `process` true sends the audio to the AI;
      false throws it away (typed message, or the live talk ended). */
  function stopRecordingTurn(process: boolean) {
    discardRef.current = !process;
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      try {
        recorder.stop();
      } catch {
        recordingRef.current = false;
      }
    } else {
      recordingRef.current = false;
    }
    setListening(false);
  }

  /** One finished turn: transcribe it, then send the words to the AI. */
  async function handleRecordedTurn(
    chunks: Blob[],
    mime: string,
    durationMs: number,
    heard: boolean
  ) {
    const blob = new Blob(chunks, { type: mime || "audio/webm" });
    if (!heard || durationMs < MIN_TURN_MS || blob.size < MIN_AUDIO_BYTES) {
      // Nothing heard. Listen again automatically; only after two quiet
      // turns in a row show a friendly hint — never a dead end.
      emptyTurnsRef.current += 1;
      if (emptyTurnsRef.current >= 2) {
        setMicError(
          "I didn't hear anything — speak a bit louder and closer to the phone, or type your answer below. Listening again…"
        );
      }
      if (liveActiveRef.current) startRecordingTurn();
      return;
    }
    emptyTurnsRef.current = 0;
    setMicError("");
    const ext = mime.includes("mp4")
      ? "mp4"
      : mime.includes("ogg")
        ? "ogg"
        : mime.includes("wav")
          ? "wav"
          : "webm";
    const file = new File([blob], `answer.${ext}`, {
      type: blob.type || "audio/webm",
    });
    const form = new FormData();
    form.append("audio", file);
    let transcript = "";
    try {
      const res = await fetch("/api/ai/transcribe", {
        method: "POST",
        body: form,
      });
      const data = (await res.json()) as {
        transcript?: string;
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        if (data.error === "AI_MARKING_NOT_CONFIGURED") {
          setNotConfigured(true);
        } else {
          setAiError(
            data.message ??
              "Could not hear that clearly — please try again or type instead."
          );
        }
        if (liveActiveRef.current) startRecordingTurn();
        return;
      }
      transcript = (data.transcript ?? "").trim();
    } catch {
      setAiError(
        "Could not reach the AI partner — check your connection. Listening again, or type instead."
      );
      if (liveActiveRef.current) startRecordingTurn();
      return;
    }
    if (transcript.length < 2) {
      emptyTurnsRef.current += 1;
      if (emptyTurnsRef.current >= 2) {
        setMicError(
          "I didn't catch that — speak a bit louder, or type your answer below. Listening again…"
        );
      }
      if (liveActiveRef.current) startRecordingTurn();
      return;
    }
    emptyTurnsRef.current = 0;
    await sendUserMessage(transcript);
  }

  /** The big microphone button: start the live talk, interrupt the AI
      while it speaks, or stop the live talk. */
  async function onMicButton() {
    if (phase !== "chatting") return;
    if (!liveActiveRef.current) {
      const stream = streamRef.current ?? (await requestMicStream());
      if (!stream) return;
      streamRef.current = stream;
      liveActiveRef.current = true;
      setLiveActive(true);
      setMicError("");
      if (speakingRef.current) {
        // The AI is mid-sentence: stop its voice — the speech-end
        // callback starts listening straight away.
        stopSpeaking();
      } else if (!recordingRef.current) {
        startRecordingTurn();
      }
      return;
    }
    if (speakingRef.current) {
      // Interrupt the AI: clear the queued sentences first so the
      // speak-end callback does not start the next one, stop its voice,
      // then listen.
      clearSpeakQueue();
      stopSpeaking();
      if (liveActiveRef.current) startRecordingTurn();
      return;
    }
    endLiveTalk();
  }

  /* ---------- conversation ---------- */

  /**
   * Read a streamed (SSE) chat reply. Calls onDelta with the full text
   * so far after every chunk. Throws when the stream is unavailable or
   * fails — the caller falls back to the normal JSON reply.
   */
  async function streamChatReply(args: {
    action: "start" | "chat";
    mode: PartnerMode;
    history?: ChatMsg[];
    message?: string;
    onDelta: (fullText: string) => void;
  }): Promise<string> {
    const res = await fetch("/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: args.action,
        mode: args.mode,
        history: args.history ?? [],
        message: args.message,
        stream: true,
      }),
    });
    const contentType = res.headers.get("content-type") ?? "";
    if (!res.ok || !contentType.includes("text/event-stream") || !res.body) {
      throw new Error("STREAM_UNAVAILABLE");
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let full = "";
    let gotDone = false;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let idx: number;
      while ((idx = buffer.indexOf("\n\n")) >= 0) {
        const eventText = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 2);
        const line = eventText
          .split("\n")
          .find((l) => l.startsWith("data:"));
        if (!line) continue;
        const payload = line.slice(5).trim();
        if (!payload) continue;
        let data: { delta?: string; done?: boolean; error?: string };
        try {
          data = JSON.parse(payload);
        } catch {
          continue;
        }
        if (data.error) throw new Error("STREAM_FAILED");
        if (data.delta) {
          full += data.delta;
          args.onDelta(full);
        }
        if (data.done) gotDone = true;
      }
    }
    if (!gotDone && full.length === 0) throw new Error("STREAM_EMPTY");
    return full;
  }

  function apiErrorOf(error: unknown): { error: string; message: string } | null {
    if (!error || typeof error !== "object") return null;
    const record = error as Record<string, unknown>;
    if (typeof record.error === "string" && typeof record.message === "string") {
      return { error: record.error, message: record.message };
    }
    return null;
  }

  /**
   * One chat reply, streamed when possible so the first sentence can be
   * spoken while the rest is still generating. Falls back to the normal
   * JSON reply when streaming is unavailable; if a stream dies
   * mid-reply, keeps the text that already arrived instead of failing.
   */
  async function getChatReply(args: {
    action: "start" | "chat";
    mode: PartnerMode;
    history?: ChatMsg[];
    message?: string;
    onDelta?: (fullText: string) => void;
  }): Promise<{ reply: string; provider?: string }> {
    let streamedText = "";
    let sawDelta = false;
    try {
      const text = await streamChatReply({
        ...args,
        onDelta: (full) => {
          streamedText = full;
          sawDelta = true;
          args.onDelta?.(full);
        },
      });
      return { reply: text, provider: "groq" };
    } catch {
      if (sawDelta && streamedText.trim()) {
        return { reply: streamedText };
      }
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: args.action,
          mode: args.mode,
          history: args.history ?? [],
          message: args.message,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        provider?: string;
        error?: string;
        message?: string;
      };
      if (!res.ok) {
        const err = new Error(data.message ?? "The AI partner is unavailable.");
        (err as Error & { apiError?: { error: string; message: string } }).apiError =
          data.error
            ? { error: data.error, message: data.message ?? "" }
            : undefined;
        throw err;
      }
      return { reply: data.reply ?? "", provider: data.provider };
    }
  }

  /** Queue a whole reply's sentences, then run onAllDone once spoken. */
  function speakReplyText(reply: string, onAllDone: () => void) {
    const { sentences, rest } = extractSentences(reply);
    sentences.forEach((sentence) => queueSpeakSentence(sentence));
    if (rest.trim()) queueSpeakSentence(rest);
    finishSpeakQueue(onAllDone);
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

  function resumeLive() {
    if (liveActiveRef.current) startRecordingTurn();
  }

  async function startConversation(chosenMode: PartnerMode) {
    // iOS only lets a page make sound after a tap — unlock audio here,
    // inside the tap, so the AI's voice can play after the network reply.
    unlockAudioInGesture();
    setMode(chosenMode);
    modeRef.current = chosenMode;
    setBusy(true);
    busyRef.current = true;
    setStartingMode(chosenMode);
    setNotConfigured(false);
    setAiError("");
    setMicError("");
    setMessages([]);
    messagesRef.current = [];
    setFeedback(null);
    setPart2Stage("cue");
    setSecondsLeft(60);
    /* Ask for the microphone in the same tap, so the live talk can start
       hands-free right after the AI greets. A refusal is not fatal — the
       typed input still works and the microphone button retries. */
    const stream = await requestMicStream();
    if (stream) {
      streamRef.current = stream;
      liveActiveRef.current = true;
      setLiveActive(true);
    }
    // Show the conversation now so the greeting appears as it streams in.
    setPhase("chatting");
    try {
      let consumed = 0;
      const { reply: first } = await getChatReply({
        action: "start",
        mode: chosenMode,
        onDelta: (full) => {
          messagesRef.current = [{ role: "assistant", text: full }];
          setMessages(messagesRef.current);
          const { sentences, consumed: used } = extractSentences(
            full.slice(consumed)
          );
          sentences.forEach((sentence) => queueSpeakSentence(sentence));
          consumed += used;
        },
      });
      messagesRef.current = [{ role: "assistant", text: first }];
      setMessages(messagesRef.current);
      if (chosenMode === "part2") {
        // Part 2 needs its 1-minute prep first — the live loop starts
        // when the talk stage begins (see the effect above).
        liveActiveRef.current = false;
        setLiveActive(false);
      }
      const tail = first.slice(consumed).trim();
      if (tail) queueSpeakSentence(tail);
      finishSpeakQueue(resumeLive);
    } catch (error) {
      endLiveTalk();
      setPhase("pick");
      setMessages([]);
      messagesRef.current = [];
      const apiError = apiErrorOf(
        (error as Error & { apiError?: unknown }).apiError ?? error
      );
      if (apiError) {
        handleApiError(apiError);
      } else {
        setAiError(
          "Could not reach the AI partner — check your connection and try again."
        );
      }
    } finally {
      busyRef.current = false;
      setBusy(false);
      setStartingMode(null);
    }
  }

  async function sendUserMessage(text: string) {
    const currentMode = modeRef.current;
    if (!currentMode || busyRef.current) return;
    const next: ChatMsg[] = [...messagesRef.current, { role: "user", text }];
    messagesRef.current = next;
    setMessages(next);
    busyRef.current = true;
    setBusy(true);
    setAiError("");
    try {
      let consumed = 0;
      const { reply } = await getChatReply({
        action: "chat",
        mode: currentMode,
        // Prior turns only — the server appends `message` itself, so
        // sending `next` here would deliver the new turn twice.
        history: messagesRef.current.slice(0, -1),
        message: text,
        onDelta: (full) => {
          const withReply: ChatMsg[] = [
            ...next,
            { role: "assistant", text: full },
          ];
          messagesRef.current = withReply;
          setMessages(withReply);
          const { sentences, consumed: used } = extractSentences(
            full.slice(consumed)
          );
          sentences.forEach((sentence) => queueSpeakSentence(sentence));
          consumed += used;
        },
      });
      const withReply: ChatMsg[] = [
        ...next,
        { role: "assistant", text: reply },
      ];
      messagesRef.current = withReply;
      setMessages(withReply);
      const tail = reply.slice(consumed).trim();
      if (tail) queueSpeakSentence(tail);
      finishSpeakQueue(resumeLive);
    } catch (error) {
      const apiError = apiErrorOf(
        (error as Error & { apiError?: unknown }).apiError ?? error
      );
      if (apiError) {
        handleApiError(apiError);
      } else {
        setAiError(
          "Could not reach the AI partner — check your connection and try again."
        );
      }
      if (liveActiveRef.current) startRecordingTurn();
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  async function endConversation() {
    if (!mode) return;
    endLiveTalk();
    setPart2Stage("done");
    setPhase("feedback");
    setBusy(true);
    busyRef.current = true;
    setAiError("");
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "feedback", mode, history: messagesRef.current }),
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
      busyRef.current = false;
      setBusy(false);
    }
  }

  function resetAll() {
    endLiveTalk();
    setMode(null);
    modeRef.current = null;
    setPhase("pick");
    setMessages([]);
    messagesRef.current = [];
    setFeedback(null);
    setNotConfigured(false);
    setAiError("");
    setMicError("");
    setTypedInput("");
    setPart2Stage("cue");
    setSecondsLeft(60);
  }

  const englishVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith("en")
  );
  const voiceOptions = englishVoices.length > 0 ? englishVoices : voices;

  /* What the live loop is doing right now, for the status line. */
  const liveStatus = !liveActive
    ? "off"
    : speaking
      ? "speaking"
      : busy
        ? "thinking"
        : listening
          ? "listening"
          : "ready";
  const liveStatusLabel =
    liveStatus === "listening"
      ? "Listening… speak now"
      : liveStatus === "thinking"
        ? "Thinking…"
        : liveStatus === "speaking"
          ? "The AI partner is talking — tap to interrupt"
          : liveStatus === "ready"
            ? "Ready — tap the microphone to talk"
            : "Tap the microphone to start live talk";

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <p className="eyebrow">AI Speaking Partner</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
        Talk with an AI speaking partner
      </h1>
      <p className="mt-3 max-w-[65ch] leading-7 text-muted dark:text-mutedDark">
        Talk out loud, like a real IELTS Speaking test. Tap Start talking
        and the live conversation begins — the AI asks the questions and
        talks back by voice, just like Gemini Live. When it finishes
        talking, it listens again, so you can keep talking hands-free. Or
        pick Ask AI Anything and ask your own questions: grammar, words,
        writing, speaking tips — anything that helps your band score grow.
        No sign-in, no payment. Your speech is sent to the AI so it can
        understand you, and only the words are kept in the conversation.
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
                  {startingMode === item.mode ? "Starting…" : "Start talking"}
                </button>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-muted dark:text-mutedDark">
            Works on iPhone, Android and computer — the microphone starts
            with the conversation. You can also type your answers any time.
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
              {voiceOptions.length === 0 && (
                <p className="mt-1 text-sm text-muted dark:text-mutedDark">
                  No voices in this browser — the AI will still speak using
                  the built-in server voice.
                </p>
              )}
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
            {liveActive && (
              <span className="chip bg-[#C2410C]/10 text-[#C2410C] dark:text-[#FCA5A5]">
                <span
                  className="h-2 w-2 animate-pulse rounded-full bg-[#C2410C] dark:bg-[#FCA5A5]"
                  aria-hidden
                />
                Live —{" "}
                {liveStatus === "listening"
                  ? "listening"
                  : liveStatus === "thinking"
                    ? "thinking"
                    : liveStatus === "speaking"
                      ? "speaking"
                      : "ready"}
              </span>
            )}
            <button
              type="button"
              onClick={() => void onMicButton()}
              disabled={!liveActive && busy}
              aria-label={
                !liveActive
                  ? "Tap to start live talk"
                  : speaking
                    ? "Tap to interrupt the AI partner"
                    : "Tap to stop live talk"
              }
              className={`flex h-24 w-24 items-center justify-center rounded-full text-white shadow-lg transition focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring disabled:opacity-50 ${
                liveActive
                  ? "animate-pulse bg-[#C2410C]"
                  : "bg-accent hover:bg-[#115E59] dark:bg-accent-light dark:text-[#042F2E]"
              }`}
            >
              {speaking ? (
                <Square className="h-10 w-10" aria-hidden />
              ) : (
                <Mic className="h-10 w-10" aria-hidden />
              )}
            </button>
            <p className="text-center font-semibold">{liveStatusLabel}</p>
            {liveActive && (
              <button
                type="button"
                onClick={endLiveTalk}
                className="btn-secondary"
              >
                <Square className="h-4 w-4" aria-hidden /> Stop live talk
              </button>
            )}
          </div>

          <form
            className="mt-6 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              const text = typedInput.trim();
              if (!text || busy) return;
              setTypedInput("");
              // A typed answer replaces the spoken turn in progress.
              stopRecordingTurn(false);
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
            Pick Part 1, Part 2, Part 3 or Ask AI Anything, then tap Start
            talking — the live talk begins straight away. Speak, and the AI
            answers by voice, then listens again, so you can keep talking
            hands-free.
          </li>
          <li>
            Tap the microphone any time to stop the AI&apos;s voice and speak,
            or to stop the live talk. You can still type your answers below.
          </li>
          <li>
            Your speech is sent to the AI to turn it into words, so it can
            understand you. Only those words are kept in the conversation —
            the audio itself is not stored.
          </li>
          <li>
            Pick a voice and speaking speed above the microphone. Want to
            talk with real people instead? Open a{" "}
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
