// English Quest — original Duolingo-style game content.
// Ideas (path, XP, hearts, streak) inspired by popular language apps and
// open-source clones; all words, sentences and design here are original.

export interface GameItem {
  en: string; // English word / phrase
  ne: string; // Nepali meaning
  sentence: string; // example sentence containing the word (use ___ for blank)
  blank: string; // correct word for the blank
}

export interface GameLesson {
  id: string;
  title: string;
  titleNe: string;
  icon: string; // lucide icon key used by the UI
  items: GameItem[];
}

export interface GameUnit {
  id: string;
  title: string;
  titleNe: string;
  desc: string;
  color: string; // banner background
  dark: string; // banner shadow / node ring
  lessons: GameLesson[];
}

const it = (en: string, ne: string, sentence: string, blank: string): GameItem => ({
  en,
  ne,
  sentence,
  blank,
});

export const UNITS: GameUnit[] = [
  {
    id: "u1",
    title: "Unit 1 · Hello, People!",
    titleNe: "नमस्ते र मानिसहरू",
    desc: "Greetings, family and feelings",
    color: "#0F766E",
    dark: "#115E59",
    lessons: [
      {
        id: "u1l1", title: "Say Hello", titleNe: "नमस्ते भन्नुहोस्", icon: "hand",
        items: [
          it("hello", "नमस्ते", "___ , my name is Dipesh.", "Hello"),
          it("thank you", "धन्यवाद", "___ for your help.", "Thank you"),
          it("please", "कृपया", "___ sit down.", "Please"),
          it("good morning", "शुभ प्रभात", "___ , teacher!", "Good morning"),
          it("friend", "साथी", "She is my best ___.", "friend"),
          it("welcome", "स्वागत छ", "___ to Nepal!", "Welcome"),
        ],
      },
      {
        id: "u1l2", title: "My Family", titleNe: "मेरो परिवार", icon: "users",
        items: [
          it("mother", "आमा", "My ___ cooks rice.", "mother"),
          it("father", "बुबा", "My ___ works in a school.", "father"),
          it("sister", "बहिनी / दिदी", "My ___ studies English.", "sister"),
          it("brother", "भाइ / दाइ", "My ___ plays football.", "brother"),
          it("family", "परिवार", "I love my ___.", "family"),
          it("child", "बच्चा", "The ___ is happy.", "child"),
        ],
      },
      {
        id: "u1l3", title: "Feelings", titleNe: "भावनाहरू", icon: "smile",
        items: [
          it("happy", "खुसी", "I am ___ today.", "happy"),
          it("tired", "थकित", "He is ___ after work.", "tired"),
          it("hungry", "भोक लागेको", "The baby is ___.", "hungry"),
          it("brave", "बहादुर", "She is a ___ girl.", "brave"),
          it("kind", "दयालु", "Our teacher is very ___.", "kind"),
          it("proud", "गर्व", "I am ___ of you.", "proud"),
        ],
      },
      {
        id: "u1l4", title: "Unit 1 Review", titleNe: "पुनरावलोकन", icon: "trophy",
        items: [
          it("good night", "शुभ रात्री", "___ , see you tomorrow.", "Good night"),
          it("sorry", "माफ गर्नुहोस्", "I am ___ , I am late.", "sorry"),
          it("teacher", "शिक्षक", "Our ___ is kind.", "teacher"),
          it("student", "विद्यार्थी", "Every ___ needs practice.", "student"),
          it("smile", "मुस्कान", "Your ___ is beautiful.", "smile"),
          it("together", "सँगै", "We learn ___ every day.", "together"),
        ],
      },
    ],
  },
  {
    id: "u2",
    title: "Unit 2 · Food & Home",
    titleNe: "खाना र घर",
    desc: "Eat, drink and daily life",
    color: "#C2410C",
    dark: "#9A3412",
    lessons: [
      {
        id: "u2l1", title: "Food Words", titleNe: "खानाका शब्द", icon: "apple",
        items: [
          it("rice", "भात / चामल", "We eat ___ every day.", "rice"),
          it("water", "पानी", "Please give me ___.", "water"),
          it("tea", "चिया", "I drink ___ in the morning.", "tea"),
          it("apple", "स्याउ", "An ___ a day is healthy.", "apple"),
          it("bread", "रोटी / पाउरोटी", "She buys ___ from the shop.", "bread"),
          it("milk", "दूध", "The child drinks ___.", "milk"),
        ],
      },
      {
        id: "u2l2", title: "At Home", titleNe: "घरमा", icon: "home",
        items: [
          it("house", "घर", "Our ___ is near the school.", "house"),
          it("room", "कोठा", "My ___ is small and clean.", "room"),
          it("door", "ढोका", "Please close the ___.", "door"),
          it("window", "झ्याल", "Open the ___ for fresh air.", "window"),
          it("kitchen", "भान्सा", "Mother is in the ___.", "kitchen"),
          it("garden", "बगैंचा", "Flowers grow in the ___.", "garden"),
        ],
      },
      {
        id: "u2l3", title: "Daily Actions", titleNe: "दैनिक काम", icon: "sun",
        items: [
          it("wake up", "ब्यूँझनु", "I ___ at six o'clock.", "wake up"),
          it("eat", "खानु", "We ___ lunch together.", "eat"),
          it("drink", "पिउनु", "Please ___ some water.", "drink"),
          it("sleep", "सुत्नु", "Children ___ early.", "sleep"),
          it("wash", "धुनु", "___ your hands before eating.", "Wash"),
          it("cook", "पकाउनु", "She can ___ delicious food.", "cook"),
        ],
      },
      {
        id: "u2l4", title: "Unit 2 Review", titleNe: "पुनरावलोकन", icon: "trophy",
        items: [
          it("breakfast", "बिहानको खाना", "___ is important for health.", "Breakfast"),
          it("market", "बजार", "We buy vegetables in the ___.", "market"),
          it("clean", "सफा", "Keep your room ___.", "clean"),
          it("delicious", "मीठो", "This curry is ___.", "delicious"),
          it("morning", "बिहान", "I study in the ___.", "morning"),
          it("evening", "साँझ", "We walk in the ___.", "evening"),
        ],
      },
    ],
  },
  {
    id: "u3",
    title: "Unit 3 · Travel & Places",
    titleNe: "यात्रा र ठाउँहरू",
    desc: "Go, see and explore",
    color: "#1D4ED8",
    dark: "#1E40AF",
    lessons: [
      {
        id: "u3l1", title: "Places", titleNe: "ठाउँहरू", icon: "map",
        items: [
          it("school", "विद्यालय", "Children learn at ___.", "school"),
          it("hospital", "अस्पताल", "The doctor works in a ___.", "hospital"),
          it("village", "गाउँ", "My ___ is in the hills.", "village"),
          it("city", "सहर", "Kathmandu is a big ___.", "city"),
          it("river", "नदी", "The ___ flows to the sea.", "river"),
          it("mountain", "पहाड / हिमाल", "Everest is the highest ___.", "mountain"),
        ],
      },
      {
        id: "u3l2", title: "Travel Verbs", titleNe: "यात्राका क्रिया", icon: "plane",
        items: [
          it("go", "जानु", "I ___ to school by bus.", "go"),
          it("come", "आउनु", "Please ___ here.", "come"),
          it("travel", "यात्रा गर्नु", "We ___ to Pokhara in winter.", "travel"),
          it("visit", "भ्रमण गर्नु", "Tourists ___ Lumbini.", "visit"),
          it("fly", "उड्नु", "Birds ___ in the sky.", "fly"),
          it("arrive", "आइपुग्नु", "We ___ home at seven.", "arrive"),
        ],
      },
      {
        id: "u3l3", title: "Directions", titleNe: "दिशाहरू", icon: "compass",
        items: [
          it("left", "बायाँ", "Turn ___ at the shop.", "left"),
          it("right", "दायाँ", "The bank is on the ___.", "right"),
          it("near", "नजिक", "My house is ___ the school.", "near"),
          it("far", "टाढा", "The city is ___ from here.", "far"),
          it("straight", "सीधा", "Go ___ and you will see it.", "straight"),
          it("bridge", "पुल", "Cross the ___ carefully.", "bridge"),
        ],
      },
      {
        id: "u3l4", title: "Unit 3 Review", titleNe: "पुनरावलोकन", icon: "trophy",
        items: [
          it("ticket", "टिकट", "Buy a bus ___ first.", "ticket"),
          it("journey", "यात्रा", "Have a safe ___!", "journey"),
          it("map", "नक्सा", "Look at the ___ to find the road.", "map"),
          it("road", "बाटो / सडक", "This ___ goes to Damak.", "road"),
          it("beautiful", "सुन्दर", "Nepal is a ___ country.", "beautiful"),
          it("world", "संसार", "English helps us see the ___.", "world"),
        ],
      },
    ],
  },
  {
    id: "u4",
    title: "Unit 4 · School & Work",
    titleNe: "विद्यालय र काम",
    desc: "Study, job and future",
    color: "#7C3AED",
    dark: "#6D28D9",
    lessons: [
      {
        id: "u4l1", title: "Study Words", titleNe: "पढाइका शब्द", icon: "book",
        items: [
          it("book", "किताब", "Read this ___ every day.", "book"),
          it("question", "प्रश्न", "Ask a good ___.", "question"),
          it("answer", "उत्तर", "Write your ___ clearly.", "answer"),
          it("learn", "सिक्नु", "We ___ English step by step.", "learn"),
          it("practice", "अभ्यास", "___ makes you better.", "Practice"),
          it("exam", "परीक्षा", "The ___ is next week.", "exam"),
        ],
      },
      {
        id: "u4l2", title: "Jobs", titleNe: "पेशाहरू", icon: "briefcase",
        items: [
          it("doctor", "डाक्टर", "The ___ helps sick people.", "doctor"),
          it("farmer", "किसान", "The ___ grows rice.", "farmer"),
          it("driver", "चालक", "The bus ___ is careful.", "driver"),
          it("nurse", "नर्स", "The ___ cares for patients.", "nurse"),
          it("engineer", "इन्जिनियर", "An ___ builds bridges.", "engineer"),
          it("cook", "भान्से", "The ___ makes tasty food.", "cook"),
        ],
      },
      {
        id: "u4l3", title: "Future Dreams", titleNe: "भविष्यका सपना", icon: "star",
        items: [
          it("dream", "सपना", "Follow your ___ with hard work.", "dream"),
          it("success", "सफलता", "Practice brings ___.", "success"),
          it("future", "भविष्य", "Your ___ is bright.", "future"),
          it("goal", "लक्ष्य", "Set a clear ___ for study.", "goal"),
          it("believe", "विश्वास गर्नु", "___ in yourself.", "Believe"),
          it("achieve", "हासिल गर्नु", "You can ___ great things.", "achieve"),
        ],
      },
      {
        id: "u4l4", title: "Unit 4 Review", titleNe: "पुनरावलोकन", icon: "trophy",
        items: [
          it("computer", "कम्प्युटर", "I learn on a ___.", "computer"),
          it("office", "कार्यालय", "She works in an ___.", "office"),
          it("meeting", "बैठक", "We have a ___ at ten.", "meeting"),
          it("project", "परियोजना", "Our ___ is almost finished.", "project"),
          it("skill", "सीप", "English is an important ___.", "skill"),
          it("team", "टोली", "A good ___ helps each other.", "team"),
        ],
      },
    ],
  },
  {
    id: "u5",
    title: "Unit 5 · IELTS Power Words",
    titleNe: "IELTS शक्तिशाली शब्द",
    desc: "Band 6–8 vocabulary",
    color: "#B45309",
    dark: "#92400E",
    lessons: [
      {
        id: "u5l1", title: "Academic Verbs", titleNe: "शैक्षिक क्रिया", icon: "grad",
        items: [
          it("increase", "बढ्नु", "Prices ___ every year.", "increase"),
          it("reduce", "घटाउनु", "We must ___ pollution.", "reduce"),
          it("improve", "सुधार गर्नु", "Practice will ___ your band.", "improve"),
          it("develop", "विकास गर्नु", "Countries ___ with education.", "develop"),
          it("provide", "प्रदान गर्नु", "Schools ___ free books.", "provide"),
          it("require", "चाहिनु", "This job will ___ English.", "require"),
        ],
      },
      {
        id: "u5l2", title: "Linking Words", titleNe: "जोड्ने शब्द", icon: "link",
        items: [
          it("however", "तर / यद्यपि", "It is hard; ___, it is possible.", "however"),
          it("therefore", "त्यसैले", "He studied hard; ___, he passed.", "therefore"),
          it("moreover", "यसबाहेक", "___ , exercise keeps us healthy.", "Moreover"),
          it("although", "यद्यपि", "___ it rained, we played.", "Although"),
          it("finally", "अन्तमा", "___, we reached home.", "Finally"),
          it("in contrast", "यसको विपरीत", "___, village life is quiet.", "In contrast"),
        ],
      },
      {
        id: "u5l3", title: "Environment", titleNe: "वातावरण", icon: "leaf",
        items: [
          it("environment", "वातावरण", "Protect the ___ for children.", "environment"),
          it("pollution", "प्रदूषण", "Air ___ harms our health.", "pollution"),
          it("climate", "हावापानी", "The ___ is changing fast.", "climate"),
          it("energy", "ऊर्जा", "Solar ___ is clean.", "energy"),
          it("recycle", "पुनः प्रयोग गर्नु", "Please ___ plastic bottles.", "recycle"),
          it("nature", "प्रकृति", "We must respect ___.", "nature"),
        ],
      },
      {
        id: "u5l4", title: "Final Challenge", titleNe: "अन्तिम चुनौती", icon: "crown",
        items: [
          it("significant", "महत्त्वपूर्ण", "Education has a ___ impact.", "significant"),
          it("essential", "अत्यावश्यक", "Water is ___ for life.", "essential"),
          it("benefit", "फाइदा", "Reading has many ___s.", "benefit"),
          it("challenge", "चुनौती", "Every ___ makes us stronger.", "challenge"),
          it("opportunity", "अवसर", "This is a great ___ to learn.", "opportunity"),
          it("knowledge", "ज्ञान", "___ opens every door.", "Knowledge"),
        ],
      },
    ],
  },
];

