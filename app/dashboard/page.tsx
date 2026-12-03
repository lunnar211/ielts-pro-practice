"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  currentStreak,
  formatBand,
  formatDate,
  loadLocalAttempts,
  MODULE_LABELS,
  parseSupabaseAttempt,
  weakQuestionTypes,
  type Attempt,
} from "@/lib/attempts";
import { overallBand } from "@/lib/bands";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const TARGET_KEY = "ielts-target-band";
const MODULES = ["listening", "reading", "writing", "speaking"] as const;

export default function DashboardPage() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [targetBand, setTargetBand] = useState(7.0);
  const [targetSaved, setTargetSaved] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      // The target band lives on this device (there is no sign-in).
      try {
        const stored = window.localStorage.getItem(TARGET_KEY);
        if (stored) {
          const parsed = Number(stored);
          if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 9) {
            setTargetBand(parsed);
          }
        }
      } catch {
        // localStorage unavailable — keep the default.
      }

      if (isSupabaseConfigured()) {
        try {
          const supabase = createClient();
          const {
            data: { session },
          } = await supabase.auth.getSession();
          if (session?.user) {
            const [attemptRows, profile] = await Promise.all([
              supabase
                .from("test_attempts")
                .select("*")
                .eq("user_id", session.user.id)
                .order("created_at", { ascending: false }),
              supabase
                .from("profiles")
                .select("target_band")
                .eq("id", session.user.id)
                .maybeSingle(),
            ]);
            if (cancelled) return;
            if (!attemptRows.error && attemptRows.data) {
              const remote = (
                attemptRows.data as Record<string, unknown>[]
              ).map(parseSupabaseAttempt);
              // Logged-in users also keep device-only attempts (saved
              // while logged out, or when the account save failed) —
              // show both, newest first. The two stores are disjoint by
              // construction (an attempt is saved to exactly one), so no
              // dedupe is needed.
              const merged = [...remote, ...loadLocalAttempts()].sort((a, b) =>
                a.createdAt < b.createdAt ? 1 : -1
              );
              setAttempts(merged);
            }
            const profileBand = Number(
              (profile.data as { target_band?: unknown } | null)?.target_band
            );
            if (Number.isFinite(profileBand) && profileBand >= 0 && profileBand <= 9) {
              setTargetBand(profileBand);
            }
            setLoading(false);
            return;
          }
        } catch {
          // Fall through to device-only attempts below.
        }
      }

      if (!cancelled) {
        setAttempts(loadLocalAttempts());
        setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const saveTargetBand = async (value: number) => {
    setTargetBand(value);
    setTargetSaved(null);
    try {
      window.localStorage.setItem(TARGET_KEY, String(value));
    } catch {
      // Saving locally failed; the Supabase save below may still work.
    }
    if (isSupabaseConfigured()) {
      try {
        const supabase = createClient();
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          const { error } = await supabase
            .from("profiles")
            .update({ target_band: value })
            .eq("id", session.user.id);
          setTargetSaved(
            error ? "Could not save to your account — saved on this device." : "Target band saved."
          );
          return;
        }
      } catch {
        // Keep the local copy.
      }
    }
    setTargetSaved("Target band saved on this device.");
  };

  const moduleAttempts = useMemo(
    () => attempts.filter((attempt) => attempt.module !== "mock"),
    [attempts]
  );
  const mockAttempts = useMemo(
    () => attempts.filter((attempt) => attempt.module === "mock"),
    [attempts]
  );

  // Latest overall band: prefer a completed full mock; otherwise combine the
  // newest attempt of each module for the same test, when all four exist.
  const latestOverall = useMemo((): number | null => {
    if (mockAttempts.length > 0 && mockAttempts[0].band !== null) {
      return mockAttempts[0].band;
    }
    const newestByModule = new Map<string, Attempt>();
    const newestByTest = new Map<string, Map<string, Attempt>>();
    for (const attempt of moduleAttempts) {
      if (!newestByModule.has(attempt.module)) newestByModule.set(attempt.module, attempt);
      const byTest =
        newestByTest.get(attempt.testId) ?? new Map<string, Attempt>();
      if (!byTest.has(attempt.module)) byTest.set(attempt.module, attempt);
      newestByTest.set(attempt.testId, byTest);
    }
    for (const byTest of newestByTest.values()) {
      const bands = MODULES.map((module) => byTest.get(module)?.band ?? null);
      if (bands.every((band) => band !== null)) {
        return overallBand(
          bands[0] as number,
          bands[1] as number,
          bands[2] as number,
          bands[3] as number
        );
      }
    }
    return null;
  }, [moduleAttempts, mockAttempts]);

  const chartData = useMemo(
    () =>
      [...moduleAttempts]
        .filter((attempt) => attempt.band !== null)
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
        .map((attempt) => ({
          date: formatDate(attempt.createdAt),
          band: attempt.band as number,
          label: `${MODULE_LABELS[attempt.module]} · ${attempt.testId}`,
        })),
    [moduleAttempts]
  );

  const weakTypes = useMemo(() => weakQuestionTypes(moduleAttempts), [moduleAttempts]);
  const streak = useMemo(() => currentStreak(attempts), [attempts]);
  const bestBand = useMemo(
    () =>
      moduleAttempts.reduce<number | null>(
        (best, attempt) =>
          attempt.band !== null && (best === null || attempt.band > best)
            ? attempt.band
            : best,
        null
      ),
    [moduleAttempts]
  );

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-bold text-ink dark:text-inkDark">Dashboard</h1>
        <p className="mt-3 text-muted dark:text-mutedDark">Loading your progress…</p>
      </div>
    );
  }

  if (attempts.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-bold text-ink dark:text-inkDark">Dashboard</h1>
        <div className="mt-6 rounded-2xl border border-line bg-surface p-8 text-center dark:border-lineDark dark:bg-surfaceDark">
          <p className="text-lg font-semibold text-ink dark:text-inkDark">
            No attempts yet — take a practice test
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted dark:text-mutedDark">
            Your band history, weakest question types and streak will appear
            here after your first Listening, Reading, Writing or Speaking test.
          </p>
          <Link
            href="/practice"
            className="btn-primary mt-5"
          >
            Go to Practice
          </Link>
        </div>
        <TargetBandCard
          targetBand={targetBand}
          savedMessage={targetSaved}
          onSave={(value) => void saveTargetBand(value)}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold text-ink dark:text-inkDark">Dashboard</h1>
      <p className="mt-1 text-sm text-muted dark:text-mutedDark">
        Your attempts appear here after you finish a test. Everything is
        free — no account needed.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Latest overall band" value={formatBand(latestOverall)} />
        <StatCard label="Best module band" value={formatBand(bestBand)} />
        <StatCard label="Day streak" value={String(streak)} />
        <StatCard label="Attempts" value={String(attempts.length)} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-5 lg:col-span-2 dark:border-lineDark dark:bg-surfaceDark">
          <h2 className="text-lg font-semibold text-ink dark:text-inkDark">
            Band progress over time
          </h2>
          {chartData.length === 0 ? (
            <p className="mt-3 text-sm text-muted dark:text-mutedDark">
              No band scores to chart yet.
            </p>
          ) : (
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#D6D3D1" opacity={0.4} />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 9]} ticks={[0, 3, 5, 6, 7, 8, 9]} tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => [`Band ${Number(value).toFixed(1)}`, "Band"]}
                    labelFormatter={(label) => String(label)}
                  />
                  <Line
                    type="monotone"
                    dataKey="band"
                    stroke="#0F766E"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          <p className="mt-2 text-xs text-muted dark:text-mutedDark">
            One point per module attempt, oldest to newest. Full mock attempts
            are shown in the history below, not in this chart.
          </p>
        </div>

        <TargetBandCard
          targetBand={targetBand}
          savedMessage={targetSaved}
          onSave={(value) => void saveTargetBand(value)}
        />
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark">
        <h2 className="text-lg font-semibold text-ink dark:text-inkDark">
          Weak question types
        </h2>
        {weakTypes.length === 0 ? (
          <p className="mt-3 text-sm text-muted dark:text-mutedDark">
            No incorrect answers recorded yet — or your Listening and Reading
            attempts have no per-question detail. Keep practising and this list
            will show where you lose the most marks.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {weakTypes.slice(0, 5).map((entry) => (
              <li key={entry.type} className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-ink dark:text-inkDark">
                  {entry.type}
                </span>
                <span className="text-muted dark:text-mutedDark">
                  {entry.missed} missed of {entry.attempted} attempted
                  {entry.unanswered > 0
                    ? ` · ${entry.unanswered} unanswered`
                    : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark">
        <h2 className="text-lg font-semibold text-ink dark:text-inkDark">Test history</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-96 text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted dark:border-lineDark dark:text-mutedDark">
                <th className="py-2 pr-3 font-medium">Date</th>
                <th className="py-2 pr-3 font-medium">Test</th>
                <th className="py-2 pr-3 font-medium">Module</th>
                <th className="py-2 pr-3 font-medium">Band</th>
                <th className="py-2 font-medium">Details</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((attempt) => (
                <tr
                  key={attempt.id}
                  className="border-b border-line last:border-0 dark:border-lineDark"
                >
                  <td className="py-2 pr-3">{formatDate(attempt.createdAt)}</td>
                  <td className="py-2 pr-3">{attempt.testId}</td>
                  <td className="py-2 pr-3">{MODULE_LABELS[attempt.module]}</td>
                  <td className="py-2 pr-3 font-mono font-semibold">
                    {formatBand(attempt.band)}
                  </td>
                  <td className="py-2">
                    <Link
                      href={`/dashboard/attempt/${encodeURIComponent(attempt.id)}`}
                      className="font-medium text-accent hover:underline dark:text-accent-light"
                    >
                      View result
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark">
      <p className="text-sm text-muted dark:text-mutedDark">{label}</p>
      <p className="mt-1 font-mono text-3xl font-bold text-ink dark:text-inkDark">
        {value}
      </p>
    </div>
  );
}

function TargetBandCard({
  targetBand,
  savedMessage,
  onSave,
}: {
  targetBand: number;
  savedMessage: string | null;
  onSave: (value: number) => void;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5 dark:border-lineDark dark:bg-surfaceDark">
      <h2 className="text-lg font-semibold text-ink dark:text-inkDark">
        Target band tracker
      </h2>
      <p className="mt-2 text-sm text-muted dark:text-mutedDark">
        Your target band is <strong className="font-mono">{targetBand.toFixed(1)}</strong>.
        Change it any time — it is saved on this device.
      </p>
      <label htmlFor="target-band" className="mt-4 block text-sm font-medium">
        Target band (0–9)
      </label>
      <input
        id="target-band"
        type="number"
        min={0}
        max={9}
        step={0.5}
        value={targetBand}
        onChange={(event) => {
          const value = Number(event.target.value);
          if (Number.isFinite(value) && value >= 0 && value <= 9) onSave(value);
        }}
        className="mt-1 w-32 rounded-[10px] border border-line bg-surface px-3 py-2 font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring dark:border-lineDark dark:bg-sandDark"
      />
      {savedMessage && (
        <p className="mt-2 text-sm text-muted dark:text-mutedDark">{savedMessage}</p>
      )}
    </div>
  );
}
