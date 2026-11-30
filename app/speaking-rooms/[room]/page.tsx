"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Loader2,
  LogOut,
  ShieldAlert,
  Video,
  VideoOff,
} from "lucide-react";
import {
  copyText,
  findTopicByTitle,
  getTodayTopic,
  getWeekdayName,
  isValidMyRoom,
  isValidSlug,
  mirotalkUrl,
  prettifySlug,
  type MyRoom,
} from "../topics";

const MY_ROOMS_KEY = "ielts-my-rooms";

/** Level shown for the three scheduled room slugs. */
const LEVEL_BY_SLUG: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const primaryBtn =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-accent px-5 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 active:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50 dark:bg-accent-light dark:text-[#042F2E] dark:hover:bg-accent-lightHover";
const secondaryBtn =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border-[1.5px] border-line bg-transparent px-4 py-3 text-base font-semibold text-accent transition-colors duration-200 hover:bg-accent-tint focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-lineDark dark:text-accent-light dark:hover:bg-accent-tintDark";

export default function SpeakingRoomPage({
  params,
}: {
  params: { room: string };
}) {
  const slug = params.room.toLowerCase();
  const valid = isValidSlug(slug);
  const todayTopic = getTodayTopic();
  const weekdayName = getWeekdayName(new Date());

  const [displayName, setDisplayName] = useState("");
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [savedRoom, setSavedRoom] = useState<MyRoom | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [joined, setJoined] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const copyTimeout = useRef<number | null>(null);

  // Read the saved name/room once, BEFORE the call is shown, so the first
  // call link already has the name — no double load, no re-join.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("ielts-profile");
      if (raw) {
        const parsed = JSON.parse(raw) as { name?: unknown };
        if (typeof parsed.name === "string") setDisplayName(parsed.name);
      }
    } catch {
      // No saved name — the call still works without one.
    }
    try {
      const raw = localStorage.getItem(MY_ROOMS_KEY);
      if (raw) {
        const rooms = JSON.parse(raw) as unknown;
        const found = Array.isArray(rooms)
          ? rooms.find(
              (room): room is MyRoom =>
                isValidMyRoom(room) && room.slug === slug,
            )
          : undefined;
        if (found) setSavedRoom(found);
      }
    } catch {
      // No saved rooms — the call still works.
    }
    setProfileLoaded(true);
  }, [slug]);

  useEffect(() => {
    return () => {
      if (copyTimeout.current !== null) window.clearTimeout(copyTimeout.current);
    };
  }, []);

  // 20-second load timeout once the call starts.
  useEffect(() => {
    if (!joined || !isLoading) return;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
      setLoadError(true);
    }, 20000);
    return () => window.clearTimeout(timer);
  }, [joined, isLoading, iframeKey]);

  if (!valid) {
    return (
      <div className="bg-paper font-body text-ink dark:bg-paperDark dark:text-inkDark">
        <div className="mx-auto max-w-4xl px-4 pb-12 pt-8 sm:px-6">
          <h1 className="font-display text-[32px] font-extrabold leading-[38px] tracking-[-0.5px]">
            Room not found
          </h1>
          <p className="mt-3 max-w-[65ch] text-base leading-6 text-muted dark:text-mutedDark">
            This room name is not correct. Room names can only use English
            letters (a–z), numbers, and dashes.
          </p>
          <Link href="/speaking-rooms" className={`${primaryBtn} mt-6`}>
            <ArrowLeft className="h-[18px] w-[18px]" aria-hidden />
            Back to Speaking Rooms
          </Link>
        </div>
      </div>
    );
  }

  // One topic for the whole page: the room's own topic when it has one,
  // otherwise today's topic. Header and cards can never disagree.
  const roomTopicData = savedRoom
    ? (findTopicByTitle(savedRoom.topic) ?? todayTopic)
    : todayTopic;
  const level = savedRoom?.level ?? LEVEL_BY_SLUG[slug];
  const roomTopic = roomTopicData.title;
  const roomName = savedRoom?.name ?? prettifySlug(slug);
  const pageUrl =
    typeof window === "undefined"
      ? `/speaking-rooms/${slug}`
      : `${window.location.origin}/speaking-rooms/${slug}`;

  async function handleCopy() {
    const ok = await copyText(pageUrl);
    if (ok) {
      setCopyError("");
      setCopied(true);
      if (copyTimeout.current !== null) window.clearTimeout(copyTimeout.current);
      copyTimeout.current = window.setTimeout(() => setCopied(false), 2000);
    } else {
      setCopyError("Copy did not work — long-press the link to copy it");
    }
  }

  function joinCall() {
    setLoadError(false);
    setIsLoading(true);
    setJoined(true);
  }

  function retryCall() {
    setLoadError(false);
    setIsLoading(true);
    setIframeKey((key) => key + 1);
  }

  return (
    <div className="bg-paper font-body text-ink dark:bg-paperDark dark:text-inkDark">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6">
        <Link
          href="/speaking-rooms"
          className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 dark:text-accent-light"
        >
          <ArrowLeft className="h-[18px] w-[18px]" aria-hidden />
          Back to Speaking Rooms
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-[32px] font-extrabold leading-[38px] tracking-[-0.5px]">
              {roomName}
            </h1>
            <p className="mt-1 text-sm leading-5 text-muted dark:text-mutedDark">
              {level ? `${level} room · ` : ""}
              Today&apos;s topic ({weekdayName}):{" "}
              <strong className="text-ink dark:text-inkDark">{roomTopic}</strong>
              {savedRoom ? ` · ${savedRoom.kind} room` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={handleCopy} className={secondaryBtn}>
              {copied ? (
                <Check className="h-[18px] w-[18px]" aria-hidden />
              ) : (
                <Copy className="h-[18px] w-[18px]" aria-hidden />
              )}
              {copied ? "Copied!" : "Copy room link"}
            </button>
            {confirmLeave ? (
              <span className="flex flex-wrap items-center gap-2 rounded-[10px] border border-line bg-surface p-2 dark:border-lineDark dark:bg-surfaceDark">
                <span className="text-sm font-semibold">Leave the call?</span>
                <Link href="/speaking-rooms" className={primaryBtn}>
                  <LogOut className="h-[18px] w-[18px]" aria-hidden />
                  Leave room
                </Link>
                <button
                  type="button"
                  onClick={() => setConfirmLeave(false)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[10px] px-3 py-2 font-semibold text-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
                >
                  Stay
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmLeave(true)}
                className={primaryBtn}
              >
                <LogOut className="h-[18px] w-[18px]" aria-hidden />
                Leave room
              </button>
            )}
          </div>
        </div>
        {copyError && (
          <p className="mt-2 flex items-start gap-1.5 text-sm text-errText dark:text-errTextDark" role="alert">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {copyError}
          </p>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Call column */}
          <div className="min-w-0">
            <div className="relative h-[70dvh] min-h-[480px] w-full overflow-hidden rounded-2xl border border-line bg-sand shadow-[0_4px_16px_rgba(28,25,23,0.08)] dark:border-lineDark dark:bg-sandDark lg:aspect-[16/10] lg:h-auto">
              {!profileLoaded ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center" aria-live="polite">
                  <Loader2 className="h-8 w-8 animate-spin text-accent dark:text-accent-light" aria-hidden />
                  <p className="text-base leading-6">Loading room…</p>
                </div>
              ) : !joined ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <Video className="h-10 w-10 text-accent dark:text-accent-light" aria-hidden />
                  <h2 className="font-display text-2xl font-bold leading-[30px]">
                    {roomName}
                  </h2>
                  <p className="max-w-[65ch] text-base leading-6 text-muted dark:text-mutedDark">
                    Today&apos;s topic: <strong className="text-ink dark:text-inkDark">{roomTopic}</strong>
                  </p>
                  <p className="max-w-[65ch] text-base leading-6">
                    Your camera and microphone will turn on — click Allow when
                    your browser asks.
                  </p>
                  <p className="max-w-[65ch] text-sm leading-5 text-muted dark:text-mutedDark">
                    Tip: test your microphone first in your browser settings if
                    you are not sure it works.
                  </p>
                  <button type="button" onClick={joinCall} className={`${primaryBtn} mt-2 min-h-[48px]`}>
                    Click to join
                  </button>
                </div>
              ) : loadError ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center" role="alert">
                  <VideoOff className="h-10 w-10 text-errText dark:text-errTextDark" aria-hidden />
                  <h2 className="font-display text-2xl font-bold leading-[30px]">
                    The call did not load.
                  </h2>
                  <p className="max-w-[65ch] text-base leading-6 text-muted dark:text-mutedDark">
                    Check your internet and try again.
                  </p>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    <button type="button" onClick={retryCall} className={`${primaryBtn} min-h-[48px]`}>
                      Try again
                    </button>
                    <a
                      href={mirotalkUrl(slug, displayName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={secondaryBtn}
                    >
                      Open in a new tab
                    </a>
                    <Link href="/speaking-rooms" className={secondaryBtn}>
                      Back to Speaking Rooms
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <iframe
                    key={iframeKey}
                    src={mirotalkUrl(slug, displayName)}
                    title={`Speaking room: ${roomName}`}
                    allow="camera; microphone; speaker-selection; display-capture; fullscreen; clipboard-read; clipboard-write; web-share; autoplay; picture-in-picture; screen-wake-lock"
                    allowFullScreen
                    onLoad={() => setIsLoading(false)}
                    onError={() => {
                      setIsLoading(false);
                      setLoadError(true);
                    }}
                    className="h-full w-full border-0"
                  />
                  {isLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-sand p-6 text-center dark:bg-sandDark" aria-live="polite">
                      <Loader2 className="h-8 w-8 animate-spin text-accent dark:text-accent-light" aria-hidden />
                      <p className="text-base font-semibold leading-6">
                        The call is loading…
                      </p>
                      <p className="text-sm leading-5 text-muted dark:text-mutedDark">
                        If it takes a long time, check your internet.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            {joined && !loadError && (
              <p className="mt-3">
                <a
                  href={mirotalkUrl(slug, displayName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 dark:text-accent-light"
                >
                  Open in a new tab
                </a>
              </p>
            )}

            <p className="mt-4 flex items-start gap-2 text-sm leading-5 text-muted dark:text-mutedDark">
              <ShieldAlert className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent dark:text-accent-light" aria-hidden />
              The first person in the room becomes the presenter.
            </p>
          </div>

          {/* Topic cards side panel */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-display text-xl font-bold leading-6">
              What to talk about
            </h2>
            <p className="mt-1 text-sm leading-5 text-muted dark:text-mutedDark">
              Take turns: one person asks, the other person answers.
            </p>

            <div className="mt-4 space-y-4">
              <article className="rounded-xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark">
                <h3 className="font-display text-xl font-bold leading-6">
                  Part 1 — Short questions
                </h3>
                <ol className="mt-3 space-y-2 text-base leading-6 text-muted dark:text-mutedDark">
                  {roomTopicData.part1.map((question, index) => (
                    <li key={question}>
                      <span className="font-semibold text-accent dark:text-accent-light">
                        {index + 1}.
                      </span>{" "}
                      {question}
                    </li>
                  ))}
                </ol>
              </article>

              <article className="rounded-xl border border-line border-l-2 border-l-accent bg-accent-tint p-5 dark:border-lineDark dark:border-l-accent-light dark:bg-accent-tintDark">
                <span className="inline-flex items-center rounded-full bg-accent px-3 py-1.5 text-sm font-semibold text-white dark:bg-accent-light dark:text-[#042F2E]">
                  Main card
                </span>
                <h3 className="mt-3 font-display text-xl font-bold leading-6">
                  Part 2 — Talk for up to 2 minutes
                </h3>
                <p className="mt-3 text-base leading-6">{roomTopicData.part2Card}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-6 text-muted dark:text-mutedDark">
                  {roomTopicData.part2Prompts.map((prompt) => (
                    <li key={prompt}>{prompt}</li>
                  ))}
                </ul>
                <p className="mt-3 text-base font-bold leading-6">
                  1 minute to prepare, talk for up to 2 minutes.
                </p>
              </article>

              <article className="rounded-xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark">
                <h3 className="font-display text-xl font-bold leading-6">
                  Part 3 — Discussion
                </h3>
                <ol className="mt-3 space-y-2 text-base leading-6 text-muted dark:text-mutedDark">
                  {roomTopicData.part3.map((question, index) => (
                    <li key={question}>
                      <span className="font-semibold text-accent dark:text-accent-light">
                        {index + 1}.
                      </span>{" "}
                      {question}
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
