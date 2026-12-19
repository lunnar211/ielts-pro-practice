// English from Basics — extra lessons + simple Nepali summaries.
// Original material written for IELTS Pro Practice. Simple English first,
// then a short Nepali (Roman + Devanagari) meaning for every lesson.
import type { Lesson } from "./learn-english";

export const NEPALI_SUMMARIES: Record<string, string> = {
  "what-is-a-verb": "Verb भनेको काम बुझाउने शब्द हो (खानु, जानु, खेल्नु)। हरेक वाक्यमा verb चाहिन्छ।",
  "verb-forms": "एउटै verb का रूपहरू: go – went – gone – going। यी रूपहरू याद गर्नुहोस्।",
  "present-simple": "हरेक दिन हुने कामका लागि: I go. He goes. (ऊ/उनीसँग -s थपिन्छ।)",
  "present-continuous": "अहिले भइरहेको कामका लागि: I am going now. (am/is/are + verb-ing)",
  "past-simple": "सकिएको पुरानो कामका लागि: I went yesterday. (हिजो, गएको हप्ता)",
  "past-continuous": "पुरानो समयमा भइरहेको काम: I was sleeping at 9 pm. (was/were + verb-ing)",
  "present-perfect": "पुरानो काम, तर अहिले पनि सम्बन्ध छ: I have finished. (have/has + V3)",
  "past-perfect": "दुई पुराना काममध्ये पहिले भएको: The train had left before I arrived.",
  "future-will": "भविष्यको निर्णय/वाचा: I will help you. (will + verb)",
  "future-going-to": "पहिले नै योजना बनाएको भविष्य: I am going to study tonight.",
  "future-continuous": "भविष्यको त्यो बेला भइरहेको काम: This time tomorrow, I will be travelling.",
  "irregular-verbs": "नियम नमान्ने verb हरू: go–went, eat–ate, see–saw। यी कण्ठ गर्नुपर्छ।",
  "modal-verbs": "Can, should, must — सक्ने, गर्नुपर्ने, जरुरी बुझाउँछन्। पछि सधैं base verb आउँछ।",
  "phrasal-verbs": "Verb + सानो शब्द = नयाँ अर्थ: give up = छोड्नु, look after = हेरचाह गर्नु।",
  "subject-verb-agreement": "He/She/It सँग verb मा -s: She works. They work. यो गल्ती धेरै हुन्छ।",
  "active-passive": "Active: Ram wrote the letter. Passive: The letter was written by Ram.",
  "common-mistakes": "धेरै विद्यार्थीले गर्ने गल्तीहरू र तिनको सही रूप।",
  "sentence-building": "वाक्य बनाउने सजिलो तरिका: कसले + के गर्छ + के/कहाँ/कहिले। Subject + Verb + Object।",
  "speaking-drills": "मुखले बोल्ने अभ्यास: छोटा वाक्य दोहोर्‍याउनुहोस्, आफ्नो बारेमा बोल्नुहोस्, हरेक दिन १० मिनेट।",
  "band-6-mistakes": "Band 6 मा रोक्ने गल्तीहरू: article, plural -s, tense mix, I am agree जस्ता गल्ती सच्याउनुहोस्।",
};

