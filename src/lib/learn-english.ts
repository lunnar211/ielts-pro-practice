// English Zero to Hero - grammar lessons for IELTS learners.
import { EXTRA_LESSONS } from "./basics-course";
// Simple English only. Rules follow standard British Council / IDP /
// Cambridge grammar. No invented rules. British spelling used throughout.

export interface TimelineConfig {
  position: "past" | "now" | "future" | "past-to-now" | "past-before-past" | "future-span" | "past-span";
  label: string;
  example: string;
}

export interface MiniCheck {
  question: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface LessonSection {
  heading: string;
  body: string[];
  examples?: { text: string; note?: string }[];
  table?: { headers: string[]; rows: string[][] };
  tip?: string;
  mistakes?: { wrong: string; right: string; why: string }[];
}

export interface Lesson {
  slug: string;
  step: number;
  title: string;
  short: string;
  intro: string;
  timeline?: TimelineConfig;
  formula?: string;
  sections: LessonSection[];
  miniCheck: MiniCheck[];
}

const CORE_LESSONS: Lesson[] = [
  {
    slug: "what-is-a-verb",
    step: 1,
    title: "What is a verb?",
    short: "A verb is an action word or a being word. Every sentence needs one.",
    intro: "A verb is the most important word in a sentence. It tells us what happens, or what something is. Without a verb, a sentence is not complete.",
    sections: [
      {
        heading: "Action verbs",
        body: [
          "An action verb shows what someone or something does.",
          "Most verbs are action verbs. You can see or feel the action.",
        ],
        examples: [
          { text: "She **works** in a hospital.", note: "works = the action" },
          { text: "They **play** football every Sunday.", note: "play = the action" },
          { text: "I **study** English every morning.", note: "study = the action" },
          { text: "He **drives** to work by car.", note: "drives = the action" },
        ],
        tip: "Ask: What does the person do? The answer is usually the verb.",
      },
      {
        heading: "Linking verbs",
        body: [
          "A linking verb joins the subject to a word that describes it.",
          "It does not show an action. It shows a state, or what something is like.",
          "The most common linking verbs are be, become, seem, feel, look, and sound.",
        ],
        examples: [
          { text: "She **is** a teacher.", note: "is links she and teacher" },
          { text: "The weather **seems** cold today.", note: "seems links weather and cold" },
          { text: "He **became** a doctor in 2020.", note: "became links he and doctor" },
          { text: "This food **tastes** good.", note: "tastes links food and good" },
        ],
      },
      {
        heading: "Helping verbs",
        body: [
          "A helping verb works with a main verb. It helps to show time, or to ask a question.",
          "Common helping verbs are be, have, do, can, will, and should.",
        ],
        examples: [
          { text: "I **am studying** English now.", note: "am helps studying" },
          { text: "She **has finished** her homework.", note: "has helps finished" },
          { text: "**Do** you **like** tea?", note: "do helps like" },
          { text: "They **will travel** to Pokhara tomorrow.", note: "will helps travel" },
        ],
        tip: "A helping verb never stands alone. It always works with a main verb.",
      },
      {
        heading: "Why verbs matter for IELTS",
        body: [
          "Every sentence in IELTS Writing and Speaking needs a correct verb.",
          "If the verb is wrong, the sentence is wrong, even if the idea is good.",
          "In this course you will learn the verb forms and the tenses step by step.",
        ],
        examples: [
          { text: "The graph **shows** a rise in sales.", note: "correct verb form" },
          { text: "People **use** phones every day.", note: "simple and correct" },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Which word is the verb in this sentence: She reads books every night?",
        options: ["She", "reads", "books", "every"],
        answer: 1,
        explain: "Reads is the verb because it shows the action she does.",
      },
      {
        question: "Which sentence has a linking verb?",
        options: ["He runs fast.", "She is happy.", "They eat rice.", "I write letters."],
        answer: 1,
        explain: "Is is a linking verb because it joins she and happy, and shows no action.",
      },
      {
        question: "Which word is the helping verb here: They have lived in Kathmandu for ten years?",
        options: ["They", "have", "lived", "years"],
        answer: 1,
        explain: "Have is the helping verb and lived is the main verb.",
      },
    ],
  },
  {
    slug: "verb-forms",
    step: 2,
    title: "Verb forms: V1, V2, V3 and -ing",
    short: "Every verb has four forms. Learn them and you can build every tense.",
    intro: "Every English verb has four main forms. We call them V1, V2, V3, and the -ing form. If you know these four forms, you can make every tense.",
    sections: [
      {
        heading: "The four forms",
        body: [
          "V1 is the base form. We use it in the present simple and after will and can.",
          "V2 is the past simple form. We use it for finished past actions.",
          "V3 is the past participle. We use it after have, has, had, and in the passive.",
          "The -ing form is used after be, and after some other verbs.",
        ],
        examples: [
          { text: "I **work** every day. (V1)", note: "base form" },
          { text: "I **worked** yesterday. (V2)", note: "past simple" },
          { text: "I have **worked** here for two years. (V3)", note: "present perfect" },
          { text: "I am **working** now. (verb-ing)", note: "present continuous" },
        ],
      },
      {
        heading: "V1, V2, V3 table",
        body: [
          "Regular verbs add -ed for V2 and V3. Irregular verbs change in a special way.",
          "Learn the irregular verbs by heart. There is no easy rule for them.",
        ],
        table: {
          headers: ["V1 (base)", "V2 (past)", "V3 (past participle)"],
          rows: [
            ["work", "worked", "worked"],
            ["play", "played", "played"],
            ["study", "studied", "studied"],
            ["watch", "watched", "watched"],
            ["go", "went", "gone"],
            ["eat", "ate", "eaten"],
            ["see", "saw", "seen"],
            ["take", "took", "taken"],
            ["write", "wrote", "written"],
            ["buy", "bought", "bought"],
            ["teach", "taught", "taught"],
            ["run", "ran", "run"],
          ],
        },
        tip: "For regular verbs V2 and V3 are the same. For irregular verbs they are often different.",
      },
      {
        heading: "Spelling rule 1: drop the -e",
        body: [
          "If a verb ends in -e, drop the -e before you add -ing.",
          "For -ed, just add -d after the -e.",
        ],
        examples: [
          { text: "make - making, **made**", note: "drop the e, add -ing" },
          { text: "write - **writing**, wrote", note: "drop the e, add -ing" },
          { text: "live - **living**, lived", note: "drop the e, add -ing" },
          { text: "dance - **dancing**, danced", note: "drop the e, add -ing" },
        ],
      },
      {
        heading: "Spelling rule 2: -y changes to -i",
        body: [
          "If a verb ends in a consonant plus -y, change the -y to -i before you add -ed.",
          "For -ing, keep the -y. Do not change it.",
        ],
        examples: [
          { text: "study - **studied**, studying", note: "y becomes i before -ed" },
          { text: "try - **tried**, trying", note: "y becomes i before -ed" },
          { text: "carry - **carried**, carrying", note: "y becomes i before -ed" },
          { text: "play - **played**, playing", note: "vowel plus y, so no change" },
        ],
        tip: "Play keeps its y because a comes before the y. Study changes because d comes before the y.",
      },
      {
        heading: "Spelling rule 3: double the last letter",
        body: [
          "If a short verb ends in one vowel plus one consonant, double the last letter before -ed and -ing.",
          "This rule is for short verbs such as stop, run, and big verbs with one syllable.",
        ],
        examples: [
          { text: "stop - **stopped**, stopping", note: "double the p" },
          { text: "run - **ran**, running", note: "double the n for -ing" },
          { text: "plan - **planned**, planning", note: "double the n" },
          { text: "drop - **dropped**, dropping", note: "double the p" },
        ],
        mistakes: [
          { wrong: "He stoped the car.", right: "He stopped the car.", why: "Stop is a short verb, so double the p before -ed." },
          { wrong: "She is studyying English.", right: "She is studying English.", why: "For -ing, keep the y. Never write yy." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "What is the V3 form of eat?",
        options: ["eated", "ate", "eaten", "eating"],
        answer: 2,
        explain: "Eat is irregular: eat, ate, eaten. V3 is eaten.",
      },
      {
        question: "What is the -ing form of make?",
        options: ["makeing", "making", "maked", "makes"],
        answer: 1,
        explain: "Make ends in e, so drop the e and add -ing: making.",
      },
      {
        question: "What is the past form of study?",
        options: ["studyed", "studied", "studying", "studies"],
        answer: 1,
        explain: "Study ends in a consonant plus y, so the y changes to i: studied.",
      },
    ],
  },
  {
    slug: "present-simple",
    step: 3,
    title: "Present Simple",
    short: "For habits, facts, and things that are always true.",
    intro: "We use the present simple for things we do again and again. We also use it for facts and for things that are always true. It is the most common tense in English.",
    timeline: { position: "now", label: "Now, again and again", example: "She works every day." },
    formula: "Subject + verb (+ s/es for he/she/it)",
    sections: [
      {
        heading: "When to use it: habits and routines",
        body: [
          "Use the present simple for habits, routines, and things you do often.",
          "Time words: always, usually, often, sometimes, every day, every week.",
        ],
        examples: [
          { text: "I **get up** at 6 o'clock every day.", note: "a daily habit" },
          { text: "She **drinks** tea in the morning.", note: "a routine" },
          { text: "They **go** to school by bus.", note: "a regular action" },
          { text: "We **study** English on Sundays.", note: "a routine" },
        ],
      },
      {
        heading: "When to use it: facts and timetables",
        body: [
          "Use the present simple for facts that are always true.",
          "Also use it for timetables and schedules, such as bus times and class times.",
        ],
        examples: [
          { text: "Water **boils** at 100 degrees.", note: "a fact" },
          { text: "The sun **rises** in the east.", note: "a fact" },
          { text: "The class **starts** at 9 o'clock.", note: "a timetable" },
          { text: "The train **leaves** at 7.30.", note: "a timetable" },
        ],
      },
      {
        heading: "The -s rule for he, she, and it",
        body: [
          "With I, you, we, and they, use the base verb.",
          "With he, she, and it, add -s or -es to the verb.",
          "Add -es after verbs that end in s, sh, ch, x, or o, such as watch, wash, and go.",
        ],
        examples: [
          { text: "I **work** in a bank. He **works** in a bank.", note: "add -s for he" },
          { text: "She **watches** TV every night.", note: "watch plus -es" },
          { text: "It **goes** fast.", note: "go plus -es" },
          { text: "My father **teaches** maths.", note: "teach plus -es" },
        ],
        mistakes: [
          { wrong: "He go to work.", right: "He goes to work.", why: "With he, add -es to go." },
          { wrong: "She watch TV.", right: "She watches TV.", why: "With she, add -es to watch." },
        ],
      },
      {
        heading: "Questions and negatives",
        body: [
          "Use do or does to ask a question or to make a negative sentence.",
          "Use does with he, she, and it. After does, use the base verb, not the -s form.",
        ],
        examples: [
          { text: "**Do** you **like** coffee?", note: "question with do" },
          { text: "**Does** she **speak** English?", note: "does plus base verb speak" },
          { text: "I **do not like** cold weather.", note: "negative with do not" },
          { text: "He **does not work** on Sundays.", note: "does not plus base verb work" },
        ],
        tip: "After does, never add -s to the verb. Does she works is wrong. Does she work is right.",
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["He go to school every day.", "He goes to school every day.", "He going to school every day.", "He gone to school every day."],
        answer: 1,
        explain: "With he, the present simple verb needs -es: goes.",
      },
      {
        question: "Choose the correct question.",
        options: ["Does she likes tea?", "Do she like tea?", "Does she like tea?", "Is she like tea?"],
        answer: 2,
        explain: "After does, use the base verb like, not likes.",
      },
      {
        question: "Which sentence is a fact, so it needs the present simple?",
        options: ["Water boils at 100 degrees.", "Water is boiling at the moment.", "Water boiled yesterday.", "Water will boil tomorrow."],
        answer: 0,
        explain: "Water boils at 100 degrees is a fact that is always true, so use the present simple.",
      },
    ],
  },
  {
    slug: "present-continuous",
    step: 4,
    title: "Present Continuous",
    short: "For actions happening now, or temporary plans.",
    intro: "We use the present continuous for actions happening right now. We also use it for temporary actions and for plans in the near future. The verb ends in -ing.",
    timeline: { position: "now", label: "Happening right now", example: "She is working now." },
    formula: "Subject + am/is/are + verb-ing",
    sections: [
      {
        heading: "When to use it: happening now",
        body: [
          "Use the present continuous for an action that is happening at this moment.",
          "Time words: now, right now, at the moment, today, this week.",
        ],
        examples: [
          { text: "I **am studying** English now.", note: "happening at this moment" },
          { text: "She **is cooking** dinner at the moment.", note: "happening now" },
          { text: "They **are playing** football right now.", note: "happening now" },
          { text: "It **is raining** today.", note: "happening now" },
        ],
      },
      {
        heading: "When to use it: temporary actions and plans",
        body: [
          "Use it for a temporary action, not a permanent habit.",
          "Also use it for a plan that is already fixed for the near future.",
        ],
        examples: [
          { text: "I **am living** with my friend this month.", note: "temporary, not forever" },
          { text: "She **is working** in Kathmandu this year.", note: "temporary" },
          { text: "We **are meeting** our teacher tomorrow.", note: "a fixed plan" },
          { text: "He **is travelling** to Pokhara next week.", note: "a fixed plan" },
        ],
        tip: "Compare: I live in Damak (permanent) and I am living in Kathmandu this month (temporary).",
      },
      {
        heading: "am, is, are",
        body: [
          "Use am with I, is with he, she, and it, and are with you, we, and they.",
          "For a question, put am, is, or are before the subject.",
        ],
        examples: [
          { text: "I **am reading** a book.", note: "am with I" },
          { text: "He **is reading** a book.", note: "is with he" },
          { text: "They **are reading** books.", note: "are with they" },
          { text: "**Are** you **listening** to me?", note: "question form" },
        ],
      },
      {
        heading: "Stative verbs: no -ing",
        body: [
          "Some verbs show a state, not an action. We call them stative verbs.",
          "Do not use stative verbs in the continuous form. Use the present simple instead.",
          "Common stative verbs: like, love, hate, know, want, need, believe, understand, prefer, belong.",
        ],
        examples: [
          { text: "I **like** music. (not: I am liking music)", note: "like is stative" },
          { text: "She **knows** the answer. (not: She is knowing)", note: "know is stative" },
          { text: "They **want** a new car. (not: They are wanting)", note: "want is stative" },
          { text: "I **understand** the lesson. (not: I am understanding)", note: "understand is stative" },
        ],
        mistakes: [
          { wrong: "I am liking this book.", right: "I like this book.", why: "Like is a stative verb, so use the present simple, not the continuous." },
          { wrong: "She is knowing his name.", right: "She knows his name.", why: "Know is a stative verb, so use the present simple." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["She is study now.", "She studying now.", "She is studying now.", "She are studying now."],
        answer: 2,
        explain: "Present continuous needs is plus verb-ing: is studying.",
      },
      {
        question: "Which sentence is correct?",
        options: ["I am knowing the answer.", "I know the answer.", "I am know the answer.", "I knowing the answer."],
        answer: 1,
        explain: "Know is a stative verb, so use the present simple: I know.",
      },
      {
        question: "What is the present continuous of they + play?",
        options: ["They is playing.", "They are play.", "They are playing.", "They plays."],
        answer: 2,
        explain: "With they, use are plus verb-ing: are playing.",
      },
    ],
  },
  {
    slug: "past-simple",
    step: 5,
    title: "Past Simple",
    short: "For actions that started and finished in the past.",
    intro: "We use the past simple for actions that started and finished in the past. The time is finished. We often say when it happened, such as yesterday or last week.",
    timeline: { position: "past", label: "Finished in the past", example: "She worked yesterday." },
    formula: "Subject + verb-ed / irregular V2",
    sections: [
      {
        heading: "When to use it: finished past actions",
        body: [
          "Use the past simple when the action is finished and the time is finished too.",
          "Time words: yesterday, last week, last year, two days ago, in 2020.",
        ],
        examples: [
          { text: "I **visited** Pokhara last year.", note: "finished action" },
          { text: "She **finished** her homework yesterday.", note: "finished action" },
          { text: "They **moved** to Kathmandu in 2021.", note: "finished action" },
          { text: "He **bought** a new phone two days ago.", note: "finished action" },
        ],
      },
      {
        heading: "Regular verbs: add -ed",
        body: [
          "Regular verbs add -ed, -d, or -ied to make the past form.",
          "The spelling rules from Lesson 2 apply here: drop the -e, change -y to -i, and double the last letter.",
        ],
        examples: [
          { text: "work - **worked**", note: "add -ed" },
          { text: "live - **lived**", note: "add -d" },
          { text: "study - **studied**", note: "y changes to i" },
          { text: "stop - **stopped**", note: "double the p" },
        ],
      },
      {
        heading: "Irregular verbs: learn them by heart",
        body: [
          "Irregular verbs do not add -ed. They change in a special way.",
          "You must learn them one by one. The 60 most common ones are in Lesson 12.",
        ],
        examples: [
          { text: "go - **went**", note: "irregular" },
          { text: "eat - **ate**", note: "irregular" },
          { text: "see - **saw**", note: "irregular" },
          { text: "take - **took**", note: "irregular" },
        ],
        tip: "Never add -ed to an irregular verb. Goed and eated are always wrong.",
      },
      {
        heading: "Questions and negatives",
        body: [
          "Use did to ask a question or to make a negative sentence in the past.",
          "After did, use the base verb V1, not the past form.",
        ],
        examples: [
          { text: "**Did** you **go** to school yesterday?", note: "did plus base verb go" },
          { text: "I **did not go** to school yesterday.", note: "did not plus base verb" },
          { text: "She **did not watch** TV last night.", note: "did not plus base verb watch" },
          { text: "**Did** he **finish** the work?", note: "did plus base verb finish" },
        ],
        mistakes: [
          { wrong: "Did you went to school?", right: "Did you go to school?", why: "After did, use the base verb go, not the past form went." },
          { wrong: "I did not went there.", right: "I did not go there.", why: "After did not, use the base verb go." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["I go to Pokhara last year.", "I went to Pokhara last year.", "I gone to Pokhara last year.", "I going to Pokhara last year."],
        answer: 1,
        explain: "Last year is a finished past time, so use the past simple: went.",
      },
      {
        question: "Choose the correct question.",
        options: ["Did you watched TV?", "Did you watch TV?", "Do you watched TV?", "Did you watching TV?"],
        answer: 1,
        explain: "After did, use the base verb watch.",
      },
      {
        question: "What is the past simple of buy?",
        options: ["buyed", "bought", "buying", "buys"],
        answer: 1,
        explain: "Buy is irregular: buy, bought, bought.",
      },
    ],
  },
  {
    slug: "past-continuous",
    step: 6,
    title: "Past Continuous",
    short: "For an action in progress at a time in the past.",
    intro: "We use the past continuous for an action that was in progress at a time in the past. It was not finished yet. It was still happening.",
    timeline: { position: "past-span", label: "In progress in the past", example: "She was working at 8 pm." },
    formula: "Subject + was/were + verb-ing",
    sections: [
      {
        heading: "When to use it: in progress at a past time",
        body: [
          "Use the past continuous to say what was happening at one moment in the past.",
          "The action started before that moment and was still going on.",
        ],
        examples: [
          { text: "At 8 pm last night, I **was studying** English.", note: "in progress at 8 pm" },
          { text: "She **was cooking** dinner when I came home.", note: "in progress then" },
          { text: "They **were playing** football at 4 pm.", note: "in progress at 4 pm" },
          { text: "It **was raining** this morning.", note: "in progress this morning" },
        ],
      },
      {
        heading: "Interrupted action: when + past simple",
        body: [
          "We often use the past continuous for a long action and the past simple for a short action that stops it.",
          "The long action uses was or were plus verb-ing. The short action uses the past simple after when.",
        ],
        examples: [
          { text: "I **was cooking** when he **called**.", note: "long action stopped by a short one" },
          { text: "She **was walking** home when it **started** to rain.", note: "long action, short action" },
          { text: "They **were watching** TV when the lights **went** out.", note: "long action, short action" },
          { text: "He **was driving** when his phone **rang**.", note: "long action, short action" },
        ],
        tip: "Was cooking is the background. Called is the short action that breaks into it.",
      },
      {
        heading: "was and were",
        body: [
          "Use was with I, he, she, and it.",
          "Use were with you, we, and they.",
        ],
        examples: [
          { text: "I **was reading** a book.", note: "was with I" },
          { text: "He **was reading** a book.", note: "was with he" },
          { text: "We **were reading** books.", note: "were with we" },
          { text: "You **were sleeping** at 10 pm.", note: "were with you" },
        ],
      },
      {
        heading: "Past continuous or past simple?",
        body: [
          "Use the past simple for a short, finished action.",
          "Use the past continuous for a long action that was in progress.",
          "When and while help you choose: when often comes with the past simple, and while often comes with the past continuous.",
        ],
        examples: [
          { text: "**While** I **was studying**, my brother **was playing** games.", note: "two long actions" },
          { text: "I **was studying when** the phone **rang**.", note: "long plus short" },
          { text: "She **broke** her leg while she **was playing** football.", note: "short plus long" },
        ],
        mistakes: [
          { wrong: "I was cook when he called.", right: "I was cooking when he called.", why: "Past continuous needs was plus verb-ing: was cooking." },
          { wrong: "While I studied, he called.", right: "While I was studying, he called.", why: "While shows a long action in progress, so use was studying." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["I was cook dinner at 7 pm.", "I was cooking dinner at 7 pm.", "I am cooking dinner at 7 pm yesterday.", "I cook dinner at 7 pm yesterday."],
        answer: 1,
        explain: "At 7 pm in the past, the action was in progress: was cooking.",
      },
      {
        question: "Complete the sentence: She was walking home when it ____ to rain.",
        options: ["starts", "is starting", "started", "start"],
        answer: 2,
        explain: "The short action that stops the long one uses the past simple: started.",
      },
      {
        question: "Choose the correct sentence with they.",
        options: ["They was playing football.", "They were play football.", "They were playing football.", "They is playing football."],
        answer: 2,
        explain: "With they, use were plus verb-ing: were playing.",
      },
    ],
  },
  {
    slug: "present-perfect",
    step: 7,
    title: "Present Perfect",
    short: "For the past with a result now. No finished time word.",
    intro: "We use the present perfect for a past action that still matters now. The time is not finished, or we do not say when it happened. It links the past to now.",
    timeline: { position: "past-to-now", label: "Past action, result now", example: "She has finished her work." },
    formula: "Subject + have/has + V3",
    sections: [
      {
        heading: "When to use it: past with a present result",
        body: [
          "Use the present perfect when a past action has a result now.",
          "We do not say when it happened. The time is not important.",
        ],
        examples: [
          { text: "I have **lost** my keys. I cannot open the door now.", note: "result now: no keys" },
          { text: "She has **finished** her work, so she is free now.", note: "result now: free" },
          { text: "The price of rice has **gone** up.", note: "result now: rice is expensive" },
          { text: "He has **broken** his leg, so he cannot walk.", note: "result now: cannot walk" },
        ],
      },
      {
        heading: "When to use it: experience and time up to now",
        body: [
          "Use it to talk about your life experience, without a time.",
          "Use it with just, already, yet, ever, never, for, and since.",
        ],
        examples: [
          { text: "I have **visited** Pokhara three times.", note: "experience in my life" },
          { text: "She has **just finished** her homework.", note: "just = a very short time ago" },
          { text: "Have you **ever tried** momo?", note: "ever = in your life" },
          { text: "We have **lived** here since 2020.", note: "since 2020 up to now" },
        ],
        tip: "For means a length of time: for two years. Since means a start time: since 2020.",
      },
      {
        heading: "have and has",
        body: [
          "Use have with I, you, we, and they.",
          "Use has with he, she, and it.",
          "After have or has, always use V3, the past participle.",
        ],
        examples: [
          { text: "I **have seen** that film.", note: "have plus V3 seen" },
          { text: "He **has seen** that film.", note: "has plus V3 seen" },
          { text: "They **have not finished** yet.", note: "have not plus V3" },
          { text: "**Has** she **arrived** yet?", note: "question with has" },
        ],
      },
      {
        heading: "Never use it with a finished time word",
        body: [
          "Do not use the present perfect with yesterday, last week, last year, or ago.",
          "Those words show a finished time, so use the past simple instead.",
        ],
        examples: [
          { text: "I **studied** yesterday. (not: I have studied yesterday)", note: "yesterday needs past simple" },
          { text: "She **went** to Kathmandu last week. (not: She has gone last week)", note: "last week needs past simple" },
          { text: "They **bought** a car two days ago. (not: They have bought two days ago)", note: "ago needs past simple" },
        ],
        mistakes: [
          { wrong: "I have studied yesterday.", right: "I studied yesterday.", why: "Yesterday is a finished time, so use the past simple, not the present perfect." },
          { wrong: "She has went to school.", right: "She has gone to school.", why: "After has, use V3 gone, not the past form went." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["I have studied yesterday.", "I studied yesterday.", "I have study yesterday.", "I study yesterday."],
        answer: 1,
        explain: "Yesterday is a finished time, so use the past simple: studied.",
      },
      {
        question: "Complete the sentence: She ____ just finished her work.",
        options: ["have", "has", "is", "did"],
        answer: 1,
        explain: "With she, use has plus V3: has finished.",
      },
      {
        question: "Which sentence shows experience in your life?",
        options: ["I visited Pokhara in 2022.", "I have visited Pokhara three times.", "I visit Pokhara every year.", "I am visiting Pokhara now."],
        answer: 1,
        explain: "Have visited shows life experience with no finished time.",
      },
    ],
  },
  {
    slug: "past-perfect",
    step: 8,
    title: "Past Perfect",
    short: "For one past action before another past action.",
    intro: "We use the past perfect when we talk about two actions in the past. The first action uses the past perfect, and the second uses the past simple. It shows which action happened first.",
    timeline: { position: "past-before-past", label: "Earlier past, then later past", example: "She had left before I arrived." },
    formula: "Subject + had + V3",
    sections: [
      {
        heading: "When to use it: the earlier of two past actions",
        body: [
          "Use the past perfect for the action that happened first.",
          "Use the past simple for the action that happened second.",
        ],
        examples: [
          { text: "The train **had left** before I **arrived** at the station.", note: "left first, arrived second" },
          { text: "She **had finished** her work when her friend **called**.", note: "finished first, called second" },
          { text: "I **had eaten** breakfast before I **went** to school.", note: "eaten first, went second" },
          { text: "They **had watched** the film before they **read** the book.", note: "watched first, read second" },
        ],
      },
      {
        heading: "How to make it",
        body: [
          "Use had plus V3 for all subjects: I, you, he, she, we, and they.",
          "Had never changes. Only the main verb changes to V3.",
        ],
        examples: [
          { text: "I **had studied** English before I **moved** to Kathmandu.", note: "had plus V3" },
          { text: "He **had not seen** the film before.", note: "had not plus V3" },
          { text: "**Had** you **finished** before the class **started**?", note: "question with had" },
          { text: "By 2020, she **had worked** in three schools.", note: "had plus V3" },
        ],
        tip: "By plus a past time often comes with the past perfect: By 2020, she had worked in three schools.",
      },
      {
        heading: "With before, after, and when",
        body: [
          "Before, after, and when show the order of the two actions.",
          "After often comes with the past perfect. Before often comes with the past simple in the second part.",
        ],
        examples: [
          { text: "**After** I **had finished** my work, I **went** home.", note: "after plus past perfect" },
          { text: "I **went** home **after** I **had finished** my work.", note: "same meaning" },
          { text: "The bus **had gone** when we **reached** the stop.", note: "when plus past simple" },
          { text: "She **had cooked** dinner **before** her family **came** home.", note: "before plus past simple" },
        ],
      },
      {
        heading: "Past perfect or present perfect?",
        body: [
          "The present perfect links the past to now.",
          "The past perfect links an earlier past action to a later past action. Now is not important.",
        ],
        examples: [
          { text: "I **have lost** my keys. I cannot open the door now.", note: "present perfect, result now" },
          { text: "I **had lost** my keys, so I **could not** open the door that day.", note: "past perfect, result in the past" },
          { text: "She **has lived** here since 2020.", note: "present perfect, up to now" },
          { text: "She **had lived** in Damak before she **moved** to Kathmandu.", note: "past perfect, before a past move" },
        ],
        mistakes: [
          { wrong: "I had went home before he arrived.", right: "I had gone home before he arrived.", why: "After had, use V3 gone, not the past form went." },
          { wrong: "The train left before I had arrived.", right: "The train had left before I arrived.", why: "The train left first, so it needs the past perfect: had left." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["The train left before I arrived.", "The train had left before I arrived.", "The train has left before I arrived.", "The train leaves before I arrived."],
        answer: 1,
        explain: "The train left first, so it needs the past perfect: had left.",
      },
      {
        question: "Complete the sentence: After I ____ finished my work, I went home.",
        options: ["have", "has", "had", "am"],
        answer: 2,
        explain: "The earlier past action uses had plus V3: had finished.",
      },
      {
        question: "Which action happened first in this sentence: She had cooked dinner before her family came home?",
        options: ["Her family came home.", "She cooked dinner.", "Both at the same time.", "We do not know."],
        answer: 1,
        explain: "Had cooked is the past perfect, so cooking happened first.",
      },
    ],
  },
  {
    slug: "future-will",
    step: 9,
    title: "Future with will",
    short: "For decisions now, promises, and predictions.",
    intro: "We use will for the future. It is the easiest future form. Use it for a decision you make now, for a promise, and for a prediction about the future.",
    timeline: { position: "future", label: "After now", example: "She will work tomorrow." },
    formula: "Subject + will + base verb",
    sections: [
      {
        heading: "When to use it: decisions made now",
        body: [
          "Use will when you decide something at the moment of speaking.",
          "You did not plan it before. You decide now.",
        ],
        examples: [
          { text: "It is raining. I **will take** an umbrella.", note: "decision now" },
          { text: "I am hungry. I **will eat** some rice.", note: "decision now" },
          { text: "The phone is ringing. I **will answer** it.", note: "decision now" },
          { text: "I **will help** you with your homework.", note: "decision now" },
        ],
      },
      {
        heading: "When to use it: promises and offers",
        body: [
          "Use will for a promise, an offer, or a strong intention.",
          "Will not is short for will not, and the short form is won't.",
        ],
        examples: [
          { text: "I **will study** hard for the IELTS test.", note: "a promise" },
          { text: "I **will not tell** anyone your secret.", note: "a promise, will not" },
          { text: "She **will not be** late tomorrow.", note: "won't be late" },
          { text: "We **will pay** the fee on Monday.", note: "a promise" },
        ],
        tip: "Will not becomes won't. I will not be late and I won't be late mean the same thing.",
      },
      {
        heading: "When to use it: predictions",
        body: [
          "Use will for a prediction, when you think something will happen in the future.",
          "Use it with words such as I think, probably, maybe, and I am sure.",
        ],
        examples: [
          { text: "I think it **will rain** tomorrow.", note: "a prediction" },
          { text: "Technology **will change** education in the future.", note: "a prediction" },
          { text: "He **will probably pass** the test.", note: "probably plus will" },
          { text: "I am sure she **will get** a good job.", note: "a prediction" },
        ],
      },
      {
        heading: "How to make it",
        body: [
          "Use will plus the base verb V1 for all subjects. Will never changes.",
          "For a question, put will before the subject. For a negative, use will not or won't.",
        ],
        examples: [
          { text: "I **will go** to school tomorrow.", note: "will plus base verb" },
          { text: "She **will go** to school tomorrow.", note: "will never changes" },
          { text: "**Will** you **come** with me?", note: "question form" },
          { text: "They **will not come** today.", note: "negative form" },
        ],
        mistakes: [
          { wrong: "She will goes to school.", right: "She will go to school.", why: "After will, use the base verb go, not goes." },
          { wrong: "I will can help you.", right: "I will be able to help you.", why: "Will and can cannot go together. Use will be able to." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["She will goes tomorrow.", "She will go tomorrow.", "She will going tomorrow.", "She will went tomorrow."],
        answer: 1,
        explain: "After will, use the base verb: will go.",
      },
      {
        question: "Which sentence is a decision made now?",
        options: ["I will take an umbrella. It is raining.", "I am taking an umbrella every day.", "I took an umbrella yesterday.", "I take an umbrella every day."],
        answer: 0,
        explain: "It is raining, so the speaker decides now: I will take an umbrella.",
      },
      {
        question: "What is the short form of will not?",
        options: ["willn't", "won't", "willnt", "wont"],
        answer: 1,
        explain: "Will not shortens to won't.",
      },
    ],
  },
  {
    slug: "future-going-to",
    step: 10,
    title: "Future with going to",
    short: "For plans and predictions from present evidence.",
    intro: "We use going to for a plan we already made. We also use it for a prediction when we can see the sign now. It is very common in spoken English.",
    timeline: { position: "future", label: "After now, plan already made", example: "She is going to study medicine." },
    formula: "Subject + am/is/are + going to + base verb",
    sections: [
      {
        heading: "When to use it: plans",
        body: [
          "Use going to for a plan you made before now.",
          "You already decided. Now you talk about it.",
        ],
        examples: [
          { text: "I **am going to study** medicine next year.", note: "a plan already made" },
          { text: "We **are going to visit** Pokhara in December.", note: "a plan already made" },
          { text: "She **is going to buy** a new laptop.", note: "a plan already made" },
          { text: "They **are going to build** a new school.", note: "a plan already made" },
        ],
      },
      {
        heading: "When to use it: predictions from present evidence",
        body: [
          "Use going to when you can see or feel the sign now.",
          "The future action looks sure because of what you see now.",
        ],
        examples: [
          { text: "Look at those black clouds! It **is going to rain**.", note: "the clouds are the sign" },
          { text: "He is driving too fast. He **is going to crash**.", note: "the speed is the sign" },
          { text: "She has studied hard. She **is going to pass** the test.", note: "her study is the sign" },
          { text: "The baby **is going to cry**.", note: "the sign is clear now" },
        ],
        tip: "Will is for a guess. Going to is for a prediction you can see coming.",
      },
      {
        heading: "How to make it",
        body: [
          "Use am, is, or are, then going to, then the base verb.",
          "For a question, put am, is, or are before the subject.",
        ],
        examples: [
          { text: "I **am going to travel** to Kathmandu.", note: "am going to plus base verb" },
          { text: "He **is going to travel** to Kathmandu.", note: "is going to plus base verb" },
          { text: "**Are** you **going to study** tonight?", note: "question form" },
          { text: "We **are not going to** watch TV tonight.", note: "negative form" },
        ],
      },
      {
        heading: "Will or going to?",
        body: [
          "Use going to for a plan you already made.",
          "Use will for a decision you make now, at the moment of speaking.",
        ],
        examples: [
          { text: "I **am going to meet** my friend tomorrow. We planned it yesterday.", note: "a plan" },
          { text: "The phone is ringing. I **will answer** it.", note: "a decision now" },
          { text: "She **is going to study** abroad next year. She already applied.", note: "a plan" },
          { text: "I **will help** you. Just tell me what to do.", note: "a decision now" },
        ],
        mistakes: [
          { wrong: "I am going to studies medicine.", right: "I am going to study medicine.", why: "After going to, use the base verb study, not studies." },
          { wrong: "She is going to rain.", right: "It is going to rain.", why: "Rain needs it as the subject, not she." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["I am going to studies medicine.", "I am going to study medicine.", "I am going to studying medicine.", "I going to study medicine."],
        answer: 1,
        explain: "After going to, use the base verb: going to study.",
      },
      {
        question: "Which sentence is a plan already made?",
        options: ["I will answer the phone.", "I am going to visit Pokhara in December. I already booked the bus.", "It will rain tomorrow, I think.", "I will help you now."],
        answer: 1,
        explain: "The bus is already booked, so the plan was made before: going to visit.",
      },
      {
        question: "Look at those black clouds! It ____ rain.",
        options: ["will", "is going to", "goes to", "is going"],
        answer: 1,
        explain: "The black clouds are present evidence, so use is going to rain.",
      },
    ],
  },
  {
    slug: "future-continuous",
    step: 11,
    title: "Future Continuous",
    short: "For an action in progress at a time in the future.",
    intro: "We use the future continuous for an action that will be in progress at a time in the future. At that time, the action will not be finished yet. It will still be happening.",
    timeline: { position: "future-span", label: "In progress in the future", example: "She will be working at 8 pm tomorrow." },
    formula: "Subject + will be + verb-ing",
    sections: [
      {
        heading: "When to use it: in progress at a future time",
        body: [
          "Use the future continuous to say what will be happening at one moment in the future.",
          "The action starts before that moment and is still going on at that moment.",
        ],
        examples: [
          { text: "At 8 pm tomorrow, I **will be studying** English.", note: "in progress at 8 pm tomorrow" },
          { text: "This time next week, she **will be travelling** to Kathmandu.", note: "in progress next week" },
          { text: "At 10 am on Monday, they **will be writing** the test.", note: "in progress at 10 am" },
          { text: "In 2030, people **will be using** more electric cars.", note: "in progress in 2030" },
        ],
      },
      {
        heading: "When to use it: polite questions about plans",
        body: [
          "We use the future continuous to ask politely about someone's plans.",
          "It sounds softer and more polite than will you.",
        ],
        examples: [
          { text: "**Will you be using** your laptop tonight?", note: "a polite question" },
          { text: "**Will you be coming** to the meeting tomorrow?", note: "a polite question" },
          { text: "**Will she be working** on Saturday?", note: "a polite question" },
          { text: "**Will they be staying** in Kathmandu long?", note: "a polite question" },
        ],
        tip: "Will you be using your laptop sounds more polite than Will you use your laptop.",
      },
      {
        heading: "How to make it",
        body: [
          "Use will be plus verb-ing for all subjects. Will be never changes.",
          "For a question, put will before the subject. For a negative, use will not be or won't be.",
        ],
        examples: [
          { text: "I **will be working** tomorrow.", note: "will be plus verb-ing" },
          { text: "She **will be working** tomorrow.", note: "will be never changes" },
          { text: "**Will** you **be studying** tonight?", note: "question form" },
          { text: "They **will not be travelling** next week.", note: "negative form" },
        ],
      },
      {
        heading: "Future continuous or future simple?",
        body: [
          "Use will plus the base verb for a simple future fact or decision.",
          "Use will be plus verb-ing when you want to show the action in progress at that time.",
        ],
        examples: [
          { text: "I **will study** English tomorrow.", note: "a simple future fact" },
          { text: "At 8 pm tomorrow, I **will be studying** English.", note: "in progress at 8 pm" },
          { text: "She **will arrive** at 5 pm.", note: "a simple future fact" },
          { text: "At 5 pm, we **will be waiting** at the station.", note: "in progress at 5 pm" },
        ],
        mistakes: [
          { wrong: "At 8 pm tomorrow, I will studying.", right: "At 8 pm tomorrow, I will be studying.", why: "Future continuous needs will be plus verb-ing." },
          { wrong: "She will be work at 9 am.", right: "She will be working at 9 am.", why: "After will be, use verb-ing: working." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["At 8 pm tomorrow, I will studying.", "At 8 pm tomorrow, I will be studying.", "At 8 pm tomorrow, I am study.", "At 8 pm tomorrow, I will studied."],
        answer: 1,
        explain: "An action in progress at a future time needs will be plus verb-ing: will be studying.",
      },
      {
        question: "Complete the sentence: This time next week, she ____ to Kathmandu.",
        options: ["will be travelling", "will travel", "is travelling", "travels"],
        answer: 0,
        explain: "This time next week shows an action in progress then, so use will be travelling.",
      },
      {
        question: "Which question is the polite future continuous form?",
        options: ["Will you use your laptop tonight?", "Will you be using your laptop tonight?", "Do you use your laptop tonight?", "Are you using your laptop tonight?"],
        answer: 1,
        explain: "Will you be using is the polite future continuous question form.",
      },
    ],
  },
  {
    slug: "irregular-verbs",
    step: 12,
    title: "Irregular Verbs",
    short: "The 60 most common irregular verbs, grouped so they are easy to learn.",
    intro: "Irregular verbs do not add -ed. You must learn each one. The good news is that many of them follow a pattern, and learning the pattern makes them easier.",
    sections: [
      {
        heading: "Group 1: all three forms are the same",
        body: [
          "Some verbs never change. V1, V2, and V3 are the same word.",
          "Examples: cut, put, set, hit, cost, shut, read, let, hurt, quit.",
        ],
        examples: [
          { text: "I **cut** the paper every day. I **cut** it yesterday. I have **cut** it.", note: "cut, cut, cut" },
          { text: "She **puts** the book here. She **put** it here yesterday.", note: "put, put, put" },
          { text: "The shop **shuts** at 9 pm. It **shut** at 9 pm last night.", note: "shut, shut, shut" },
        ],
        tip: "If the verb is in this group, you only need to learn one word.",
      },
      {
        heading: "Group 2: the past ends in -t",
        body: [
          "Many irregular verbs end in -t in the past form.",
          "Examples: buy and bought, bring and brought, catch and caught, teach and taught, think and thought.",
          "For most of these verbs, V2 and V3 are the same.",
        ],
        examples: [
          { text: "I **buy** books. I **bought** a book yesterday. I have **bought** many books.", note: "buy, bought, bought" },
          { text: "She **teaches** English. She **taught** yesterday. She has **taught** for five years.", note: "teach, taught, taught" },
          { text: "He **thinks** a lot. He **thought** about it. He has **thought** about it.", note: "think, thought, thought" },
        ],
      },
      {
        heading: "Group 3: the vowel changes",
        body: [
          "In some verbs, the vowel in the middle changes.",
          "Examples: sing and sang, sit and sat, win and won, run and ran, swim and swam, drink and drank.",
        ],
        examples: [
          { text: "She **sings** well. She **sang** yesterday.", note: "sing, sang, sung" },
          { text: "He **runs** every morning. He **ran** yesterday.", note: "run, ran, run" },
          { text: "They **sit** here. They **sat** here yesterday.", note: "sit, sat, sat" },
          { text: "I **drink** water. I **drank** water this morning.", note: "drink, drank, drunk" },
        ],
        tip: "Say the three forms out loud together: sing, sang, sung. Hearing the pattern helps you remember it.",
      },
      {
        heading: "Group 4: the participle ends in -n",
        body: [
          "Many common verbs end in -n or -en in the V3 form.",
          "Examples: eat and eaten, write and written, go and gone, see and seen, take and taken, give and given.",
        ],
        examples: [
          { text: "I **eat** rice. I **ate** rice. I have **eaten** rice.", note: "eat, ate, eaten" },
          { text: "She **writes** letters. She **wrote** a letter. She has **written** many letters.", note: "write, wrote, written" },
          { text: "He **goes** to school. He **went** yesterday. He has **gone** home.", note: "go, went, gone" },
          { text: "We **take** the bus. We **took** it. We have **taken** it many times.", note: "take, took, taken" },
        ],
      },
      {
        heading: "How to learn them",
        body: [
          "Learn five verbs a day, not all 60 at once.",
          "Write each verb three times: V1, V2, V3. Then make one sentence with each form.",
          "Use the full table below. It has all 60 verbs.",
        ],
        examples: [
          { text: "Day 1: **go, went, gone** - I go, I went, I have gone.", note: "learn in small groups" },
          { text: "Day 2: **eat, ate, eaten** - I eat, I ate, I have eaten.", note: "say them out loud" },
        ],
        tip: "Test yourself every day. Cover V2 and V3, look at V1, and try to say the other two forms.",
        mistakes: [
          { wrong: "I have went to school.", right: "I have gone to school.", why: "After have, use V3 gone, not the past form went." },
          { wrong: "She writed a letter.", right: "She wrote a letter.", why: "Write is irregular. Never add -ed to it." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "What is the V3 form of write?",
        options: ["writed", "wrote", "written", "writing"],
        answer: 2,
        explain: "Write is irregular: write, wrote, written. V3 is written.",
      },
      {
        question: "Which verb has the same form for V1, V2, and V3?",
        options: ["go", "cut", "eat", "buy"],
        answer: 1,
        explain: "Cut is the same in all three forms: cut, cut, cut.",
      },
      {
        question: "Choose the correct sentence.",
        options: ["I have ate breakfast.", "I have eaten breakfast.", "I have eat breakfast.", "I have eating breakfast."],
        answer: 1,
        explain: "After have, use V3 eaten.",
      },
    ],
  },
  {
    slug: "modal-verbs",
    step: 13,
    title: "Modal Verbs",
    short: "Can, could, may, might, should, must, will, would: small words, big meaning.",
    intro: "Modal verbs are small helping verbs. They show ability, permission, possibility, advice, and obligation. After a modal verb, always use the base verb, and never add -s.",
    sections: [
      {
        heading: "What is a modal verb?",
        body: [
          "A modal verb comes before a main verb and changes its meaning.",
          "The main verb after a modal is always the base form, with no -s and no -ed.",
          "Modal verbs do not change for he, she, or it. She can, he can, they can.",
        ],
        examples: [
          { text: "She **can swim** well.", note: "can plus base verb swim" },
          { text: "You **should study** every day.", note: "should plus base verb study" },
          { text: "He **must wear** a uniform.", note: "must plus base verb wear" },
          { text: "They **might come** tomorrow.", note: "might plus base verb come" },
        ],
        tip: "Never add -s after a modal verb. She can swim is right. She cans swim is wrong.",
      },
      {
        heading: "Ability and permission: can, could, may",
        body: [
          "Can shows ability now, or permission in a friendly way.",
          "Could shows past ability, or a polite request now.",
          "May shows formal permission, or a possibility.",
        ],
        examples: [
          { text: "I **can speak** three languages.", note: "ability now" },
          { text: "**Can** I **use** your phone?", note: "permission" },
          { text: "She **could read** when she was five.", note: "past ability" },
          { text: "**Could** you **help** me, please?", note: "polite request" },
          { text: "You **may leave** now.", note: "formal permission" },
        ],
      },
      {
        heading: "Possibility: may, might, could",
        body: [
          "May, might, and could all show that something is possible, but not sure.",
          "Might is the least sure of the three. May is a little more sure.",
        ],
        examples: [
          { text: "It **may rain** tomorrow.", note: "possible" },
          { text: "It **might rain** tomorrow.", note: "possible, less sure" },
          { text: "She **could be** at home now.", note: "possible" },
          { text: "The test **might be** difficult.", note: "possible, less sure" },
        ],
      },
      {
        heading: "Advice and obligation: should, must",
        body: [
          "Should gives advice. It means it is a good idea to do something.",
          "Must shows a strong obligation, a rule, or something that is necessary.",
          "Must not means it is not allowed. Should not means it is not a good idea.",
        ],
        examples: [
          { text: "You **should study** every day for IELTS.", note: "advice" },
          { text: "You **should not drive** fast.", note: "advice against" },
          { text: "You **must wear** a helmet on a bike.", note: "a rule" },
          { text: "You **must not smoke** in the hospital.", note: "not allowed" },
        ],
        mistakes: [
          { wrong: "She can speaks English.", right: "She can speak English.", why: "After a modal verb, use the base verb with no -s." },
          { wrong: "You must to study.", right: "You must study.", why: "After a modal verb, use the base verb with no to." },
        ],
      },
      {
        heading: "Will and would",
        body: [
          "Will shows the future, a decision, or a promise.",
          "Would is the past form of will. It also makes a polite request and shows a habit in the past.",
        ],
        examples: [
          { text: "I **will help** you tomorrow.", note: "future promise" },
          { text: "**Would** you **like** some tea?", note: "polite offer" },
          { text: "When I was a child, I **would play** outside every day.", note: "past habit" },
          { text: "She said she **would come** later.", note: "reported future" },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["She can speaks English.", "She can speak English.", "She can speaking English.", "She can spoke English."],
        answer: 1,
        explain: "After a modal verb, use the base verb: can speak.",
      },
      {
        question: "Which sentence gives advice?",
        options: ["You must wear a helmet.", "You should study every day.", "You may leave now.", "You can swim well."],
        answer: 1,
        explain: "Should gives advice: it is a good idea to study every day.",
      },
      {
        question: "Which sentence shows a possibility?",
        options: ["It might rain tomorrow.", "It rains every day.", "It rained yesterday.", "It is raining now."],
        answer: 0,
        explain: "Might shows that rain is possible, but not sure.",
      },
    ],
  },
  {
    slug: "phrasal-verbs",
    step: 14,
    title: "Phrasal Verbs",
    short: "A verb plus a small word makes a new meaning. Learn the 24 most useful ones.",
    intro: "A phrasal verb is a verb plus a small word, such as up, off, on, or out. Together they make a new meaning. You cannot guess the meaning from the two words alone, so you must learn each one.",
    sections: [
      {
        heading: "What is a phrasal verb?",
        body: [
          "A phrasal verb has two or three parts: a verb and a particle such as up, down, on, off, or out.",
          "The meaning is often different from the verb alone. Look up does not mean look in the direction of up.",
          "Phrasal verbs are very common in spoken English and in IELTS Speaking.",
        ],
        examples: [
          { text: "Please **look up** the word in a dictionary.", note: "look up means find the meaning" },
          { text: "He **gave up** smoking last year.", note: "give up means stop" },
          { text: "Please **turn off** the light.", note: "turn off means stop the light" },
          { text: "I **get up** at 6 o'clock.", note: "get up means leave bed" },
        ],
        tip: "Learn phrasal verbs in a sentence, not alone. The sentence shows the real meaning.",
      },
      {
        heading: "Daily life: get up, wake up, grow up, come back, go on",
        body: [
          "These phrasal verbs talk about everyday life.",
          "Get up means leave your bed. Wake up means stop sleeping. Grow up means become an adult.",
        ],
        examples: [
          { text: "I **wake up** at 5.30 and **get up** at 6.", note: "wake up, then get up" },
          { text: "He **grew up** in Damak.", note: "he became an adult in Damak" },
          { text: "She **came back** home late last night.", note: "came back means returned" },
          { text: "Please **go on** with your story.", note: "go on means continue" },
          { text: "**Carry on** with your work.", note: "carry on means continue" },
        ],
      },
      {
        heading: "Work and study: set up, find out, fill in, put off, call off",
        body: [
          "These phrasal verbs are useful for work, study, and IELTS Writing.",
          "Set up means start something new. Find out means learn a fact. Fill in means write in a form.",
        ],
        examples: [
          { text: "He **set up** a small shop in 2023.", note: "set up means started" },
          { text: "I need to **find out** the exam date.", note: "find out means learn" },
          { text: "Please **fill in** this form.", note: "fill in means complete the form" },
          { text: "They **put off** the meeting until Monday.", note: "put off means delay" },
          { text: "The match was **called off** because of rain.", note: "call off means cancel" },
        ],
      },
      {
        heading: "Travel and things: take off, turn up, pick up, drop off, run out of",
        body: [
          "These phrasal verbs talk about travel, machines, and everyday things.",
          "Take off can mean a plane leaves the ground, or you remove clothes. Turn up means arrive or appear.",
        ],
        examples: [
          { text: "The plane **takes off** at 10 am.", note: "takes off means leaves the ground" },
          { text: "He **turned up** late for class.", note: "turned up means arrived" },
          { text: "I will **pick you up** at 8 am.", note: "pick up means collect" },
          { text: "Please **drop me off** at the station.", note: "drop off means leave someone there" },
          { text: "We have **run out of** rice. We need to buy more.", note: "run out of means no more left" },
          { text: "My car **broke down** on the road.", note: "broke down means stopped working" },
        ],
      },
      {
        heading: "People: look after, look for, run into",
        body: [
          "These phrasal verbs talk about people.",
          "Look after means take care of someone. Look for means try to find something. Run into means meet by chance.",
        ],
        examples: [
          { text: "She **looks after** her little brother.", note: "look after means take care of" },
          { text: "I am **looking for** my keys.", note: "look for means try to find" },
          { text: "I **ran into** my old teacher in Kathmandu.", note: "ran into means met by chance" },
          { text: "Please **turn on** the fan. It is hot.", note: "turn on means start" },
        ],
        mistakes: [
          { wrong: "I look for my brother. He is ill.", right: "I look after my brother. He is ill.", why: "Look for means try to find. Look after means take care of." },
          { wrong: "Turn on the light off.", right: "Turn off the light.", why: "Turn off means stop the light. Do not mix on and off." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "What does look up mean in this sentence: Please look up the word in a dictionary?",
        options: ["Look at the sky.", "Find the meaning of the word.", "Look at the word.", "Lift the dictionary."],
        answer: 1,
        explain: "Look up means find the meaning of a word in a dictionary.",
      },
      {
        question: "Choose the correct sentence.",
        options: ["We have run out of rice.", "We have run out rice.", "We have run of rice.", "We have run out from rice."],
        answer: 0,
        explain: "Run out of means no more left: run out of rice.",
      },
      {
        question: "What does give up mean?",
        options: ["Give something to a person.", "Stop doing something.", "Lift something up.", "Take something."],
        answer: 1,
        explain: "Give up means stop doing something, such as smoking.",
      },
    ],
  },
  {
    slug: "subject-verb-agreement",
    step: 15,
    title: "Subject-Verb Agreement",
    short: "The verb must match the subject: singular subject, singular verb.",
    intro: "Subject-verb agreement means the verb matches the subject. A singular subject needs a singular verb, and a plural subject needs a plural verb. This rule is tested in every IELTS test.",
    sections: [
      {
        heading: "The basic rule: he, she, it plus -s",
        body: [
          "With I, you, we, and they, use the base verb.",
          "With he, she, and it, add -s or -es to the verb in the present simple.",
        ],
        examples: [
          { text: "I **work** hard. He **works** hard.", note: "singular subject, -s verb" },
          { text: "They **play** football. She **plays** football.", note: "singular subject, -s verb" },
          { text: "The student **studies** every day.", note: "the student is singular" },
          { text: "The students **study** every day.", note: "the students are plural" },
        ],
      },
      {
        heading: "Everyone, each, and every: always singular",
        body: [
          "Everyone, everybody, each, every, no one, and nobody are singular.",
          "Even though they talk about many people, the verb stays singular.",
        ],
        examples: [
          { text: "**Everyone has** a phone now.", note: "everyone plus has" },
          { text: "**Each student has** a book.", note: "each plus has" },
          { text: "**Every child needs** education.", note: "every plus needs" },
          { text: "**Nobody knows** the answer.", note: "nobody plus knows" },
        ],
        mistakes: [
          { wrong: "Everyone have a phone.", right: "Everyone has a phone.", why: "Everyone is singular, so use has, not have." },
          { wrong: "Each student have a book.", right: "Each student has a book.", why: "Each is singular, so use has." },
        ],
      },
      {
        heading: "The number of, a number of",
        body: [
          "The number of takes a singular verb. It means one number.",
          "A number of takes a plural verb. It means some, or several.",
        ],
        examples: [
          { text: "The number of students **is** rising.", note: "the number of plus singular" },
          { text: "The number of cars **has** increased.", note: "the number of plus singular" },
          { text: "A number of students **are** absent today.", note: "a number of plus plural" },
          { text: "A number of people **use** phones every day.", note: "a number of plus plural" },
        ],
        tip: "The number of = one number, so singular. A number of = some people, so plural.",
      },
      {
        heading: "Uncountable nouns are singular",
        body: [
          "Uncountable nouns have no plural form. They always take a singular verb.",
          "Common uncountable nouns: information, advice, money, water, furniture, equipment, homework, research, news, traffic.",
        ],
        examples: [
          { text: "The information **is** useful.", note: "information is singular" },
          { text: "The news **is** good today.", note: "news looks plural but is singular" },
          { text: "Your advice **was** very helpful.", note: "advice is singular" },
          { text: "The traffic **is** bad in Kathmandu.", note: "traffic is singular" },
        ],
        mistakes: [
          { wrong: "The informations are useful.", right: "The information is useful.", why: "Information is uncountable, so it has no plural form and takes is." },
        ],
      },
      {
        heading: "Words between the subject and the verb do not change it",
        body: [
          "Sometimes extra words sit between the subject and the verb.",
          "Those words do not change the verb. Find the real subject first.",
          "Also use there is with a singular noun and there are with a plural noun.",
        ],
        examples: [
          { text: "The teacher, with all her students, **is** here.", note: "the teacher is the subject, singular" },
          { text: "The books on the table **are** new.", note: "the books are the subject, plural" },
          { text: "There **is** a book on the table.", note: "one book, so is" },
          { text: "There **are** two books on the table.", note: "two books, so are" },
        ],
        tip: "Cover the words between the subject and the verb with your hand. Then the right verb becomes clear.",
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["Everyone have a phone.", "Everyone has a phone.", "Everyone having a phone.", "Everyone are having a phone."],
        answer: 1,
        explain: "Everyone is singular, so use has.",
      },
      {
        question: "Choose the correct sentence.",
        options: ["The information are useful.", "The informations is useful.", "The information is useful.", "The informations are useful."],
        answer: 2,
        explain: "Information is uncountable, so it takes the singular verb is and has no plural form.",
      },
      {
        question: "Complete the sentence: The number of students ____ rising.",
        options: ["are", "is", "were are", "have"],
        answer: 1,
        explain: "The number of takes a singular verb: is.",
      },
    ],
  },
  {
    slug: "active-passive",
    step: 16,
    title: "Active and Passive Voice",
    short: "Active: the subject does the action. Passive: the action happens to the subject.",
    intro: "In the active voice, the subject does the action. In the passive voice, the subject receives the action. Both are correct, and we choose the one that fits the sentence.",
    formula: "Object becomes subject + be + V3",
    sections: [
      {
        heading: "Active voice: the subject does the action",
        body: [
          "In the active voice, the subject is the doer.",
          "The order is: subject, verb, object.",
        ],
        examples: [
          { text: "The teacher **explains** the lesson.", note: "the teacher does the action" },
          { text: "People **use** phones every day.", note: "people do the action" },
          { text: "The company **built** a new school.", note: "the company does the action" },
          { text: "She **wrote** a letter.", note: "she does the action" },
        ],
      },
      {
        heading: "Passive voice: the subject receives the action",
        body: [
          "In the passive voice, the object of the active sentence becomes the subject.",
          "The form is: be plus V3. The doer is often not important, so we can leave it out.",
          "Use by plus the doer only when the doer is important.",
        ],
        examples: [
          { text: "The lesson **is explained** by the teacher.", note: "the lesson receives the action" },
          { text: "Phones **are used** every day.", note: "phones receive the action" },
          { text: "A new school **was built** in 2023.", note: "the school receives the action" },
          { text: "A letter **was written** by her.", note: "a letter receives the action" },
        ],
        tip: "To change active to passive: move the object to the front, add be plus V3, and move the subject to the end with by, or leave it out.",
      },
      {
        heading: "Passive in the present, past, and future",
        body: [
          "The passive works in every tense. Only the form of be changes.",
          "Present: is or are plus V3. Past: was or were plus V3. Future: will be plus V3.",
        ],
        examples: [
          { text: "Rice **is grown** in Nepal. (present)", note: "is plus V3" },
          { text: "Rice **was grown** here last year. (past)", note: "was plus V3" },
          { text: "Rice **will be grown** here next year. (future)", note: "will be plus V3" },
          { text: "The test **is held** every month. (present)", note: "is plus V3" },
          { text: "The test **was held** last month. (past)", note: "was plus V3" },
        ],
        table: {
          headers: ["Tense", "Active", "Passive"],
          rows: [
            ["Present simple", "They clean the room.", "The room is cleaned."],
            ["Past simple", "They cleaned the room.", "The room was cleaned."],
            ["Present perfect", "They have cleaned the room.", "The room has been cleaned."],
            ["Future", "They will clean the room.", "The room will be cleaned."],
          ],
        },
      },
      {
        heading: "When to use the passive in IELTS",
        body: [
          "Use the passive when the action is more important than the doer.",
          "Use it in IELTS Writing Task 1 to describe processes and charts.",
          "Do not use the passive in every sentence. Mix active and passive.",
        ],
        examples: [
          { text: "The water **is heated** and then **poured** into the cup.", note: "a process, doer not important" },
          { text: "The graph **shows** a rise in sales. (active is better here)", note: "active fits the graph" },
          { text: "Tea **is grown** in Ilam.", note: "the place matters, not the farmer" },
          { text: "The road **was built** in 2020.", note: "the road matters, not the builder" },
        ],
        mistakes: [
          { wrong: "The room is clean by them.", right: "The room is cleaned by them.", why: "Passive needs be plus V3: is cleaned, not is clean." },
          { wrong: "The letter was wrote by her.", right: "The letter was written by her.", why: "Passive needs V3 written, not the past form wrote." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct passive sentence.",
        options: ["The room is clean by them.", "The room is cleaned by them.", "The room cleaned by them.", "The room is cleaning by them."],
        answer: 1,
        explain: "Passive needs be plus V3: is cleaned.",
      },
      {
        question: "What is the passive form of: They built a new school?",
        options: ["A new school is built.", "A new school was built.", "A new school builds.", "A new school was building."],
        answer: 1,
        explain: "Built is past simple, so the passive is was plus V3: was built.",
      },
      {
        question: "Which sentence is best for describing a process in IELTS Writing Task 1?",
        options: ["Someone heats the water.", "The water is heated.", "He heats the water.", "They are heating the water."],
        answer: 1,
        explain: "In a process, the action matters more than the doer, so use the passive: is heated.",
      },
    ],
  },
  {
    slug: "common-mistakes",
    step: 17,
    title: "Common Mistakes",
    short: "The 15 verb mistakes IELTS learners make most often, fixed one by one.",
    intro: "These are the mistakes that Nepali learners of English make most often. Learn them now, and your IELTS Writing and Speaking will be much stronger. Each mistake has a fix and a reason.",
    sections: [
      {
        heading: "Mistake 1 to 5: the verb itself",
        body: [
          "Many mistakes come from the verb form. Check the subject first, then the verb.",
          "Agree is a verb, so it needs no am. Go needs -es with he. Study needs the past simple with yesterday.",
        ],
        examples: [
          { text: "I **agree** with you. (not: I am agree)", note: "agree is a verb" },
          { text: "He **goes** to school. (not: He go)", note: "he needs -es" },
          { text: "I **studied** yesterday. (not: I have studied yesterday)", note: "yesterday needs past simple" },
          { text: "She **does not like** tea. (not: She do not like)", note: "she needs does not" },
          { text: "She **does not like** tea. (not: She don't like)", note: "don't is only for I, you, we, they" },
        ],
        mistakes: [
          { wrong: "I am agree with you.", right: "I agree with you.", why: "Agree is a verb, so use it alone. Am is only for adjectives, such as I am happy." },
          { wrong: "He go to school.", right: "He goes to school.", why: "With he, the present simple verb needs -es." },
          { wrong: "I have studied yesterday.", right: "I studied yesterday.", why: "Yesterday is a finished time, so use the past simple." },
          { wrong: "She don't like tea.", right: "She doesn't like tea.", why: "With she, use does not, short form doesn't. Don't is for I, you, we, and they." },
        ],
      },
      {
        heading: "Mistake 6 to 10: time, plurals, and modals",
        body: [
          "Since 2020 means from the past up to now, so use the present perfect.",
          "Information has no plural form. Everyone is singular. Will and can cannot go together.",
        ],
        examples: [
          { text: "I **have lived** here since 2020. (not: I am living here since 2020)", note: "since needs present perfect" },
          { text: "The information **is** useful. (not: The informations are)", note: "information is uncountable" },
          { text: "**Everyone has** a phone. (not: Everyone have)", note: "everyone is singular" },
          { text: "I **will be able to** help you. (not: I will can)", note: "will be able to replaces will can" },
          { text: "He is **married to** her. (not: married with her)", note: "married to is the correct preposition" },
        ],
        mistakes: [
          { wrong: "I am living here since 2020.", right: "I have lived here since 2020.", why: "Since 2020 means from the past up to now, so use the present perfect." },
          { wrong: "The informations are useful.", right: "The information is useful.", why: "Information is uncountable. It has no plural form and takes is." },
          { wrong: "Everyone have a phone.", right: "Everyone has a phone.", why: "Everyone is singular, so use has." },
          { wrong: "I will can help you.", right: "I will be able to help you.", why: "Two modals cannot go together. Use will be able to for future ability." },
          { wrong: "He is married with her.", right: "He is married to her.", why: "In English, we say married to, not married with." },
        ],
      },
      {
        heading: "Used to and be used to: a common confusion",
        body: [
          "I used to wake up early means I woke up early in the past, but I do not do it now.",
          "I am used to waking up early means waking up early is normal for me now. It is my habit.",
          "The two phrases look alike but mean different things.",
        ],
        examples: [
          { text: "I **used to wake up** early when I was a student. Now I wake up late.", note: "a past habit that stopped" },
          { text: "I **am used to waking up** early. It is easy for me.", note: "a habit that is normal now" },
          { text: "She **used to live** in Damak. Now she lives in Kathmandu.", note: "a past habit that stopped" },
          { text: "He **is used to working** at night.", note: "working at night is normal for him" },
        ],
        tip: "Used to plus base verb = a past habit. Be used to plus verb-ing = something is normal now.",
        mistakes: [
          { wrong: "I am used to wake up early. (to mean a past habit)", right: "I used to wake up early.", why: "For a past habit that stopped, use used to plus the base verb, with no am." },
        ],
      },
      {
        heading: "Mistake 11 to 15: five more to fix",
        body: [
          "These five mistakes are also very common in IELTS Writing.",
          "Check them every time you write: prepositions, articles, and verb forms.",
        ],
        examples: [
          { text: "I am **interested in** music. (not: interested on)", note: "interested in" },
          { text: "She **suggested** studying more. (not: She suggested me to study)", note: "suggest plus verb-ing" },
          { text: "I **went** to school. (not: I have went)", note: "have needs V3 gone" },
          { text: "There **is** a book. There **are** two books.", note: "is for one, are for two" },
          { text: "He **is good at** English. (not: good in English)", note: "good at" },
        ],
        mistakes: [
          { wrong: "I am interested on music.", right: "I am interested in music.", why: "The correct preposition after interested is in, not on." },
          { wrong: "She suggested me to study more.", right: "She suggested studying more.", why: "Suggest is followed by verb-ing, not by a person plus to." },
          { wrong: "I have went to school.", right: "I have gone to school.", why: "After have, use V3 gone, not the past form went." },
          { wrong: "There is two books.", right: "There are two books.", why: "Two books is plural, so use are." },
          { wrong: "He is good in English.", right: "He is good at English.", why: "The correct preposition after good is at, not in." },
        ],
      },
    ],
    miniCheck: [
      {
        question: "Choose the correct sentence.",
        options: ["I am agree with you.", "I agree with you.", "I am agreeing with you.", "I agrees with you."],
        answer: 1,
        explain: "Agree is a verb, so use it alone: I agree.",
      },
      {
        question: "What is the difference: I used to wake up early and I am used to waking up early?",
        options: ["They mean the same thing.", "Used to is a past habit that stopped; am used to means it is normal now.", "Am used to is a past habit; used to means it is normal now.", "Both are wrong."],
        answer: 1,
        explain: "Used to shows a past habit that stopped. Am used to shows something that is normal now.",
      },
      {
        question: "Choose the correct sentence.",
        options: ["I will can help you.", "I will be able to help you.", "I will can to help you.", "I can will help you."],
        answer: 1,
        explain: "Will and can cannot go together. Use will be able to for future ability.",
      },
    ],
  },
];

export const LESSONS: Lesson[] = [...CORE_LESSONS, ...EXTRA_LESSONS];

export const IRREGULAR_VERBS: { base: string; past: string; participle: string; group: string }[] = [
  { base: "cut", past: "cut", participle: "cut", group: "same" },
  { base: "put", past: "put", participle: "put", group: "same" },
  { base: "set", past: "set", participle: "set", group: "same" },
  { base: "hit", past: "hit", participle: "hit", group: "same" },
  { base: "cost", past: "cost", participle: "cost", group: "same" },
  { base: "shut", past: "shut", participle: "shut", group: "same" },
  { base: "read", past: "read", participle: "read", group: "same" },
  { base: "let", past: "let", participle: "let", group: "same" },
  { base: "hurt", past: "hurt", participle: "hurt", group: "same" },
  { base: "quit", past: "quit", participle: "quit", group: "same" },
  { base: "buy", past: "bought", participle: "bought", group: "t-ending" },
  { base: "bring", past: "brought", participle: "brought", group: "t-ending" },
  { base: "catch", past: "caught", participle: "caught", group: "t-ending" },
  { base: "teach", past: "taught", participle: "taught", group: "t-ending" },
  { base: "think", past: "thought", participle: "thought", group: "t-ending" },
  { base: "feel", past: "felt", participle: "felt", group: "t-ending" },
  { base: "keep", past: "kept", participle: "kept", group: "t-ending" },
  { base: "sleep", past: "slept", participle: "slept", group: "t-ending" },
  { base: "leave", past: "left", participle: "left", group: "t-ending" },
  { base: "lose", past: "lost", participle: "lost", group: "t-ending" },
  { base: "build", past: "built", participle: "built", group: "t-ending" },
  { base: "send", past: "sent", participle: "sent", group: "t-ending" },
  { base: "spend", past: "spent", participle: "spent", group: "t-ending" },
  { base: "meet", past: "met", participle: "met", group: "t-ending" },
  { base: "sit", past: "sat", participle: "sat", group: "vowel-change" },
  { base: "win", past: "won", participle: "won", group: "vowel-change" },
  { base: "run", past: "ran", participle: "run", group: "vowel-change" },
  { base: "come", past: "came", participle: "come", group: "vowel-change" },
  { base: "become", past: "became", participle: "become", group: "vowel-change" },
  { base: "get", past: "got", participle: "got", group: "vowel-change" },
  { base: "swim", past: "swam", participle: "swum", group: "vowel-change" },
  { base: "drink", past: "drank", participle: "drunk", group: "vowel-change" },
  { base: "ring", past: "rang", participle: "rung", group: "vowel-change" },
  { base: "dig", past: "dug", participle: "dug", group: "vowel-change" },
  { base: "stick", past: "stuck", participle: "stuck", group: "vowel-change" },
  { base: "hang", past: "hung", participle: "hung", group: "vowel-change" },
  { base: "sing", past: "sang", participle: "sung", group: "n-ending" },
  { base: "begin", past: "began", participle: "begun", group: "n-ending" },
  { base: "eat", past: "ate", participle: "eaten", group: "n-ending" },
  { base: "write", past: "wrote", participle: "written", group: "n-ending" },
  { base: "go", past: "went", participle: "gone", group: "n-ending" },
  { base: "see", past: "saw", participle: "seen", group: "n-ending" },
  { base: "take", past: "took", participle: "taken", group: "n-ending" },
  { base: "give", past: "gave", participle: "given", group: "n-ending" },
  { base: "speak", past: "spoke", participle: "spoken", group: "n-ending" },
  { base: "break", past: "broke", participle: "broken", group: "n-ending" },
  { base: "choose", past: "chose", participle: "chosen", group: "n-ending" },
  { base: "drive", past: "drove", participle: "driven", group: "n-ending" },
  { base: "do", past: "did", participle: "done", group: "other" },
  { base: "have", past: "had", participle: "had", group: "other" },
  { base: "make", past: "made", participle: "made", group: "other" },
  { base: "find", past: "found", participle: "found", group: "other" },
  { base: "say", past: "said", participle: "said", group: "other" },
  { base: "pay", past: "paid", participle: "paid", group: "other" },
  { base: "stand", past: "stood", participle: "stood", group: "other" },
  { base: "understand", past: "understood", participle: "understood", group: "other" },
  { base: "hold", past: "held", participle: "held", group: "other" },
  { base: "hear", past: "heard", participle: "heard", group: "other" },
  { base: "sell", past: "sold", participle: "sold", group: "other" },
  { base: "tell", past: "told", participle: "told", group: "other" },
];

export const MODALS: { modal: string; meaning: string; example: string; note?: string }[] = [
  { modal: "can", meaning: "Ability now, or friendly permission.", example: "She can speak English well.", note: "Use can for what you are able to do now." },
  { modal: "could", meaning: "Past ability, or a polite request.", example: "Could you help me, please?", note: "Could is softer and more polite than can in a request." },
  { modal: "may", meaning: "Formal permission, or a possibility.", example: "You may leave the room now.", note: "May is more formal than can for permission." },
  { modal: "might", meaning: "Possibility, but not sure.", example: "It might rain tomorrow.", note: "Might is the least sure of may, might, and could." },
  { modal: "should", meaning: "Advice, or a good idea.", example: "You should study every day for IELTS.", note: "Should is weaker than must. It is advice, not a rule." },
  { modal: "must", meaning: "Strong obligation, a rule, or something necessary.", example: "You must wear a helmet on a bike.", note: "Must not means it is not allowed." },
  { modal: "will", meaning: "Future, a decision now, or a promise.", example: "I will help you tomorrow.", note: "Will never changes, and it is followed by the base verb." },
  { modal: "would", meaning: "Polite request, past habit, or the past of will.", example: "Would you like some tea?", note: "Would makes a request sound polite." },
];

export const PHRASAL_VERBS: { verb: string; meaning: string; example: string }[] = [
  { verb: "look up", meaning: "Find the meaning of a word in a dictionary or on the internet.", example: "Please look up the word in a dictionary." },
  { verb: "give up", meaning: "Stop doing something.", example: "He gave up smoking last year." },
  { verb: "turn on", meaning: "Start a machine, light, or device.", example: "Please turn on the fan. It is hot." },
  { verb: "turn off", meaning: "Stop a machine, light, or device.", example: "Please turn off the light before you sleep." },
  { verb: "put off", meaning: "Delay something until later.", example: "They put off the meeting until Monday." },
  { verb: "take off", meaning: "A plane leaves the ground, or you remove clothes.", example: "The plane takes off at 10 am." },
  { verb: "get up", meaning: "Leave your bed in the morning.", example: "I get up at 6 o'clock every day." },
  { verb: "wake up", meaning: "Stop sleeping.", example: "I wake up at 5.30 every morning." },
  { verb: "look after", meaning: "Take care of someone or something.", example: "She looks after her little brother." },
  { verb: "look for", meaning: "Try to find something or someone.", example: "I am looking for my keys." },
  { verb: "find out", meaning: "Learn a fact or discover the truth.", example: "I need to find out the exam date." },
  { verb: "run out of", meaning: "Have no more of something left.", example: "We have run out of rice. We need to buy more." },
  { verb: "come back", meaning: "Return to a place.", example: "She came back home late last night." },
  { verb: "go on", meaning: "Continue.", example: "Please go on with your story." },
  { verb: "carry on", meaning: "Continue doing something.", example: "Carry on with your work, please." },
  { verb: "set up", meaning: "Start something new, such as a business or a system.", example: "He set up a small shop in 2023." },
  { verb: "break down", meaning: "Stop working, such as a car or a machine.", example: "My car broke down on the road." },
  { verb: "call off", meaning: "Cancel something.", example: "The match was called off because of rain." },
  { verb: "pick up", meaning: "Collect someone or something.", example: "I will pick you up at 8 am." },
  { verb: "drop off", meaning: "Leave someone or something at a place.", example: "Please drop me off at the station." },
  { verb: "fill in", meaning: "Write the answers in a form.", example: "Please fill in this form." },
  { verb: "turn up", meaning: "Arrive or appear, often late.", example: "He turned up late for class." },
  { verb: "grow up", meaning: "Become an adult.", example: "He grew up in Damak." },
  { verb: "run into", meaning: "Meet someone by chance.", example: "I ran into my old teacher in Kathmandu." },
];

export const COMMON_MISTAKES: { wrong: string; right: string; why: string }[] = [
  { wrong: "I am agree with you.", right: "I agree with you.", why: "Agree is a verb, so use it alone. Am is only for adjectives, such as I am happy." },
  { wrong: "He go to school.", right: "He goes to school.", why: "With he, the present simple verb needs -es." },
  { wrong: "I have studied yesterday.", right: "I studied yesterday.", why: "Yesterday is a finished time, so use the past simple, not the present perfect." },
  { wrong: "She don't like tea.", right: "She doesn't like tea.", why: "With she, use does not, short form doesn't. Don't is for I, you, we, and they." },
  { wrong: "I am living here since 2020.", right: "I have lived here since 2020.", why: "Since 2020 means from the past up to now, so use the present perfect." },
  { wrong: "The informations are useful.", right: "The information is useful.", why: "Information is uncountable. It has no plural form and takes the singular verb is." },
  { wrong: "Everyone have a phone.", right: "Everyone has a phone.", why: "Everyone is singular, so use has, not have." },
  { wrong: "I will can help you.", right: "I will be able to help you.", why: "Will and can cannot go together. Use will be able to for future ability." },
  { wrong: "He is married with her.", right: "He is married to her.", why: "In English, we say married to, not married with." },
  { wrong: "I am used to wake up early.", right: "I used to wake up early.", why: "For a past habit that stopped, use used to plus the base verb. I am used to waking up early is different: it means waking up early is normal for me now." },
  { wrong: "I am interested on music.", right: "I am interested in music.", why: "The correct preposition after interested is in, not on." },
  { wrong: "She suggested me to study more.", right: "She suggested studying more.", why: "Suggest is followed by verb-ing, not by a person plus to." },
  { wrong: "I have went to school.", right: "I have gone to school.", why: "After have, use V3 gone, not the past form went." },
  { wrong: "There is two books.", right: "There are two books.", why: "Two books is plural, so use are, not is." },
  { wrong: "He is good in English.", right: "He is good at English.", why: "The correct preposition after good is at, not in." },
];

export interface QuizQ {
  question: string;
  options: string[];
  answer: number;
  explain: string;
}

export const TENSE_QUIZ: QuizQ[] = [
  {
    question: "Choose the correct sentence. (present simple)",
    options: ["He go to work every day.", "He goes to work every day.", "He going to work every day.", "He gone to work every day."],
    answer: 1,
    explain: "He needs -es in the present simple: goes.",
  },
  {
    question: "She ____ English every day. (present simple)",
    options: ["study", "studies", "studying", "studied"],
    answer: 1,
    explain: "With she, the present simple verb takes -s: studies.",
  },
  {
    question: "Look! It ____ now. (present continuous)",
    options: ["rains", "is raining", "rained", "rain"],
    answer: 1,
    explain: "Now shows an action happening at this moment: is raining.",
  },
  {
    question: "I ____ my homework at the moment. (present continuous)",
    options: ["am doing", "do", "did", "have done"],
    answer: 0,
    explain: "At the moment shows an action happening now: am doing.",
  },
  {
    question: "They ____ to Pokhara last year. (past simple)",
    options: ["go", "went", "gone", "going"],
    answer: 1,
    explain: "Last year is a finished past time: went.",
  },
  {
    question: "She ____ TV when I called her. (past continuous)",
    options: ["watched", "watches", "was watching", "is watching"],
    answer: 2,
    explain: "The long action in progress when the phone rang needs was watching.",
  },
  {
    question: "At 8 pm last night, I ____ dinner. (past continuous)",
    options: ["was cooking", "cook", "am cooking", "cooked"],
    answer: 0,
    explain: "At 8 pm last night, the action was in progress: was cooking.",
  },
  {
    question: "I ____ my keys. I cannot open the door. (present perfect)",
    options: ["lost", "have lost", "am losing", "lose"],
    answer: 1,
    explain: "A past action with a result now needs the present perfect: have lost.",
  },
  {
    question: "Have you ____ visited Kathmandu? (present perfect)",
    options: ["ever", "yesterday", "last week", "ago"],
    answer: 0,
    explain: "Ever is used with the present perfect to ask about life experience.",
  },
  {
    question: "The train ____ before I arrived at the station. (past perfect)",
    options: ["left", "has left", "had left", "leaves"],
    answer: 2,
    explain: "The train left first, before the later past action, so use had left.",
  },
  {
    question: "I think it ____ tomorrow. (future with will)",
    options: ["rains", "will rain", "rained", "is rain"],
    answer: 1,
    explain: "I think shows a prediction, so use will rain.",
  },
  {
    question: "Look at those black clouds! It ____. (future with going to)",
    options: ["is going to rain", "will rains", "rains", "rained"],
    answer: 0,
    explain: "The black clouds are present evidence, so use is going to rain.",
  },
  {
    question: "We ____ to visit Pokhara in December. We already booked the bus. (future with going to)",
    options: ["will", "are going", "go", "went"],
    answer: 1,
    explain: "The plan was already made, so use are going to visit.",
  },
  {
    question: "At 8 pm tomorrow, I ____ English. (future continuous)",
    options: ["will be studying", "will study", "study", "studied"],
    answer: 0,
    explain: "At 8 pm tomorrow, the action will be in progress: will be studying.",
  },
  {
    question: "Choose the correct sentence. (past simple)",
    options: ["Did you went to school?", "Did you go to school?", "Did you gone to school?", "Did you going to school?"],
    answer: 1,
    explain: "After did, use the base verb: go.",
  },
];

export const FILL_BLANK: QuizQ[] = [
  {
    question: "She ____ (go) to school every day.",
    options: ["go", "goes", "going", "went"],
    answer: 1,
    explain: "With she in the present simple, the verb takes -es: goes.",
  },
  {
    question: "They ____ (play) football right now.",
    options: ["are playing", "plays", "played", "play"],
    answer: 0,
    explain: "Right now shows an action happening at this moment: are playing.",
  },
  {
    question: "I ____ (visit) Pokhara last year.",
    options: ["visit", "visits", "visited", "visiting"],
    answer: 2,
    explain: "Last year is a finished past time: visited.",
  },
  {
    question: "She ____ (cook) dinner when he called.",
    options: ["was cooking", "cooks", "is cooking", "cooked"],
    answer: 0,
    explain: "The long action in progress when he called needs was cooking.",
  },
  {
    question: "He ____ (finish) his work, so he is free now.",
    options: ["has finished", "finished", "finishes", "is finishing"],
    answer: 0,
    explain: "A past action with a result now needs the present perfect: has finished.",
  },
  {
    question: "The train ____ (leave) before I arrived.",
    options: ["had left", "has left", "left", "leaves"],
    answer: 0,
    explain: "The train left first, before the later past action, so use had left.",
  },
  {
    question: "I ____ (help) you with your homework. I promise.",
    options: ["will help", "help", "helped", "am help"],
    answer: 0,
    explain: "A promise about the future uses will: will help.",
  },
  {
    question: "We ____ (travel) to Kathmandu next month. We already bought the tickets.",
    options: ["are going to travel", "will travels", "travel", "travelled"],
    answer: 0,
    explain: "The plan was already made, so use are going to travel.",
  },
  {
    question: "At 10 am tomorrow, they ____ (write) the test.",
    options: ["will be writing", "will write", "write", "wrote"],
    answer: 0,
    explain: "At 10 am tomorrow, the action will be in progress: will be writing.",
  },
  {
    question: "Water ____ (boil) at 100 degrees.",
    options: ["boils", "boil", "is boiling", "boiled"],
    answer: 0,
    explain: "A fact that is always true uses the present simple: boils.",
  },
  {
    question: "I ____ (live) here since 2020.",
    options: ["have lived", "am living", "lived", "live"],
    answer: 0,
    explain: "Since 2020 means from the past up to now, so use the present perfect: have lived.",
  },
  {
    question: "____ you ____ (watch) TV last night?",
    options: ["Did, watch", "Do, watched", "Did, watched", "Are, watching"],
    answer: 0,
    explain: "A past question uses did plus the base verb: Did you watch.",
  },
  {
    question: "She ____ (not like) cold weather.",
    options: ["does not like", "do not like", "does not likes", "is not like"],
    answer: 0,
    explain: "With she, the negative uses does not plus the base verb: does not like.",
  },
  {
    question: "Look! She ____ (run) to school now.",
    options: ["is running", "runs", "ran", "run"],
    answer: 0,
    explain: "Now shows an action happening at this moment: is running.",
  },
  {
    question: "He ____ (buy) a new phone two days ago.",
    options: ["bought", "buy", "has bought", "is buying"],
    answer: 0,
    explain: "Two days ago is a finished past time: bought.",
  },
];

export const MATCH_PAIRS: { base: string; past: string }[] = [
  { base: "go", past: "went" },
  { base: "eat", past: "ate" },
  { base: "write", past: "wrote" },
  { base: "buy", past: "bought" },
  { base: "teach", past: "taught" },
  { base: "sing", past: "sang" },
  { base: "begin", past: "began" },
  { base: "take", past: "took" },
  { base: "see", past: "saw" },
  { base: "give", past: "gave" },
  { base: "speak", past: "spoke" },
  { base: "break", past: "broke" },
];
