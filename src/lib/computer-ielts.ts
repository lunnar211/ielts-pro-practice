export type ComputerStep = { title: string; nepali: string; steps: string[]; tip: string };

export const COMPUTER_STEPS: ComputerStep[] = [
  { title: "Step 1 — Book the computer test", nepali: "Computer IELTS book garnus, passport/ID details sahi halnus.",
    steps: ["Choose IELTS Academic on computer (or General Training if your visa/job asks for it).","Pick test centre, date and time. Speaking may be same day or nearby day.","Enter your name exactly as on your passport/ID. Wrong spelling = problem on test day.","Pay the fee and save the confirmation email + candidate details.","Practise on a real keyboard daily — typing speed matters most in Writing."],
    tip: "Computer test = same questions, same marking as paper. Only the screen and typing are different." },
  { title: "Step 2 — Test day check-in", nepali: "Test day ma ID liyera samaya mai pugnu hos.",
    steps: ["Arrive 30–45 minutes early with the same ID you booked with.","Staff check your ID, take your photo and finger scan.","Leave phone, watch, bags and notes in the locker. Only ID goes inside.","You get a desk with computer, keyboard, mouse and headphones.","Staff give your login details on paper. Do not start until they say so."],
    tip: "No paper question booklet. Rough paper and pencil are given for notes." },
  { title: "Step 3 — Login and screen tools", nepali: "Login garera screen ko tools bujhnus.",
    steps: ["Type your username and password from the paper, then click Start.","Top of screen: timer counting down. It turns red in the last 10 minutes.","Bottom: question numbers. Click any number to jump. Answered = filled, unanswered = empty.","Flag button: mark a hard question and return later with the Review screen.","Help button (i): instructions any time. Settings: font size and screen colour can change."],
    tip: "Right-click text to Highlight or make a Note. Practice this before test day." },
  { title: "Step 4 — Listening on computer (30 min)", nepali: "Sundaa sidhai type garnus, pachhi sarne time hudaina.",
    steps: ["Put headphones on and set volume during the sound check.","Type each answer directly in the box while you listen — there is NO extra 10-minute transfer time like paper.","Use Tab key to move to the next answer box quickly.","For multiple choice, click the option. For matching, drag the answer or click letters.","At the end you get about 2 minutes to check spelling and plurals only."],
    tip: "Biggest computer difference: answers go straight on screen. Never leave blanks — guess." },
  { title: "Step 5 — Reading on computer (60 min)", nepali: "Left ma passage, right ma questions — scroll garera padhnus.",
    steps: ["Passage is on the left half, questions on the right half. Both scroll separately.","Highlight keywords in the passage with right-click > Highlight.","True/False/Not Given and matching: click or drag answers into boxes.","Copy-paste is allowed inside Reading answers — use it for exact spelling from the passage.","Watch the timer: about 20 minutes per passage. Flag hard ones and move on."],
    tip: "Copy-paste saves spelling marks in sentence-completion questions." },
  { title: "Step 6 — Writing on computer (60 min)", nepali: "Type garnus, word count screen mai dekhchha.",
    steps: ["Task 1 (20 min, 150+ words) and Task 2 (40 min, 250+ words) — switch with the tabs below.","Word count shows live under your text. Stay safely above the minimum.","Cut, copy, paste and delete freely — plan 5 minutes, write, then edit.","No spellcheck. Check spelling yourself in the last 3–4 minutes.","Do Task 2 first if you are slow, because it carries more marks."],
    tip: "Aim 25–30 words per minute typing. Practise one essay daily on keyboard." },
  { title: "Step 7 — Speaking (11–14 min)", nepali: "Speaking manche sanga nai huncha, computer ma hoina.",
    steps: ["Speaking is face-to-face with an examiner, same as paper test.","Part 1: short questions. Part 2: 1 minute note, 2 minutes talk. Part 3: discussion.","Bring your ID again. Arrive 15 minutes early for this part.","Answer naturally — do not memorise speeches."],
    tip: "Same speaking test for computer and paper candidates." },
  { title: "Step 8 — Results and retake", nepali: "Result 1–5 din ma aauchha.",
    steps: ["Computer results usually arrive in 1–5 days (paper takes about 13 days).","Check online with your candidate details, then collect/see the Test Report Form.","One Skill Retake: in many centres you can retake only one module if one band is low — ask your centre.","Send results to universities electronically from your account."],
    tip: "Faster results are the biggest advantage of the computer test." },
];

export const COMPUTER_QUIZ = [
  { q: "In computer Listening, extra transfer time is…", options: ["10 minutes","About 2 minutes checking only","No checking at all"], answer: 1, why: "You type answers while listening; only short checking time at the end." },
  { q: "Reading screen shows…", options: ["Passage left, questions right","Only questions","Passage on paper"], answer: 0, why: "Split screen, both sides scroll." },
  { q: "Writing word count…", options: ["You count yourself","Shows live on screen","Not needed"], answer: 1, why: "Live counter under your text." },
  { q: "Speaking on computer test is…", options: ["With a robot","Face-to-face with examiner","Recorded alone"], answer: 1, why: "Same human examiner as paper." },
  { q: "Results for computer IELTS usually come in…", options: ["1–5 days","30 days","Same hour"], answer: 0, why: "Much faster than paper (~13 days)." },
  { q: "Hard question? Best move:", options: ["Stop and think 5 minutes","Flag it and move on","Leave test"], answer: 1, why: "Flag + Review screen lets you return." },
];

export const TYPING_SENTENCES = [
  "The graph shows a steady increase in the number of students studying abroad.",
  "In my opinion, governments should invest more money in public transport.",
  "Firstly, technology has changed the way people communicate with each other.",
  "Overall, it is clear that the highest figure was recorded in the final year.",
];
