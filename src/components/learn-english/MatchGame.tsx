"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Timer, Trophy } from "lucide-react";
import type { MATCH_PAIRS } from "@/lib/learn-english";

type Pair = (typeof MATCH_PAIRS)[number];

interface Card {
  id: number;
  pairId: number;
  text: string;
  kind: "base" | "past";
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeck(pairs: Pair[]): Card[] {
  const cards: Card[] = [];
  pairs.forEach((pair, i) => {
    cards.push({ id: i * 2, pairId: i, text: pair.base, kind: "base" });
    cards.push({ id: i * 2 + 1, pairId: i, text: pair.past, kind: "past" });
  });
  return shuffle(cards);
}

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/**
 * Match Game — flip cards to pair each base verb with its past form.
 * 24 cards (12 pairs), face-down until tapped. A matching pair stays
 * face-up in green; a wrong pair flips back after ~800ms. The timer
 * counts up from the first tap and stops when all 12 pairs are found.
 */
export default function MatchGame({ pairs }: { pairs: Pair[] }) {
  const total = pairs.length;
  const [deck, setDeck] = useState<Card[]>(() => buildDeck(pairs));
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [lock, setLock] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const flipBackRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finished = matched.length === total;

  // Shuffle on the client after mount (keeps server HTML identical).
  useEffect(() => {
    setDeck(buildDeck(pairs));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (started && !finished) {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [started, finished]);

  useEffect(() => {
    return () => {
      if (flipBackRef.current) clearTimeout(flipBackRef.current);
    };
  }, []);

  const playAgain = useCallback(() => {
    if (flipBackRef.current) clearTimeout(flipBackRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    setDeck(buildDeck(pairs));
    setFlipped([]);
    setMatched([]);
    setLock(false);
    setSeconds(0);
    setStarted(false);
  }, [pairs]);

  function tap(card: Card) {
    if (lock || finished) return;
    if (flipped.includes(card.id) || matched.includes(card.pairId)) return;
    if (!started) setStarted(true);

    const nextFlipped = [...flipped, card.id];
    setFlipped(nextFlipped);
    if (nextFlipped.length < 2) return;

    const [firstId, secondId] = nextFlipped;
    const first = deck.find((c) => c.id === firstId);
    const second = deck.find((c) => c.id === secondId);
    if (!first || !second) return;

    if (first.pairId === second.pairId) {
      setMatched((m) => [...m, first.pairId]);
      setFlipped([]);
    } else {
      setLock(true);
      flipBackRef.current = setTimeout(() => {
        setFlipped([]);
        setLock(false);
      }, 800);
    }
  }

  if (finished) {
    return (
      <div className="card-sand text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
          <Trophy className="h-7 w-7" aria-hidden />
        </span>
        <h2 className="mt-4 text-2xl font-extrabold text-ink dark:text-inkDark">You matched them all!</h2>
        <p className="mt-2 text-lg text-muted dark:text-mutedDark">
          <span className="font-bold text-ink dark:text-inkDark">12 out of 12 pairs</span> in{" "}
          <span className="font-bold text-ink dark:text-inkDark">{formatTime(seconds)}</span>.
        </p>
        <button type="button" onClick={playAgain} className="btn-primary mt-5">
          <RotateCcw className="h-4 w-4" aria-hidden /> Play again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold text-ink dark:text-inkDark">
          Matches found: {matched.length} / {total}
        </p>
        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted dark:text-mutedDark">
          <Timer className="h-4 w-4" aria-hidden /> {formatTime(seconds)}
        </p>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand dark:bg-sandDark" aria-hidden>
        <div
          className="h-full rounded-full bg-accent dark:bg-accent-light"
          style={{ width: `${(matched.length / total) * 100}%` }}
        />
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3" role="group" aria-label="Memory cards">
        {deck.map((card) => {
          const isFlipped = flipped.includes(card.id);
          const isMatched = matched.includes(card.pairId);
          const faceUp = isFlipped || isMatched;
          return (
            <button
              key={card.id}
              type="button"
              disabled={faceUp || lock}
              onClick={() => tap(card)}
              aria-label={faceUp ? `${card.text} (${card.kind} form)` : "Hidden card"}
              className={`flex min-h-[64px] items-center justify-center rounded-xl border px-2 py-3 text-center text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-accent-ring sm:min-h-[76px] sm:text-lg ${
                isMatched
                  ? "border-okBorder bg-okBg text-okText dark:border-okBorderDark dark:bg-okBgDark dark:text-okTextDark"
                  : faceUp
                    ? "border-accent bg-accent-tint text-ink dark:border-accent-light dark:bg-accent-tintDark dark:text-inkDark"
                    : "border-line bg-surface text-muted hover:border-accent dark:border-lineDark dark:bg-surfaceDark dark:text-mutedDark dark:hover:border-accent-light"
              }`}
            >
              {faceUp ? card.text : "?"}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-muted dark:text-mutedDark">
        Tap a card to flip it. Find the past form for each base verb — go with went, eat with ate.
      </p>
    </div>
  );
}
