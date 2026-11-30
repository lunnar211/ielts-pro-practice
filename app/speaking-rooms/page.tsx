"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Check,
  Copy,
  Flame,
  Hand,
  Link2,
  Mic,
  ShieldAlert,
  Sprout,
  Trash2,
  TrendingUp,
  User,
  Users,
  Video,
  X,
} from "lucide-react";
import {
  DAILY_TOPICS,
  copyText,
  getTodayTopic,
  getWeekdayName,
  isValidMyRoom,
  nptHourNow,
  randomSuffix,
  sanitizeSlug,
  uniqueSlug,
  type MyRoom,
  type RoomKind,
  type RoomLevel,
} from "./topics";

const PROFILE_KEY = "ielts-profile";
const MY_ROOMS_KEY = "ielts-my-rooms";

const LEVELS: RoomLevel[] = ["Beginner", "Intermediate", "Advanced"];

const LEVEL_SLUG: Record<RoomLevel, string> = {
  Beginner: "beginner",
  Intermediate: "intermediate",
  Advanced: "advanced",
};

/** The three scheduled rooms — one per level, at a fixed time each day. */
const SCHEDULED_ROOMS: {
  slug: string;
  level: RoomLevel;
  time: string;
  startHour: number;
  endHour: number;
  description: string;
}[] = [
  {
    slug: "beginner",
    level: "Beginner",
    time: "6:00–7:00 PM",
    startHour: 18,
    endHour: 19,
    description:
      "Slow and simple English. Good if you are just starting to speak.",
  },
  {
    slug: "intermediate",
    level: "Intermediate",
    time: "7:00–8:00 PM",
    startHour: 19,
    endHour: 20,
    description:
      "Everyday English. Talk about the topic of the day with other learners.",
  },
  {
    slug: "advanced",
    level: "Advanced",
    time: "8:00–9:00 PM",
    startHour: 20,
    endHour: 21,
    description:
      "Longer answers and deeper discussion. Good for Band 7 and above (Band 7 = a high score).",
  },
];

/** Honest open-now label from Nepal time — never a fake "people online". */
function roomStatus(room: (typeof SCHEDULED_ROOMS)[number]): string {
  const hour = nptHourNow();
  if (hour >= room.startHour && hour < room.endHour) return "Open now";
  if (hour < room.startHour) return `Starts at ${room.time.split("–")[0]} PM NPT`;
  return "Ended for today";
}

function roomIsOpen(room: (typeof SCHEDULED_ROOMS)[number]): boolean {
  const hour = nptHourNow();
  return hour >= room.startHour && hour < room.endHour;
}

interface Profile {
  name: string;
  level: RoomLevel;
}

function readProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Profile>;
    if (typeof parsed.name !== "string" || !parsed.name.trim()) return null;
    const level = LEVELS.includes(parsed.level as RoomLevel)
      ? (parsed.level as RoomLevel)
      : "Beginner";
    return { name: parsed.name.trim(), level };
  } catch {
    return null;
  }
}

