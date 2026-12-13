"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Apple, BookOpen, Briefcase, CalendarCheck, Check, ChevronRight, Compass,
  Crown, Flame, Gem, GraduationCap, Hand, Heart, Home, Leaf, Link2, Lock,
  Map, Mic, Plane, RotateCcw, Smile, Sparkles, Sprout, Star, Sun, Trophy,
  ArrowRight, Lightbulb, Target, Users, Volume2, X, Zap,
} from "lucide-react";
import {
  ACHIEVEMENTS, ALL_LESSONS, EXAM_META, UNITS, buildQuestions, dailyExamWord,
  levelForXp, readinessPercent,
  type ExamTag, type GameLesson, type Question,
} from "@/lib/learn-game";
import { loadLocalAttempts } from "@/lib/attempts";

const ICONS: Record<string, typeof Star> = {
  hand: Hand, users: Users, smile: Smile, trophy: Trophy, apple: Apple,
  home: Home, sun: Sun, map: Map, plane: Plane, compass: Compass,
  book: BookOpen, briefcase: Briefcase, star: Star, grad: GraduationCap,
  link: Link2, leaf: Leaf, crown: Crown, sprout: Sprout, zap: Zap,
  flame: Flame, calendar: CalendarCheck, gem: Gem, volume: Volume2,
};

interface Save {
  xp: number;
  gems: number;
  hearts: number;
  heartsAt: number; // timestamp of last heart change
  streak: number;
  lastDay: string; // yyyy-mm-dd of last completed lesson
  completed: Record<string, number>; // lessonId -> stars 1-3
  dailyXp: Record<string, number>;
  mistakes: string[]; // english words missed
  perfect: number;
  goal: number;
  dailyWordDate?: string;
  dailyWordCorrect?: boolean;
}

const KEY = "english-quest-v1";
const MAX_HEARTS = 5;
const HEART_MS = 30 * 60 * 1000;

const today = () => new Date().toISOString().slice(0, 10);
const dayStr = (d: Date) => d.toISOString().slice(0, 10);

function freshSave(): Save {
  return {
    xp: 0, gems: 20, hearts: MAX_HEARTS, heartsAt: Date.now(), streak: 0,
    lastDay: "", completed: {}, dailyXp: {}, mistakes: [], perfect: 0, goal: 30,
  };
}

function loadSave(): Save {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshSave();
    const s = { ...freshSave(), ...(JSON.parse(raw) as Save) };
    // heart regeneration
    if (s.hearts < MAX_HEARTS) {
      const gained = Math.floor((Date.now() - s.heartsAt) / HEART_MS);
      if (gained > 0) {
        s.hearts = Math.min(MAX_HEARTS, s.hearts + gained);
        s.heartsAt = Date.now();
      }
    }
    // streak decay: missed more than yesterday
    const y = new Date(); y.setDate(y.getDate() - 1);
    if (s.lastDay && s.lastDay !== today() && s.lastDay !== dayStr(y)) s.streak = 0;
    return s;
  } catch {
    return freshSave();
  }
}

function speak(text: string) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch { /* TTS unavailable */ }
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();

