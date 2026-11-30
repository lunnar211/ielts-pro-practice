"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Check,
  Copy,
  Hand,
  Link2,
  Mic,
  Plus,
  ShieldAlert,
  Trash2,
  User,
  Users,
  Video,
} from "lucide-react";
import {
  DAILY_TOPICS,
  copyText,
  getTodayTopic,
  getWeekdayName,
  sanitizeSlug,
  type MyRoom,
  type RoomKind,
  type RoomLevel,
} from "./topics";

const PROFILE_KEY = "ielts-profile";
const MY_ROOMS_KEY = "ielts-my-rooms";

const LEVELS: RoomLevel[] = ["Beginner", "Intermediate", "Advanced"];

/** The three scheduled rooms — one per level, at a fixed time each day. */
const SCHEDULED_ROOMS: {
  slug: string;
  level: RoomLevel;
  time: string;
  description: string;
}[] = [
  {
    slug: "beginner",
    level: "Beginner",
    time: "6:00–7:00 PM NPT",
    description:
      "Slow and simple English. Good if you are just starting to speak.",
  },
  {
    slug: "intermediate",
    level: "Intermediate",
    time: "7:00–8:00 PM NPT",
    description:
      "Everyday English. Talk about the topic of the day with other learners.",
  },
  {
    slug: "advanced",
    level: "Advanced",
    time: "8:00–9:00 PM NPT",
    description:
      "Longer answers and deeper discussion. Good for Band 7 and above.",
  },
];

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
    const parsed = JSON.parse(raw) as MyRoom[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (room) =>
        room &&
        typeof room.slug === "string" &&
        typeof room.name === "string",
    );
  } catch {
    return [];
  }
}