function readMyRooms(): MyRoom[] {
  try {
    const raw = localStorage.getItem(MY_ROOMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    // Drop corrupt or stale entries instead of showing "undefined".
    return parsed.filter(isValidMyRoom);
  } catch {
    return [];
  }
}

const primaryBtn =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-accent px-5 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 active:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50 dark:bg-accent-light dark:text-[#042F2E] dark:hover:bg-accent-lightHover";
const secondaryBtn =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border-[1.5px] border-line bg-transparent px-4 py-3 text-base font-semibold text-accent transition-colors duration-200 hover:bg-accent-tint focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-lineDark dark:text-accent-light dark:hover:bg-accent-tintDark";
const ghostBtn =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] px-3 py-3 text-base font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 dark:text-accent-light";
const dangerBtn =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border-[1.5px] border-errBorder bg-transparent px-4 py-3 text-base font-semibold text-errText transition-colors duration-200 hover:bg-errBg focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 dark:border-errBorderDark dark:text-errTextDark dark:hover:bg-errBgDark";
const inputCls =
  "mt-1 block w-full min-h-[48px] rounded-[10px] border-[1.5px] border-line bg-surface px-4 py-3 text-base text-ink focus:border-accent focus:outline-none focus:ring-[3px] focus:ring-accent-ring dark:border-lineDark dark:bg-surfaceDark dark:text-inkDark";
const labelCls = "block text-sm font-medium text-ink dark:text-inkDark";

function LevelChip({ level }: { level: RoomLevel }) {
  const styles: Record<RoomLevel, string> = {
    Beginner:
      "bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light",
    Intermediate:
      "bg-warnBg text-warnText dark:bg-warnBgDark dark:text-warnTextDark",
    Advanced:
      "bg-chipTerraBg text-chipTerraText dark:bg-warnBgDark dark:text-chipTerraTextDark",
  };
  const Icon = level === "Beginner" ? Sprout : level === "Intermediate" ? TrendingUp : Flame;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${styles[level]}`}
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden />
      {level}
    </span>
  );
}

export default function SpeakingRoomsPage() {
  const todayTopic = getTodayTopic();
  const weekdayName = getWeekdayName(new Date());

  // Nickname profile (stored only in this browser — no sign-in, no server).
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileLevel, setProfileLevel] = useState<RoomLevel>("Beginner");
  const [profileError, setProfileError] = useState("");

  // "My rooms" created on this device.
  const [myRooms, setMyRooms] = useState<MyRoom[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Create-your-own-room form.
  const [roomName, setRoomName] = useState("");
  const [roomTopic, setRoomTopic] = useState(todayTopic.title);
  const [roomLevel, setRoomLevel] = useState<RoomLevel>("Beginner");
  const [roomKind, setRoomKind] = useState<RoomKind>("Group");
  const [createdRoom, setCreatedRoom] = useState<MyRoom | null>(null);
  const [formError, setFormError] = useState("");
  const [copied, setCopied] = useState("");
  const [copyError, setCopyError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const copyTimeout = useRef<number | null>(null);

  useEffect(() => {
    const savedProfile = readProfile();
    setProfile(savedProfile);
    if (savedProfile) {
      setProfileName(savedProfile.name);
      setProfileLevel(savedProfile.level);
    } else {
      setEditingProfile(true);
    }
    setMyRooms(readMyRooms());
    setLoaded(true);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimeout.current !== null) window.clearTimeout(copyTimeout.current);
    };
  }, []);

  function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    const name = profileName.trim();
    if (!name) {
      setProfileError("Please type your name");
      return;
    }
    setProfileError("");
    const next: Profile = { name, level: profileLevel };
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable — the name still works for this visit.
    }
    setProfile(next);
    setEditingProfile(false);
  }

  function createRoom(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");
    const baseSlug = sanitizeSlug(roomName);
    if (!baseSlug) {
      setFormError(
        "Room names can only use English letters (a–z), numbers, and dashes.",
      );
      return;
    }
    if (SCHEDULED_ROOMS.some((room) => room.slug === baseSlug)) {
      setFormError("That name is already used by a scheduled room.");
      return;
    }
    // A random suffix keeps the link hard to guess, and uniqueSlug also
    // stops two long names that truncate the same way from colliding.
    const slug = uniqueSlug(`${baseSlug}-${randomSuffix()}`, [
      ...myRooms.map((room) => room.slug),
      ...SCHEDULED_ROOMS.map((room) => room.slug),
    ]);
    const room: MyRoom = {
      slug,
      name: roomName.trim(),
      topic: roomTopic,
      level: roomLevel,
      kind: roomKind,
      createdAt: new Date().toISOString(),
    };
    const next = [room, ...myRooms];
    setMyRooms(next);
    try {
      localStorage.setItem(MY_ROOMS_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable — the room link still works for this visit.
    }
    setCreatedRoom(room);
    setRoomName("");
    setRoomTopic(getTodayTopic().title);
  }

  function deleteRoom(slug: string) {
    const next = myRooms.filter((room) => room.slug !== slug);
    setMyRooms(next);
    try {
      localStorage.setItem(MY_ROOMS_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable — the list is already updated on screen.
    }
    if (createdRoom?.slug === slug) setCreatedRoom(null);
    setConfirmDelete(null);
  }

  async function handleCopy(text: string, key: string) {
    const ok = await copyText(text);
    if (ok) {
      setCopyError("");
      setCopied(key);
      if (copyTimeout.current !== null) window.clearTimeout(copyTimeout.current);
      copyTimeout.current = window.setTimeout(() => setCopied(""), 2000);
    } else {
      setCopyError("Copy did not work — long-press the link to copy it");
    }
  }

  const roomUrl = (slug: string) =>
    typeof window === "undefined"
      ? `/speaking-rooms/${slug}`
      : `${window.location.origin}/speaking-rooms/${slug}`;

  const slugPreview = sanitizeSlug(roomName);
  const challengeSlug = LEVEL_SLUG[profile?.level ?? "Beginner"];

  return (
    <div className="bg-paper font-body text-ink dark:bg-paperDark dark:text-inkDark">
      <div className="mx-auto max-w-4xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12">
        {/* 1. Compact page header (not a hero) + Today strip */}
        <h1 className="font-display text-[32px] font-extrabold leading-[38px] tracking-[-0.5px]">
          Speaking Rooms
        </h1>
        <p className="mt-3 max-w-[65ch] text-base leading-6 text-muted dark:text-mutedDark">
          Talk English with real people. No sign-in. No payment. Just open a
          room and talk.
        </p>
        <div className="mt-6 flex items-start gap-2 rounded-xl border border-accent bg-accent-tint p-4 dark:border-accent-tintDark dark:bg-accent-tintDark">
          <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-accent dark:text-accent-light" aria-hidden />
          <p className="text-base leading-6">
            Today is {weekdayName}. The topic is {todayTopic.title}. Rooms open
            at 6 PM Nepal time.
          </p>
        </div>

        {/* 2. How it works — compact 3-step strip */}
        <section aria-label="How it works" className="mt-12">
          <h2 className="font-display text-2xl font-bold leading-[30px]">
            How it works
          </h2>
          <ol className="mt-4 rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark sm:flex sm:items-start sm:gap-4">
            {[
              {
                icon: Video,
                title: "Pick a room below.",
                text: "Rooms are busy 6–9 PM Nepal time.",
              },
              {
                icon: Mic,
                title: "Allow your microphone and camera when your browser asks.",
                text: "Click Allow so people can see and hear you.",
              },
              {
                icon: Users,
                title: "Listen first, then speak when you are ready.",
                text: "If the room is empty, wait a few minutes or try again at 6 PM.",
              },
            ].map((step, index) => (
              <li key={step.title} className="flex gap-3 py-3 first:pt-0 last:pb-0 sm:flex-1 sm:py-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-display text-base font-bold text-white dark:bg-accent-light dark:text-[#042F2E]" aria-hidden>
                  {index + 1}
                </span>
                <div>
                  <p className="flex items-center gap-1.5 font-bold">
                    <step.icon className="h-[18px] w-[18px] text-accent dark:text-accent-light" aria-hidden />
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm leading-5 text-muted dark:text-mutedDark">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. Your nickname */}
        <section aria-label="Your nickname" className="mt-12">
          <h2 className="font-display text-2xl font-bold leading-[30px]">
            Your nickname
          </h2>
          <div className="mt-4 rounded-2xl border border-line bg-sand p-5 dark:border-lineDark dark:bg-sandDark sm:p-6">
            {loaded && profile && !editingProfile ? (
              <div className="flex flex-wrap items-center gap-3">
                <User className="h-5 w-5 shrink-0 text-accent dark:text-accent-light" aria-hidden />
                <p className="flex-1 text-base leading-6">
                  Hello, <strong>{profile.name}</strong> — your level is{" "}
                  <strong>{profile.level}</strong>.
                </p>
                <button type="button" onClick={() => setEditingProfile(true)} className={ghostBtn}>
                  Edit
                </button>
              </div>
            ) : (
              <form onSubmit={saveProfile} noValidate>
                <p className="flex items-center gap-2 font-bold">
                  <User className="h-5 w-5 text-accent dark:text-accent-light" aria-hidden />
                  What should people call you in the room?
                </p>
                <p className="mt-1 text-sm leading-5 text-muted dark:text-mutedDark">
                  This name is saved only in your browser. No password, no
                  account, no server.
                </p>
                <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end">
                  <div className="flex-1">
                    <label htmlFor="profile-name" className={labelCls}>
                      Your name
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      value={profileName}
                      onChange={(event) => setProfileName(event.target.value)}
                      placeholder="For example: Dipesh"
                      maxLength={40}
                      aria-invalid={profileError ? true : undefined}
                      aria-describedby={profileError ? "profile-name-error" : undefined}
                      className={inputCls}
                    />
                    {profileError && (
                      <p id="profile-name-error" className="mt-1 flex items-center gap-1 text-sm text-errText dark:text-errTextDark">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
                        {profileError}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="profile-level" className={labelCls}>
                      Your level
                    </label>
                    <select
                      id="profile-level"
                      value={profileLevel}
                      onChange={(event) =>
                        setProfileLevel(event.target.value as RoomLevel)
                      }
                      className={inputCls}
                    >
                      {LEVELS.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" className={primaryBtn}>
                    Save
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* 4. Scheduled rooms — timetable */}
        <section aria-label="Scheduled rooms" className="mt-12">
          <h2 className="font-display text-2xl font-bold leading-[30px]">
            Rooms today
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-5 text-muted dark:text-mutedDark">
            These rooms open at the same time every day (Nepal time). The topic
            changes every day.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {SCHEDULED_ROOMS.map((room) => (
              <article
                key={room.slug}
                className={`flex flex-col rounded-2xl border border-line bg-surface p-5 transition-shadow duration-200 hover:border-accent hover:shadow-[0_4px_16px_rgba(28,25,23,0.08)] dark:border-lineDark dark:bg-surfaceDark sm:p-6 ${
                  room.slug === "beginner"
                    ? "border-t-2 border-t-accent dark:border-t-accent-light"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <LevelChip level={room.level} />
                  <span
                    className={`text-sm font-semibold ${
                      roomIsOpen(room)
                        ? "text-okText dark:text-okTextDark"
                        : "text-muted dark:text-mutedDark"
                    }`}
                  >
                    {roomStatus(room)}
                  </span>
                </div>
                <p className="mt-4 font-display text-lg font-bold leading-6">
                  {room.time}
                </p>
                <p className="mt-1 text-sm leading-5 text-muted dark:text-mutedDark">
                  Nepal time
                </p>
                <p className="mt-3 text-base leading-6">
                  Today: <strong>{todayTopic.title}</strong>
                </p>
                <p className="mt-2 flex-1 text-sm leading-5 text-muted dark:text-mutedDark">
                  {room.description}
                </p>
                <Link href={`/speaking-rooms/${room.slug}`} className={`${primaryBtn} mt-4 w-full min-h-[48px]`}>
                  Join room
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Daily speaking challenge — slim band */}
        <section
          aria-label="Daily speaking challenge"
          className="mt-12 rounded-2xl border border-accent bg-accent-tint p-5 dark:border-accent-tintDark dark:bg-accent-tintDark sm:p-6"
        >
          <h2 className="font-display text-2xl font-bold leading-[30px]">
            Today&apos;s challenge — {weekdayName}
          </h2>
          <p className="mt-2 max-w-[65ch] text-base leading-6">
            Talk about {todayTopic.title} for 2 minutes. Use the Part 2 card in
            the room to help you.
          </p>
          <Link
            href={`/speaking-rooms/${challengeSlug}`}
            className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 dark:text-accent-light"
          >
            Practise this topic in a room
            <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
          </Link>
        </section>

        {/* 6. Create your own room — three guided steps */}
        <section aria-label="Create your own room" className="mt-12">
          <h2 className="font-display text-2xl font-bold leading-[30px]">
            Create your own room
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm leading-5 text-muted dark:text-mutedDark">
            Make a room for your friends or your study group. Share the link and
            anyone with the link can join.
          </p>
          <form
            onSubmit={createRoom}
            noValidate
            className="mt-4 rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark sm:p-6"
          >
            <p className="text-sm font-semibold text-muted dark:text-mutedDark">
              1 Name · 2 Topic and level · 3 Who can join
            </p>

            <h3 className="mt-6 font-display text-xl font-bold leading-6">
              1. Name
            </h3>
            <div className="mt-3">
              <label htmlFor="room-name" className={labelCls}>
                Room name
              </label>
              <input
                id="room-name"
                type="text"
                value={roomName}
                onChange={(event) => setRoomName(event.target.value)}
                placeholder="For example: My English Group"
                maxLength={60}
                aria-invalid={formError ? true : undefined}
                aria-describedby={formError ? "room-name-error" : "slug-preview"}
                className={inputCls}
              />
              <p id="slug-preview" className="mt-1 text-sm leading-5 text-muted dark:text-mutedDark">
                {slugPreview
                  ? `Your link will be: /speaking-rooms/${slugPreview}-…`
                  : "Use English letters (a–z), numbers, and dashes."}
              </p>
            </div>

            <h3 className="mt-6 font-display text-xl font-bold leading-6">
              2. Topic and level
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="room-topic" className={labelCls}>
                  Topic
                </label>
                <select
                  id="room-topic"
                  value={roomTopic}
                  onChange={(event) => setRoomTopic(event.target.value)}
                  className={inputCls}
                >
                  {DAILY_TOPICS.map((topic) => (
                    <option key={topic.title} value={topic.title}>
                      {topic.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="room-level" className={labelCls}>
                  Level
                </label>
                <select
                  id="room-level"
                  value={roomLevel}
                  onChange={(event) =>
                    setRoomLevel(event.target.value as RoomLevel)
                  }
                  className={inputCls}
                >
                  {LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <h3 className="mt-6 font-display text-xl font-bold leading-6">
              3. Who can join
            </h3>
            <fieldset className="mt-3">
              <legend className="sr-only">Who can join this room</legend>
              <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Who can join this room">
                {(
                  [
                    { kind: "Group" as RoomKind, icon: Users, title: "Group", text: "Many people can join" },
                    { kind: "1-to-1" as RoomKind, icon: User, title: "1-to-1", text: "Just you and one partner" },
                  ]
                ).map((option) => (
                  <button
                    key={option.kind}
                    type="button"
                    role="radio"
                    aria-checked={roomKind === option.kind}
                    onClick={() => setRoomKind(option.kind)}
                    className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-[10px] border-2 p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring focus-visible:ring-offset-2 ${
                      roomKind === option.kind
                        ? "border-accent bg-accent-tint dark:border-accent-light dark:bg-accent-tintDark"
                        : "border-line bg-surface dark:border-lineDark dark:bg-surfaceDark"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        roomKind === option.kind
                          ? "border-accent bg-accent dark:border-accent-light dark:bg-accent-light"
                          : "border-line dark:border-lineDark"
                      }`}
                      aria-hidden
                    >
                      {roomKind === option.kind && (
                        <span className="h-2.5 w-2.5 rounded-full bg-white dark:bg-[#042F2E]" />
                      )}
                    </span>
                    <option.icon className="h-5 w-5 shrink-0 text-accent dark:text-accent-light" aria-hidden />
                    <span>
                      <span className="block font-bold">{option.title}</span>
                      <span className="block text-sm text-muted dark:text-mutedDark">
                        {option.text}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            {formError && (
              <p id="room-name-error" className="mt-4 flex items-start gap-1.5 text-base text-errText dark:text-errTextDark" role="alert">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                {formError}
              </p>
            )}
            <button type="submit" className={`${primaryBtn} mt-6 w-full min-h-[48px] sm:w-auto`}>
              Create room
            </button>
          </form>

          {createdRoom && (
            <div className="mt-4 rounded-2xl border border-okBorder bg-okBg p-5 dark:border-okBorderDark dark:bg-okBgDark">
              <div className="flex items-start justify-between gap-3">
                <p className="font-bold">
                  Your room is ready: {createdRoom.name}
                </p>
                <button
                  type="button"
                  onClick={() => setCreatedRoom(null)}
                  aria-label="Close this message"
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] text-muted hover:bg-surface focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-mutedDark"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>
              <p className="mt-1 flex items-center gap-1.5 break-all text-sm leading-5 text-muted dark:text-mutedDark">
                <Link2 className="h-4 w-4 shrink-0" aria-hidden />
                {roomUrl(createdRoom.slug)}
              </p>
              {copyError && (
                <p className="mt-2 flex items-start gap-1.5 text-sm text-errText dark:text-errTextDark" role="alert">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  {copyError}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(roomUrl(createdRoom.slug), `created-${createdRoom.slug}`)
                  }
                  className={secondaryBtn}
                >
                  {copied === `created-${createdRoom.slug}` ? (
                    <Check className="h-[18px] w-[18px]" aria-hidden />
                  ) : (
                    <Copy className="h-[18px] w-[18px]" aria-hidden />
                  )}
                  {copied === `created-${createdRoom.slug}` ? "Copied!" : "Copy link"}
                </button>
                <Link
                  href={`/speaking-rooms/${createdRoom.slug}`}
                  className={`${primaryBtn} min-h-[48px]`}
                >
                  Join my room
                </Link>
              </div>
            </div>
          )}

          {myRooms.length > 0 ? (
            <div className="mt-6">
              <h3 className="font-display text-xl font-bold leading-6">
                My rooms
              </h3>
              <p className="mt-1 text-sm leading-5 text-muted dark:text-mutedDark">
                These rooms are saved only on this device.
              </p>
              <ul className="mt-3 space-y-2">
                {myRooms.map((room) => (
                  <li
                    key={room.slug}
                    className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface p-4 dark:border-lineDark dark:bg-surfaceDark"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{room.name}</p>
                      <p className="break-all text-sm leading-5 text-muted dark:text-mutedDark">
                        {room.level} · {room.kind} · Topic: {room.topic}
                      </p>
                      {confirmDelete === room.slug && (
                        <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                          <span>Delete this room?</span>
                          <button
                            type="button"
                            onClick={() => deleteRoom(room.slug)}
                            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[10px] bg-errBg px-3 py-2 font-semibold text-errText focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:bg-errBgDark dark:text-errTextDark"
                          >
                            Yes, delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(null)}
                            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-[10px] px-3 py-2 font-semibold text-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
                          >
                            Cancel
                          </button>
                        </p>
                      )}
                    </div>
                    <Link href={`/speaking-rooms/${room.slug}`} className={primaryBtn}>
                      Join
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleCopy(roomUrl(room.slug), `my-${room.slug}`)}
                      className={secondaryBtn}
                    >
                      {copied === `my-${room.slug}` ? (
                        <Check className="h-[18px] w-[18px]" aria-hidden />
                      ) : (
                        <Copy className="h-[18px] w-[18px]" aria-hidden />
                      )}
                      {copied === `my-${room.slug}` ? "Copied!" : "Copy"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(room.slug)}
                      aria-label={`Delete room ${room.name}`}
                      className={dangerBtn}
                    >
                      <Trash2 className="h-[18px] w-[18px]" aria-hidden />
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-6 text-sm leading-5 text-muted dark:text-mutedDark">
              You have no rooms yet. Create one above.
            </p>
          )}
          {copyError && !createdRoom && (
            <p className="mt-3 flex items-start gap-1.5 text-sm text-errText dark:text-errTextDark" role="alert">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {copyError}
            </p>
          )}
        </section>

        {/* 7. Join a 1-to-1 room */}
        <section
          aria-label="Join a 1-to-1 room"
          className="mt-12 rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark sm:p-6"
        >
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold leading-[30px]">
            <User className="h-5 w-5 text-accent dark:text-accent-light" aria-hidden />
            Want to talk with just one person?
          </h2>
          <p className="mt-2 max-w-[65ch] text-base leading-6 text-muted dark:text-mutedDark">
            Create a room above and choose type 1-to-1. Share the link only
            with your partner. Anyone with the link can join, and there is no
            password. It is good for speaking practice with a friend or a study
            partner.
          </p>
        </section>

        {/* 8. Stay safe */}
        <section
          aria-label="Stay safe in speaking rooms"
          className="mt-12 rounded-2xl border border-warnBorder bg-warnBg p-5 dark:border-warnBorderDark dark:bg-warnBgDark sm:p-6"
        >
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold leading-[30px]">
            <ShieldAlert className="h-5 w-5 text-warnText dark:text-warnTextDark" aria-hidden />
            Stay safe
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-6 text-muted dark:text-mutedDark">
            <li>
              Rooms are public to anyone who has the link. Anyone with the link
              can join.
            </li>
            <li>
              Do not share your full name, phone number, address, or passwords.
            </li>
            <li>
              You can mute people or remove people with the controls inside
              the call.
            </li>
            <li>You can leave any time. Just close the room.</li>
          </ul>
          <p className="mt-3 text-base leading-6 text-muted dark:text-mutedDark">
            Want to talk with strangers? Try{" "}
            <a
              href="https://talk4now.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring dark:text-accent-light"
            >
              Talk4Now (talk4now.com)
            </a>{" "}
            — a free site with live English speaking rooms.
          </p>
        </section>

        {/* 9. Hand-raise note */}
        <p className="mt-8 flex items-center gap-2 text-sm leading-5 text-muted dark:text-mutedDark">
          <Hand className="h-[18px] w-[18px] shrink-0 text-accent dark:text-accent-light" aria-hidden />
          Raise hand: use the hand button inside the call.
        </p>
      </div>
    </div>
  );
}
