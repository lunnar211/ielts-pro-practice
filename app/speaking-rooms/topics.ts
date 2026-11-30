// Shared speaking-room data for the IELTS Pro Practice speaking rooms.
// All topics are ORIGINAL practice topics written for this site —
// never copied from official IELTS test material.

export type RoomLevel = "Beginner" | "Intermediate" | "Advanced";
export type RoomKind = "Group" | "1-to-1";

export interface DailyTopic {
  /** Short title, e.g. "Your hometown". */
  title: string;
  /** Part 1: 5 short warm-up questions. */
  part1: string[];
  /** Part 2: the topic card text. */
  part2Card: string;
  /** Part 2: 4 bullet prompts of what to say. */
  part2Prompts: string[];
  /** Part 3: 3 discussion questions. */
  part3: string[];
}

export interface MyRoom {
  slug: string;
  name: string;
  topic: string;
  level: RoomLevel;
  kind: RoomKind;
  createdAt: string;
}

/**
 * One topic per weekday. Index 0 = Sunday, 1 = Monday, ... 6 = Saturday,
 * matching Date.getDay(). The directory page and the room page both use
 * this list, so the "topic of the day" is the same everywhere.
 */
export const DAILY_TOPICS: DailyTopic[] = [
  {
    title: "Your future plans",
    part1: [
      "What do you want to do in the next year?",
      "Do you like to make plans, or do you prefer to decide later?",
      "What job would you like to have in the future?",
      "Do you want to live in another country one day?",
      "What is one small goal you have for this month?",
    ],
    part2Card:
      "Describe a plan you have for the future. Talk about something you want to do in the next year or two.",
    part2Prompts: [
      "What the plan is",
      "When you want to do it",
      "What you need to do first",
      "Why this plan is important to you",
    ],
    part3: [
      "Do young people today plan their future more than in the past?",
      "Is it better to have a clear plan, or to be free and decide later?",
      "How can schools help students plan for their future jobs?",
    ],
  },
  {
    title: "Your hometown",
    part1: [
      "Where is your hometown?",
      "What do you like most about your hometown?",
      "Is it a big place or a small place?",
      "What is the weather like there?",
      "Would you like to live there in the future?",
    ],
    part2Card:
      "Describe your hometown. Talk about the place where you grew up or where you live now.",
    part2Prompts: [
      "Where your hometown is",
      "What it looks like",
      "What people do there",
      "Why you like it (or do not like it)",
    ],
    part3: [
      "What are the good things about living in a small town?",
      "Do you think more people will move to big cities in the future?",
      "How can a town become a better place to live?",
    ],
  },
  {
    title: "A teacher who helped you",
    part1: [
      "Did you have a favourite teacher at school?",
      "What subject did this teacher teach?",
      "Do you still talk to any of your old teachers?",
      "What makes a good teacher?",
      "Do you think teachers are important in life?",
    ],
    part2Card:
      "Describe a teacher who helped you. Talk about a teacher who made a difference in your life.",
    part2Prompts: [
      "Who the teacher is",
      "What subject they taught",
      "What they did to help you",
      "How you feel about them now",
    ],
    part3: [
      "What makes a teacher different from a good friend?",
      "Should teachers be paid more than they are now?",
      "Can online videos take the place of a real teacher?",
    ],
  },
  {
    title: "Technology in daily life",
    part1: [
      "Do you use a smartphone every day?",
      "What do you use your phone for most?",
      "Do you like new technology?",
      "How often do you use the internet?",
      "Do you think people use phones too much?",
    ],
    part2Card:
      "Describe a piece of technology you use every day. Talk about a phone, a computer, or another device.",
    part2Prompts: [
      "What the technology is",
      "When you use it",
      "What you use it for",
      "Why it is useful (or not useful) for you",
    ],
    part3: [
      "Has technology made life easier or harder for people?",
      "Do you think children should use less technology?",
      "What technology will be important in the next ten years?",
    ],
  },
  {
    title: "Food you like",
    part1: [
      "What is your favourite food?",
      "Do you like to cook at home?",
      "Do you eat with your family?",
      "What food is famous in your country?",
      "Do you like to try food from other countries?",
    ],
    part2Card:
      "Describe a meal you enjoy. Talk about a dish you like to eat or to cook.",
    part2Prompts: [
      "What the dish is",
      "What is in it",
      "When you usually eat it",
      "Why you like it",
    ],
    part3: [
      "Is fast food a problem in your country?",
      "Do you think people eat more healthily now than in the past?",
      "Should schools teach children how to cook?",
    ],
  },
  {
    title: "A journey you remember",
    part1: [
      "Do you like to travel?",
      "Where was the last place you travelled to?",
      "Do you prefer to travel by bus, by plane, or by car?",
      "Do you like to travel alone or with other people?",
      "What do you take with you on a journey?",
    ],
    part2Card:
      "Describe a journey you remember well. Talk about a trip you took in the past.",
    part2Prompts: [
      "Where you went",
      "Who you went with",
      "What you did on the trip",
      "Why you remember this journey",
    ],
    part3: [
      "Why do people like to travel to other countries?",
      "Is travel bad for the environment?",
      "Do you think people will travel more in the future?",
    ],
  },
  {
    title: "Sports and health",
    part1: [
      "Do you play any sports?",
      "What is your favourite sport to watch?",
      "Do you exercise every day?",
      "Did you play sports when you were a child?",
      "Do you think sport is important for health?",
    ],
    part2Card:
      "Describe a sport or exercise you enjoy. Talk about a sport you play or watch.",
    part2Prompts: [
      "What the sport or exercise is",
      "When and where you do it",
      "Who you do it with",
      "Why you enjoy it",
    ],
    part3: [
      "Should schools give more time to sport?",
      "Do you think people today are less healthy than in the past?",
      "Can sport help people make friends?",
    ],
  },
];