export const ALL_LESSONS: GameLesson[] = UNITS.flatMap((u) => u.lessons);
export const ALL_ITEMS: GameItem[] = ALL_LESSONS.flatMap((l) => l.items);

export type QuestionKind = "mcq" | "fill" | "listen" | "speak" | "match" | "translate";

export interface Question {
  kind: QuestionKind;
  item: GameItem;
  options?: string[];
  pairs?: GameItem[]; // for match
  words?: string[]; // word bank for translate
  answer: string;
}

function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  const rnd = () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const KINDS: QuestionKind[] = ["mcq", "fill", "listen", "match", "translate", "speak", "mcq", "fill"];

/** Build a lesson's questions deterministically from its items. */
export function buildQuestions(lesson: GameLesson): Question[] {
  const seedBase = lesson.id.split("").reduce((a, c) => a + c.charCodeAt(0) * 7, 13);
  const qs: Question[] = [];
  lesson.items.forEach((item, i) => {
    const kind = KINDS[i % KINDS.length];
    if (kind === "match") {
      const pairs = lesson.items.slice(0, 4);
      qs.push({ kind, item, pairs, answer: "match" });
      return;
    }
    if (kind === "translate") {
      const full = item.sentence.replace("___", item.blank);
      const words = full.replace(/[.!?,]/g, "").split(/\s+/).filter(Boolean);
      qs.push({
        kind,
        item,
        words: shuffle(words, seedBase + i * 31),
        answer: words.join(" "),
      });
      return;
    }
    if (kind === "mcq") {
      const others = shuffle(
        ALL_ITEMS.filter((x) => x.ne !== item.ne),
        seedBase + i * 17
      ).slice(0, 3);
      qs.push({
        kind,
        item,
        options: shuffle([item.ne, ...others.map((o) => o.ne)], seedBase + i * 23),
        answer: item.ne,
      });
      return;
    }
    if (kind === "fill") {
      const others = shuffle(
        lesson.items.filter((x) => x.blank.toLowerCase() !== item.blank.toLowerCase()),
        seedBase + i * 19
      ).slice(0, 3);
      qs.push({
        kind,
        item,
        options: shuffle([item.blank, ...others.map((o) => o.blank)], seedBase + i * 29),
        answer: item.blank,
      });
      return;
    }
    // listen / speak: answer is the English word
    qs.push({ kind, item, answer: item.en });
  });
  return qs;
}

