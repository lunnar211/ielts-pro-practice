// Original IELTS / PTE / English resources written for IELTS Pro Practice.
// All examples, exercises and model answers here are original teaching material
// created for this site — not copied from any book or course PDF.

export type PrepRow = { word: string; example: string; meaning: string; nepali: string };
export type QuizQ = { q: string; options: string[]; answer: string; why: string };

export const PREP_PLACE: PrepRow[] = [
  { word: "above", example: "The clock hangs above the whiteboard.", meaning: "higher than something", nepali: "mathi" },
  { word: "below", example: "The village sits below the hill.", meaning: "lower than something", nepali: "tala" },
  { word: "under", example: "The cat is sleeping under the chair.", meaning: "directly beneath, often covered", nepali: "muni" },
  { word: "beneath", example: "We rested beneath a large tree.", meaning: "under (more formal)", nepali: "muni (formal)" },
  { word: "behind", example: "The garden is behind the house.", meaning: "at the back of", nepali: "pachhadi" },
  { word: "in front of", example: "A bus stopped in front of the school gate.", meaning: "ahead of, facing", nepali: "agadi" },
  { word: "beside / next to", example: "She sat beside her friend in class.", meaning: "at the side of", nepali: "chheu ma" },
  { word: "between", example: "The bank is between the pharmacy and the bakery.", meaning: "in the middle of two things", nepali: "dui ko bich ma" },
  { word: "among", example: "The temple stands among tall pine trees.", meaning: "in the middle of a group", nepali: "samuha ko bich ma" },
  { word: "near / close to", example: "Our hostel is close to the bus park.", meaning: "a short distance away", nepali: "najik" },
  { word: "opposite", example: "The library is opposite the canteen.", meaning: "on the other side, facing", nepali: "thik agadi / ulto tira" },
  { word: "inside", example: "Keep your passport inside your bag.", meaning: "in the inner part", nepali: "bhitra" },
  { word: "outside", example: "Students are waiting outside the hall.", meaning: "not inside", nepali: "bahira" },
  { word: "against", example: "He leaned his bicycle against the wall.", meaning: "touching for support", nepali: "tekera / chhoera" },
  { word: "by", example: "There is a small shop by the river.", meaning: "near the side of", nepali: "chheu najik" },
  { word: "over", example: "A bridge stretches over the river.", meaning: "above and across", nepali: "mathi bata par" },
  { word: "at the corner of", example: "Turn left at the corner of the street.", meaning: "where two sides meet", nepali: "kuna ma" },
  { word: "in the middle of", example: "A fountain stands in the middle of the square.", meaning: "central point", nepali: "bich ma" },
];

export const PREP_MOVEMENT: PrepRow[] = [
  { word: "across", example: "We walked across the suspension bridge.", meaning: "from one side to the other", nepali: "par tira" },
  { word: "along", example: "They cycled along the river road.", meaning: "following a line or edge", nepali: "sangai / chheu chheu" },
  { word: "through", example: "The bus passed through a long tunnel.", meaning: "in one side, out the other", nepali: "bhitra bata par" },
  { word: "into", example: "She put the letter into the envelope.", meaning: "movement ending inside", nepali: "bhitra tira" },
  { word: "out of", example: "The students ran out of the classroom.", meaning: "movement ending outside", nepali: "bahira tira" },
  { word: "onto", example: "The cat jumped onto the roof.", meaning: "movement ending on top", nepali: "mathi tira" },
  { word: "off", example: "He fell off his motorbike.", meaning: "down or away from a surface", nepali: "bata khasyo / jharyo" },
  { word: "over", example: "The horse jumped over the fence.", meaning: "above and to the other side", nepali: "mathi bata naghera" },
  { word: "past", example: "We drove past the airport without stopping.", meaning: "close to, then beyond", nepali: "najik bata agadi" },
  { word: "round / around", example: "The earth moves round the sun.", meaning: "in a circular direction", nepali: "ghumera / waripari" },
  { word: "towards", example: "The dog ran towards its owner.", meaning: "in the direction of", nepali: "tira" },
  { word: "up / down", example: "We climbed up the hill and walked down the other side.", meaning: "to a higher / lower place", nepali: "mathi / tala tira" },
  { word: "from … to …", example: "The train travels from the capital to the coast.", meaning: "start point to end point", nepali: "bata … samma" },
  { word: "away from", example: "Keep the medicine away from children.", meaning: "increasing distance", nepali: "tadha" },
];