/** Weekday (0 = Sunday) in Nepal time — the topic rotates on NPT, not device time. */
function nptWeekday(date: Date): number {
  const short = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    weekday: "short",
  }).format(date);
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(short);
}

/** Hour (0–23) right now in Nepal time. */
export function nptHourNow(date: Date = new Date()): number {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kathmandu",
      hour: "numeric",
      hour12: false,
    }).format(date),
  );
}

/** Topic for a given date (uses the NPT weekday). */
export function getTopicForDate(date: Date): DailyTopic {
  const day = nptWeekday(date);
  return DAILY_TOPICS[day === -1 ? date.getDay() : day];
}

/** Topic for today. */
export function getTodayTopic(): DailyTopic {
  return getTopicForDate(new Date());
}

/** Weekday name for a given date, e.g. "Monday" (Nepal time). */
export function getWeekdayName(date: Date): string {
  return date.toLocaleDateString("en-US", {
    timeZone: "Asia/Kathmandu",
    weekday: "long",
  });
}

/** Find a topic by its title, e.g. a topic saved on a custom room. */
export function findTopicByTitle(title: string): DailyTopic | undefined {
  return DAILY_TOPICS.find((topic) => topic.title === title);
}

/**
 * Turn a room name into a safe slug: lowercase letters, numbers and
 * dashes only. Returns an empty string when nothing usable remains.
 */
export function sanitizeSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** True when the value is a safe room slug (no leading/trailing/double dashes). */
export function isValidSlug(value: string): boolean {
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value) && value.length <= 60;
}

/** Short random suffix (e.g. "x7k2") so a room link cannot be guessed. */
export function randomSuffix(): string {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < 4; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

/**
 * Make a slug unique among existing slugs: if the base is taken, append a
 * random suffix (retrying a few times). Used for custom rooms so two long
 * names that truncate to the same slug never collide.
 */
export function uniqueSlug(base: string, existing: string[]): string {
  if (!existing.includes(base)) return base;
  for (let i = 0; i < 5; i++) {
    const candidate = `${base}-${randomSuffix()}`.slice(0, 60);
    if (!existing.includes(candidate)) return candidate;
  }
  return `${base}-${Date.now().toString(36)}`.slice(0, 60);
}

/** Full MiroTalk room name for a slug, e.g. "ieltspro-beginner". */
export function mirotalkRoomName(slug: string): string {
  return `ieltspro-${slug}`;
}

/**
 * MiroTalk meeting URL for a slug, with an optional display name.
 * MiroTalk takes the room and the name as query params, and the name
 * must be URL-encoded (unlike the old Jitsi link, which took it raw
 * in a hash fragment).
 */
export function mirotalkUrl(slug: string, displayName?: string): string {
  const base = `https://sfu.mirotalk.com/join/?room=${mirotalkRoomName(slug)}`;
  const name = (displayName ?? "").trim().replace(/["\r\n]/g, "");
  if (!name) return base;
  return `${base}&name=${encodeURIComponent(name)}`;
}

/** Turn a slug like "my-english-room" into a readable title. */
export function prettifySlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** True when a stored "My room" entry is complete and well-formed. */
export function isValidMyRoom(room: unknown): room is MyRoom {
  if (!room || typeof room !== "object") return false;
  const r = room as Partial<MyRoom>;
  return (
    typeof r.slug === "string" &&
    isValidSlug(r.slug) &&
    typeof r.name === "string" &&
    r.name.trim().length > 0 &&
    (r.level === "Beginner" ||
      r.level === "Intermediate" ||
      r.level === "Advanced") &&
    (r.kind === "Group" || r.kind === "1-to-1") &&
    typeof r.topic === "string" &&
    r.topic.length > 0
  );
}
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the fallback below.
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
