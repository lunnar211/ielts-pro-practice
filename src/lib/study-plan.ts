// Deterministic IELTS study-plan generator.
//
// Competitor pattern (British Council IELTS Ready "personalised study
// guide", IELTS Mocks "daily prep plan built around your test date"):
// tell us the test date and daily time, get a short task list per day.
// This runs entirely on the device — no AI call, no tokens, no sign-in —
// which is the token-saver pattern: a rule-based answer never needs a model.

export type ModuleKey = "listening" | "reading" | "writing" | "speaking";

export interface StudyPlanInput {
  /** ISO date (yyyy-mm-dd) of the real test. */
  testDate: string;
  minutesPerDay: number;
  currentBand: number;
  targetBand: number;
  weakest: ModuleKey;
  /** "Today" as yyyy-mm-dd; injectable for tests. */
  today: string;
}

export interface PlanDay {
  date: string;
  label: string;
  focus: ModuleKey | "mock" | "rest" | "review";
  tasks: string[];
  minutes: number;
}

export interface StudyPlan {
  daysLeft: number;
  weeksLeft: number;
  phase: string;
  phaseNote: string;
  honestNote: string | null;
  days: PlanDay[];
}

const MODULE_LABEL: Record<ModuleKey, string> = {
  listening: "Listening",
  reading: "Reading",
  writing: "Writing",
  speaking: "Speaking",
};

export const MODULE_HREF: Record<ModuleKey, string> = {
  listening: "/practice/listening",
  reading: "/practice/reading",
  writing: "/practice/writing",
  speaking: "/practice/speaking",
};

function parseDate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return Number.isNaN(d.getTime()) ? null : d;
}

