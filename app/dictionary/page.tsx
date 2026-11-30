"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Lightbulb,
  RotateCcw,
  Search,
  Trophy,
  Volume2,
  X,
} from "lucide-react";
import {
  SYNONYM_TOPICS,
  SYNONYM_WORDS,
  buildQuizQuestions,
  searchWords,
  wordOfTheDay,
  type QuizQuestion,
  type SynonymWord,
} from "@/lib/synonyms";

const PAGE_SIZE = 15;
const QUIZ_COUNT = 10;

type LevelFilter = "All" | "Beginner" | "Intermediate";
type ViewMode = "dictionary" | "quiz";

function speak(word: string): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  window.speechSynthesis.speak(utterance);
}

function sortWords(words: SynonymWord[], beginnerMode: boolean): SynonymWord[] {
  if (!beginnerMode) return words;
  return [...words].sort((a, b) => {
    if (a.level === b.level) return 0;
    return a.level === "Beginner" ? -1 : 1;
  });
}

function WordCard({
  word,
  beginnerMode,
  highlight,
}: {
  word: SynonymWord;
  beginnerMode: boolean;
  highlight?: boolean;
}) {
  return (
    <article
      className={`rounded-lg border p-5 ${
        highlight
          ? "border-brand-600/40 bg-brand-50 dark:border-brand-400/40 dark:bg-brand-950/40"
          : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3
            className={`font-bold text-slate-900 dark:text-white ${
              beginnerMode ? "text-2xl" : "text-xl"
            }`}
          >
            {word.word}
          </h3>
          {!beginnerMode && (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {word.pos} · {word.level}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => speak(word.word)}
          aria-label={`Hear ${word.word}`}
          className="rounded-full border border-slate-300 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Volume2 className="h-4 w-4" />
        </button>
      </div>
      <p className={`mt-3 text-slate-700 dark:text-slate-300 ${beginnerMode ? "text-lg" : ""}`}>
        {word.meaning}
      </p>
      <p className={`mt-1 text-slate-600 dark:text-slate-400 ${beginnerMode ? "text-lg" : ""}`}>
        {word.nepali}
      </p>
      <p className={`mt-3 ${beginnerMode ? "text-lg" : "text-sm"}`}>
        <span className="font-semibold text-green-700 dark:text-green-400">Same words: </span>
        <span className="text-slate-700 dark:text-slate-300">{word.synonyms.join(", ")}</span>
      </p>
      {!beginnerMode && word.antonym !== "" && (
        <p className="mt-1 text-sm">
          <span className="font-semibold text-red-700 dark:text-red-400">Opposite: </span>
          <span className="text-slate-700 dark:text-slate-300">{word.antonym}</span>
        </p>
      )}
      <p
        className={`mt-3 italic text-slate-600 dark:text-slate-400 ${
          beginnerMode ? "text-lg" : "text-sm"
        }`}
      >
        “{word.example}”
      </p>
    </article>
  );
}

function scoreMessage(score: number): string {
  if (score === 10) return "Excellent!";
  if (score >= 8) return "Very good!";
  if (score >= 6) return "Good!";
  return "Read the words again and try once more.";
}

export default function DictionaryPage() {
  const [mode, setMode] = useState<ViewMode>("dictionary");
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(SYNONYM_TOPICS[0]);
  const [level, setLevel] = useState<LevelFilter>("All");
  const [beginnerMode, setBeginnerMode] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const todayWord = useMemo(() => wordOfTheDay(), []);
  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    [],
  );

  const isSearching = query.trim() !== "";

  const searchResults = useMemo(
    () => (isSearching ? sortWords(searchWords(query), beginnerMode) : []),
    [query, isSearching, beginnerMode],
  );

  const browseWords = useMemo(() => {
    const inTopic = SYNONYM_WORDS.filter((w) => w.topic === topic);
    const byLevel = level === "All" ? inTopic : inTopic.filter((w) => w.level === level);
    return sortWords(byLevel, beginnerMode);
  }, [topic, level, beginnerMode]);

  const shownWords = isSearching ? searchResults : browseWords;
  const visibleWords = shownWords.slice(0, visibleCount);

  function startQuiz(): void {
    setQuestions(buildQuizQuestions(QUIZ_COUNT));
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
    setMode("quiz");
  }

  function pickOption(option: string): void {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    if (option === questions[questionIndex].answer) {
      setScore((s) => s + 1);
    }
  }

  function nextQuestion(): void {
    if (questionIndex + 1 >= questions.length) {
      setQuizFinished(true);
    } else {
      setQuestionIndex((i) => i + 1);
      setSelectedOption(null);
    }
  }

  const currentQuestion = questions[questionIndex];
  const targetWord = useMemo(() => {
    if (!currentQuestion) return "";
    const match = currentQuestion.question.match(/“(.+?)”/);
    return match ? match[1] : "";
  }, [currentQuestion]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Synonyms Dictionary</h1>
      <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-300">
        Find a better word. Learn synonyms for IELTS Writing and Speaking.
      </p>

      {/* Dictionary / Quiz switch */}
      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="View">
        <button
          type="button"
          onClick={() => setMode("dictionary")}
          aria-pressed={mode === "dictionary"}
          className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${
            mode === "dictionary"
              ? "bg-brand-600 text-white"
              : "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          Dictionary
        </button>
        <button
          type="button"
          onClick={startQuiz}
          aria-pressed={mode === "quiz"}
          className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold ${
            mode === "quiz"
              ? "bg-brand-600 text-white"
              : "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          }`}
        >
          <Lightbulb className="h-4 w-4" />
          Quiz
        </button>

        {/* Beginner mode toggle */}
        <button
          type="button"
          onClick={() => setBeginnerMode((v) => !v)}
          aria-pressed={beginnerMode}
          className={`ml-auto flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
            beginnerMode
              ? "border-brand-600 bg-brand-600 text-white"
              : "border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          }`}
        >
          <span
            aria-hidden="true"
            className={`relative h-5 w-9 rounded-full transition-colors ${
              beginnerMode ? "bg-white/30" : "bg-slate-300 dark:bg-slate-600"
            }`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                beginnerMode ? "left-5" : "left-0.5"
              }`}
            />
          </span>
          Beginner mode
        </button>
      </div>
      {beginnerMode && (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Beginner mode is on: easy words first, bigger text, and only the simple parts.
        </p>
      )}

      {mode === "dictionary" ? (
        <>
          {/* Word of the day */}
          <section className="mt-8" aria-label="Word of the day">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
              <Lightbulb className="h-5 w-5 text-brand-600" />
              Word of the day — {todayLabel}
            </h2>
            <div className="mt-3">
              <WordCard word={todayWord} beginnerMode={beginnerMode} highlight />
            </div>
          </section>

          {/* Search */}
          <section className="mt-8">
            <label
              htmlFor="dictionary-search"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Search a word
            </label>
            <div className="relative mt-1 max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="dictionary-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Type a word, for example: important"
                className="w-full rounded-md border border-slate-300 py-2 pl-10 pr-3 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              />
            </div>
            {isSearching && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300" aria-live="polite">
                {searchResults.length}{" "}
                {searchResults.length === 1 ? "word" : "words"} found
              </p>
            )}
          </section>

          {/* Browse: topics + level filter (only when not searching) */}
          {!isSearching && (
            <section className="mt-8">
              <h2 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Browse by topic
              </h2>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Topics">
                {SYNONYM_TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTopic(t);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    aria-pressed={topic === t}
                    className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                      topic === t
                        ? "bg-brand-600 text-white"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Level">
                {(["All", "Beginner", "Intermediate"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      setLevel(l);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    aria-pressed={level === l}
                    className={`rounded-md px-3 py-1.5 text-sm font-semibold ${
                      level === l
                        ? "bg-brand-600 text-white"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {browseWords.length} {browseWords.length === 1 ? "word" : "words"} in {topic}
                {level !== "All" ? ` (${level})` : ""}.
              </p>
            </section>
          )}

          {/* Word cards */}
          <section className="mt-6">
            {shownWords.length === 0 ? (
              <p className="rounded-lg border border-slate-200 bg-white p-5 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                No word found. Try another word, or pick a topic above.
              </p>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleWords.map((w) => (
                    <WordCard key={w.word} word={w} beginnerMode={beginnerMode} />
                  ))}
                </div>
                {shownWords.length > visibleCount && (
                  <div className="mt-6 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                      className="rounded-md bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                    >
                      Show more ({shownWords.length - visibleCount} more)
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </>
      ) : (
        /* Quiz mode */
        <section className="mt-8">
          {questions.length === 0 ? (
            <p className="text-slate-600 dark:text-slate-300">Loading quiz…</p>
          ) : quizFinished ? (
            <article className="rounded-lg border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
              <Trophy className="mx-auto h-10 w-10 text-brand-600" />
              <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                You got {score} / {questions.length}
              </h2>
              <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
                {scoreMessage(score)}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="flex items-center gap-2 rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  Try again
                </button>
                <button
                  type="button"
                  onClick={() => setMode("dictionary")}
                  className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Back to dictionary
                </button>
              </div>
            </article>
          ) : (
            <article className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Question {questionIndex + 1} of {questions.length} · Score: {score}
              </p>
              <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                {currentQuestion.question}
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((option) => {
                  const isCorrect = option === currentQuestion.answer;
                  const isPicked = option === selectedOption;
                  let style =
                    "border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800";
                  if (selectedOption !== null) {
                    if (isCorrect) {
                      style = "border-green-600 bg-green-50 text-green-800 dark:border-green-500 dark:bg-green-950 dark:text-green-300";
                    } else if (isPicked) {
                      style = "border-red-600 bg-red-50 text-red-800 dark:border-red-500 dark:bg-red-950 dark:text-red-300";
                    } else {
                      style = "border-slate-200 text-slate-400 dark:border-slate-700 dark:text-slate-500";
                    }
                  }
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => pickOption(option)}
                      disabled={selectedOption !== null}
                      className={`flex items-center justify-between gap-2 rounded-md border px-4 py-3 text-left text-base font-semibold ${style}`}
                    >
                      {option}
                      {selectedOption !== null && isCorrect && (
                        <Check className="h-5 w-5 shrink-0" />
                      )}
                      {selectedOption !== null && isPicked && !isCorrect && (
                        <X className="h-5 w-5 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
              {selectedOption !== null && (
                <div className="mt-5">
                  <p
                    className={`text-base font-semibold ${
                      selectedOption === currentQuestion.answer
                        ? "text-green-700 dark:text-green-400"
                        : "text-red-700 dark:text-red-400"
                    }`}
                  >
                    {selectedOption === currentQuestion.answer
                      ? `Correct! “${currentQuestion.answer}” means the same as “${targetWord}”.`
                      : `Not quite. “${currentQuestion.answer}” means the same as “${targetWord}”.`}
                  </p>
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="mt-4 rounded-md bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    {questionIndex + 1 >= questions.length ? "See my score" : "Next"}
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => setMode("dictionary")}
                className="mt-6 text-sm font-semibold text-brand-600 hover:underline"
              >
                Back to dictionary
              </button>
            </article>
          )}
        </section>
      )}
    </div>
  );
}