export const PREP_TIME_CORE = [
  { prep: "at", use: "clock times, festivals, fixed points", examples: "at 7 o'clock · at midnight · at Dashain · at the weekend · at present · at the end of the month" },
  { prep: "in", use: "months, years, seasons, parts of the day, longer periods", examples: "in July · in 2027 · in winter · in the morning · in a few weeks" },
  { prep: "on", use: "days, dates, special days", examples: "on Saturday · on 5 June · on Teacher's Day · on Friday evening" },
  { prep: "— (no preposition)", use: "before last / next / this / every / yesterday / tomorrow", examples: "last night · next Friday · this year · every summer · yesterday morning" },
];

export const PREP_TIME_MORE: PrepRow[] = [
  { word: "before / after", example: "Wash your hands before meals; rest after lunch.", meaning: "earlier than / later than", nepali: "agadi / pachhi" },
  { word: "by", example: "Please submit the form by Friday.", meaning: "not later than (deadline)", nepali: "samma ma (deadline)" },
  { word: "until / till", example: "The library stays open until 8 pm.", meaning: "up to a finishing point", nepali: "samma" },
  { word: "since", example: "I have lived here since 2022.", meaning: "from a past point until now", nepali: "dekhi" },
  { word: "for", example: "We waited for two hours.", meaning: "length of time", nepali: "ko lagi (samaya)" },
  { word: "during", example: "Nobody spoke during the exam.", meaning: "at some point inside a period", nepali: "ko bela / bharima" },
  { word: "within", example: "Reply within 24 hours.", meaning: "before a period ends", nepali: "bhitra" },
  { word: "between … and …", example: "The office closes between 1 and 2 pm.", meaning: "inside two time points", nepali: "bich ma" },
  { word: "ago", example: "He left ten minutes ago.", meaning: "before now (past simple)", nepali: "agadi (bitisakeko)" },
  { word: "over", example: "Prices rose over the past year.", meaning: "during a period of change", nepali: "bharima" },
  { word: "from … to …", example: "Classes run from nine to five.", meaning: "start to finish", nepali: "dekhi … samma" },
  { word: "in time / on time", example: "We arrived in time for the flight; the flight left on time.", meaning: "early enough / at the scheduled time", nepali: "samaya mai pugnu / thik samaya ma" },
];

const q = (question: string, options: string[], answer: string, why: string): QuizQ => ({ q: question, options, answer, why });

export const PREP_QUIZ: QuizQ[] = [
  q("The notice board is ___ the classroom door.", ["above", "among", "through"], "above", "Higher than the door = above."),
  q("Our house is ___ the bank and the post office.", ["among", "between", "inside"], "between", "Two named places = between."),
  q("The old temple is hidden ___ the forest trees.", ["between", "among", "opposite"], "among", "A group of trees = among."),
  q("She parked her scooter ___ the hospital.", ["in front of", "into", "since"], "in front of", "Ahead of the building = in front of."),
  q("The keys are ___ my jacket pocket.", ["inside", "across", "past"], "inside", "Inner part = inside."),
  q("We swam ___ the lake to the other side.", ["along", "across", "against"], "across", "One side to the other = across."),
  q("The bus went ___ the tunnel and came out near the river.", ["through", "onto", "beside"], "through", "In one side, out the other = through."),
  q("He jumped ___ the wall into the garden.", ["over", "under", "between"], "over", "Above and to the other side = over."),
  q("Walk ___ this road until you see the bridge.", ["along", "among", "within"], "along", "Following the line of the road = along."),
  q("The cat ran ___ the mouse.", ["towards", "beneath", "during"], "towards", "In the direction of = towards."),
  q("The meeting starts ___ 10 o'clock.", ["in", "on", "at"], "at", "Clock time = at."),
  q("My IELTS test is ___ January.", ["at", "in", "on"], "in", "Month = in."),
  q("We have coaching ___ Saturday morning.", ["on", "at", "in"], "on", "Day + part of day = on."),
  q("I will see you ___ next week. (choose the correct form)", ["in next week", "next week", "on next week"], "next week", "No preposition before next."),
  q("Submit your homework ___ Friday, not later.", ["by", "since", "ago"], "by", "Deadline = by."),
  q("I have studied English ___ 2024.", ["for", "since", "during"], "since", "Starting point until now = since."),
  q("We practised speaking ___ two hours.", ["since", "for", "by"], "for", "Length of time = for."),
  q("Nobody used a phone ___ the exam.", ["during", "ago", "towards"], "during", "Inside a period = during."),
  q("The plane took off exactly ___ time.", ["in", "on", "at"], "on", "Scheduled time = on time."),
  q("Luckily we reached the station ___ time to catch the train.", ["on", "in", "at"], "in", "Early enough = in time."),
  q("The library is ___ the canteen, facing it.", ["opposite", "among", "through"], "opposite", "Facing across = opposite."),
  q("He fell ___ his bicycle and hurt his knee.", ["off", "onto", "into"], "off", "Down from a surface = off."),
  q("Please reply ___ 48 hours.", ["within", "between", "along"], "within", "Before the period ends = within."),
  q("She left the office ten minutes ___.", ["since", "ago", "until"], "ago", "Before now with past simple = ago."),
];

