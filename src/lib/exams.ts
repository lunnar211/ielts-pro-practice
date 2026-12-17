// PTE Academic, Duolingo English Test, TOEFL iBT and German (Goethe-style
// A1-B1) practice data.
// All practice content is original, written for this site. Format facts
// (sections, timings, score scales) follow the official providers:
// Pearson (PTE), Duolingo (DET) and ETS (TOEFL iBT, updated Jan 2026).
// Practice scores here are estimates only — never official results.

export type ExamId = "pte" | "duolingo" | "toefl" | "german";

export type TaskKind =
  | "mcq" // choose one option (optionally after passage / audio)
  | "fill" // type the missing word(s)
  | "dictation" // listen (TTS) and type exactly
  | "words" // real word or fake word batch
  | "speak" // record spoken answer (optional TTS prompt first)
  | "readaloud" // read the text aloud, transcript compared
  | "write"; // typed writing with word count

export interface ExamTask {
  id: string;
  kind: TaskKind;
  section: string;
  type: string;
  instruction: string;
  timeSec: number;
  prompt?: string;
  passage?: string;
  tts?: string; // text spoken by browser TTS for listening tasks
  ttsLang?: string; // BCP-47 voice language for tts (default en-US; German tasks use de-DE)
  chart?: { title: string; bars: { label: string; value: number }[] };
  options?: string[];
  answer?: string; // mcq option text, or fill/dictation expected text
  words?: { word: string; real: boolean }[];
  minWords?: number;
  maxWords?: number;
  explanation?: string;
}

export interface ExamInfo {
  id: ExamId;
  name: string;
  short: string;
  tagline: string;
  duration: string;
  scoreScale: string;
  format: { part: string; time: string; tasks: string }[];
  scoreNote: string;
  tips: { section: string; tips: string[] }[];
  tasks: ExamTask[];
}

