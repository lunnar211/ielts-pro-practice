"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  Hand,
  LogOut,
  ShieldAlert,
} from "lucide-react";
import {
  copyText,
  getTodayTopic,
  getWeekdayName,
  isValidSlug,
  jitsiUrl,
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

export default function SpeakingRoomPage({
  params,
}: {
  params: { room: string };
}) {
  const slug = params.room.toLowerCase();
  const valid = isValidSlug(slug);
  const topic = getTodayTopic();
  const weekdayName = getWeekdayName(new Date());

  const [displayName, setDisplayName] = useState("");
  const [savedRoom, setSavedRoom] = useState<MyRoom | null>(null);
  const [copied, setCopied] = useState(false);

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
        const rooms = JSON.parse(raw) as MyRoom[];
        const found = Array.isArray(rooms)
          ? rooms.find((room) => room.slug === slug)
          : undefined;
        if (found) setSavedRoom(found);
      }
    } catch {
      // No saved rooms — the call still works.
    }
  }, [slug]);

  if (!valid) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Room not found
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          This room name is not correct. Room names can only use small
          letters, numbers, and dashes.
        </p>
        <Link
          href="/speaking-rooms"
          className="mt-4 inline-flex items-center gap-1 rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Speaking Rooms
        </Link>
      </div>
    );
  }

  const level = savedRoom?.level ?? LEVEL_BY_SLUG[slug];
  const roomTopic = savedRoom?.topic ?? topic.title;
  const pageUrl =
    typeof window === "undefined"
      ? `/speaking-rooms/${slug}`
      : `${window.location.origin}/speaking-rooms/${slug}`;

  async function handleCopy() {
    const ok = await copyText(pageUrl);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        href="/speaking-rooms"
        className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Speaking Rooms
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {prettifySlug(slug)}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {level ? `${level} room · ` : ""}
            Today&apos;s topic ({weekdayName}):{" "}
            <strong className="text-slate-900 dark:text-white">
              {roomTopic}
            </strong>
            {savedRoom
              ? ` · ${savedRoom.kind} room`
              : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied!" : "Copy room link"}
          </button>
          <Link
            href="/speaking-rooms"
            className="inline-flex items-center gap-1 rounded-md bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            <LogOut className="h-4 w-4" />
            Leave room
          </Link>
        </div>
      </div>

      {/* Free Jitsi Meet call — no account, no key, no sign-in. */}
      <iframe
        src={jitsiUrl(slug, displayName)}
        title={`Speaking room: ${prettifySlug(slug)}`}
        allow="camera; microphone; fullscreen; display-capture"
        allowFullScreen
        className="mt-6 h-[70vh] w-full rounded-lg border border-slate-200 dark:border-slate-700"
      />

      <p className="mt-3 flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
        <Hand className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
        Raise hand: use the hand button inside the call.
      </p>
      <p className="mt-1 flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
        The first person in the room is the host in Jitsi and can mute others
        with Jitsi&apos;s own controls.
      </p>

      {/* IELTS speaking topic cards for this room — original practice topics. */}
      <section aria-label="Speaking topics for this room" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Speaking topics — {topic.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Use these questions in the call. Take turns: one person asks, the
          other person answers.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {/* Part 1 */}
          <article className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Part 1 — Short questions
            </h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {topic.part1.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
          </article>

          {/* Part 2 */}
          <article className="rounded-lg border border-brand-100 bg-brand-50 p-4 dark:border-brand-700 dark:bg-slate-900">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Part 2 — Talk for up to 2 minutes
            </h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              {topic.part2Card}
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {topic.part2Prompts.map((prompt) => (
                <li key={prompt}>{prompt}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm font-medium text-slate-900 dark:text-white">
              1 minute to prepare, talk for up to 2 minutes.
            </p>
          </article>

          {/* Part 3 */}
          <article className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Part 3 — Discussion
            </h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {topic.part3.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
          </article>
        </div>
      </section>
    </div>
  );
}