export const EXTRA_LESSONS: Lesson[] = [
  {
    slug: "sentence-building",
    step: 18,
    title: "Sentence Building: Subject + Verb + Object",
    short: "Build any simple sentence with one formula: who + does what + what/where/when.",
    intro: "Most English sentences follow one order: Subject (who) + Verb (action) + Object (what). Learn this order and you can build thousands of correct sentences.",
    formula: "Subject + Verb + Object  →  I + play + football.",
    sections: [
      {
        heading: "The three building blocks",
        body: [
          "Subject = who or what does the action: I, she, my brother, the teacher.",
          "Verb = the action: play, write, teach, drink.",
          "Object = what receives the action: football, a letter, English, tea.",
        ],
        examples: [
          { text: "**I play football.**", note: "I = subject, play = verb, football = object" },
          { text: "**She writes a letter.**", note: "she + writes + a letter" },
          { text: "**My brother teaches English.**", note: "my brother + teaches + English" },
        ],
        tip: "Nepali order is different (म फुटबल खेल्छु = I football play). In English the verb comes in the middle: I play football.",
      },
      {
        heading: "Add where and when",
        body: ["After the object, add place, then time. This makes your sentence longer and better for IELTS."],
        examples: [
          { text: "I play football **in the field** **every evening**." },
          { text: "She studies English **at home** **in the morning**." },
          { text: "We watched a film **at my friend's house** **last night**." },
        ],
      },
      {
        heading: "Helping verb + main verb",
        body: [
          "A helping verb (can, will, should, am/is/are, have/has, do/does/did) comes before the main verb.",
          "The main verb carries the meaning. The helping verb shows time, ability or a question.",
        ],
        examples: [
          { text: "I **can play** football.", note: "can = helping, play = main" },
          { text: "She **is reading** a book.", note: "is = helping, reading = main" },
          { text: "They **have finished** the work.", note: "have = helping, finished = main" },
          { text: "**Do** you **speak** English?", note: "do = helping (question), speak = main" },
        ],
        mistakes: [
          { wrong: "I can to play football.", right: "I can play football.", why: "After can, use the base verb with no to." },
          { wrong: "She is play football.", right: "She is playing football. / She plays football.", why: "Is needs verb-ing. For a habit, use plays with no is." },
        ],
      },
      {
        heading: "Make it negative and ask questions",
        body: ["Negative: subject + do/does/did + not + base verb. Question: Do/Does/Did + subject + base verb?"],
        examples: [
          { text: "I **do not** (don't) **like** tea." },
          { text: "He **does not** (doesn't) **work** on Sunday." },
          { text: "**Does** she **speak** Nepali?" },
          { text: "**Did** you **go** to school yesterday?" },
        ],
        mistakes: [
          { wrong: "He doesn't works here.", right: "He doesn't work here.", why: "After doesn't, the verb has no -s. The -s is already in does." },
          { wrong: "Did you went home?", right: "Did you go home?", why: "After did, use the base verb go, not went." },
        ],
      },
    ],
    miniCheck: [
      { question: "Choose the correct sentence.", options: ["I football play every day.", "I play football every day.", "Play I football every day.", "Football I play every day."], answer: 1, explain: "English order is Subject + Verb + Object: I play football." },
      { question: "In 'She can speak English', which is the main verb?", options: ["can", "speak", "she", "English"], answer: 1, explain: "Speak is the action (main verb). Can is the helping verb." },
      { question: "Choose the correct sentence.", options: ["He doesn't likes coffee.", "He doesn't like coffee.", "He don't like coffee.", "He not like coffee."], answer: 1, explain: "He + doesn't + base verb: doesn't like." },
      { question: "Choose the correct question.", options: ["Did you went to the market?", "Did you go to the market?", "Do you went to the market?", "You did go to the market?"], answer: 1, explain: "Did + subject + base verb: Did you go...?" },
      { question: "Add place and time correctly: 'We study English ___ ___.'", options: ["every day at home", "at home every day", "home every at day", "at every home day"], answer: 1, explain: "Place before time: at home every day." },
    ],
  },
  {
    slug: "speaking-drills",
    step: 19,
    title: "Speaking Drills: Talk Every Day",
    short: "Short speaking practice you can do alone: repeat, describe your day, answer like IELTS Part 1.",
    intro: "Speaking improves only by speaking. These drills take 10 minutes a day. Say every sentence out loud — reading silently does not train your mouth.",
    formula: "Listen → repeat out loud → make your own sentence → record and listen.",
    sections: [
      {
        heading: "Drill 1: Repeat and change one word",
        body: ["Say each sentence out loud three times. Then change one word and say it again."],
        examples: [
          { text: "I wake up at six. → I wake up at **seven**. → **She** wakes up at seven." },
          { text: "I am learning English. → I am learning **computers**. → **We are** learning English." },
          { text: "Yesterday I went to the market. → Yesterday I went to **school**." },
        ],
        tip: "Record your voice on your phone. Listen once. You will hear your own mistakes — that is progress.",
      },
      {
        heading: "Drill 2: Talk about your day (past, present, future)",
        body: ["Use three tenses in one minute. This is exactly what IELTS Speaking checks."],
        examples: [
          { text: "**Yesterday** I **worked** at school and **taught** three classes.", note: "past simple" },
          { text: "**Today** I **am studying** English at home.", note: "present continuous" },
          { text: "**Tomorrow** I **will practise** speaking with my friend.", note: "future with will" },
        ],
      },
      {
        heading: "Drill 3: IELTS Part 1 style answers",
        body: ["Answer in 2–3 sentences, not one word. Give a reason with because."],
        examples: [
          { text: "Q: Do you like your hometown? A: Yes, I **do**. It is small and quiet, **because** there is less traffic than in the city." },
          { text: "Q: What do you do? A: I **work** as a teacher. I **teach** computer science to school students." },
          { text: "Q: Do you enjoy reading? A: Yes, I **read** every night before bed. It **helps** me learn new words." },
        ],
        mistakes: [
          { wrong: "I am agree with you.", right: "I agree with you.", why: "Agree is a verb. Do not use am before it." },
          { wrong: "I am working as a teacher since 2024.", right: "I have been working as a teacher since 2024.", why: "Since + past time needs have been + verb-ing." },
          { wrong: "My hobby is to play football and swimming.", right: "My hobbies are playing football and swimming.", why: "Keep the same form: playing and swimming." },
        ],
      },
      {
        heading: "Your 10-minute daily routine",
        body: [
          "Minutes 1–3: repeat Drill 1 sentences out loud.",
          "Minutes 4–7: talk about yesterday, today and tomorrow (Drill 2).",
          "Minutes 8–10: answer two Part 1 questions and record yourself.",
          "Do this every day for one month. Small daily practice beats one long day.",
        ],
      },
    ],
    miniCheck: [
      { question: "Choose the correct sentence.", options: ["I am agree with this idea.", "I agree with this idea.", "I agreeing with this idea.", "I am agrees with this idea."], answer: 1, explain: "Agree is a main verb: I agree. No am." },
      { question: "Best Part 1 answer to 'Do you like tea?'", options: ["Yes.", "Yes, I like tea because it makes me feel fresh in the morning.", "Tea is a drink.", "I am like tea."], answer: 1, explain: "Answer + reason with because is a strong Part 1 answer." },
      { question: "Choose the correct sentence.", options: ["I live here since 2020.", "I have lived here since 2020.", "I am live here since 2020.", "I lived here since 2020 now."], answer: 1, explain: "Since 2020 → present perfect: have lived." },
      { question: "Talk about tomorrow: choose the correct sentence.", options: ["Tomorrow I go to Kathmandu yesterday.", "Tomorrow I will go to Kathmandu.", "Tomorrow I went to Kathmandu.", "Tomorrow I goes to Kathmandu."], answer: 1, explain: "Future plan: will go." },
      { question: "What is the best speaking practice?", options: ["Read silently for one hour.", "Speak out loud and record yourself every day.", "Only learn grammar rules.", "Wait until your English is perfect."], answer: 1, explain: "Speaking out loud daily trains fluency. Perfection comes later." },
    ],
  },
  {
    slug: "band-6-mistakes",
    step: 20,
    title: "Band 6 Mistake Drills: Fix What Holds You Back",
    short: "The errors that keep learners at Band 6.0 — articles, plurals, tense mixing — with drills to fix them.",
    intro: "Many learners know good words but stay at Band 6.0 because of small repeated grammar errors. Fix these six error types and Band 6.5–7.0 becomes realistic.",
    formula: "Check every sentence: verb -s? plural -s? a/the? correct tense?",
    sections: [
      {
        heading: "1. Missing -s (he/she/it and plurals)",
        body: ["Two different -s: verb -s for he/she/it, and plural -s for more than one thing. Both are tested."],
        examples: [
          { text: "She **works** hard every day.", note: "verb -s" },
          { text: "There are many **students** in my class.", note: "plural -s" },
          { text: "One of my **friends** lives in London.", note: "one of + plural noun, singular verb" },
        ],
        mistakes: [
          { wrong: "He work in a bank.", right: "He works in a bank.", why: "He/she/it needs verb -s in present simple." },
          { wrong: "Many people is happy.", right: "Many people are happy.", why: "People is plural, so use are." },
        ],
      },
      {
        heading: "2. Articles: a, an, the",
        body: ["Use a/an for one general thing, the for a specific thing both people know."],
        examples: [
          { text: "I saw **a** film yesterday. **The** film was very good." },
          { text: "She is **a** teacher. He is **an** engineer." },
          { text: "Education is important. (general idea — no article)", note: "no the for general ideas" },
        ],
        mistakes: [
          { wrong: "I am teacher.", right: "I am a teacher.", why: "Jobs need a/an: a teacher, an engineer." },
          { wrong: "The life is hard in the city.", right: "Life is hard in the city.", why: "General ideas take no the." },
        ],
      },
      {
        heading: "3. Tense mixing in one story",
        body: ["Choose one time for your story and stay there. Past story = past verbs all the way."],
        examples: [
          { text: "Last year I **visited** Pokhara. I **stayed** for three days and **enjoyed** the lake." },
        ],
        mistakes: [
          { wrong: "Yesterday I go to school and meet my friend.", right: "Yesterday I went to school and met my friend.", why: "Yesterday means all verbs are past." },
          { wrong: "I have went there last week.", right: "I went there last week.", why: "Last week is finished time: past simple, not have went." },
        ],
      },
      {
        heading: "4. Word form: noun, verb, adjective",
        body: ["Use the right form of the word: success (noun), succeed (verb), successful (adjective)."],
        examples: [
          { text: "He is a **successful** businessman." },
          { text: "Hard work brings **success**." },
          { text: "If you practise daily, you will **succeed**." },
        ],
        mistakes: [
          { wrong: "It is very importance for students.", right: "It is very important for students.", why: "After is very, use the adjective important." },
          { wrong: "I am interesting in music.", right: "I am interested in music.", why: "A person feels interested; a thing is interesting." },
        ],
      },
      {
        heading: "5. Prepositions and fixed phrases",
        body: ["Learn phrases as one piece: depend on, interested in, good at, married to, discuss (no about)."],
        examples: [
          { text: "It **depends on** the weather." },
          { text: "She is **good at** mathematics." },
          { text: "We **discussed** the problem. (not discussed about)" },
        ],
        mistakes: [
          { wrong: "I will discuss about this topic.", right: "I will discuss this topic.", why: "Discuss already means talk about. No about after it." },
          { wrong: "She is married with a doctor.", right: "She is married to a doctor.", why: "Fixed phrase: married to." },
        ],
      },
      {
        heading: "6. Your 4-point check before you finish writing",
        body: [
          "1) Every he/she/it verb has -s?  2) Plural nouns have -s?",
          "3) a/an/the correct?  4) Tense same in the whole paragraph?",
          "Spend the last 2 minutes of Writing checking only these four things.",
        ],
      },
    ],
    miniCheck: [
      { question: "Choose the correct sentence.", options: ["She work in a hospital.", "She works in a hospital.", "She working in a hospital.", "She is work in a hospital."], answer: 1, explain: "She + verb-s: works." },
      { question: "Choose the correct sentence.", options: ["I am engineer.", "I am a engineer.", "I am an engineer.", "I am the engineer always."], answer: 2, explain: "Job + an before a vowel sound: an engineer." },
      { question: "Choose the correct sentence.", options: ["Yesterday we go to the zoo and see animals.", "Yesterday we went to the zoo and saw animals.", "Yesterday we goes to the zoo and sees animals.", "Yesterday we have go to the zoo."], answer: 1, explain: "Past story: went and saw." },
      { question: "Choose the correct sentence.", options: ["This book is very interest.", "This book is very interested.", "This book is very interesting.", "This book is very interests."], answer: 2, explain: "A thing is interesting; a person is interested." },
      { question: "Choose the correct sentence.", options: ["Let us discuss about the plan.", "Let us discuss the plan.", "Let us discuss to the plan.", "Let us discussed the plan now."], answer: 1, explain: "Discuss takes a direct object, no about." },
    ],
  },
];