export default function LearnGame() {
  const [save, setSave] = useState<Save | null>(null);
  const [lesson, setLesson] = useState<GameLesson | null>(null);
  const [reviewMode, setReviewMode] = useState(false);
  const [toast, setToast] = useState("");
  const [bestPractice, setBestPractice] = useState<Record<ExamTag, number | null>>({
    ielts: null, pte: null, duolingo: null, toefl: null,
  });
  const [dailyPick, setDailyPick] = useState("");

  useEffect(() => {
    setSave(loadSave());
    // Best official-format practice percent per exam (this device only).
    const best: Record<ExamTag, number | null> = { ielts: null, pte: null, duolingo: null, toefl: null };
    (["pte", "duolingo", "toefl"] as ExamTag[]).forEach((id) => {
      try {
        const arr = JSON.parse(localStorage.getItem(`exam-progress-${id}`) || "[]") as { percent?: number }[];
        const percents = arr.map((a) => a.percent).filter((n): n is number => typeof n === "number");
        if (percents.length) best[id] = Math.max(...percents);
      } catch { /* ignore */ }
    });
    try {
      const bands = loadLocalAttempts().flatMap((a) => {
        if (typeof a.band === "number") return [a.band];
        if (a.mockBands) {
          const vals = Object.values(a.mockBands);
          if (vals.length) return [vals.reduce((x, y) => x + y, 0) / vals.length];
        }
        return [];
      });
      if (bands.length) best.ielts = Math.round((Math.max(...bands) / 9) * 100);
    } catch { /* ignore */ }
    setBestPractice(best);
  }, []);
  useEffect(() => {
    if (save) try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* full */ }
  }, [save]);

  const showToast = (m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(""), 2600);
  };

  const stats = useMemo(() => {
    if (!save) return null;
    const lessonsDone = Object.keys(save.completed).length;
    const unitsDone = UNITS.filter((u) => u.lessons.every((l) => save.completed[l.id])).length;
    return {
      xp: save.xp, gems: save.gems, streak: save.streak,
      lessonsDone, unitsDone, perfect: save.perfect,
    };
  }, [save]);

  if (!save || !stats) {
    return <div className="mx-auto max-w-2xl px-4 py-16 text-center text-muted dark:text-mutedDark">Loading your quest…</div>;
  }

  const lvl = levelForXp(save.xp);
  const todayXp = save.dailyXp[today()] || 0;
  const goalPct = Math.min(100, Math.round((todayXp / save.goal) * 100));

  const isUnlocked = (lessonId: string) => {
    const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
    if (idx <= 0) return true;
    return Boolean(save.completed[ALL_LESSONS[idx - 1].id]);
  };

  const startLesson = (l: GameLesson, review = false) => {
    if (save.hearts <= 0 && !review) {
      showToast("No hearts left! Review mistakes or refill with gems.");
      return;
    }
    setReviewMode(review);
    setLesson(l);
    window.scrollTo({ top: 0 });
  };

  const finishLesson = (result: { correct: number; total: number; missed: string[]; xpEarned: number }) => {
    setSave((prev) => {
      if (!prev || !lesson) return prev;
      const s = { ...prev, completed: { ...prev.completed }, dailyXp: { ...prev.dailyXp } };
      const stars = result.correct === result.total ? 3 : result.correct >= result.total - 1 ? 2 : 1;
      if (!reviewMode) {
        s.completed[lesson.id] = Math.max(s.completed[lesson.id] || 0, stars);
        if (result.correct === result.total) s.perfect += 1;
      }
      s.xp += result.xpEarned;
      s.gems += reviewMode ? 2 : 5 + stars * 2;
      s.dailyXp[today()] = (s.dailyXp[today()] || 0) + result.xpEarned;
      // streak
      if (s.lastDay !== today()) {
        const y = new Date(); y.setDate(y.getDate() - 1);
        s.streak = s.lastDay === dayStr(y) ? s.streak + 1 : 1;
        s.lastDay = today();
      }
      // mistakes: add missed, remove ones answered right in review
      const missedSet = new Set(s.mistakes);
      result.missed.forEach((m) => missedSet.add(m));
      if (reviewMode) {
        lesson.items.forEach((i) => { if (!result.missed.includes(i.en)) missedSet.delete(i.en); });
        s.hearts = Math.min(MAX_HEARTS, s.hearts + 1);
      }
      s.mistakes = [...missedSet].slice(-60);
      return s;
    });
  };

  const loseHeart = () => {
    setSave((prev) => prev ? { ...prev, hearts: Math.max(0, prev.hearts - 1), heartsAt: Date.now() } : prev);
  };

  const refillHearts = () => {
    if (save.gems < 50) { showToast("Need 50 gems to refill hearts."); return; }
    setSave((prev) => prev ? { ...prev, gems: prev.gems - 50, hearts: MAX_HEARTS, heartsAt: Date.now() } : prev);
    showToast("Hearts refilled!");
  };

  if (lesson) {
    return (
      <LessonPlayer
        key={lesson.id + (reviewMode ? "-review" : "")}
        lesson={lesson}
        hearts={save.hearts}
        review={reviewMode}
        onLoseHeart={loseHeart}
        onFinish={finishLesson}
        onExit={() => setLesson(null)}
      />
    );
  }

  // weekly XP (last 7 days, local only — no fake users)
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return { label: "SMTWTFS"[d.getDay()], xp: save.dailyXp[dayStr(d)] || 0, isToday: i === 6 };
  });
  const weekMax = Math.max(10, ...week.map((w) => w.xp));

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-20">
      <style>{`
        @keyframes eq-pop { 0%{transform:scale(.6)} 60%{transform:scale(1.15)} 100%{transform:scale(1)} }
        @keyframes eq-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        .eq-pop{animation:eq-pop .35s ease}
        .eq-float{animation:eq-float 2.4s ease-in-out infinite}
      `}</style>

      {/* HUD */}
      <div className="sticky top-[57px] z-40 -mx-4 border-b border-line bg-paper/95 px-4 py-2 backdrop-blur dark:border-lineDark dark:bg-paperDark/95 lg:top-[65px]">
        <div className="flex items-center justify-between gap-2 text-sm font-extrabold">
          <span className="flex items-center gap-1 text-orange-600" title="Daily streak">
            <Flame className="h-5 w-5" /> {save.streak}
          </span>
          <span className="flex items-center gap-1 text-amber-600" title="XP">
            <Zap className="h-5 w-5" /> {save.xp} XP
          </span>
          <span className="flex items-center gap-1 text-sky-600" title="Gems">
            <Gem className="h-5 w-5" /> {save.gems}
          </span>
          <button type="button" onClick={refillHearts} className="flex min-h-[44px] items-center gap-1 text-rose-600" title="Hearts — tap to refill for 50 gems">
            <Heart className="h-5 w-5" fill="currentColor" /> {save.hearts}
          </button>
        </div>
        <div className="mt-1 flex items-center gap-2 text-xs font-semibold text-muted dark:text-mutedDark">
          <span>Level {lvl.level}</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-sand dark:bg-sandDark">
            <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${lvl.into}%` }} />
          </div>
          <span>{lvl.into}/{lvl.need} XP</span>
        </div>
      </div>

      <div className="pt-6 text-center">
        <div className="eq-float mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent text-white shadow-lg dark:bg-accent-light dark:text-[#042F2E]">
          <Sparkles className="h-10 w-10" />
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-ink dark:text-inkDark">English Quest</h1>
        <p className="mt-1 text-sm text-muted dark:text-mutedDark">
          Step by step English game · <span lang="ne">चरणबद्ध रूपमा अंग्रेजी सिक्नुहोस्</span> · free, no sign-up
        </p>
      </div>

      {/* Daily goal + weekly chart */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <section className="rounded-2xl border border-line bg-surface p-4 dark:border-lineDark dark:bg-surfaceDark" aria-label="Daily goal">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-extrabold text-ink dark:text-inkDark">Daily goal</h2>
            <select
              aria-label="Daily XP goal"
              className="min-h-[44px] rounded-lg border border-line bg-paper px-2 text-sm font-semibold dark:border-lineDark dark:bg-paperDark"
              value={save.goal}
              onChange={(e) => setSave((p) => p ? { ...p, goal: Number(e.target.value) } : p)}
            >
              {[10, 20, 30, 50].map((g) => <option key={g} value={g}>{g} XP</option>)}
            </select>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="relative h-16 w-16 shrink-0">
              <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
                <circle cx="32" cy="32" r="27" fill="none" strokeWidth="8" className="stroke-sand dark:stroke-sandDark" />
                <circle cx="32" cy="32" r="27" fill="none" strokeWidth="8" strokeLinecap="round"
                  className="stroke-amber-500" strokeDasharray={`${(goalPct / 100) * 170} 170`} />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-ink dark:text-inkDark">{goalPct}%</span>
            </div>
            <p className="text-sm text-muted dark:text-mutedDark">
              {todayXp} / {save.goal} XP today
              {goalPct >= 100 ? " — goal complete, great work!" : " — one lesson gets you closer."}
            </p>
          </div>
          {save.mistakes.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const items = ALL_LESSONS.flatMap((l) => l.items).filter((i) => save.mistakes.includes(i.en)).slice(0, 6);
                if (items.length) startLesson({ id: "review", title: "Review Mistakes", titleNe: "गल्ती दोहोर्याउनुहोस्", icon: "rotate", items }, true);
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-b-4 border-accent px-4 font-bold text-accent active:translate-y-0.5 dark:text-accent-light"
            >
              <RotateCcw className="h-4 w-4" /> Review {save.mistakes.length} mistakes (+1 heart)
            </button>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-surface p-4 dark:border-lineDark dark:bg-surfaceDark" aria-label="Weekly XP">
          <h2 className="font-display font-extrabold text-ink dark:text-inkDark">Your week</h2>
          <p className="text-xs text-muted dark:text-mutedDark">Weekly XP on this device only</p>
          <div className="mt-3 flex h-24 items-end gap-2">
            {week.map((w, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[11px] font-bold text-muted dark:text-mutedDark">{w.xp || ""}</span>
                <div
                  className={`w-full rounded-t-lg ${w.isToday ? "bg-amber-500" : "bg-accent/60 dark:bg-accent-light/60"}`}
                  style={{ height: `${Math.max(6, (w.xp / weekMax) * 64)}px` }}
                />
                <span className="text-[11px] font-semibold text-muted dark:text-mutedDark">{w.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Achievements */}
      <section className="mt-4 rounded-2xl border border-line bg-surface p-4 dark:border-lineDark dark:bg-surfaceDark" aria-label="Achievements">
        <h2 className="font-display font-extrabold text-ink dark:text-inkDark">Achievements</h2>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {ACHIEVEMENTS.map((a) => {
            const Icon = ICONS[a.icon] || Star;
            const got = a.test(stats);
            return (
              <div key={a.id} title={`${a.name} — ${a.desc}`}
                className={`flex flex-col items-center gap-1 rounded-xl p-2 text-center ${got ? "bg-amber-100 dark:bg-amber-900/40" : "bg-sand opacity-50 dark:bg-sandDark"}`}>
                <Icon className={`h-6 w-6 ${got ? "text-amber-600" : "text-muted"}`} />
                <span className="text-[10px] font-bold leading-tight text-ink dark:text-inkDark">{a.name}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exam readiness + daily exam word */}
      <section className="mt-4 rounded-2xl border border-line bg-surface p-4 dark:border-lineDark dark:bg-surfaceDark" aria-label="Exam score readiness">
        <h2 className="flex items-center gap-2 font-display font-extrabold text-ink dark:text-inkDark">
          <Target className="h-5 w-5 text-accent dark:text-accent-light" /> Exam score readiness
        </h2>
        <p className="mt-1 text-xs text-muted dark:text-mutedDark">
          Estimate only — from exam-unit lessons (50%), game XP (20%) and your best
          official-format practice on this device (30%). Not an official score.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {(Object.keys(EXAM_META) as ExamTag[]).map((exam) => {
            const meta = EXAM_META[exam];
            const lessons = UNITS.filter((u) => u.exam === exam).flatMap((u) => u.lessons);
            const done = lessons.filter((l) => save.completed[l.id]).length;
            const pct = readinessPercent({ exam, completed: save.completed, xp: save.xp, bestPracticePercent: bestPractice[exam] });
            const unitDone = lessons.length > 0 && done === lessons.length;
            return (
              <div key={exam} className="rounded-xl bg-sand p-3 dark:bg-sandDark">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-extrabold text-ink dark:text-inkDark">{meta.label} <span className="text-xs font-semibold text-muted dark:text-mutedDark">{meta.scale}</span></p>
                  <p className="text-lg font-extrabold text-accent dark:text-accent-light">{pct}%</p>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface dark:bg-surfaceDark" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${meta.label} readiness estimate`}>
                  <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
                </div>
                <p className="mt-2 text-xs font-semibold text-muted dark:text-mutedDark">
                  Exam lessons {done}/{lessons.length}
                  {bestPractice[exam] !== null ? ` · Best practice ${bestPractice[exam]}%` : " · No practice attempt yet"}
                </p>
                <Link href={meta.href} className="mt-2 inline-flex min-h-[44px] items-center gap-1 font-bold text-accent dark:text-accent-light">
                  {unitDone ? `Unit complete — try official-format ${meta.label} practice` : `${meta.label} practice`}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {(() => {
          const daily = dailyExamWord(today());
          const answered = save.dailyWordDate === today();
          const exam = daily.lesson.exam as ExamTag;
          return (
            <div className="mt-4 rounded-xl border-2 border-dashed border-amber-400 p-3">
              <p className="text-xs font-extrabold uppercase tracking-wide text-amber-600">
                Daily exam word · {EXAM_META[exam].label} · {daily.lesson.skill}
              </p>
              <p className="mt-1 text-lg font-extrabold text-ink dark:text-inkDark">
                What does “{daily.item.en}” mean?
                <button type="button" onClick={() => speak(daily.item.en)} aria-label="Listen to the daily word" className="ml-2 inline-flex min-h-[44px] items-center text-accent dark:text-accent-light">
                  <Volume2 className="h-5 w-5" />
                </button>
              </p>
              {answered ? (
                <p className="mt-1 font-bold text-ink dark:text-inkDark" role="status">
                  {save.dailyWordCorrect ? "Correct! +10 XP earned. Come back tomorrow." : `Answer: ${daily.item.ne} — come back tomorrow for a new word.`}
                </p>
              ) : (
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {daily.options.map((o) => (
                    <button key={o} type="button" onClick={() => {
                      const correct = o === daily.item.ne;
                      setDailyPick(o);
                      setSave((prev) => prev ? {
                        ...prev,
                        dailyWordDate: today(),
                        dailyWordCorrect: correct,
                        xp: prev.xp + (correct ? 10 : 0),
                        dailyXp: { ...prev.dailyXp, [today()]: (prev.dailyXp[today()] || 0) + (correct ? 10 : 0) },
                        mistakes: correct ? prev.mistakes : [...new Set([...prev.mistakes, daily.item.en])].slice(-60),
                      } : prev);
                    }}
                      className={`min-h-[48px] rounded-xl border-2 border-b-4 px-3 font-bold ${dailyPick === o ? "border-accent bg-accent-tint dark:bg-accent-tintDark" : "border-line bg-surface dark:border-lineDark dark:bg-surfaceDark"} text-ink dark:text-inkDark`}>
                      {o}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })()}

        {(() => {
          const examMistake = ALL_LESSONS
            .filter((l) => l.exam)
            .flatMap((l) => l.items.map((item) => ({ item, lesson: l })))
            .find((x) => save.mistakes.includes(x.item.en));
          if (!examMistake) return null;
          const exam = examMistake.lesson.exam as ExamTag;
          return (
            <p className="mt-4 flex gap-2 rounded-xl bg-amber-100 p-3 text-sm font-semibold text-ink dark:bg-amber-900/40 dark:text-inkDark" role="status">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <span>
                Exam tip from your mistakes: revise “{examMistake.item.en}” ({EXAM_META[exam].label} · {examMistake.lesson.skill}).
                {" "}{EXAM_META[exam].tip} Use Review Mistakes above, then try{" "}
                <Link href={EXAM_META[exam].href} className="font-extrabold text-accent underline dark:text-accent-light">
                  official-format {EXAM_META[exam].label} practice
                </Link>.
              </span>
            </p>
          );
        })()}
      </section>

      {/* Learning path */}
      {UNITS.map((unit) => (
        <section key={unit.id} className="mt-8" aria-label={unit.title}>
          <div className="rounded-2xl p-4 text-white shadow" style={{ background: unit.color, boxShadow: `0 4px 0 ${unit.dark}` }}>
            <h2 className="font-display text-lg font-extrabold">{unit.title}</h2>
            <p className="text-sm opacity-90">{unit.desc} · <span lang="ne">{unit.titleNe}</span></p>
            {unit.examLabel && (
              <p className="mt-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wide">
                {unit.examLabel} exam unit
              </p>
            )}
          </div>
          {unit.examHref && unit.lessons.every((l) => save.completed[l.id]) && (
            <Link href={unit.examHref} className="mt-3 flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-b-4 border-accent-hover bg-accent px-4 text-center font-extrabold text-white active:translate-y-0.5">
              <Trophy className="h-5 w-5" /> Unit complete — recommended: official-format {unit.examLabel} practice <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          <div className="relative mt-2 flex flex-col items-center gap-5 py-4">
            {unit.lessons.map((l, i) => {
              const stars = save.completed[l.id] || 0;
              const unlocked = isUnlocked(l.id);
              const Icon = ICONS[l.icon] || Star;
              const offset = [0, -56, 0, 56][i % 4];
              const isNext = unlocked && !stars;
              return (
                <div key={l.id} className="flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
                  {isNext && (
                    <span className="eq-float mb-1 rounded-lg border-2 border-line bg-surface px-2 py-0.5 text-xs font-extrabold uppercase text-accent dark:border-lineDark dark:bg-surfaceDark dark:text-accent-light">
                      Start
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => startLesson(l)}
                    aria-label={`${l.title}${unlocked ? "" : " (locked)"}`}
                    className="flex h-[72px] w-[72px] items-center justify-center rounded-full text-white transition active:translate-y-1 disabled:cursor-not-allowed"
                    style={{
                      background: stars ? "#F59E0B" : unlocked ? unit.color : "#A8A29E",
                      boxShadow: `0 6px 0 ${stars ? "#B45309" : unlocked ? unit.dark : "#78716C"}`,
                    }}
                  >
                    {unlocked ? <Icon className="h-8 w-8" /> : <Lock className="h-7 w-7" />}
                  </button>
                  <span className="mt-1.5 max-w-[140px] text-center text-xs font-bold text-ink dark:text-inkDark">
                    {l.title}
                  </span>
                  {l.skill && (
                    <span className="max-w-[150px] text-center text-[10px] font-semibold text-muted dark:text-mutedDark">
                      {l.exam ? EXAM_META[l.exam].label + " · " : ""}{l.skill}
                    </span>
                  )}
                  {stars > 0 && (
                    <span className="flex gap-0.5" aria-label={`${stars} stars`}>
                      {[1, 2, 3].map((n) => (
                        <Star key={n} className={`h-3.5 w-3.5 ${n <= stars ? "text-amber-500" : "text-stone-300"}`} fill="currentColor" />
                      ))}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <p className="mt-8 text-center text-xs text-muted dark:text-mutedDark">
        Progress, XP and streak are saved on this device only. Original practice game — not affiliated with Duolingo.
      </p>

      {toast && (
        <div className="eq-pop fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-white shadow-lg dark:bg-inkDark dark:text-ink">
          {toast}
        </div>
      )}
    </div>
  );
}

function LessonPlayer({
  lesson, hearts, review, onLoseHeart, onFinish, onExit,
}: {
  lesson: GameLesson;
  hearts: number;
  review: boolean;
  onLoseHeart: () => void;
  onFinish: (r: { correct: number; total: number; missed: string[]; xpEarned: number }) => void;
  onExit: () => void;
}) {
  const questions = useMemo(() => buildQuestions(lesson), [lesson]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState("");
  const [typed, setTyped] = useState("");
  const [bank, setBank] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [matchPick, setMatchPick] = useState("");
  const [feedback, setFeedback] = useState<null | { ok: boolean; msg: string }>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [listening, setListening] = useState(false);
  const finishedRef = useRef(false);

  const q: Question | undefined = questions[idx];
  const total = questions.length;
  const xpEarned = correctCount * 2 + (done ? 10 : 0);

  useEffect(() => {
    setPicked(""); setTyped(""); setBank([]); setMatched([]); setMatchPick(""); setFeedback(null);
    if (q?.kind === "listen") {
      const t = window.setTimeout(() => speak(q.item.en), 350);
      return () => window.clearTimeout(t);
    }
  }, [idx]); // eslint-disable-line react-hooks/exhaustive-deps

  const check = useCallback(() => {
    if (!q || feedback) return;
    let ok = false;
    if (q.kind === "mcq" || q.kind === "fill") ok = picked === q.answer;
    else if (q.kind === "listen") ok = norm(typed) === norm(q.answer);
    else if (q.kind === "translate") ok = norm(bank.join(" ")) === norm(q.answer);
    else if (q.kind === "match") ok = matched.length === (q.pairs?.length || 0);
    else if (q.kind === "speak") ok = norm(typed) === norm(q.answer) || typed === "__said__";

    if (ok) {
      setCorrectCount((c) => c + 1);
      setFeedback({ ok: true, msg: ["Great job!", "Excellent!", "Perfect!", "Well done!"][idx % 4] });
    } else {
      setMissed((m) => [...m, q.item.en]);
      if (!review) onLoseHeart();
      setFeedback({
        ok: false,
        msg: q.kind === "match"
          ? "Match all pairs to continue."
          : `Correct answer: ${q.kind === "mcq" ? q.answer : q.kind === "fill" ? q.answer : q.answer}`,
      });
    }
  }, [q, feedback, picked, typed, bank, matched, idx, review, onLoseHeart]);

  const next = () => {
    if (idx + 1 >= total) {
      if (!finishedRef.current) {
        finishedRef.current = true;
        onFinish({ correct: correctCount, total, missed, xpEarned: correctCount * 2 + 10 });
      }
      setDone(true);
    } else {
      setIdx(idx + 1);
    }
  };

  const startSpeak = () => {
    const SR = (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown });
    const Rec = (SR.SpeechRecognition || SR.webkitSpeechRecognition) as
      | (new () => { lang: string; start: () => void; onresult: ((e: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null })
      | undefined;
    if (!Rec) { setTyped("__said__"); return; }
    try {
      const rec = new Rec();
      rec.lang = "en-US";
      setListening(true);
      let settled = false;
      const settle = (value?: string) => {
        if (settled) return;
        settled = true;
        setListening(false);
        if (value !== undefined) setTyped(value);
      };
      rec.onresult = (e) => settle(e.results[0][0].transcript);
      rec.onend = () => settle();
      rec.onerror = () => settle("__said__");
      // Some browsers never fire onend/onerror without a mic — never hang.
      window.setTimeout(() => settle("__said__"), 8000);
      rec.start();
    } catch {
      setListening(false);
      setTyped("__said__");
    }
  };

  if (done) {
    const stars = correctCount === total ? 3 : correctCount >= total - 1 ? 2 : 1;
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-14 text-center">
        <style>{`@keyframes eq-pop{0%{transform:scale(.5)}60%{transform:scale(1.2)}100%{transform:scale(1)}} .eq-pop{animation:eq-pop .45s ease}`}</style>
        <div className="eq-pop mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-500 text-white shadow-lg">
          <Trophy className="h-12 w-12" />
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-ink dark:text-inkDark">Lesson complete!</h1>
        <div className="mt-2 flex justify-center gap-1">
          {[1, 2, 3].map((n) => (
            <Star key={n} className={`h-8 w-8 ${n <= stars ? "text-amber-500" : "text-stone-300"}`} fill="currentColor" />
          ))}
        </div>
        <div className="mx-auto mt-6 grid max-w-sm grid-cols-3 gap-3">
          <div className="rounded-2xl border-2 border-amber-300 p-3">
            <p className="text-xs font-bold uppercase text-amber-600">XP earned</p>
            <p className="text-2xl font-extrabold text-ink dark:text-inkDark">+{xpEarned}</p>
          </div>
          <div className="rounded-2xl border-2 border-teal-300 p-3">
            <p className="text-xs font-bold uppercase text-teal-600">Correct</p>
            <p className="text-2xl font-extrabold text-ink dark:text-inkDark">{correctCount}/{total}</p>
          </div>
          <div className="rounded-2xl border-2 border-sky-300 p-3">
            <p className="text-xs font-bold uppercase text-sky-600">Gems</p>
            <p className="text-2xl font-extrabold text-ink dark:text-inkDark">+{review ? 2 : 5 + stars * 2}</p>
          </div>
        </div>
        {missed.length > 0 && (
          <p className="mt-4 text-sm text-muted dark:text-mutedDark">
            Review later: {[...new Set(missed)].join(", ")}
          </p>
        )}
        {lesson.exam && (
          <Link
            href={EXAM_META[lesson.exam].href}
            className="mt-8 flex min-h-[52px] w-full max-w-sm items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-accent px-6 font-extrabold text-accent active:translate-y-0.5 dark:text-accent-light"
          >
            Next: official-format {EXAM_META[lesson.exam].label} practice <ArrowRight className="h-4 w-4" />
          </Link>
        )}
        <button
          type="button"
          onClick={onExit}
          className="mt-4 min-h-[52px] w-full max-w-sm rounded-2xl border-b-4 border-accent-hover bg-accent px-6 text-lg font-extrabold uppercase tracking-wide text-white active:translate-y-0.5"
        >
          Continue
        </button>
      </div>
    );
  }

  if (!q) return null;
  const canCheck =
    q.kind === "mcq" || q.kind === "fill" ? Boolean(picked)
    : q.kind === "match" ? matched.length === (q.pairs?.length || 0)
    : q.kind === "translate" ? bank.length > 0
    : Boolean(typed);

  const optionBtn = (label: string, selected: boolean, onClick: () => void, extra = "") => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`min-h-[52px] rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-base font-bold transition active:translate-y-0.5 ${
        selected
          ? "border-accent bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light"
          : "border-line bg-surface text-ink hover:bg-sand dark:border-lineDark dark:bg-surfaceDark dark:text-inkDark dark:hover:bg-sandDark"
      } ${extra}`}
    >
      {label}
    </button>
  );

  return (
    <div className="mx-auto flex min-h-[70dvh] w-full max-w-xl flex-col px-4 pb-40 pt-4">
      <style>{`
        @keyframes eq-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
        @keyframes eq-pop{0%{transform:scale(.7)}60%{transform:scale(1.12)}100%{transform:scale(1)}}
        .eq-shake{animation:eq-shake .3s ease}.eq-pop{animation:eq-pop .35s ease}
      `}</style>

      {/* Top bar */}
      <div className="flex items-center gap-3">
        <button type="button" onClick={onExit} aria-label="Exit lesson" className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-muted hover:bg-sand dark:text-mutedDark dark:hover:bg-sandDark">
          <X className="h-6 w-6" />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-sand dark:bg-sandDark" role="progressbar" aria-valuenow={idx} aria-valuemax={total}>
          <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${(idx / total) * 100}%` }} />
        </div>
        <span className="flex items-center gap-1 font-extrabold text-rose-600">
          <Heart className="h-5 w-5" fill="currentColor" /> {hearts}
        </span>
      </div>

      <p className="mt-5 text-xs font-extrabold uppercase tracking-wider text-muted dark:text-mutedDark">
        {lesson.title} · {idx + 1}/{total}
        {lesson.skill ? ` · ${lesson.exam ? EXAM_META[lesson.exam].label + " " : ""}${lesson.skill}` : ""}
      </p>

      <div className={feedback && !feedback.ok ? "eq-shake" : ""}>
        {q.kind === "mcq" && (
          <>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink dark:text-inkDark">
              What does “{q.item.en}” mean?
            </h2>
            <button type="button" onClick={() => speak(q.item.en)} className="mt-2 flex min-h-[44px] items-center gap-2 font-bold text-accent dark:text-accent-light">
              <Volume2 className="h-5 w-5" /> Listen
            </button>
            <div className="mt-4 grid gap-3">
              {q.options?.map((o) => optionBtn(o, picked === o, () => setPicked(o)))}
            </div>
          </>
        )}

        {q.kind === "fill" && (
          <>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink dark:text-inkDark">Fill in the blank</h2>
            <p className="mt-3 rounded-2xl bg-sand p-4 text-lg font-semibold text-ink dark:bg-sandDark dark:text-inkDark">
              {q.item.sentence}
            </p>
            <p className="mt-2 text-sm text-muted dark:text-mutedDark">Hint: <span lang="ne">{q.item.ne}</span></p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {q.options?.map((o) => optionBtn(o, picked === o, () => setPicked(o), "text-center"))}
            </div>
          </>
        )}

        {q.kind === "listen" && (
          <>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink dark:text-inkDark">Listen and type</h2>
            <p className="mt-1 text-sm text-muted dark:text-mutedDark">सुन्नुहोस् र अंग्रेजीमा लेख्नुहोस्</p>
            <button
              type="button"
              onClick={() => speak(q.item.en)}
              aria-label="Play sound"
              className="mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-full bg-accent text-white shadow-lg active:translate-y-1 dark:bg-accent-light dark:text-[#042F2E]"
              style={{ boxShadow: "0 6px 0 #115E59" }}
            >
              <Volume2 className="h-11 w-11" />
            </button>
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Type what you hear…"
              aria-label="Type what you hear"
              className="mt-6 min-h-[52px] w-full rounded-2xl border-2 border-line bg-surface px-4 text-lg font-semibold text-ink outline-none focus:border-accent dark:border-lineDark dark:bg-surfaceDark dark:text-inkDark"
            />
          </>
        )}

        {q.kind === "speak" && (
          <>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink dark:text-inkDark">Say this out loud</h2>
            <p className="mt-3 rounded-2xl bg-sand p-4 text-center text-2xl font-extrabold text-ink dark:bg-sandDark dark:text-inkDark">
              {q.item.en}
            </p>
            <p className="mt-2 text-center text-sm text-muted dark:text-mutedDark" lang="ne">{q.item.ne}</p>
            <div className="mt-6 flex justify-center gap-3">
              <button type="button" onClick={() => speak(q.item.en)} className="flex min-h-[52px] items-center gap-2 rounded-2xl border-2 border-b-4 border-line px-5 font-bold text-accent dark:border-lineDark dark:text-accent-light">
                <Volume2 className="h-5 w-5" /> Listen
              </button>
              <button type="button" onClick={startSpeak} className={`flex min-h-[52px] items-center gap-2 rounded-2xl border-b-4 px-5 font-extrabold text-white active:translate-y-0.5 ${listening ? "animate-pulse bg-rose-500" : "bg-accent"}`}>
                <Mic className="h-5 w-5" /> {listening ? "Listening…" : "Tap and speak"}
              </button>
            </div>
            {typed && typed !== "__said__" && (
              <p className="mt-4 text-center font-semibold text-ink dark:text-inkDark">You said: “{typed}”</p>
            )}
            {typed === "__said__" && (
              <p className="mt-4 text-center font-semibold text-ink dark:text-inkDark">Good — tap Check when ready.</p>
            )}
          </>
        )}

        {q.kind === "match" && q.pairs && (
          <>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink dark:text-inkDark">Match the pairs</h2>
            <p className="mt-1 text-sm text-muted dark:text-mutedDark">English word ↔ नेपाली अर्थ</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="grid gap-3">
                {q.pairs.map((p) => {
                  const donePair = matched.includes(p.en);
                  return optionBtn(p.en, matchPick === p.en, () => { if (!donePair) setMatchPick(p.en); },
                    donePair ? "opacity-40 border-teal-500 bg-teal-50 dark:bg-teal-900/30" : "");
                })}
              </div>
              <div className="grid gap-3">
                {[...q.pairs].reverse().map((p) => {
                  const donePair = matched.includes(p.en);
                  return (
                    <button
                      key={p.ne}
                      type="button"
                      disabled={donePair}
                      onClick={() => {
                        if (matchPick === p.en) {
                          setMatched((m) => [...m, p.en]);
                          setMatchPick("");
                        } else if (matchPick) {
                          setMatchPick("");
                        }
                      }}
                      className={`min-h-[52px] rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-base font-bold transition active:translate-y-0.5 ${
                        donePair
                          ? "border-teal-500 bg-teal-50 opacity-40 dark:bg-teal-900/30"
                          : "border-line bg-surface text-ink hover:bg-sand dark:border-lineDark dark:bg-surfaceDark dark:text-inkDark dark:hover:bg-sandDark"
                      }`}
                    >
                      {p.ne}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {q.kind === "translate" && q.words && (
          <>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink dark:text-inkDark">Build the sentence</h2>
            <p className="mt-1 text-sm text-muted dark:text-mutedDark">
              Word: <strong>{q.item.en}</strong> · <span lang="ne">{q.item.ne}</span> — tap words in order
            </p>
            <div className="mt-4 flex min-h-[60px] flex-wrap gap-2 rounded-2xl border-b-2 border-line p-3 dark:border-lineDark">
              {bank.map((w, i) => (
                <button key={i} type="button" onClick={() => setBank(bank.filter((_, j) => j !== i))}
                  className="min-h-[44px] rounded-xl border-2 border-b-4 border-accent bg-accent-tint px-3 font-bold text-accent dark:bg-accent-tintDark dark:text-accent-light">
                  {w}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {q.words.map((w, i) => {
                const usedCount = bank.filter((b) => b === w).length;
                const totalCount = q.words!.filter((x) => x === w).length;
                const used = usedCount >= totalCount;
                return (
                  <button key={i} type="button" disabled={used}
                    onClick={() => setBank([...bank, w])}
                    className="min-h-[44px] rounded-xl border-2 border-b-4 border-line bg-surface px-3 font-bold text-ink transition active:translate-y-0.5 disabled:opacity-30 dark:border-lineDark dark:bg-surfaceDark dark:text-inkDark">
                    {w}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Feedback / check bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/97 px-4 py-4 backdrop-blur dark:border-lineDark dark:bg-paperDark/97">
        <div className="mx-auto max-w-xl">
          {feedback ? (
            <div className={`eq-pop rounded-2xl p-4 ${feedback.ok ? "bg-okBg dark:bg-okBgDark" : "bg-errBg dark:bg-errBgDark"}`} role="status">
              <p className={`flex items-center gap-2 text-lg font-extrabold ${feedback.ok ? "text-okText dark:text-okTextDark" : "text-errText dark:text-errTextDark"}`}>
                {feedback.ok ? <Check className="h-6 w-6" /> : <X className="h-6 w-6" />}
                {feedback.ok ? feedback.msg : "Not quite"}
              </p>
              {!feedback.ok && <p className="mt-1 font-semibold text-ink dark:text-inkDark">{feedback.msg}</p>}
              <button
                type="button"
                onClick={next}
                className={`mt-3 flex min-h-[52px] w-full items-center justify-center gap-1 rounded-2xl border-b-4 px-6 text-lg font-extrabold uppercase tracking-wide text-white active:translate-y-0.5 ${
                  feedback.ok ? "border-accent-hover bg-accent" : "border-rose-700 bg-rose-500"
                }`}
              >
                Continue <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!canCheck}
              onClick={check}
              className="min-h-[52px] w-full rounded-2xl border-b-4 border-accent-hover bg-accent px-6 text-lg font-extrabold uppercase tracking-wide text-white transition active:translate-y-0.5 disabled:border-stone-300 disabled:bg-stone-300 disabled:text-stone-500 dark:disabled:border-stone-700 dark:disabled:bg-stone-700"
            >
              Check
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