export const ACHIEVEMENTS = [
  { id: "first", icon: "sprout", name: "First Steps", desc: "Finish 1 lesson", test: (s: GameStats) => s.lessonsDone >= 1 },
  { id: "xp100", icon: "zap", name: "XP Hunter", desc: "Earn 100 XP", test: (s: GameStats) => s.xp >= 100 },
  { id: "xp500", icon: "flame", name: "XP Master", desc: "Earn 500 XP", test: (s: GameStats) => s.xp >= 500 },
  { id: "streak3", icon: "calendar", name: "3-Day Streak", desc: "Learn 3 days in a row", test: (s: GameStats) => s.streak >= 3 },
  { id: "streak7", icon: "crown", name: "Week Warrior", desc: "Learn 7 days in a row", test: (s: GameStats) => s.streak >= 7 },
  { id: "unit1", icon: "trophy", name: "Unit Champion", desc: "Finish a full unit", test: (s: GameStats) => s.unitsDone >= 1 },
  { id: "perfect", icon: "star", name: "Perfect Lesson", desc: "Finish a lesson with no mistakes", test: (s: GameStats) => s.perfect >= 1 },
  { id: "gems100", icon: "gem", name: "Gem Collector", desc: "Hold 100 gems", test: (s: GameStats) => s.gems >= 100 },
];

export interface GameStats {
  xp: number;
  gems: number;
  streak: number;
  lessonsDone: number;
  unitsDone: number;
  perfect: number;
}

export function levelForXp(xp: number): { level: number; into: number; need: number } {
  // Level n needs 100*n XP cumulative steps of 100.
  const level = Math.floor(xp / 100) + 1;
  return { level, into: xp % 100, need: 100 };
}