export const EXAMS: ExamInfo[] = [
  {
    id: "pte",
    name: "PTE Academic",
    short: "PTE",
    tagline: "Computer-based test by Pearson, scored by AI. About 2 hours, 22 task types.",
    duration: "About 2 hours",
    scoreScale: "10–90 overall + 10–90 per skill",
    format: [
      { part: "Speaking & Writing", time: "76–84 min", tasks: "Read Aloud, Repeat Sentence, Describe Image, Retell Lecture, Answer Short Question, Summarize Group Discussion, Respond to a Situation, Summarize Written Text, Write Essay" },
      { part: "Reading", time: "23–30 min", tasks: "Fill in the Blanks, Multiple Choice, Re-order Paragraphs" },
      { part: "Listening", time: "31–39 min", tasks: "Summarize Spoken Text, Multiple Choice, Fill in the Blanks, Highlight Correct Summary, Select Missing Word, Highlight Incorrect Words, Write from Dictation" },
    ],
    scoreNote: "Pearson scores 10–90. Your practice estimate below is only a guide.",
    tips: [
      { section: "Speaking & Writing", tips: ["Speak fluently without long pauses — fluency matters as much as pronunciation.", "In Repeat Sentence, listen for meaning chunks, not single words.", "Describe Image: introduction, highest, lowest, trend, conclusion — keep talking for 35 seconds.", "Write from Dictation and Read Aloud carry heavy marks; practise them daily."] },
      { section: "Reading", tips: ["Manage the shared timer — do not spend more than 2 minutes on one question.", "Fill in the Blanks: read the whole sentence and check grammar before choosing.", "Re-order Paragraphs: find the opening sentence first, then pronoun links."] },
      { section: "Listening", tips: ["Write from Dictation: type while listening, check spelling at the end.", "Highlight Incorrect Words: follow the transcript with your eyes as you listen.", "Summarize Spoken Text: 50–70 words, main idea plus two supporting points."] },
    ],
    tasks: [
      { id: "pte-ra", section: "Speaking & Writing", type: "Read Aloud", instruction: "Read the text aloud clearly. You have 35 seconds to prepare in the real test.", timeSec: 40, kind: "readaloud", prompt: "Libraries are changing quickly. Many students now borrow e-books, join online study groups and use digital archives, but quiet reading rooms remain popular because they help people concentrate away from home." } as ExamTask & { kind: TaskKind },
      { id: "pte-rs", section: "Speaking & Writing", type: "Repeat Sentence", instruction: "Listen, then repeat the sentence exactly as you heard it.", timeSec: 30, kind: "speak", tts: "The new science building will open at the beginning of next semester.", prompt: "Repeat the sentence you hear." } as ExamTask & { kind: TaskKind },
      { id: "pte-di", section: "Speaking & Writing", type: "Describe Image", instruction: "Describe the chart in detail: what it shows, the highest and lowest values, and the overall trend.", timeSec: 40, kind: "speak", chart: { title: "Students using the library each day", bars: [ { label: "Mon", value: 320 }, { label: "Tue", value: 410 }, { label: "Wed", value: 465 }, { label: "Thu", value: 390 }, { label: "Fri", value: 280 }, { label: "Sat", value: 150 } ] }, prompt: "Describe this bar chart." } as ExamTask & { kind: TaskKind },
      { id: "pte-rl", section: "Speaking & Writing", type: "Retell Lecture", instruction: "Listen to the short lecture, then retell it in your own words.", timeSec: 60, kind: "speak", tts: "Today we will talk about sleep and memory. Research shows that students who sleep seven to eight hours remember new vocabulary better than students who sleep less than six hours. During deep sleep, the brain moves information from short-term memory to long-term memory. So, before an exam, a full night of sleep is more useful than studying all night.", prompt: "Retell the lecture." } as ExamTask & { kind: TaskKind },
      { id: "pte-asq", section: "Speaking & Writing", type: "Answer Short Question", instruction: "Listen and answer with a word or short phrase.", timeSec: 15, kind: "speak", tts: "What do we call the person who writes books?", prompt: "Answer the question you hear." } as ExamTask & { kind: TaskKind },
      { id: "pte-swt", section: "Speaking & Writing", type: "Summarize Written Text", instruction: "Summarize the passage in ONE sentence of 5–75 words.", timeSec: 600, kind: "write", minWords: 5, maxWords: 75, passage: "Urban gardens are becoming common in large cities. Residents grow vegetables on rooftops and in small shared plots. Supporters say these gardens provide fresh food, reduce stress and bring neighbours together. Critics note that space is limited and water can be expensive, but most cities now offer small grants to help community groups start gardens.", prompt: "Write your one-sentence summary." } as ExamTask & { kind: TaskKind },
      { id: "pte-essay", section: "Speaking & Writing", type: "Write Essay", instruction: "Write a 200–300 word essay. You have 20 minutes in the real test.", timeSec: 1200, kind: "write", minWords: 200, maxWords: 300, prompt: "Some people believe university education should be free for all students. Others think students should pay for their own education. Discuss both views and give your opinion." } as ExamTask & { kind: TaskKind },
      { id: "pte-rfib", section: "Reading", type: "Reading & Writing: Fill in the Blanks", instruction: "Choose the word that best completes the sentence.", timeSec: 60, kind: "mcq", prompt: "The committee decided to ______ the meeting until Friday because several members were travelling.", options: ["postpone", "promote", "prevent", "produce"], answer: "postpone", explanation: "Postpone means move to a later time." } as ExamTask & { kind: TaskKind },
      { id: "pte-rmc", section: "Reading", type: "Multiple Choice, Single Answer", instruction: "Read the passage and choose the best answer.", timeSec: 120, kind: "mcq", passage: "Honeybees communicate the location of flowers through a 'waggle dance'. The angle of the dance shows direction relative to the sun, and its length shows distance. Other bees watch the dance and then fly directly to the food source.", prompt: "What does the length of the waggle dance show?", options: ["The direction of the flowers", "The distance to the flowers", "The number of flowers", "The time of day"], answer: "The distance to the flowers", explanation: "The passage says length shows distance; angle shows direction." } as ExamTask & { kind: TaskKind },
      { id: "pte-reorder", section: "Reading", type: "Re-order Paragraphs", instruction: "Which sentence should come FIRST in the paragraph?", timeSec: 90, kind: "mcq", prompt: "Put the text in order. Which is the opening sentence?", options: ["As a result, the town built a new bridge in 2010.", "For many years, people crossed the river by small boats.", "Today, thousands of cars use the bridge every day.", "The bridge also made it easier to reach the hospital."], answer: "For many years, people crossed the river by small boats.", explanation: "The story starts in the past, before the bridge was built." } as ExamTask & { kind: TaskKind },
      { id: "pte-hcs", section: "Listening", type: "Highlight Correct Summary", instruction: "Listen, then choose the summary that best matches.", timeSec: 90, kind: "mcq", tts: "Regular exercise improves both physical and mental health. Even thirty minutes of walking each day can reduce stress, improve sleep and lower the risk of heart disease. Doctors recommend choosing an activity you enjoy so that you continue doing it.", prompt: "Which summary is correct?", options: ["Exercise is only useful for athletes.", "Daily moderate exercise benefits body and mind, so choose an enjoyable activity.", "Walking is dangerous for the heart.", "Doctors say sleep is more important than exercise."], answer: "Daily moderate exercise benefits body and mind, so choose an enjoyable activity.", explanation: "It covers the main idea and the doctor's advice." } as ExamTask & { kind: TaskKind },
      { id: "pte-wfd", section: "Listening", type: "Write from Dictation", instruction: "Listen and type the sentence exactly. This task carries high marks in PTE.", timeSec: 60, kind: "dictation", tts: "Students must submit their assignments before the end of the week.", answer: "Students must submit their assignments before the end of the week." } as ExamTask & { kind: TaskKind },
          { id: "pte-rts", section: "Speaking & Writing", type: "Respond to a Situation", instruction: "Listen to the situation and respond appropriately.", timeSec: 40, kind: "speak", tts: "Your friend lent you a book, but you accidentally damaged it. Apologise and explain what you will do.", prompt: "Respond to the situation you hear." } as ExamTask & { kind: TaskKind },
      { id: "pte-sgd", section: "Speaking & Writing", type: "Summarize Group Discussion", instruction: "Listen to the discussion and summarize the main points and opinions.", timeSec: 90, kind: "speak", tts: "Anna: I think students should learn cooking at school because it is a life skill. Ben: I agree, but schools already have too many subjects. Anna: Maybe one lesson a month is enough. Ben: That sounds reasonable, and students could cook healthy food.", prompt: "Summarize the group discussion." } as ExamTask & { kind: TaskKind },
      { id: "pte-sst", section: "Listening", type: "Summarize Spoken Text", instruction: "Listen, then write a 50–70 word summary.", timeSec: 600, kind: "write", minWords: 50, maxWords: 70, tts: "Many cities are planting more trees because trees cool the streets, clean the air and make people happier. However, young trees need water and care for several years. Cities that involve local residents in planting usually have healthier trees, because people protect what they helped to create.", prompt: "Write your summary of the recording." } as ExamTask & { kind: TaskKind },
      { id: "pte-smw", section: "Listening", type: "Select Missing Word", instruction: "Listen and choose the word that completes the recording.", timeSec: 60, kind: "mcq", tts: "The professor asked students to read chapter five before the next", prompt: "The missing word is…", options: ["lecture", "library", "holiday", "exam"], answer: "lecture", explanation: "Read before the next lecture." } as ExamTask & { kind: TaskKind },
      { id: "pte-hiw", section: "Listening", type: "Highlight Incorrect Words", instruction: "Listen. Which word in the transcript is different from the recording? Transcript: 'The meeting starts at nine in the morning.'", timeSec: 60, kind: "mcq", tts: "The meeting starts at ten in the morning.", prompt: "Which word is incorrect in the transcript?", options: ["meeting", "starts", "nine", "morning"], answer: "nine", explanation: "The recording says ten, not nine." } as ExamTask & { kind: TaskKind },
      { id: "pte-lfib", section: "Listening", type: "Listening: Fill in the Blanks", instruction: "Listen and type the missing word.", timeSec: 60, kind: "fill", tts: "Please bring your passport and two photographs to the office.", prompt: "Please bring your ______ and two photographs to the office.", answer: "passport" } as ExamTask & { kind: TaskKind },
      { id: "pte-rfib2", section: "Reading", type: "Reading & Writing: Fill in the Blanks", instruction: "Choose the word that best completes the sentence.", timeSec: 60, kind: "mcq", prompt: "Regular practice is ______ for improving pronunciation, because the mouth must learn new movements.", options: ["essential", "available", "expensive", "ordinary"], answer: "essential", explanation: "Essential = necessary and very important." } as ExamTask & { kind: TaskKind },
      { id: "pte-wfd2", section: "Listening", type: "Write from Dictation", instruction: "Listen and type the sentence exactly.", timeSec: 60, kind: "dictation", tts: "The library will remain open until midnight during the exam period.", answer: "The library will remain open until midnight during the exam period." } as ExamTask & { kind: TaskKind },
    ] as (ExamTask & { kind: TaskKind })[],
  },
  {
    id: "duolingo",
    name: "Duolingo English Test",
    short: "Duolingo",
    tagline: "Adaptive online test taken at home in about 1 hour. 13 question types.",
    duration: "About 1 hour",
    scoreScale: "10–160 overall + subscores",
    format: [
      { part: "Setup", time: "5 min", tasks: "Camera, ID and rules check" },
      { part: "Adaptive test", time: "About 45 min", tasks: "Read and Select, Fill in the Blanks, Read and Complete, Listen and Type, Interactive Reading, Interactive Listening, Write/Speak About the Photo, Interactive Writing, Read Then Speak, Interactive Speaking" },
      { part: "Writing & Speaking samples", time: "About 10 min", tasks: "Longer writing and speaking responses sent to institutions" },
    ],
    scoreNote: "Duolingo scores 10–160 in steps of 5. Your practice estimate below is only a guide.",
    tips: [
      { section: "Adaptive test", tips: ["It adapts: early questions matter, but never panic after a hard one.", "Read and Select: only choose words you are sure are real — guessing fake words hurts.", "Listen and Type: you get 3 plays; write what you hear, then check spelling.", "Speak for the full time in speaking tasks; silence lowers fluency scores."] },
      { section: "Samples", tips: ["Writing/Speaking samples go to universities — be clear, organised and personal.", "Use a range of vocabulary and sentence types, not only simple sentences."] },
    ],
    tasks: [
      { id: "det-rs", section: "Adaptive test", type: "Read and Select", instruction: "Is each word a real English word? Decide quickly — 5 seconds each in the real test.", timeSec: 60, kind: "words", words: [ { word: "garden", real: true }, { word: "flornip", real: false }, { word: "journey", real: true }, { word: "snarpel", real: false }, { word: "window", real: true }, { word: "trebalo", real: false }, { word: "honest", real: true }, { word: "quibber", real: false } ] } as ExamTask & { kind: TaskKind },
      { id: "det-fib", section: "Adaptive test", type: "Fill in the Blanks", instruction: "Complete the unfinished word in the sentence.", timeSec: 20, kind: "fill", prompt: "She put the letter in an env____ and posted it.", answer: "envelope" } as ExamTask & { kind: TaskKind },
      { id: "det-rac", section: "Adaptive test", type: "Read and Complete", instruction: "Type the missing ending of the word (the full word).", timeSec: 60, kind: "fill", prompt: "The museum is fam___ for its collection of ancient coins. Type the full word.", answer: "famous" } as ExamTask & { kind: TaskKind },
      { id: "det-lat", section: "Adaptive test", type: "Listen and Type", instruction: "Type the sentence you hear. In the real test you can play it up to 3 times.", timeSec: 60, kind: "dictation", tts: "The train to the city leaves from platform four.", answer: "The train to the city leaves from platform four." } as ExamTask & { kind: TaskKind },
      { id: "det-ir1", section: "Adaptive test", type: "Interactive Reading", instruction: "Read the passage and answer.", timeSec: 120, kind: "mcq", passage: "Coffee was first grown in Ethiopia, where legend says a goat herder noticed his animals became energetic after eating red berries. From Ethiopia, coffee spread to Yemen, then to Europe, and finally to the Americas, where most coffee is grown today.", prompt: "According to the passage, where is most coffee grown today?", options: ["Ethiopia", "Yemen", "Europe", "The Americas"], answer: "The Americas", explanation: "The last sentence gives the answer." } as ExamTask & { kind: TaskKind },
      { id: "det-ir2", section: "Adaptive test", type: "Interactive Reading — Title the Passage", instruction: "Choose the best title.", timeSec: 60, kind: "mcq", passage: "Coffee was first grown in Ethiopia, where legend says a goat herder noticed his animals became energetic after eating red berries. From Ethiopia, coffee spread to Yemen, then to Europe, and finally to the Americas, where most coffee is grown today.", prompt: "Best title?", options: ["How to Make Coffee", "The Journey of Coffee Around the World", "Goats of Ethiopia", "Famous Coffee Shops"], answer: "The Journey of Coffee Around the World", explanation: "The passage follows coffee from country to country." } as ExamTask & { kind: TaskKind },
      { id: "det-il", section: "Adaptive test", type: "Interactive Listening", instruction: "Listen to the conversation and choose the best reply.", timeSec: 90, kind: "mcq", tts: "Woman: Excuse me, I booked a room for two nights but my flight was cancelled. Can I change my booking to next week? Man: Of course. There is no extra charge if you change it today.", prompt: "Why does the woman want to change her booking?", options: ["The room is too small", "Her flight was cancelled", "She wants a cheaper room", "She lost her key"], answer: "Her flight was cancelled", explanation: "She says her flight was cancelled." } as ExamTask & { kind: TaskKind },
      { id: "det-wap", section: "Adaptive test", type: "Write About the Photo", instruction: "Describe the scene in 1–2 sentences. In the real test you see a photo for 1 minute.", timeSec: 60, kind: "write", minWords: 10, prompt: "Photo: A busy morning market. Sellers arrange colourful vegetables while customers carry baskets and talk. Write about this photo." } as ExamTask & { kind: TaskKind },
      { id: "det-iw", section: "Adaptive test", type: "Interactive Writing", instruction: "Write for 5 minutes. Give reasons and examples.", timeSec: 300, kind: "write", minWords: 50, prompt: "Do you prefer studying alone or with friends? Explain your answer." } as ExamTask & { kind: TaskKind },
      { id: "det-sap", section: "Adaptive test", type: "Speak About the Photo", instruction: "Speak about the scene for up to 90 seconds.", timeSec: 90, kind: "speak", prompt: "Photo: Children flying kites on a hill at sunset. Describe what you see and what the people might be feeling." } as ExamTask & { kind: TaskKind },
      { id: "det-rts", section: "Adaptive test", type: "Read, Then Speak", instruction: "Read the question, then speak for up to 90 seconds.", timeSec: 90, kind: "speak", prompt: "Describe a skill you would like to learn in the future. Why do you want to learn it, and how would you practise?" } as ExamTask & { kind: TaskKind },
      { id: "det-ws", section: "Samples", type: "Writing Sample", instruction: "Write for 3–5 minutes. Institutions see this sample with your score.", timeSec: 300, kind: "write", minWords: 50, prompt: "Describe a memorable trip you have taken. Where did you go, who were you with, and what made it special?" } as ExamTask & { kind: TaskKind },
      { id: "det-ss", section: "Samples", type: "Speaking Sample", instruction: "Speak for 1–3 minutes. Institutions see this sample with your score.", timeSec: 180, kind: "speak", prompt: "Talk about your hometown. What is it like, and what do you enjoy most about living there?" } as ExamTask & { kind: TaskKind },
          { id: "det-is", section: "Adaptive test", type: "Interactive Speaking", instruction: "Answer the spoken question in about 35 seconds, like a conversation.", timeSec: 45, kind: "speak", tts: "What kind of music do you enjoy, and when do you usually listen to it?", prompt: "Answer the question you hear." } as ExamTask & { kind: TaskKind },
      { id: "det-lat2", section: "Adaptive test", type: "Listen and Type", instruction: "Type the sentence you hear.", timeSec: 60, kind: "dictation", tts: "Please remember to bring your passport to the interview tomorrow.", answer: "Please remember to bring your passport to the interview tomorrow." } as ExamTask & { kind: TaskKind },
      { id: "det-fib2", section: "Adaptive test", type: "Fill in the Blanks", instruction: "Complete the unfinished word. Type the full word.", timeSec: 20, kind: "fill", prompt: "The children were very exc____ about the school trip. Type the full word.", answer: "excited" } as ExamTask & { kind: TaskKind },
    ] as (ExamTask & { kind: TaskKind })[],
  },
  {
    id: "toefl",
    name: "TOEFL iBT",
    short: "TOEFL",
    tagline: "ETS academic English test, updated January 2026. About 90 minutes of questions.",
    duration: "About 90 min (+ setup)",
    scoreScale: "0–120 overall (30 per section); 1–6 bands since Jan 2026",
    format: [
      { part: "Reading", time: "About 30 min", tasks: "Complete the Words, Read in Daily Life, Read an Academic Passage (adaptive)" },
      { part: "Listening", time: "About 29 min", tasks: "Listen and Choose a Response, Conversation, Announcement, Academic Talk (adaptive)" },
      { part: "Writing", time: "About 23 min", tasks: "Build a Sentence, Write an Email (7 min), Write for an Academic Discussion (10 min)" },
      { part: "Speaking", time: "About 8 min", tasks: "Listen and Repeat, Take an Interview" },
    ],
    scoreNote: "Since January 2026 TOEFL reports 1–6 bands. Your practice estimate below is only a guide.",
    tips: [
      { section: "Reading", tips: ["Skim the passage first, then read questions and search for evidence.", "Complete the Words: use context and word form (noun/verb/adjective)."] },
      { section: "Listening", tips: ["Take short notes: main idea, reasons, examples.", "Choose a Response: the best answer replies directly, not just related words."] },
      { section: "Writing", tips: ["Academic Discussion: state your opinion in sentence one, support with one clear example, 100+ words.", "Email: polite greeting, clear purpose, specific request, thank-you closing."] },
      { section: "Speaking", tips: ["Listen and Repeat: copy rhythm and stress, not only words.", "Interview: answer directly, give a reason and a short example."] },
    ],
    tasks: [
      { id: "tof-ctw", section: "Reading", type: "Complete the Words", instruction: "Complete the missing word in the paragraph. Type the full word.", timeSec: 60, kind: "fill", prompt: "Plants need sunl____ and water to grow. Type the full word.", answer: "sunlight" } as ExamTask & { kind: TaskKind },
      { id: "tof-daily", section: "Reading", type: "Read in Daily Life", instruction: "Read the notice and answer.", timeSec: 90, kind: "mcq", passage: "NOTICE — Campus Gym: The swimming pool will close early at 6 p.m. on Friday for cleaning. The gym and exercise classes will stay open until 10 p.m. as usual.", prompt: "What will happen on Friday?", options: ["The whole gym closes at 6 p.m.", "Only the pool closes early", "Classes are cancelled", "The gym opens later"], answer: "Only the pool closes early", explanation: "The gym and classes stay open until 10 p.m." } as ExamTask & { kind: TaskKind },
      { id: "tof-acad", section: "Reading", type: "Read an Academic Passage", instruction: "Read the passage and answer.", timeSec: 180, kind: "mcq", passage: "Volcanic islands form when eruptions under the ocean build up layers of lava until they rise above the surface. Over time, rain and waves wear the island down, while coral reefs may grow around it. Some old volcanic islands eventually sink below the sea, leaving only a ring of coral called an atoll.", prompt: "What is an atoll?", options: ["A type of volcano", "A ring of coral left after an island sinks", "A layer of lava", "A deep ocean wave"], answer: "A ring of coral left after an island sinks", explanation: "The final sentence defines atoll." } as ExamTask & { kind: TaskKind },
      { id: "tof-lcr", section: "Listening", type: "Listen and Choose a Response", instruction: "Listen and choose the best response.", timeSec: 60, kind: "mcq", tts: "Hi, do you know if the library is open on Sundays?", prompt: "Best response?", options: ["Yes, it opens at ten in the morning.", "I borrowed two books yesterday.", "The library is near the station.", "Sunday is my favourite day."], answer: "Yes, it opens at ten in the morning.", explanation: "It directly answers the question." } as ExamTask & { kind: TaskKind },
      { id: "tof-conv", section: "Listening", type: "Listen to a Conversation", instruction: "Listen and answer.", timeSec: 90, kind: "mcq", tts: "Student: Professor, I missed Tuesday's lecture because I was ill. Professor: Sorry to hear that. The slides are on the course website, and my office hours are Thursday afternoon if you have questions. Student: Thank you, I will read the slides tonight.", prompt: "What will the student do tonight?", options: ["Visit the professor", "Read the lecture slides", "Take an exam", "Go to the hospital"], answer: "Read the lecture slides", explanation: "The student says: I will read the slides tonight." } as ExamTask & { kind: TaskKind },
      { id: "tof-ann", section: "Listening", type: "Listen to an Announcement", instruction: "Listen and answer.", timeSec: 90, kind: "mcq", tts: "Attention students. Tomorrow's chemistry exam has been moved from Room 204 to the main hall because more students registered than expected. Please arrive fifteen minutes early and bring your student card.", prompt: "Why was the exam moved?", options: ["Room 204 is being cleaned", "More students registered than expected", "The professor is ill", "The main hall is quieter"], answer: "More students registered than expected", explanation: "The announcement gives this reason." } as ExamTask & { kind: TaskKind },
      { id: "tof-talk", section: "Listening", type: "Listen to an Academic Talk", instruction: "Listen and answer.", timeSec: 120, kind: "mcq", tts: "Today we discuss why cities plant trees along streets. Trees provide shade, which lowers street temperature in summer. Their leaves also clean the air by trapping dust. Finally, green streets encourage people to walk, which improves public health.", prompt: "Which benefit is NOT mentioned?", options: ["Shade lowers temperature", "Leaves trap dust", "Trees increase house prices", "Green streets encourage walking"], answer: "Trees increase house prices", explanation: "Prices are never mentioned." } as ExamTask & { kind: TaskKind },
      { id: "tof-build", section: "Writing", type: "Build a Sentence", instruction: "Choose the correctly built sentence.", timeSec: 60, kind: "mcq", prompt: "Words: the / finished / before / students / exam / the / deadline. Which sentence is correct?", options: ["The students finished the exam before the deadline.", "Finished the students exam before deadline the.", "Before the students the exam finished deadline.", "The exam students finished deadline before the."], answer: "The students finished the exam before the deadline.", explanation: "Subject + verb + object + time phrase." } as ExamTask & { kind: TaskKind },
      { id: "tof-email", section: "Writing", type: "Write an Email", instruction: "Write an email in 7 minutes. Be polite and clear.", timeSec: 420, kind: "write", minWords: 60, prompt: "You cannot attend your professor's class next Monday because of a family event. Write an email to your professor: explain the reason, ask about missed work, and thank the professor." } as ExamTask & { kind: TaskKind },
      { id: "tof-disc", section: "Writing", type: "Write for an Academic Discussion", instruction: "Write at least 100 words in 10 minutes. Give your opinion and support it.", timeSec: 600, kind: "write", minWords: 100, passage: "Professor: Should universities require all students to take a course in a foreign language? Maya: Yes — languages help students understand other cultures. Daniel: No — students should choose courses for their own careers.", prompt: "Write your post for the class discussion." } as ExamTask & { kind: TaskKind },
      { id: "tof-repeat", section: "Speaking", type: "Listen and Repeat", instruction: "Listen, then repeat the sentence exactly.", timeSec: 30, kind: "speak", tts: "The museum offers free entry for students on the first Sunday of every month.", prompt: "Repeat the sentence you hear." } as ExamTask & { kind: TaskKind },
      { id: "tof-interview", section: "Speaking", type: "Take an Interview", instruction: "Answer the interview question. Speak for about 45 seconds.", timeSec: 60, kind: "speak", tts: "Tell me about a teacher who helped you learn something important. What did this teacher do?", prompt: "Answer the interview question you hear." } as ExamTask & { kind: TaskKind },
      { id: "tof-integrated", section: "Speaking", type: "Integrated Speaking (read + listen + speak)", instruction: "Read the notice, listen to the student, then summarize the student's opinion and reasons.", timeSec: 90, kind: "speak", passage: "NOTICE: The university will close the campus café at 6 p.m. instead of 9 p.m. to save energy.", tts: "I think this is a bad idea. Many students study in the café in the evening because the library is full. Also, students who work part-time jobs can only eat dinner after seven. Closing early will make campus life harder for us.", prompt: "Summarize the student's opinion and reasons." } as ExamTask & { kind: TaskKind },
          { id: "tof-acad2", section: "Reading", type: "Read an Academic Passage", instruction: "Read and answer.", timeSec: 180, kind: "mcq", passage: "Photosynthesis allows plants to convert sunlight, water and carbon dioxide into oxygen and energy-rich sugars. This process supports nearly all life on Earth, either directly or indirectly, because animals depend on plants for food and oxygen.", prompt: "Why is photosynthesis important for animals?", options: ["Animals perform photosynthesis", "Animals depend on plants for food and oxygen", "Plants need animals for sunlight", "Sugars turn into sunlight"], answer: "Animals depend on plants for food and oxygen", explanation: "Stated in the final sentence." } as ExamTask & { kind: TaskKind },
      { id: "tof-lcr2", section: "Listening", type: "Listen and Choose a Response", instruction: "Listen and choose the best response.", timeSec: 60, kind: "mcq", tts: "Excuse me, could you tell me where the admissions office is?", prompt: "Best response?", options: ["It is on the second floor, next to the library.", "I was admitted last year.", "The office opens at nine.", "Yes, I could."], answer: "It is on the second floor, next to the library.", explanation: "It directly gives the location asked for." } as ExamTask & { kind: TaskKind },
      { id: "tof-ctw2", section: "Reading", type: "Complete the Words", instruction: "Complete the missing word. Type the full word.", timeSec: 60, kind: "fill", prompt: "Students should sub____ their applications before the deadline. Type the full word.", answer: "submit" } as ExamTask & { kind: TaskKind },
    ] as (ExamTask & { kind: TaskKind })[],
  },
  {
    id: "german",
    name: "German A1–B1 (Goethe-style)",
    short: "German",
    tagline: "German for study and life in Germany: Hören, Lesen, Schreiben, Sprechen from A1 to B1, in the style of Goethe-Institut exams.",
    duration: "A1 about 65 min · B1 about 3 hours (real exam)",
    scoreScale: "CEFR levels A1, A2, B1 (B1 pass = 60%)",
    format: [
      { part: "Hören (Listening)", time: "A1 20 min · B1 40 min", tasks: "Short dialogues, announcements, everyday conversations" },
      { part: "Lesen (Reading)", time: "A1 25 min · B1 65 min", tasks: "Signs, messages, short articles, advertisements" },
      { part: "Schreiben (Writing)", time: "A1 20 min · B1 60 min", tasks: "Form filling, short message/email, opinion text" },
      { part: "Sprechen (Speaking)", time: "A1 15 min · B1 15 min", tasks: "Introduce yourself, ask/answer questions, plan something together, present a topic" },
    ],
    scoreNote: "Goethe exams report pass/fail per level (B1 needs 60% in each module). Your practice estimate below only shows which level your objective answers look closest to.",
    tips: [
      { section: "Hören", tips: ["Listen for numbers, times, places and prices first — they are asked most.", "In announcements, the important information usually comes after 'Achtung' or a place name.", "Practise with German audio daily, even 10 minutes: numbers and times must become automatic."] },
      { section: "Lesen", tips: ["Read the questions before the text, then search for matching words.", "Learn the article with every noun: der/die/das Tisch — never the noun alone.", "Watch negation: 'nicht' and 'kein' often make a statement false."] },
      { section: "Schreiben", tips: ["A1 message: greeting, reason, one detail, closing — 4 short correct sentences beat long broken ones.", "B1 email: use connectors (weil, deshalb, aber, zuerst, dann) and check verb position: verb second, and at the end after weil/dass.", "Always check: capital nouns, verb ending, article."] },
      { section: "Sprechen", tips: ["Prepare your self-introduction until it is automatic: name, country, city, job/study, hobby, languages.", "Asking questions is tested too — practise W-questions (Wo? Wann? Wie viel?) and yes/no questions.", "Speak in full sentences, slowly and clearly; small mistakes are fine if you keep going."] },
    ],
    tasks: [
      { id: "de-hoeren1", section: "Hören", type: "Hören A1 — Short dialogue", instruction: "Listen and answer. (A1)", timeSec: 60, kind: "mcq", ttsLang: "de-DE", tts: "Guten Tag! Ich möchte ein Ticket nach München, bitte. Der Zug fährt um zehn Uhr fünfzehn von Gleis drei ab.", prompt: "Um wie viel Uhr fährt der Zug ab?", options: ["9:15", "10:15", "10:50", "3:00"], answer: "10:15", explanation: "'zehn Uhr fünfzehn' = 10:15. Gleis drei = platform 3." },
      { id: "de-hoeren2", section: "Hören", type: "Hören A1 — Announcement", instruction: "Listen to the announcement and answer. (A1)", timeSec: 60, kind: "mcq", ttsLang: "de-DE", tts: "Achtung, liebe Kunden! Heute sind Bananen im Angebot: ein Kilo kostet nur einen Euro. Das Angebot gilt nur heute.", prompt: "Was kostet ein Kilo Bananen heute?", options: ["2 Euro", "1 Euro", "50 Cent", "3 Euro"], answer: "1 Euro", explanation: "'ein Kilo kostet nur einen Euro'." },
      { id: "de-hoeren3", section: "Hören", type: "Hören A2 — Conversation", instruction: "Listen and answer. (A2)", timeSec: 90, kind: "mcq", ttsLang: "de-DE", tts: "Anna: Kommst du morgen zu meiner Party? Ben: Ich würde gern kommen, aber ich muss arbeiten. Ich komme später, gegen neun Uhr. Anna: Gut, wir fangen um sieben an, aber du kannst später kommen.", prompt: "Wann kommt Ben zur Party?", options: ["Um sieben Uhr", "Um neun Uhr", "Er kommt nicht", "Morgen früh"], answer: "Um neun Uhr", explanation: "Ben must work first and comes 'gegen neun Uhr' (around nine)." },
      { id: "de-hoeren4", section: "Hören", type: "Hören B1 — Dictation", instruction: "Listen and type the sentence exactly. Umlauts can be typed as ae/oe/ue. (B1)", timeSec: 90, kind: "dictation", ttsLang: "de-DE", tts: "Ich lerne Deutsch, weil ich in Deutschland studieren möchte.", answer: "Ich lerne Deutsch, weil ich in Deutschland studieren möchte." },
      { id: "de-lesen1", section: "Lesen", type: "Lesen A1 — Sign", instruction: "Read the sign and answer. (A1)", timeSec: 60, kind: "mcq", passage: "SCHWIMMBAD — Geöffnet: Montag bis Freitag 7–21 Uhr, Samstag und Sonntag 9–18 Uhr. Eintritt: Erwachsene 5 Euro, Kinder 2 Euro.", prompt: "Wann öffnet das Schwimmbad am Sonntag?", options: ["Um 7 Uhr", "Um 9 Uhr", "Um 18 Uhr", "Um 21 Uhr"], answer: "Um 9 Uhr", explanation: "Saturday and Sunday: 9–18 Uhr." },
      { id: "de-lesen2", section: "Lesen", type: "Lesen A2 — Message", instruction: "Read the message and answer. (A2)", timeSec: 90, kind: "mcq", passage: "Hallo Sara, ich kann heute nicht zum Deutschkurs kommen, weil ich krank bin. Kannst du mir bitte die Hausaufgaben schicken? Vielen Dank! Liebe Grüße, Tom", prompt: "Warum kommt Tom nicht zum Kurs?", options: ["Er hat keine Zeit", "Er ist krank", "Er ist im Urlaub", "Der Kurs fällt aus"], answer: "Er ist krank", explanation: "'weil ich krank bin' = because I am ill." },
      { id: "de-lesen3", section: "Lesen", type: "Lesen B1 — Article", instruction: "Read the text and answer. (B1)", timeSec: 120, kind: "mcq", passage: "Immer mehr Studierende in Deutschland arbeiten neben dem Studium. Eine Umfrage zeigt: Zwei von drei Studierenden haben einen Nebenjob. Die meisten arbeiten in Cafés, Büros oder als Nachhilfelehrer. Experten warnen aber: Wer mehr als 15 Stunden pro Woche arbeitet, hat oft schlechtere Noten.", prompt: "Was sagt der Text über Studierende mit Nebenjob?", options: ["Nur wenige Studierende arbeiten", "Die meisten arbeiten in Fabriken", "Zwei von drei Studierenden haben einen Nebenjob", "Arbeiten verbessert immer die Noten"], answer: "Zwei von drei Studierenden haben einen Nebenjob", explanation: "Stated directly. Experts warn that over 15 hours/week often means worse grades." },
      { id: "de-gram1", section: "Lesen", type: "Grammatik A1 — Article", instruction: "Choose the correct article. (A1)", timeSec: 30, kind: "mcq", prompt: "______ Universität ist in der Stadtmitte.", options: ["Der", "Die", "Das", "Den"], answer: "Die", explanation: "die Universität (feminine). Nouns ending in -tät are always die." },
      { id: "de-gram2", section: "Lesen", type: "Grammatik A2 — Verb position", instruction: "Choose the correct sentence. (A2)", timeSec: 45, kind: "mcq", prompt: "Which sentence is correct?", options: ["Ich lerne Deutsch, weil ich möchte in Deutschland studieren.", "Ich lerne Deutsch, weil ich in Deutschland studieren möchte.", "Ich lerne Deutsch, weil möchte ich in Deutschland studieren.", "Ich lerne Deutsch, weil ich studieren in Deutschland möchte."], answer: "Ich lerne Deutsch, weil ich in Deutschland studieren möchte.", explanation: "After 'weil' the conjugated verb goes to the end: ... studieren möchte." },
      { id: "de-gram3", section: "Lesen", type: "Grammatik B1 — Fill in the blank", instruction: "Type the missing word. (B1)", timeSec: 60, kind: "fill", prompt: "Gestern ______ ich den ganzen Tag für die Prüfung gelernt. (haben, past tense)", answer: "habe", explanation: "Perfekt with haben: ich habe ... gelernt." },
      { id: "de-vocab1", section: "Lesen", type: "Wortschatz A1 — Real or fake word", instruction: "Is each word a real German word? (A1)", timeSec: 60, kind: "words", words: [ { word: "Bahnhof", real: true }, { word: "Flomper", real: false }, { word: "Frühstück", real: true }, { word: "Snargel", real: false }, { word: "Krankenhaus", real: true }, { word: "Trebalo", real: false }, { word: "Geburtstag", real: true }, { word: "Quibber", real: false } ] },
      { id: "de-schreiben1", section: "Schreiben", type: "Schreiben A1 — Short message", instruction: "Write a short message (about 30 words). (A1)", timeSec: 600, kind: "write", minWords: 25, prompt: "Ihr Freund lädt Sie am Samstag zum Essen ein. Schreiben Sie eine Nachricht: Danken Sie für die Einladung, sagen Sie, dass Sie kommen, und fragen Sie, was Sie mitbringen sollen." },
      { id: "de-schreiben2", section: "Schreiben", type: "Schreiben B1 — Email", instruction: "Write an email (about 80 words). Use connectors like weil, deshalb, aber. (B1)", timeSec: 1200, kind: "write", minWords: 70, prompt: "Sie möchten einen Deutschkurs in einer Sprachschule machen. Schreiben Sie eine E-Mail an die Schule: Stellen Sie sich kurz vor, fragen Sie nach Kurszeiten und Preisen, und fragen Sie, ob es einen Test am Anfang gibt." },
      { id: "de-sprechen1", section: "Sprechen", type: "Sprechen A1 — Introduce yourself", instruction: "Speak for about 1 minute. (A1)", timeSec: 90, kind: "speak", prompt: "Stellen Sie sich vor: Wie heißen Sie? Woher kommen Sie? Wo wohnen Sie? Was machen Sie beruflich oder was studieren Sie? Was sind Ihre Hobbys? Welche Sprachen sprechen Sie?" },
      { id: "de-sprechen2", section: "Sprechen", type: "Sprechen A2 — Ask questions", instruction: "Ask questions out loud, like in the exam pair work. (A2)", timeSec: 90, kind: "speak", prompt: "Thema: Wochenende. Stellen Sie vier Fragen an Ihren Partner / Ihre Partnerin zum Thema Wochenende (zum Beispiel: Was machst du am Samstag?). Beantworten Sie dann selbst eine Frage zum Thema." },
      { id: "de-sprechen3", section: "Sprechen", type: "Sprechen B1 — Present a topic", instruction: "Present the topic for about 2 minutes: introduction, your experience, advantages/disadvantages, your opinion. (B1)", timeSec: 180, kind: "speak", prompt: "Thema: Deutsch lernen online oder in einer Sprachschule? Präsentieren Sie das Thema und sagen Sie Ihre Meinung mit Gründen." },
      { id: "de-sprechen4", section: "Sprechen", type: "Sprechen B1 — Read aloud", instruction: "Read the text aloud clearly. (B1 pronunciation practice)", timeSec: 60, kind: "readaloud", prompt: "Viele junge Menschen möchten in Deutschland studieren, weil die Universitäten gut sind und das Studium oft kostenlos ist. Dafür müssen sie aber Deutsch lernen und eine Prüfung bestehen." },
    ] as (ExamTask & { kind: TaskKind })[],
  },
];