export const GRAPHIC_VOCAB = [
  { group: "Going up", words: "rise, increase, grow, climb, jump, surge, soar, peak at", example: "Sales rose steadily and peaked at 4,000 units in June." },
  { group: "Going down", words: "fall, decrease, decline, drop, dip, plunge, reach a low of", example: "Unemployment fell sharply, reaching a low of 3% in 2024." },
  { group: "Staying the same", words: "remain stable, stay constant, level off, plateau", example: "Prices remained stable for two years before levelling off." },
  { group: "Moving up and down", words: "fluctuate, vary, oscillate", example: "Temperatures fluctuated between 18 and 26 degrees." },
  { group: "Speed & size (adverbs/adjectives)", words: "sharply, dramatically, steadily, gradually, slightly, a sharp rise, a gradual decline", example: "There was a dramatic increase, followed by a slight fall." },
  { group: "Comparing", words: "higher than, twice as much as, the largest share, account for, make up, compared with, whereas, while", example: "Online sales accounted for 60% of the total, whereas shop sales made up only 25%." },
  { group: "Approximation", words: "approximately, roughly, just over, just under, nearly, around", example: "Just over half of the students chose science subjects." },
];

export const MAP_VOCAB = [
  { group: "Location", words: "in the north/south/east/west of, in the centre, on the coast, next to, opposite, at the junction of" },
  { group: "Change (built)", words: "was constructed, was added, was extended, was converted into, was replaced by" },
  { group: "Change (removed)", words: "was demolished, was knocked down, was removed, disappeared, made way for" },
  { group: "Change (kept / grown)", words: "remained unchanged, stayed the same, expanded, doubled in size, was widened" },
  { group: "Roads & access", words: "a road was built linking …, a bridge now connects …, pedestrian access, a car park was created" },
];

export const PROCESS_VOCAB = [
  { group: "Sequence", words: "first, initially, then, next, after that, subsequently, finally, at the final stage" },
  { group: "Passive process verbs", words: "is collected, is transported, is heated, is mixed, is filtered, is packaged, is stored" },
  { group: "Cause & result", words: "as a result, consequently, this leads to, which produces, so that" },
  { group: "Cycle language", words: "the cycle begins when …, returns to the start, is recycled, the process repeats" },
  { group: "Natural process", words: "evaporates, condenses, precipitates, is absorbed, is released into the atmosphere" },
];

