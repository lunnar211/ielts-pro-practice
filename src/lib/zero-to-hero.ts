export type ModuleGuide = {
  slug: "listening" | "reading" | "writing" | "speaking";
  title: string;
  nepali: string;
  format: string;
  beginnerStart: string[];
  daily30: string[];
  daily60: string[];
  path: { band: string; goal: string; actions: string[] }[];
  strategies: string[];
  mistakes: string[];
  weekly: string[];
  practiceHref: string;
};

export const GUIDES: ModuleGuide[] = [
  {
    slug: "listening",
    title: "Listening",
    nepali: "सुन्ने अभ्यास: पहिले प्रश्न पढ्नुहोस्, मुख्य शब्द समात्नुहोस्, spelling जाँच्नुहोस्।",
    format: "4 sections, 40 questions, about 30 minutes. You hear each recording once only.",
    beginnerStart: [
      "Start with Section 1 (everyday conversation) — names, numbers, dates, prices.",
      "Listen once without pausing, answer, then listen again with the transcript.",
      "Write every word you missed. Learn its spelling and sound together.",
      "Practise numbers daily: phone numbers, prices, times, postcodes.",
    ],
    daily30: ["10 min: one section, timed, no pausing", "10 min: transcript study — mark missed words", "10 min: shadow (repeat aloud) 1 minute of audio 3 times"],
    daily60: ["30 min: full test (4 sections)", "20 min: error log — why each answer was wrong", "10 min: dictation of 5 sentences"],
    path: [
      { band: "Band 5 → 6", goal: "Catch details in Sections 1–2", actions: ["Master numbers, spelling, dates", "Predict answer type before audio starts", "Never leave a blank — guess and move on"] },
      { band: "Band 6 → 6.5", goal: "Survive Sections 3–4", actions: ["Follow signpost words: however, firstly, in contrast", "Track synonyms — audio rarely repeats question words", "Watch distractors: speaker changes mind"] },
      { band: "Band 6.5 → 7.5", goal: "Precision under speed", actions: ["Note-taking with abbreviations in Section 4", "Check plural -s and word limits on every answer", "Train at 1.1x speed once a week"] },
    ],
    strategies: [
      "Read questions during the pause; underline keywords and predict the answer type (number, name, noun).",
      "Answers come in order — if you miss one, move on immediately.",
      "The correct answer is usually paraphrased, not repeated word for word.",
      "Use the final checking time for spelling and plurals only.",
    ],
    mistakes: ["Writing more words than the limit allows", "Missing plural -s", "Getting stuck on one question and losing the next three", "Spelling names without listening for letter-by-letter spelling"],
    weekly: ["Mon/Wed/Fri: one section + transcript study", "Tue/Thu: dictation + shadowing", "Sat: full timed test", "Sun: review error log only"],
    practiceHref: "/practice/listening",
  },
  {
    slug: "reading",
    title: "Reading",
    nepali: "पढ्ने अभ्यास: पूरै नपढ्नुहोस् — प्रश्नबाट keyword लिएर उत्तर खोज्नुहोस् (skim र scan)।",
    format: "3 passages, 40 questions, 60 minutes. Academic and General Training differ in passage style.",
    beginnerStart: [
      "Do not read every word. Skim the passage in 2 minutes for the main idea of each paragraph.",
      "Start with one passage untimed. Learn question types one by one.",
      "True / False / Not Given: False = passage says the opposite. Not Given = passage says nothing.",
      "Build vocabulary from passages — 10 new words a day with example sentences.",
    ],
    daily30: ["20 min: one passage, timed (20 min max)", "10 min: check answers and find evidence lines"],
    daily60: ["40 min: two passages timed", "20 min: vocabulary + paraphrase notebook (question words vs passage words)"],
    path: [
      { band: "Band 5 → 6", goal: "Finish passages on time", actions: ["20 minutes per passage, strictly", "Scan for names, numbers, capital letters first", "Answer easy question types first"] },
      { band: "Band 6 → 6.5", goal: "Handle paraphrase", actions: ["Learn synonym pairs: increase = rise = grow", "Matching headings: find paragraph main idea, not details", "Yes/No/Not Given = writer's opinion, not facts"] },
      { band: "Band 6.5 → 7.5", goal: "Speed + accuracy", actions: ["Read question, locate zone, read only that zone closely", "Summary completion: predict word type and meaning", "Leave hardest 2–3 questions for the end"] },
    ],
    strategies: [
      "Skim first (title, first/last lines), then scan for keywords.",
      "Most answers appear in order in the passage (matching information is the exception).",
      "Underline evidence for every answer — if you cannot find evidence, it is probably Not Given.",
      "Never spend more than 2 minutes on one question.",
    ],
    mistakes: ["Reading the whole passage slowly first", "Choosing True because it sounds logical, not because passage says it", "Copying words over the word limit", "Running out of time on passage 3"],
    weekly: ["Mon/Wed/Fri: one timed passage + review", "Tue/Thu: vocabulary + one question-type drill", "Sat: full 60-minute test", "Sun: review paraphrase notebook"],
    practiceHref: "/practice/reading",
  },
  {
    slug: "writing",
    title: "Writing",
    nepali: "लेख्ने अभ्यास: पहिले plan बनाउनुहोस्, त्यसपछि लेख्नुहोस् — Task 2 मा बढी समय दिनुहोस्।",
    format: "Task 1 (150+ words, ~20 min) + Task 2 essay (250+ words, ~40 min). Task 2 counts double.",
    beginnerStart: [
      "Learn the 4 marking criteria: Task Response, Coherence, Vocabulary, Grammar (25% each).",
      "Write simple correct sentences first. Accuracy beats fancy words.",
      "Always plan 5 minutes: main ideas + examples before writing.",
      "Learn one clear structure per essay type (opinion, discussion, problem-solution).",
    ],
    daily30: ["10 min: plan 2 essay questions (ideas only)", "20 min: write one body paragraph, check verbs and articles"],
    daily60: ["40 min: full Task 2 essay timed", "20 min: self-check with the 4 criteria + rewrite weak sentences"],
    path: [
      { band: "Band 5 → 6", goal: "Answer the question, clear paragraphs", actions: ["Introduction paraphrase + clear opinion", "One main idea per paragraph + example", "Fix basic errors: verb tense, plural -s, a/the"] },
      { band: "Band 6 → 6.5", goal: "Develop ideas fully", actions: ["Explain WHY and give a real example for every point", "Use linking words naturally: firstly, however, as a result", "Mix sentence types: simple + complex with because/which/if"] },
      { band: "Band 6.5 → 7.5", goal: "Range with accuracy", actions: ["Topic vocabulary used precisely, not memorised phrases", "Frequent error-free sentences", "Task 1: overview + key data, no opinion, no every number"] },
    ],
    strategies: [
      "Spend 40 minutes on Task 2, 20 on Task 1 — never reverse this.",
      "Plan: position, 2 main ideas, example for each. Then write.",
      "Leave 3 minutes to check: verbs, plurals, articles, spelling.",
      "Write 260–290 words for Task 2. More words = more errors, no extra marks.",
    ],
    mistakes: ["Memorised templates that do not answer the question", "No clear opinion in opinion essays", "Task 1 describing every number with no overview", "Long sentences full of errors instead of clear ones"],
    weekly: ["Mon/Wed: Task 2 essay + self-check", "Tue/Thu: Task 1 practice", "Fri: sentence-building drills (Learn English course)", "Sat: both tasks timed together", "Sun: rewrite your weakest paragraph"],
    practiceHref: "/practice/writing",
  },
  {
    slug: "speaking",
    title: "Speaking",
    nepali: "बोल्ने अभ्यास: छोटो उत्तर होइन — कारण र उदाहरण सहित बोल्नुहोस् (because...)।",
    format: "11–14 minutes with an examiner: Part 1 (familiar topics), Part 2 (2-minute talk), Part 3 (discussion).",
    beginnerStart: [
      "Answer + reason + example: 'I like football because it keeps me fit. For example, I play every Saturday.'",
      "Record yourself on your phone daily. Listen and note one thing to fix.",
      "Learn Part 1 topics: home, work/study, hobbies, food, weather, hometown.",
      "Speak slowly and clearly. Clear pronunciation beats fast speaking.",
    ],
    daily30: ["10 min: Part 1 questions aloud, recorded", "10 min: one Part 2 cue card (1 min prepare, 2 min talk)", "10 min: repeat-and-change drills from the basics course"],
    daily60: ["20 min: full mock (Parts 1–3) recorded", "20 min: listen back, fix grammar/vocabulary errors", "20 min: topic vocabulary + shadowing a native speaker clip"],
    path: [
      { band: "Band 5 → 6", goal: "Keep talking without long pauses", actions: ["Extend every answer with because/example", "Use past, present and future tenses correctly", "Learn fillers that buy time: 'Well, let me think…'"] },
      { band: "Band 6 → 6.5", goal: "Wider vocabulary, fewer errors", actions: ["Topic words for education, environment, technology, health", "Self-correct naturally and continue", "Part 2: cover all bullet points with a story"] },
      { band: "Band 6.5 → 7.5", goal: "Flexible, precise English", actions: ["Idiomatic phrases used naturally, not forced", "Complex sentences: conditionals, relative clauses", "Part 3: discuss causes, effects and future trends"] },
    ],
    strategies: [
      "Part 1: 2–3 sentences per answer. Part 3: longer, analytical answers.",
      "Part 2: use the 1 minute to note keywords, not full sentences.",
      "If you do not understand, ask politely — it is not penalised in Parts 1–2 style clarification.",
      "Smile and keep eye contact; confidence helps fluency.",
    ],
    mistakes: ["One-word answers in Part 1", "Memorised speeches — examiners notice and change topic", "Stopping after a grammar mistake instead of continuing", "Speaking too fast and losing pronunciation clarity"],
    weekly: ["Daily: record 10 minutes minimum", "Mon/Wed/Fri: Part 2 cue cards", "Tue/Thu: Part 3 discussion topics", "Sat: full mock with a partner or AI partner", "Sun: review recordings, note progress"],
    practiceHref: "/practice/speaking",
  },
];

export const DISCLAIMER =
  "This is a study guide, not a score guarantee. Your band depends on your starting level, daily practice and exam-day performance. Aim high, practise daily, and measure progress with timed tests.";