export function getExam(id: string): ExamInfo | undefined {
  return EXAMS.find((e) => e.id === id);
}

/** Map objective percent to a practice-only estimate on each exam's scale. */
export function estimateScore(exam: ExamId, percent: number): string {
  const p = Math.max(0, Math.min(100, percent));
  if (exam === "pte") return `${Math.round(10 + (p / 100) * 80)} / 90`;
  if (exam === "german") return p >= 80 ? "B1-ready range" : p >= 55 ? "A2–B1 range" : p >= 30 ? "A1–A2 range" : "A1 starter range";
  if (exam === "duolingo") return `${Math.round((10 + (p / 100) * 150) / 5) * 5} / 160`;
  const band = 1 + (p / 100) * 5;
  return `${Math.round((p / 100) * 120)} / 120 · ${(Math.round(band * 2) / 2).toFixed(1)} / 6 (2026 scale)`;
}

export function normalizeAnswer(text: string): string {
  // Umlaut-tolerant: ä/ö/ü/ß and ae/oe/ue/ss spellings compare equal,
  // so German answers typed without an umlaut keyboard still count.
  return text.toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

/** Word-level similarity 0–1 for dictation / read-aloud checking. */
export function wordSimilarity(expected: string, actual: string): number {
  const e = normalizeAnswer(expected).split(" ").filter(Boolean);
  const a = new Set(normalizeAnswer(actual).split(" ").filter(Boolean));
  if (e.length === 0) return 0;
  return e.filter((w) => a.has(w)).length / e.length;
}

// Official question-type order within each exam (practice set follows it).
const TYPE_ORDER: Record<string, string[]> = {
  pte: ["Read Aloud","Repeat Sentence","Describe Image","Retell Lecture","Answer Short Question","Summarize Group Discussion","Respond to a Situation","Summarize Written Text","Write Essay","Reading & Writing: Fill in the Blanks","Multiple Choice, Single Answer","Re-order Paragraphs","Summarize Spoken Text","Highlight Correct Summary","Select Missing Word","Highlight Incorrect Words","Listening: Fill in the Blanks","Write from Dictation"],
  duolingo: ["Read and Select","Fill in the Blanks","Read and Complete","Listen and Type","Interactive Reading","Interactive Reading — Title the Passage","Interactive Listening","Write About the Photo","Interactive Writing","Speak About the Photo","Read, Then Speak","Interactive Speaking","Writing Sample","Speaking Sample"],
  german: ["Hören A1 — Short dialogue","Hören A1 — Announcement","Hören A2 — Conversation","Hören B1 — Dictation","Lesen A1 — Sign","Lesen A2 — Message","Lesen B1 — Article","Grammatik A1 — Article","Grammatik A2 — Verb position","Grammatik B1 — Fill in the blank","Wortschatz A1 — Real or fake word","Schreiben A1 — Short message","Schreiben B1 — Email","Sprechen A1 — Introduce yourself","Sprechen A2 — Ask questions","Sprechen B1 — Present a topic","Sprechen B1 — Read aloud"],
  toefl: ["Complete the Words","Read in Daily Life","Read an Academic Passage","Listen and Choose a Response","Listen to a Conversation","Listen to an Announcement","Listen to an Academic Talk","Build a Sentence","Write an Email","Write for an Academic Discussion","Listen and Repeat","Take an Interview","Integrated Speaking (read + listen + speak)"],
};
for (const exam of EXAMS) {
  const order = TYPE_ORDER[exam.id] || [];
  exam.tasks.sort((a, b) => {
    const ia = order.indexOf(a.type); const ib = order.indexOf(b.type);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}
