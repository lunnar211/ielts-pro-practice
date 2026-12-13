// English Quest — original Duolingo-style game content.
// Ideas (path, XP, hearts, streak) inspired by popular language apps and
// open-source clones; all words, sentences and design here are original.

export interface GameItem {
  en: string; // English word / phrase
  ne: string; // Nepali meaning
  sentence: string; // example sentence containing the word (use ___ for blank)
  blank: string; // correct word for the blank
}

export type ExamTag = "ielts" | "pte" | "duolingo" | "toefl";

export interface GameLesson {
  id: string;
  title: string;
  titleNe: string;
  icon: string; // lucide icon key used by the UI
  items: GameItem[];
  exam?: ExamTag; // exam this lesson trains for
  skill?: string; // exam skill / question type it feeds
}

export interface GameUnit {
  id: string;
  title: string;
  titleNe: string;
  desc: string;
  color: string; // banner background
  dark: string; // banner shadow / node ring
  lessons: GameLesson[];
  exam?: ExamTag;
  examHref?: string; // official-format practice for this exam
  examLabel?: string;
}

export const EXAM_META: Record<ExamTag, { label: string; href: string; scale: string; tip: string }> = {
  ielts: { label: "IELTS", href: "/practice", scale: "Band 0–9", tip: "Use the word in a full sentence, then check spelling — IELTS Listening marks exact spelling." },
  pte: { label: "PTE", href: "/exams/pte", scale: "10–90", tip: "Say it fluently without pauses — PTE speaking is scored by AI on fluency and pronunciation." },
  duolingo: { label: "Duolingo", href: "/exams/duolingo", scale: "10–160", tip: "Decide fast: real word or fake word? Speed matters in Read and Select." },
  toefl: { label: "TOEFL", href: "/exams/toefl", scale: "0–120", tip: "Note the main idea first — TOEFL listening questions test purpose, not every detail." },
};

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
    exam: "ielts", examHref: "/practice", examLabel: "IELTS",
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
  {
    id: "u6",
    title: "Unit 6 · IELTS Exam Skills",
    titleNe: "IELTS परीक्षा सीप",
    desc: "Academic words for Band 6.5+",
    color: "#0E7490",
    dark: "#155E75",
    exam: "ielts", examHref: "/practice", examLabel: "IELTS",
    lessons: [
      {
        id: "u6l1", title: "Academic Vocabulary", titleNe: "शैक्षिक शब्द", icon: "grad", exam: "ielts", skill: "Writing Task 2",
        items: [
          it("analyse", "विश्लेषण गर्नु", "We must ___ the chart carefully.", "analyse"),
          it("evidence", "प्रमाण", "A strong essay needs clear ___.", "evidence"),
          it("factor", "कारक", "Cost is an important ___ for students.", "factor"),
          it("trend", "प्रवृत्ति", "The graph shows an upward ___.", "trend"),
          it("proportion", "अनुपात", "A large ___ of people live in cities.", "proportion"),
          it("whereas", "जबकि", "City life is busy, ___ village life is quiet.", "whereas"),
        ],
      },
      {
        id: "u6l2", title: "Collocations", titleNe: "शब्द जोडी", icon: "link", exam: "ielts", skill: "Speaking Part 3",
        items: [
          it("make a decision", "निर्णय लिनु", "You must ___ before Friday.", "make a decision"),
          it("take responsibility", "जिम्मेवारी लिनु", "Good leaders ___ for mistakes.", "take responsibility"),
          it("play a role", "भूमिका खेल्नु", "Parents ___ in education.", "play a role"),
          it("have an impact", "प्रभाव पार्नु", "Technology can ___ on jobs.", "have an impact"),
          it("reach a conclusion", "निष्कर्षमा पुग्नु", "After discussion, we ___ .", "reach a conclusion"),
          it("overcome obstacles", "बाधा पार गर्नु", "Hard work helps us ___.", "overcome obstacles"),
        ],
      },
      {
        id: "u6l3", title: "Exam Phrases", titleNe: "परीक्षा वाक्यांश", icon: "book", exam: "ielts", skill: "Writing Task 2",
        items: [
          it("in my opinion", "मेरो विचारमा", "___, education should be free.", "In my opinion"),
          it("on the other hand", "अर्कोतर्फ", "___, cars cause pollution.", "On the other hand"),
          it("for example", "उदाहरणका लागि", "___, many students study online.", "For example"),
          it("as a result", "परिणामस्वरूप", "He practised daily; ___, he improved.", "as a result"),
          it("in conclusion", "निष्कर्षमा", "___, both views have merits.", "In conclusion"),
          it("it is argued that", "तर्क गरिन्छ कि", "___ homework is useful.", "It is argued that"),
        ],
      },
      {
        id: "u6l4", title: "Listening Words", titleNe: "सुन्ने शब्द", icon: "volume", exam: "ielts", skill: "Listening",
        items: [
          it("appointment", "भेटघाट समय", "I have an ___ at three o'clock.", "appointment"),
          it("deadline", "अन्तिम मिति", "The ___ for the essay is Monday.", "deadline"),
          it("accommodation", "बसोबास", "Student ___ is near the university.", "accommodation"),
          it("scholarship", "छात्रवृत्ति", "She won a ___ to study abroad.", "scholarship"),
          it("lecture", "प्रवचन / कक्षा", "The ___ starts at nine.", "lecture"),
          it("library card", "पुस्तकालय कार्ड", "Show your ___ to borrow books.", "library card"),
        ],
      },
    ],
  },
  {
    id: "u7",
    title: "Unit 7 · PTE Exam Skills",
    titleNe: "PTE परीक्षा सीप",
    desc: "Fluency words for AI scoring",
    color: "#6D28D9",
    dark: "#5B21B6",
    exam: "pte", examHref: "/exams/pte", examLabel: "PTE",
    lessons: [
      {
        id: "u7l1", title: "Academic Vocabulary", titleNe: "शैक्षिक शब्द", icon: "grad", exam: "pte", skill: "Read Aloud",
        items: [
          it("research", "अनुसन्धान", "New ___ shows sleep helps memory.", "research"),
          it("method", "विधि", "This ___ is simple and effective.", "method"),
          it("result", "नतिजा", "The ___ was better than expected.", "result"),
          it("theory", "सिद्धान्त", "The ___ explains how plants grow.", "theory"),
          it("data", "तथ्याङ्क", "The ___ comes from 500 students.", "data"),
          it("conclusion", "निष्कर्ष", "The ___ is clear and simple.", "conclusion"),
        ],
      },
      {
        id: "u7l2", title: "Collocations", titleNe: "शब्द जोडी", icon: "link", exam: "pte", skill: "Fill in the Blanks",
        items: [
          it("carry out research", "अनुसन्धान गर्नु", "Scientists ___ every year.", "carry out research"),
          it("draw a conclusion", "निष्कर्ष निकाल्नु", "From the chart, we can ___.", "draw a conclusion"),
          it("meet a deadline", "समयमै सक्नु", "Workers must ___ every week.", "meet a deadline"),
          it("gain experience", "अनुभव प्राप्त गर्नु", "Volunteers ___ quickly.", "gain experience"),
          it("make progress", "प्रगति गर्नु", "You will ___ with daily practice.", "make progress"),
          it("take part in", "भाग लिनु", "Students ___ the discussion.", "take part in"),
        ],
      },
      {
        id: "u7l3", title: "Exam Phrases", titleNe: "परीक्षा वाक्यांश", icon: "book", exam: "pte", skill: "Describe Image",
        items: [
          it("the chart shows", "चार्टले देखाउँछ", "___ student numbers by month.", "The chart shows"),
          it("the highest value", "सबैभन्दा उच्च मान", "___ is in June.", "The highest value"),
          it("in comparison", "तुलनामा", "___, winter is much quieter.", "In comparison"),
          it("overall", "समग्रमा", "___, the trend is rising.", "Overall"),
          it("it can be seen that", "देख्न सकिन्छ कि", "___ most students use buses.", "It can be seen that"),
          it("whereas", "जबकि", "Sales rose in May, ___ they fell in June.", "whereas"),
        ],
      },
      {
        id: "u7l4", title: "Listening Words", titleNe: "सुन्ने शब्द", icon: "volume", exam: "pte", skill: "Write from Dictation",
        items: [
          it("assignment", "गृहकार्य / कार्य", "Submit your ___ before Friday.", "assignment"),
          it("semester", "सेमेस्टर", "The new ___ begins in February.", "semester"),
          it("submit", "बुझाउनु", "Please ___ the form online.", "submit"),
          it("available", "उपलब्ध", "The book is ___ in the library.", "available"),
          it("required", "आवश्यक", "A passport is ___ for travel.", "required"),
          it("schedule", "तालिका", "Check the class ___ today.", "schedule"),
        ],
      },
    ],
  },
  {
    id: "u8",
    title: "Unit 8 · Duolingo Exam Skills",
    titleNe: "Duolingo परीक्षा सीप",
    desc: "Fast words for the adaptive test",
    color: "#15803D",
    dark: "#166534",
    exam: "duolingo", examHref: "/exams/duolingo", examLabel: "Duolingo",
    lessons: [
      {
        id: "u8l1", title: "Academic Vocabulary", titleNe: "शैक्षिक शब्द", icon: "grad", exam: "duolingo", skill: "Read and Select",
        items: [
          it("curious", "जिज्ञासु", "Children are ___ about animals.", "curious"),
          it("ancient", "प्राचीन", "The ___ temple is 500 years old.", "ancient"),
          it("protect", "सुरक्षा गर्नु", "We must ___ our forests.", "protect"),
          it("predict", "भविष्यवाणी गर्नु", "Experts ___ rain tomorrow.", "predict"),
          it("compare", "तुलना गर्नु", "___ the two photos carefully.", "Compare"),
          it("explain", "व्याख्या गर्नु", "Please ___ your answer.", "explain"),
        ],
      },
      {
        id: "u8l2", title: "Collocations", titleNe: "शब्द जोडी", icon: "link", exam: "duolingo", skill: "Interactive Writing",
        items: [
          it("in my free time", "फुर्सदको समयमा", "___, I play football.", "In my free time"),
          it("as soon as possible", "जतिसक्दो चाँडो", "Reply ___ , please.", "as soon as possible"),
          it("at the same time", "एकै समयमा", "She studies and works ___.", "at the same time"),
          it("for instance", "उदाहरणका लागि", "___, rice grows in warm places.", "For instance"),
          it("in the future", "भविष्यमा", "___, I want to teach English.", "In the future"),
          it("a lot of", "धेरै", "There are ___ students here.", "a lot of"),
        ],
      },
      {
        id: "u8l3", title: "Exam Phrases", titleNe: "परीक्षा वाक्यांश", icon: "book", exam: "duolingo", skill: "Speak About the Photo",
        items: [
          it("in the picture", "तस्बिरमा", "___, a family is eating together.", "In the picture"),
          it("in the background", "पृष्ठभूमिमा", "___, there are tall mountains.", "In the background"),
          it("it looks like", "जस्तो देखिन्छ", "___ a sunny morning.", "It looks like"),
          it("probably", "सायद", "They are ___ going to school.", "probably"),
          it("because", "किनभने", "I like it ___ it is colourful.", "because"),
          it("I think", "मलाई लाग्छ", "___ the people are happy.", "I think"),
        ],
      },
      {
        id: "u8l4", title: "Listening Words", titleNe: "सुन्ने शब्द", icon: "volume", exam: "duolingo", skill: "Listen and Type",
        items: [
          it("weather", "मौसम", "The ___ is cold today.", "weather"),
          it("tomorrow", "भोलि", "We travel ___ morning.", "tomorrow"),
          it("important", "महत्त्वपूर्ण", "Sleep is ___ for students.", "important"),
          it("remember", "सम्झनु", "Please ___ your password.", "remember"),
          it("understand", "बुझ्नु", "I ___ the question now.", "understand"),
          it("practice", "अभ्यास", "Daily ___ makes speaking easy.", "practice"),
        ],
      },
    ],
  },
  {
    id: "u9",
    title: "Unit 9 · TOEFL Exam Skills",
    titleNe: "TOEFL परीक्षा सीप",
    desc: "Campus and academic English",
    color: "#9D174D",
    dark: "#831843",
    exam: "toefl", examHref: "/exams/toefl", examLabel: "TOEFL",
    lessons: [
      {
        id: "u9l1", title: "Academic Vocabulary", titleNe: "शैक्षिक शब्द", icon: "grad", exam: "toefl", skill: "Academic Passage",
        items: [
          it("process", "प्रक्रिया", "Photosynthesis is a natural ___.", "process"),
          it("species", "प्रजाति", "Many ___ live in this forest.", "species"),
          it("gravity", "गुरुत्वाकर्षण", "___ pulls objects to Earth.", "Gravity"),
          it("surface", "सतह", "The ___ of the lake is calm.", "surface"),
          it("temperature", "तापक्रम", "The ___ falls at night.", "temperature"),
          it("experiment", "प्रयोग", "The ___ proved the idea.", "experiment"),
        ],
      },
      {
        id: "u9l2", title: "Collocations", titleNe: "शब्द जोडी", icon: "link", exam: "toefl", skill: "Academic Discussion",
        items: [
          it("point of view", "दृष्टिकोण", "From my ___, online classes help.", "point of view"),
          it("agree with", "सहमत हुनु", "I ___ Maya's opinion.", "agree with"),
          it("on campus", "क्याम्पसमा", "Students live ___ near classes.", "on campus"),
          it("take a course", "कोर्स लिनु", "I will ___ in history.", "take a course"),
          it("in addition", "थप रूपमा", "___, the library opens late.", "In addition"),
          it("as a result", "परिणामस्वरूप", "He studied; ___, he passed.", "as a result"),
        ],
      },
      {
        id: "u9l3", title: "Exam Phrases", titleNe: "परीक्षा वाक्यांश", icon: "book", exam: "toefl", skill: "Integrated Speaking",
        items: [
          it("according to", "अनुसार", "___ the notice, the café closes early.", "According to"),
          it("the student believes", "विद्यार्थी विश्वास गर्छ", "___ this is a bad idea.", "The student believes"),
          it("first reason", "पहिलो कारण", "The ___ is the library is full.", "first reason"),
          it("second reason", "दोस्रो कारण", "The ___ is part-time jobs.", "second reason"),
          it("in summary", "सारांशमा", "___, she opposes the change.", "In summary"),
          it("the notice says", "सूचनाले भन्छ", "___ the café closes at six.", "The notice says"),
        ],
      },
      {
        id: "u9l4", title: "Listening Words", titleNe: "सुन्ने शब्द", icon: "volume", exam: "toefl", skill: "Listen and Repeat",
        items: [
          it("professor", "प्राध्यापक", "The ___ explains the lesson.", "professor"),
          it("campus", "क्याम्पस", "Our ___ has a big library.", "campus"),
          it("library", "पुस्तकालय", "Study in the ___ after class.", "library"),
          it("textbook", "पाठ्यपुस्तक", "Open your ___ to page ten.", "textbook"),
          it("dormitory", "छात्रावास", "She lives in a ___ on campus.", "dormitory"),
          it("office hours", "कार्यालय समय", "Visit during ___ for help.", "office hours"),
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

/** All items that train for one exam (for daily challenge + tips). */
export function examItems(exam: ExamTag): { item: GameItem; lesson: GameLesson }[] {
  return UNITS.filter((u) => u.exam === exam).flatMap((u) =>
    u.lessons.flatMap((lesson) => lesson.items.map((item) => ({ item, lesson })))
  );
}

/** Deterministic daily exam word (same word all day, rotates daily). */
export function dailyExamWord(dateStr: string): { item: GameItem; lesson: GameLesson; options: string[] } {
  const pool = (["ielts", "pte", "duolingo", "toefl"] as ExamTag[]).flatMap((e) => examItems(e));
  const seed = dateStr.split("").reduce((a, c) => a + c.charCodeAt(0) * 31, 7);
  const pick = pool[seed % pool.length];
  const others = shuffle(pool.filter((x) => x.item.ne !== pick.item.ne), seed).slice(0, 2);
  return { ...pick, options: shuffle([pick.item.ne, ...others.map((o) => o.item.ne)], seed + 5) };
}

/**
 * Score-readiness estimate (0–100) for one exam. Transparent formula:
 * 50% exam-unit lessons completed + 20% game XP (capped at 500)
 * + 30% best official-format practice percent. Estimate only.
 */
export function readinessPercent(opts: {
  exam: ExamTag;
  completed: Record<string, number>;
  xp: number;
  bestPracticePercent: number | null;
}): number {
  const lessons = UNITS.filter((u) => u.exam === opts.exam).flatMap((u) => u.lessons);
  const done = lessons.filter((l) => opts.completed[l.id]).length;
  const unitPart = lessons.length ? (done / lessons.length) * 50 : 0;
  const xpPart = (Math.min(opts.xp, 500) / 500) * 20;
  const practicePart = ((opts.bestPracticePercent ?? 0) / 100) * 30;
  return Math.round(unitPart + xpPart + practicePart);
}