export const WRITING_TASK1 = {
  types: ["Line graph (change over time)", "Bar chart (compare categories)", "Pie chart (proportions)", "Table (numbers to compare)", "Map (place changes)", "Process diagram (how something works / is made)", "Mixed charts (two visuals together)"],
  steps: [
    { title: "1. Paraphrase the question (1 sentence)", body: "Say what the visual shows in your own words. Change the verbs and structure — do not copy the question." },
    { title: "2. Overview (2–3 sentences, no numbers)", body: "The most important part. Main trend, biggest/smallest, overall change. A report without a clear overview cannot reach Band 7." },
    { title: "3. Main points with data (2 paragraphs)", body: "Group the data logically (by time, size, or similarity). Support every point with selected figures — never list every number." },
    { title: "4. Compare, do not just describe", body: "Use whereas / while / compared with / twice as much as. Examiners reward selection and comparison." },
  ],
  sampleTitle: "Original practice task — weekly study hours (invented data for practice)",
  sampleData: "Average weekly self-study hours of college students: 2020 — reading 6, video lessons 3, group study 4. 2025 — reading 4, video lessons 9, group study 5.",
  sampleAnswer:
    "The bar chart compares how many hours college students spent on three types of self-study each week in 2020 and 2025. Overall, video lessons became by far the most popular method, while reading declined and group study changed only slightly. In 2020, reading was the main activity at six hours per week, ahead of group study (four hours) and video lessons (three hours). By 2025, however, the pattern had reversed: time spent on video lessons had tripled to nine hours, whereas reading had fallen to four hours. Group study, meanwhile, rose modestly from four to five hours, remaining the second most common activity in 2025.",
  prompts: [
    "The chart shows the percentage of households with internet access in four countries in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    "The maps show a village in 2000 and the same village today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    "The diagram shows how rainwater is collected and used in a school building. Summarise the information by selecting and reporting the main features.",
    "The table shows the number of visitors to three museums in 2010, 2015 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    "The line graph shows average monthly temperatures in two cities over one year. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    "The pie charts show how a family's monthly budget was spent in 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  ],
  mistakes: [
    "No overview, or overview full of numbers.",
    "Copying the question word for word in the introduction.",
    "Describing every single figure instead of selecting main points.",
    "Giving your opinion ('I think this is good') — Task 1 is factual.",
    "Writing under 150 words, or spending more than 20 minutes.",
  ],
};

export const SPEAKING_BANDS = [
  { band: "Band 5", fluency: "Keeps going but with noticeable pauses and repetition; simple linking words.", vocab: "Basic everyday words; tries paraphrase but often inaccurately.", grammar: "Simple sentences mostly correct; complex sentences often have errors.", pronunciation: "Generally understandable, but sounds/stress mistakes sometimes strain the listener." },
  { band: "Band 6", fluency: "Willing to speak at length; some hesitation while searching for words; linking is mostly clear.", vocab: "Enough range for familiar and some unfamiliar topics; some less common words, with errors.", grammar: "Mix of simple and complex sentences; errors rarely block meaning.", pronunciation: "Clear overall; some sounds, stress or intonation problems, but rarely hard to understand." },
  { band: "Band 7", fluency: "Speaks at length without much effort; occasional hesitation; flexible linking.", vocab: "Good range including idiomatic phrases; paraphrases successfully.", grammar: "Variety of complex structures; frequent error-free sentences.", pronunciation: "Easy to understand; uses stress and intonation to support meaning, with only occasional slips." },
  { band: "Band 8", fluency: "Fluent and spontaneous; hesitation is for ideas, not language; develops topics fully.", vocab: "Wide, precise range; natural collocations and idioms used accurately.", grammar: "Wide structure range; most sentences error-free; rare minor slips only.", pronunciation: "Wide range of pronunciation features used naturally; effortless to understand." },
];

export const PTE_REPEAT = {
  strategy: [
    "Listen for meaning chunks, not single words: who + does what + where/when.",
    "Repeat immediately, fluently, in one smooth flow — fluency matters as much as exact words.",
    "If you miss the end, finish confidently with the part you heard; never stay silent or restart.",
    "Copy the speaker's stress and intonation; speak at a natural speed, not too fast.",
    "Practise with the original sentences below: listen (read once), cover, repeat aloud, then check.",
  ],
  sentences: [
    "The library will remain open until nine o'clock during the examination period.",
    "Students must submit their assignments before the end of this week.",
    "The new science building is located next to the main lecture hall.",
    "Please remember to bring your identification card to the examination centre.",
    "The professor explained the theory using several practical examples.",
    "Online classes have become increasingly popular among working students.",
    "The university offers scholarships to students with outstanding academic results.",
    "Group discussions help learners develop confidence and communication skills.",
    "The research team collected data from more than five hundred participants.",
    "Regular exercise improves both physical health and concentration levels.",
    "The final chapter summarises the main findings of the study.",
    "Tickets for the conference can be purchased through the official website.",
  ],
};

export const LISTENING_DIAGRAMS = [
  { title: "Map / plan labelling", points: ["Find the entrance and 'You are here' first — everything is relative to that point.", "Learn direction words: opposite, next to, at the end of, on the left/right, in the corner, straight ahead, turn left/right.", "Follow the speaker's route step by step; answers usually come in order around the map.", "Watch for corrections: 'next to the café — actually, opposite the café.' The second version is the answer."] },
  { title: "Process / flow-chart completion", points: ["Read the whole flow-chart before listening; predict the type of word for each gap (noun, verb, number).", "Sequence signposts: first, then, after that, once this is done, finally.", "Passive forms are common: 'the water is heated', 'the mixture is then cooled'.", "Numbers and units are favourite traps — write exactly what you hear, including % or kg if required."] },
  { title: "Diagram labelling (object / system)", points: ["Study labels already printed — they tell you the topic vocabulary.", "Position words: at the top, underneath, attached to, connected to, inside, on the surface.", "Spelling counts: if the word is spelled out in the audio, copy it letter by letter."] },
];

export const IDIOMS = [
  { idiom: "a piece of cake", meaning: "very easy", example: "The first listening section was a piece of cake." },
  { idiom: "once in a blue moon", meaning: "very rarely", example: "I eat out once in a blue moon." },
  { idiom: "break the ice", meaning: "make people relax at the start", example: "A short game helps break the ice in class." },
  { idiom: "hit the books", meaning: "start studying seriously", example: "My exam is next month, so I need to hit the books." },
  { idiom: "under the weather", meaning: "feeling ill", example: "She stayed home because she was under the weather." },
  { idiom: "cost an arm and a leg", meaning: "very expensive", example: "Private tuition can cost an arm and a leg." },
  { idiom: "the best of both worlds", meaning: "advantages of two situations", example: "Working from home gives me the best of both worlds." },
  { idiom: "speak of the devil", meaning: "the person we mentioned just arrived", example: "Speak of the devil — here comes our teacher." },
  { idiom: "on cloud nine", meaning: "extremely happy", example: "He was on cloud nine after getting his offer letter." },
  { idiom: "a blessing in disguise", meaning: "a problem that later helps you", example: "Losing that job was a blessing in disguise." },
  { idiom: "burn the midnight oil", meaning: "work/study late at night", example: "Students burn the midnight oil before finals." },
  { idiom: "in the long run", meaning: "over a long period", example: "Daily practice helps in the long run." },
  { idiom: "keep an eye on", meaning: "watch carefully", example: "Keep an eye on the time during the test." },
  { idiom: "make up your mind", meaning: "decide", example: "I cannot make up my mind about the course." },
  { idiom: "out of the blue", meaning: "completely unexpected", example: "She called me out of the blue yesterday." },
  { idiom: "the tip of the iceberg", meaning: "small visible part of a bigger problem", example: "These errors are just the tip of the iceberg." },
  { idiom: "learn the ropes", meaning: "learn how a job/system works", example: "It took a week to learn the ropes at my new school." },
  { idiom: "by the book", meaning: "following rules exactly", example: "Our principal does everything by the book." },
  { idiom: "face the music", meaning: "accept punishment/consequences", example: "He forgot his homework and had to face the music." },
  { idiom: "head over heels", meaning: "deeply in love", example: "They fell head over heels at university." },
];

export const PRONUNCIATION = [
  { title: "Sounds Nepali speakers often mix", points: ["th: tongue between teeth — think, three, brother (not 'tink' / 'tree').", "v vs w: teeth on lip for v (very, village); round lips for w (west, water).", "Final consonants: keep the last sound — 'test', 'asked', 'worked' must end clearly.", "Long vs short vowels: sheep/ship, leave/live, pool/pull."] },
  { title: "Word stress", points: ["PHOtograph → phoTOgraphy → photoGRAphic: stress moves, vowels shrink.", "Noun/verb pairs: a REcord (noun) vs to reCORD (verb); PREsent vs preSENT.", "Learn each new word with its stress: deVELopment, eCONomy, techNOlogy."] },
  { title: "Sentence stress & intonation", points: ["Stress content words (nouns, main verbs, adjectives); small words (a, the, to) are weak.", "Yes/no questions usually rise at the end; wh- questions usually fall.", "Lists: rise, rise, then fall on the last item."] },
  { title: "Linking (connected speech)", points: ["Consonant + vowel links: 'an apple' sounds like 'a-napple'; 'pick it up' flows as one unit.", "Weak forms: 'to' → /tə/, 'and' → /ən/ in fast natural speech — recognise them in Listening.", "Shadowing drill: listen to 20 seconds, repeat at the same time, copy rhythm — 10 minutes daily."] },
];

export const UPPER_VOCAB = [
  { topic: "Education", words: [
    { w: "curriculum", m: "subjects taught in a course", ex: "The curriculum now includes computer science from grade six." },
    { w: "compulsory", m: "required, must do", ex: "Mathematics is compulsory until grade ten." },
    { w: "tuition fees", m: "money paid for teaching", ex: "Tuition fees have risen faster than family incomes." },
    { w: "scholarship", m: "money given to support a student", ex: "She won a full scholarship to study abroad." },
    { w: "literacy rate", m: "percentage of people who can read/write", ex: "The literacy rate improved steadily over the decade." },
    { w: "distance learning", m: "studying remotely, usually online", ex: "Distance learning suits students in remote villages." },
  ]},
  { topic: "Technology", words: [
    { w: "artificial intelligence", m: "machines performing human-like tasks", ex: "Artificial intelligence is changing how students practise speaking." },
    { w: "automate", m: "make a process run by machines", ex: "Banks automate routine transactions to save time." },
    { w: "data privacy", m: "protection of personal information", ex: "Data privacy is a growing concern for app users." },
    { w: "cutting-edge", m: "most advanced, newest", ex: "The hospital uses cutting-edge scanning equipment." },
    { w: "digital divide", m: "gap between people with/without internet access", ex: "Cheap smartphones are narrowing the digital divide." },
    { w: "user-friendly", m: "easy to use", ex: "A user-friendly design matters more than extra features." },
  ]},
  { topic: "Environment", words: [
    { w: "renewable energy", m: "energy from sun, wind, water", ex: "Nepal has huge potential for renewable energy from rivers." },
    { w: "carbon emissions", m: "CO₂ released into the air", ex: "Electric buses can cut carbon emissions in cities." },
    { w: "deforestation", m: "cutting down forests", ex: "Deforestation increases the risk of landslides." },
    { w: "sustainable", m: "able to continue without harming the future", ex: "Sustainable farming protects soil for the next generation." },
    { w: "biodiversity", m: "variety of living species", ex: "National parks protect the country's biodiversity." },
    { w: "recycling", m: "processing waste into new products", ex: "Recycling plastic reduces pressure on landfill sites." },
  ]},
  { topic: "Health", words: [
    { w: "sedentary lifestyle", m: "sitting most of the day, little exercise", ex: "A sedentary lifestyle raises the risk of diabetes." },
    { w: "balanced diet", m: "food with all needed nutrients", ex: "A balanced diet includes vegetables, protein and grains." },
    { w: "mental health", m: "emotional and psychological well-being", ex: "Schools should treat mental health as seriously as physical health." },
    { w: "vaccination", m: "giving a vaccine to prevent disease", ex: "Vaccination programmes have controlled many childhood diseases." },
    { w: "obesity", m: "being dangerously overweight", ex: "Obesity is rising among urban teenagers." },
    { w: "preventive care", m: "health care that stops illness early", ex: "Preventive care is cheaper than hospital treatment." },
  ]},
  { topic: "Work & Money", words: [
    { w: "remote work", m: "working from home / another place", ex: "Remote work lets Nepali professionals serve foreign clients." },
    { w: "minimum wage", m: "lowest legal pay", ex: "Workers demanded a higher minimum wage." },
    { w: "entrepreneur", m: "person who starts a business", ex: "Young entrepreneurs are launching apps for local farmers." },
    { w: "unemployment rate", m: "percentage of people without jobs", ex: "The unemployment rate fell as tourism recovered." },
    { w: "cost of living", m: "money needed for basic expenses", ex: "The cost of living in the capital keeps climbing." },
    { w: "retirement", m: "stopping work in old age", ex: "Many people save monthly for retirement." },
  ]},
  { topic: "Society & Cities", words: [
    { w: "urbanisation", m: "growth of cities and city population", ex: "Rapid urbanisation strains water and transport systems." },
    { w: "public transport", m: "buses/trains for everyone", ex: "Reliable public transport reduces traffic congestion." },
    { w: "traffic congestion", m: "too many vehicles, slow movement", ex: "Traffic congestion wastes hours every day." },
    { w: "infrastructure", m: "roads, bridges, power, water systems", ex: "Better infrastructure attracts foreign investment." },
    { w: "cultural heritage", m: "traditions and historic sites of a place", ex: "Festivals are part of our cultural heritage." },
    { w: "gender equality", m: "equal rights/opportunities for all genders", ex: "Gender equality in education benefits whole families." },
  ]},
];