function toISO(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function addDays(d: Date, n: number): Date {
  const copy = new Date(d.getTime());
  copy.setUTCDate(copy.getUTCDate() + n);
  return copy;
}

const TASK_BANK: Record<ModuleKey, string[]> = {
  listening: [
    "Do one Listening section timed, audio played once only. Then read the transcript and mark every word you missed.",
    "Do a full Listening test. Write answers exactly as you hear them — spelling counts.",
    "Listen once, answer, then listen again with the transcript and note 10 new words in the dictionary page.",
  ],
  reading: [
    "Do one Reading passage in 20 minutes. For every wrong answer, find the exact sentence that proves the right answer.",
    "Practise True / False / Not Given only: Not Given means the passage does not say it — never guess from real life.",
    "Do a full Reading test in 60 minutes. Spend the last 5 minutes checking, not starting new questions.",
  ],
  writing: [
    "Write one Task 2 essay in 40 minutes (250+ words). Get AI marking, then rewrite your weakest paragraph.",
    "Write one Task 1 in 20 minutes (150+ words). Check: overview first, main points, no opinion.",
    "Plan three Task 2 essays in 5 minutes each — position, two main ideas, examples. Planning is half the band.",
  ],
  speaking: [
    "Record Part 1 answers for 10 minutes. Listen back and count filler words (um, like, you know).",
    "Do one Part 2 cue card: 1 minute to plan, talk for 2 minutes without stopping. Record it.",
    "Talk with the AI speaking partner for 15 minutes, then read the band feedback and pick one fix.",
  ],
};

export function buildStudyPlan(input: StudyPlanInput): StudyPlan | null {
  const today = parseDate(input.today);
  const test = parseDate(input.testDate);
  if (!today || !test) return null;
  const daysLeft = Math.round((test.getTime() - today.getTime()) / 86400000);
  if (daysLeft < 0) return null;

  const minutes = Math.max(15, Math.min(360, Math.round(input.minutesPerDay)));
  const gap = Math.round((input.targetBand - input.currentBand) * 10) / 10;
  const weeksLeft = Math.floor(daysLeft / 7);

  let phase: string;
  let phaseNote: string;
  if (daysLeft <= 7) {
    phase = "Final week";
    phaseNote =
      "Light, timed practice only. Sleep well, check your test centre and ID, and do not learn new methods now.";
  } else if (daysLeft <= 21) {
    phase = "Mock weeks";
    phaseNote =
      "Full timed tests under real conditions. Review every mistake the same day — review raises bands, not just testing.";
  } else if (daysLeft <= 56) {
    phase = "Timed practice";
    phaseNote =
      "One module a day under the clock, weakest module twice a week. Finish each day by reviewing wrong answers.";
  } else {
    phase = "Build the basics";
    phaseNote =
      "Learn the test format and fix grammar first (Learn English — Zero to Hero), then add timed module practice.";
  }

  let honestNote: string | null = null;
  // Roughly 4 weeks (28 days) of daily study per half band = 56 per band.
  if (gap > 0 && daysLeft < gap * 56) {
    honestNote = `Honest note: going from Band ${input.currentBand.toFixed(1)} to ${input.targetBand.toFixed(1)} in ${daysLeft} day${daysLeft === 1 ? "" : "s"} is very hard. Most students need roughly 4+ weeks of daily study per half band. The plan below still gives you the best use of the time — and if you can move the test date, that helps more than any plan.`;
  } else if (gap <= 0) {
    honestNote =
      "Your current band already meets your target. Use the plan to stay sharp and make the result safe on the day.";
  }

  // Rotation: weakest module appears twice as often; Sunday is review/rest;
  // in mock weeks Saturday is a full mock (if the day has enough minutes,
  // otherwise a half mock note).
  const others = (
    ["listening", "reading", "writing", "speaking"] as ModuleKey[]
  ).filter((m) => m !== input.weakest);
  // Weakest first and again mid-cycle, never twice in a row.
  const rotation: ModuleKey[] = [
    input.weakest,
    others[0],
    others[1],
    input.weakest,
    others[2],
  ];

  // Show up to 14 days; when the test is within that window, include
  // test day itself as the last card.
  const showDays = Math.min(daysLeft + 1, 14);
  const days: PlanDay[] = [];
  let rotIndex = 0;
  const taskIndex: Record<ModuleKey, number> = {
    listening: 0,
    reading: 0,
    writing: 0,
    speaking: 0,
  };

  for (let i = 0; i < showDays; i++) {
    const date = addDays(today, i);
    const iso = toISO(date);
    const dow = date.getUTCDay(); // 0 Sun … 6 Sat
    const label =
      i === 0
        ? "Today"
        : i === 1
          ? "Tomorrow"
          : date.toLocaleDateString("en-GB", {
              weekday: "long",
              timeZone: "UTC",
            });

    if (daysLeft - i === 0) {
      days.push({
        date: iso,
        label,
        focus: "rest",
        minutes: 0,
        tasks: ["Test day. Arrive early, bring your ID, and trust your practice."],
      });
      continue;
    }
    if (dow === 0 && daysLeft > 7 && i > 0) {
      days.push({
        date: iso,
        label,
        focus: "review",
        minutes: Math.min(minutes, 30),
        tasks: [
          "Review day: re-read this week's wrong answers and AI feedback. Write down your 3 most common mistakes.",
          "Light vocabulary: 10 new words from your mistakes, with one example sentence each.",
        ],
      });
      continue;
    }
    if (dow === 6 && daysLeft <= 21 && daysLeft > 7) {
      days.push({
        date: iso,
        label,
        focus: "mock",
        minutes: Math.max(minutes, 165),
        tasks: [
          "Full mock test in real order (Listening → Reading → Writing → Speaking, about 2h 45m). No pausing, no replaying audio.",
          "After: check the dashboard. Which module is lowest? That module gets extra time next week.",
        ],
      });
      continue;
    }

    const focus = rotation[rotIndex % rotation.length];
    rotIndex++;
    const bank = TASK_BANK[focus];
    const main = bank[taskIndex[focus] % bank.length];
    taskIndex[focus]++;
    const tasks = [main];
    if (minutes >= 60) {
      tasks.push(
        `Then 15 minutes of ${MODULE_LABEL[input.weakest]} — your weakest module gets a little time every day.`
      );
    }
    if (minutes >= 120) {
      tasks.push(
        "Finish with 20 minutes of Learn English grammar or dictionary words from today's mistakes."
      );
    }
    days.push({ date: iso, label, focus, minutes, tasks });
  }

  return { daysLeft, weeksLeft, phase, phaseNote, honestNote, days };
}