export default function SpeakingRoomsPage() {
  const todayTopic = getTodayTopic();
  const weekdayName = getWeekdayName(new Date());

  // Nickname profile (stored only in this browser — no sign-in, no server).
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileLevel, setProfileLevel] = useState<RoomLevel>("Beginner");

  // "My rooms" created on this device.
  const [myRooms, setMyRooms] = useState<MyRoom[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Create-your-own-room form.
  const [roomName, setRoomName] = useState("");
  const [roomTopic, setRoomTopic] = useState(DAILY_TOPICS[0].title);
  const [roomLevel, setRoomLevel] = useState<RoomLevel>("Beginner");
  const [roomKind, setRoomKind] = useState<RoomKind>("Group");
  const [createdRoom, setCreatedRoom] = useState<MyRoom | null>(null);
  const [formError, setFormError] = useState("");
  const [copied, setCopied] = useState("");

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

  function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    const name = profileName.trim();
    if (!name) return;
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
    const slug = sanitizeSlug(roomName);
    if (!slug) {
      setFormError("Please type a room name with letters or numbers.");
      return;
    }
    if (myRooms.some((room) => room.slug === slug)) {
      setFormError("You already have a room with this name. Please pick another name.");
      return;
    }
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
  }

  async function handleCopy(text: string, key: string) {
    const ok = await copyText(text);
    if (ok) {
      setCopied(key);
      window.setTimeout(() => setCopied(""), 2000);
    }
  }

  const roomUrl = (slug: string) =>
    typeof window === "undefined"
      ? `/speaking-rooms/${slug}`
      : `${window.location.origin}/speaking-rooms/${slug}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {/* 1. Intro */}
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Speaking Rooms
      </h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Talk English with real people. Join a free speaking room, listen to
        other learners, and practise speaking. No sign-in. No payment. Just
        open a room and talk.
      </p>

      {/* 7. Nickname profile — small form at the top of the page. */}
      <section
        aria-label="Your nickname"
        className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900"
      >
        {loaded && profile && !editingProfile ? (
          <div className="flex flex-wrap items-center gap-3">
            <User className="h-5 w-5 text-brand-600" />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Hello, <strong className="text-slate-900 dark:text-white">{profile.name}</strong>{" "}
              — your level is <strong className="text-slate-900 dark:text-white">{profile.level}</strong>.
              We use this name in the call so people know who is speaking.
            </p>
            <button
              type="button"
              onClick={() => setEditingProfile(true)}
              className="rounded-md border border-slate-300 px-3 py-1 text-sm font-medium text-slate-600 hover:bg-white dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Edit
            </button>
          </div>
        ) : (
          <form onSubmit={saveProfile}>
            <p className="flex items-center gap-2 font-medium text-slate-900 dark:text-white">
              <User className="h-5 w-5 text-brand-600" />
              What should people call you in the room?
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              This name is saved only in your browser. No password, no
              account, no server.
            </p>
            <div className="mt-3 flex flex-wrap items-end gap-3">
              <label className="text-sm text-slate-600 dark:text-slate-300">
                Your name
                <input
                  type="text"
                  value={profileName}
                  onChange={(event) => setProfileName(event.target.value)}
                  placeholder="For example: Dipesh"
                  maxLength={40}
                  className="mt-1 block w-56 rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                />
              </label>
              <label className="text-sm text-slate-600 dark:text-slate-300">
                Your level
                <select
                  value={profileLevel}
                  onChange={(event) =>
                    setProfileLevel(event.target.value as RoomLevel)
                  }
                  className="mt-1 block rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                >
                  {LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
              >
                Save
              </button>
            </div>
          </form>
        )}
      </section>

      {/* 2. How it works */}
      <section aria-label="How it works" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          How it works
        </h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Video,
              title: "1. Pick a room",
              text: "Choose a room below and open it.",
            },
            {
              icon: Mic,
              title: "2. Allow your microphone",
              text: "Your browser will ask to use your microphone. Click Allow.",
            },
            {
              icon: Users,
              title: "3. Listen first, then speak",
              text: "Listen to others first. Then join in when you feel ready.",
            },
          ].map((step) => (
            <li
              key={step.title}
              className="rounded-lg border border-slate-200 p-4 dark:border-slate-700"
            >
              <step.icon className="h-6 w-6 text-brand-600" />
              <p className="mt-2 font-medium text-slate-900 dark:text-white">
                {step.title}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Scheduled rooms */}
      <section aria-label="Scheduled rooms" className="mt-10">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
          <CalendarDays className="h-5 w-5 text-brand-600" />
          Scheduled rooms
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          These rooms open at the same time every day (Nepal time). They are
          scheduled rooms — people join at the time shown. The topic changes
          every day.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {SCHEDULED_ROOMS.map((room) => (
            <article
              key={room.slug}
              className="flex flex-col rounded-lg border border-slate-200 p-4 dark:border-slate-700"
            >
              <p className="text-sm font-medium uppercase tracking-wide text-brand-600">
                {room.level}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-white">
                  {room.time}
                </strong>
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Today&apos;s topic:{" "}
                <strong className="text-slate-900 dark:text-white">
                  {todayTopic.title}
                </strong>
              </p>
              <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">
                {room.description}
              </p>
              <Link
                href={`/speaking-rooms/${room.slug}`}
                className="mt-4 inline-block rounded-md bg-brand-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-brand-700"
              >
                Join room
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Daily speaking challenge */}
      <section
        aria-label="Daily speaking challenge"
        className="mt-10 rounded-lg border border-brand-100 bg-brand-50 p-5 dark:border-brand-700 dark:bg-slate-900"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Daily speaking challenge — {weekdayName}
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Today&apos;s topic is{" "}
          <strong className="text-slate-900 dark:text-white">
            {todayTopic.title}
          </strong>
          . Try to talk about it for 2 minutes. Use the Part 2 card in the
          room to help you.
        </p>
        <Link
          href="/speaking-rooms/beginner"
          className="mt-3 inline-block text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          Practise this topic in a room →
        </Link>
      </section>

      {/* 5. Create your own room */}
      <section aria-label="Create your own room" className="mt-10">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
          <Plus className="h-5 w-5 text-brand-600" />
          Create your own room
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Make a room for your friends or your study group. Share the link and
          anyone with the link can join.
        </p>
        <form
          onSubmit={createRoom}
          className="mt-4 rounded-lg border border-slate-200 p-4 dark:border-slate-700"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-slate-600 dark:text-slate-300">
              Room name
              <input
                type="text"
                value={roomName}
                onChange={(event) => setRoomName(event.target.value)}
                placeholder="For example: My English Group"
                maxLength={60}
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              />
            </label>
            <label className="text-sm text-slate-600 dark:text-slate-300">
              Topic
              <select
                value={roomTopic}
                onChange={(event) => setRoomTopic(event.target.value)}
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              >
                {DAILY_TOPICS.map((topic) => (
                  <option key={topic.title} value={topic.title}>
                    {topic.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm text-slate-600 dark:text-slate-300">
              Level
              <select
                value={roomLevel}
                onChange={(event) =>
                  setRoomLevel(event.target.value as RoomLevel)
                }
                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              >
                {LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>
            <fieldset className="text-sm text-slate-600 dark:text-slate-300">
              <legend>Type</legend>
              <div className="mt-2 flex gap-4">
                {(["Group", "1-to-1"] as RoomKind[]).map((kind) => (
                  <label key={kind} className="flex items-center gap-1">
                    <input
                      type="radio"
                      name="room-kind"
                      value={kind}
                      checked={roomKind === kind}
                      onChange={() => setRoomKind(kind)}
                      className="accent-brand-600"
                    />
                    {kind === "Group" ? "Group" : "1-to-1 (two people)"}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          {formError && (
            <p className="mt-3 text-sm text-red-600 dark:text-red-400">
              {formError}
            </p>
          )}
          <button
            type="submit"
            className="mt-4 rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Create room
          </button>
        </form>

        {createdRoom && (
          <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-slate-900">
            <p className="font-medium text-slate-900 dark:text-white">
              Your room is ready: {createdRoom.name}
            </p>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-600 dark:text-slate-300">
              <Link2 className="h-4 w-4" />
              {roomUrl(createdRoom.slug)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  handleCopy(roomUrl(createdRoom.slug), `created-${createdRoom.slug}`)
                }
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-3 py-1 text-sm font-medium text-slate-600 hover:bg-white dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {copied === `created-${createdRoom.slug}` ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied === `created-${createdRoom.slug}` ? "Copied!" : "Copy link"}
              </button>
              <Link
                href={`/speaking-rooms/${createdRoom.slug}`}
                className="rounded-md bg-brand-600 px-3 py-1 text-sm font-medium text-white hover:bg-brand-700"
              >
                Join my room
              </Link>
            </div>
          </div>
        )}

        {myRooms.length > 0 && (
          <div className="mt-6">
            <h3 className="font-medium text-slate-900 dark:text-white">
              My rooms
            </h3>
            <ul className="mt-2 space-y-2">
              {myRooms.map((room) => (
                <li
                  key={room.slug}
                  className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-slate-900 dark:text-white">
                      {room.name}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {room.level} · {room.kind} · Topic: {room.topic}
                    </p>
                  </div>
                  <Link
                    href={`/speaking-rooms/${room.slug}`}
                    className="rounded-md bg-brand-600 px-3 py-1 text-sm font-medium text-white hover:bg-brand-700"
                  >
                    Join
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(roomUrl(room.slug), `my-${room.slug}`)
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-3 py-1 text-sm font-medium text-slate-600 hover:bg-white dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {copied === `my-${room.slug}` ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {copied === `my-${room.slug}` ? "Copied!" : "Copy"}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteRoom(room.slug)}
                    aria-label={`Delete room ${room.name}`}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-slate-600 dark:hover:bg-slate-800"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 6. Join a 1-to-1 room */}
      <section
        aria-label="Join a 1-to-1 room"
        className="mt-10 rounded-lg border border-slate-200 p-5 dark:border-slate-700"
      >
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
          <User className="h-5 w-5 text-brand-600" />
          Join a 1-to-1 room
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Want to talk with just one person? Create a private room above and
          choose type <strong>1-to-1</strong>. Share the link with ONE partner
          only. Then only you two join the room. It is good for speaking
          practice with a friend or a study partner.
        </p>
      </section>

      {/* 8. Safety box */}
      <section
        aria-label="Stay safe in speaking rooms"
        className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-5 dark:border-amber-800 dark:bg-slate-900"
      >
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
          <ShieldAlert className="h-5 w-5 text-amber-600" />
          Stay safe
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>
            Rooms are public to anyone who has the link. Anyone with the link
            can join.
          </li>
          <li>
            Do not share your full name, phone number, address, or passwords.
          </li>
          <li>
            You can mute people or remove people with Jitsi&apos;s own
            controls inside the call.
          </li>
          <li>You can leave any time. Just close the room.</li>
        </ul>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          Want to talk with strangers? Try{" "}
          <a
            href="https://talk4now.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-600 hover:text-brand-700"
          >
            Talk4Now (talk4now.com)
          </a>{" "}
          — a free site with live English speaking rooms.
        </p>
      </section>

      {/* 9. Hand-raise note */}
      <p className="mt-6 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
        <Hand className="h-4 w-4 text-brand-600" />
        Raise hand: use the hand button inside the call.
      </p>
    </div>
  );
}
