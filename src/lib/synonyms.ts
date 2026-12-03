// Synonyms dictionary for IELTS Pro Practice.
//
// Data copied from ~/workspace/build_ielts_synonyms.py (150 words,
// 600 synonyms, 30 Nov 2026); antonyms added by hand; all example
// sentences are original. No official IELTS test material is copied.

export interface SynonymWord {
  word: string;
  pos: string;
  meaning: string;
  nepali: string;
  synonyms: string[];
  antonym: string;
  example: string;
  topic: string;
  level: 'Beginner' | 'Intermediate';
}

export const SYNONYM_TOPICS: string[] = [
  "1. Education",
  "2. Environment",
  "3. Health",
  "4. Technology",
  "5. Society and People",
  "6. Work and Money",
  "7. Crime and Law",
  "8. Travel and Tourism",
  "9. Ideas and Thinking",
  "10. Describing Things",
];

export const SYNONYM_WORDS: SynonymWord[] = [
  { word: "important", pos: "adjective", meaning: "very needed, matters a lot", nepali: "महत्त्वपूर्ण", synonyms: ["significant", "essential", "crucial", "vital"], antonym: "unimportant", example: "Education is important for every child.", topic: "1. Education", level: "Beginner" },
  { word: "difficult", pos: "adjective", meaning: "not easy, hard", nepali: "गाह्रो", synonyms: ["hard", "challenging", "tough", "demanding"], antonym: "easy", example: "The IELTS test is difficult, but you can pass it.", topic: "1. Education", level: "Beginner" },
  { word: "learn", pos: "verb", meaning: "to get knowledge", nepali: "सिक्नु", synonyms: ["study", "acquire", "master", "grasp"], antonym: "forget", example: "Children learn new words every day.", topic: "1. Education", level: "Beginner" },
  { word: "teach", pos: "verb", meaning: "to help someone learn", nepali: "पढाउनु", synonyms: ["instruct", "educate", "train", "guide"], antonym: "learn", example: "My teacher teaches me English.", topic: "1. Education", level: "Beginner" },
  { word: "knowledge", pos: "noun", meaning: "what you know", nepali: "ज्ञान", synonyms: ["understanding", "wisdom", "information", "learning"], antonym: "ignorance", example: "Reading books gives you knowledge.", topic: "1. Education", level: "Beginner" },
  { word: "understand", pos: "verb", meaning: "to know the meaning", nepali: "बुझ्नु", synonyms: ["comprehend", "grasp", "realise", "follow"], antonym: "misunderstand", example: "I understand the question now.", topic: "1. Education", level: "Beginner" },
  { word: "improve", pos: "verb", meaning: "to make better", nepali: "सुधार गर्नु", synonyms: ["enhance", "develop", "boost", "upgrade"], antonym: "worsen", example: "Practice will improve your English.", topic: "1. Education", level: "Beginner" },
  { word: "intelligent", pos: "adjective", meaning: "smart, quick to learn", nepali: "बुद्धिमान्", synonyms: ["clever", "smart", "bright", "brilliant"], antonym: "unintelligent", example: "She is an intelligent student.", topic: "1. Education", level: "Beginner" },
  { word: "exam", pos: "noun", meaning: "a test", nepali: "परीक्षा", synonyms: ["test", "assessment", "evaluation", "quiz"], antonym: "", example: "I have an English exam in January.", topic: "1. Education", level: "Beginner" },
  { word: "result", pos: "noun", meaning: "what happens in the end", nepali: "नतिजा", synonyms: ["outcome", "consequence", "effect", "score"], antonym: "", example: "I am waiting for my exam result.", topic: "1. Education", level: "Beginner" },
  { word: "success", pos: "noun", meaning: "doing well, reaching your goal", nepali: "सफलता", synonyms: ["achievement", "triumph", "victory", "accomplishment"], antonym: "failure", example: "Hard work brings success.", topic: "1. Education", level: "Beginner" },
  { word: "fail", pos: "verb", meaning: "not to pass, not to win", nepali: "असफल हुनु", synonyms: ["lose", "fall short", "be unsuccessful", "miss the mark"], antonym: "succeed", example: "If you do not study, you may fail the test.", topic: "1. Education", level: "Beginner" },
  { word: "explain", pos: "verb", meaning: "to make clear", nepali: "व्याख्या गर्नु", synonyms: ["clarify", "describe", "illustrate", "demonstrate"], antonym: "confuse", example: "The teacher explained the answer to us.", topic: "1. Education", level: "Beginner" },
  { word: "remember", pos: "verb", meaning: "to keep in mind", nepali: "सम्झनु", synonyms: ["recall", "memorise", "retain", "recollect"], antonym: "forget", example: "I remember ten new words every day.", topic: "1. Education", level: "Beginner" },
  { word: "practice", pos: "verb", meaning: "to do again and again to get better", nepali: "अभ्यास गर्नु", synonyms: ["rehearse", "train", "exercise", "drill"], antonym: "", example: "Practice English every day.", topic: "1. Education", level: "Beginner" },
  { word: "pollution", pos: "noun", meaning: "dirty air, water or land", nepali: "प्रदूषण", synonyms: ["contamination", "poisoning", "impurity", "filth"], antonym: "cleanliness", example: "Pollution is a big problem in big cities.", topic: "2. Environment", level: "Beginner" },
  { word: "protect", pos: "verb", meaning: "to keep safe", nepali: "रक्षा गर्नु", synonyms: ["defend", "guard", "preserve", "safeguard"], antonym: "harm", example: "We must protect the forest.", topic: "2. Environment", level: "Beginner" },
  { word: "environment", pos: "noun", meaning: "the world around us", nepali: "वातावरण", synonyms: ["surroundings", "nature", "habitat", "ecosystem"], antonym: "", example: "We must take care of our environment.", topic: "2. Environment", level: "Beginner" },
  { word: "damage", pos: "verb", meaning: "to break or harm", nepali: "क्षति पुर्‍याउनु", synonyms: ["harm", "destroy", "injure", "ruin"], antonym: "repair", example: "Plastic bags damage the sea.", topic: "2. Environment", level: "Beginner" },
  { word: "clean", pos: "adjective", meaning: "not dirty", nepali: "सफा", synonyms: ["pure", "spotless", "tidy", "fresh"], antonym: "dirty", example: "We need clean air and clean water.", topic: "2. Environment", level: "Beginner" },
  { word: "waste", pos: "noun", meaning: "things we throw away", nepali: "फोहोर", synonyms: ["rubbish", "garbage", "litter", "trash"], antonym: "", example: "We throw too much waste every day.", topic: "2. Environment", level: "Beginner" },
  { word: "recycle", pos: "verb", meaning: "to use old things again", nepali: "पुन: प्रयोग गर्नु", synonyms: ["reuse", "reprocess", "recover", "reclaim"], antonym: "", example: "We should recycle paper and plastic.", topic: "2. Environment", level: "Beginner" },
  { word: "energy", pos: "noun", meaning: "power to do work", nepali: "ऊर्जा", synonyms: ["power", "strength", "force", "fuel"], antonym: "", example: "The sun gives us energy.", topic: "2. Environment", level: "Beginner" },
  { word: "forest", pos: "noun", meaning: "a big area of trees", nepali: "जंगल", synonyms: ["woodland", "jungle", "woods", "grove"], antonym: "", example: "Many animals live in the forest.", topic: "2. Environment", level: "Beginner" },
  { word: "climate", pos: "noun", meaning: "the usual weather of a place", nepali: "जलवायु", synonyms: ["weather", "atmosphere", "conditions", "weather pattern"], antonym: "", example: "The climate of Nepal is changing.", topic: "2. Environment", level: "Beginner" },
  { word: "increase", pos: "verb", meaning: "to become bigger", nepali: "बढ्नु", synonyms: ["rise", "grow", "expand", "climb"], antonym: "decrease", example: "The number of cars is increasing every year.", topic: "2. Environment", level: "Beginner" },
  { word: "decrease", pos: "verb", meaning: "to become smaller", nepali: "घट्नु", synonyms: ["fall", "drop", "reduce", "decline"], antonym: "increase", example: "We must decrease air pollution.", topic: "2. Environment", level: "Beginner" },
  { word: "problem", pos: "noun", meaning: "something difficult to solve", nepali: "समस्या", synonyms: ["issue", "difficulty", "trouble", "challenge"], antonym: "solution", example: "Traffic is a big problem in Kathmandu.", topic: "2. Environment", level: "Beginner" },
  { word: "solution", pos: "noun", meaning: "the answer to a problem", nepali: "समाधान", synonyms: ["answer", "remedy", "fix", "resolution"], antonym: "problem", example: "Planting trees is one solution.", topic: "2. Environment", level: "Beginner" },
  { word: "dangerous", pos: "adjective", meaning: "can hurt you", nepali: "खतरनाक", synonyms: ["risky", "unsafe", "hazardous", "harmful"], antonym: "safe", example: "Dirty water is dangerous for health.", topic: "2. Environment", level: "Beginner" },
  { word: "healthy", pos: "adjective", meaning: "well, not sick", nepali: "स्वस्थ", synonyms: ["fit", "well", "strong", "wholesome"], antonym: "unhealthy", example: "Fresh food keeps you healthy.", topic: "3. Health", level: "Beginner" },
  { word: "disease", pos: "noun", meaning: "an illness", nepali: "रोग", synonyms: ["illness", "sickness", "ailment", "disorder"], antonym: "health", example: "Smoking causes many diseases.", topic: "3. Health", level: "Beginner" },
  { word: "doctor", pos: "noun", meaning: "a person who treats sick people", nepali: "डाक्टर", synonyms: ["physician", "medic", "practitioner", "specialist"], antonym: "", example: "I went to the doctor yesterday.", topic: "3. Health", level: "Beginner" },
  { word: "medicine", pos: "noun", meaning: "something you take to get well", nepali: "औषधि", synonyms: ["drug", "remedy", "treatment", "cure"], antonym: "", example: "Take this medicine two times a day.", topic: "3. Health", level: "Beginner" },
  { word: "exercise", pos: "verb", meaning: "moving the body to stay fit", nepali: "व्यायाम", synonyms: ["workout", "training", "activity", "sport"], antonym: "rest", example: "I exercise every morning.", topic: "3. Health", level: "Beginner" },
  { word: "prevent", pos: "verb", meaning: "to stop something bad before it happens", nepali: "रोक्नु", synonyms: ["avoid", "stop", "block", "hinder"], antonym: "cause", example: "Washing hands prevents disease.", topic: "3. Health", level: "Beginner" },
  { word: "treatment", pos: "noun", meaning: "care to make a sick person well", nepali: "उपचार", synonyms: ["therapy", "cure", "remedy", "care"], antonym: "", example: "The treatment helped him get well.", topic: "3. Health", level: "Beginner" },
  { word: "strong", pos: "adjective", meaning: "with much power", nepali: "बलियो", synonyms: ["powerful", "tough", "sturdy", "mighty"], antonym: "weak", example: "He is strong because he eats well.", topic: "3. Health", level: "Beginner" },
  { word: "weak", pos: "adjective", meaning: "not strong", nepali: "कमजोर", synonyms: ["feeble", "frail", "fragile", "powerless"], antonym: "strong", example: "After the fever, I felt weak.", topic: "3. Health", level: "Beginner" },
  { word: "stress", pos: "noun", meaning: "worry and pressure", nepali: "तनाव", synonyms: ["pressure", "tension", "anxiety", "strain"], antonym: "relaxation", example: "Too much work causes stress.", topic: "3. Health", level: "Beginner" },
  { word: "sleep", pos: "verb", meaning: "to rest with eyes closed", nepali: "सुत्नु", synonyms: ["rest", "nap", "slumber", "doze"], antonym: "wake", example: "Children need eight hours of sleep.", topic: "3. Health", level: "Beginner" },
  { word: "food", pos: "noun", meaning: "what we eat", nepali: "खाना", synonyms: ["meal", "diet", "nutrition", "cuisine"], antonym: "", example: "Nepali food is healthy and tasty.", topic: "3. Health", level: "Beginner" },
  { word: "illness", pos: "noun", meaning: "being sick", nepali: "बिमारी", synonyms: ["sickness", "disease", "ailment", "condition"], antonym: "health", example: "He stayed at home because of illness.", topic: "3. Health", level: "Beginner" },
  { word: "cure", pos: "verb", meaning: "to make a sick person well", nepali: "निको पार्नु", synonyms: ["heal", "treat", "remedy", "fix"], antonym: "", example: "This medicine can cure a cold.", topic: "3. Health", level: "Beginner" },
  { word: "fit", pos: "adjective", meaning: "healthy and strong", nepali: "तन्दुरुस्त", synonyms: ["healthy", "strong", "athletic", "in shape"], antonym: "unfit", example: "Walking every day keeps you fit.", topic: "3. Health", level: "Beginner" },
  { word: "modern", pos: "adjective", meaning: "new, of today", nepali: "आधुनिक", synonyms: ["new", "current", "latest", "up-to-date"], antonym: "old-fashioned", example: "Modern phones are very fast.", topic: "4. Technology", level: "Beginner" },
  { word: "develop", pos: "verb", meaning: "to grow or make better", nepali: "विकास गर्नु", synonyms: ["grow", "advance", "improve", "evolve"], antonym: "decline", example: "Nepal is developing fast.", topic: "4. Technology", level: "Beginner" },
  { word: "useful", pos: "adjective", meaning: "helps you", nepali: "उपयोगी", synonyms: ["helpful", "practical", "beneficial", "valuable"], antonym: "useless", example: "The internet is very useful for study.", topic: "4. Technology", level: "Beginner" },
  { word: "communicate", pos: "verb", meaning: "to share ideas with others", nepali: "कुरा गर्नु", synonyms: ["talk", "convey", "express", "interact"], antonym: "", example: "We communicate with friends on the phone.", topic: "4. Technology", level: "Intermediate" },
  { word: "information", pos: "noun", meaning: "facts and knowledge", nepali: "जानकारी", synonyms: ["data", "facts", "knowledge", "details"], antonym: "", example: "The internet gives us information.", topic: "4. Technology", level: "Beginner" },
  { word: "popular", pos: "adjective", meaning: "liked by many people", nepali: "लोकप्रिय", synonyms: ["famous", "well-known", "trendy", "beloved"], antonym: "unpopular", example: "TikTok is popular with young people.", topic: "4. Technology", level: "Beginner" },
  { word: "change", pos: "verb", meaning: "to become different", nepali: "परिवर्तन", synonyms: ["alter", "transform", "shift", "modify"], antonym: "", example: "Technology changes our life every day.", topic: "4. Technology", level: "Beginner" },
  { word: "invent", pos: "verb", meaning: "to make something new first", nepali: "आविष्कार गर्नु", synonyms: ["create", "design", "devise", "originate"], antonym: "", example: "He invented a new machine.", topic: "4. Technology", level: "Beginner" },
  { word: "access", pos: "verb", meaning: "to reach or use something", nepali: "पहुँच", synonyms: ["reach", "enter", "obtain", "approach"], antonym: "", example: "Students can access the internet at school.", topic: "4. Technology", level: "Beginner" },
  { word: "device", pos: "noun", meaning: "a machine or tool", nepali: "यन्त्र", synonyms: ["gadget", "machine", "tool", "appliance"], antonym: "", example: "A phone is a useful device.", topic: "4. Technology", level: "Beginner" },
  { word: "online", pos: "adjective", meaning: "on the internet", nepali: "अनलाइन", synonyms: ["connected", "on the web", "digital", "virtual"], antonym: "offline", example: "I study English online.", topic: "4. Technology", level: "Beginner" },
  { word: "digital", pos: "adjective", meaning: "using computers", nepali: "डिजिटल", synonyms: ["electronic", "online", "computerised", "virtual"], antonym: "analogue", example: "We live in a digital world.", topic: "4. Technology", level: "Beginner" },
  { word: "advanced", pos: "adjective", meaning: "very new and developed", nepali: "उन्नत", synonyms: ["modern", "sophisticated", "cutting-edge", "high-tech"], antonym: "basic", example: "Japan has advanced technology.", topic: "4. Technology", level: "Intermediate" },
  { word: "future", pos: "noun", meaning: "the time after now", nepali: "भविष्य", synonyms: ["tomorrow", "prospects", "outlook", "coming years"], antonym: "past", example: "The future of AI is bright.", topic: "4. Technology", level: "Beginner" },
  { word: "robot", pos: "noun", meaning: "a machine that works like a person", nepali: "रोबोट", synonyms: ["machine", "automaton", "android", "bot"], antonym: "", example: "Robots help in factories.", topic: "4. Technology", level: "Beginner" },
  { word: "community", pos: "noun", meaning: "people living in one place", nepali: "समुदाय", synonyms: ["society", "neighbourhood", "village", "group"], antonym: "", example: "Our community helps each other.", topic: "5. Society and People", level: "Beginner" },
  { word: "culture", pos: "noun", meaning: "the way of life of a people", nepali: "संस्कृति", synonyms: ["tradition", "heritage", "customs", "lifestyle"], antonym: "", example: "Nepali culture is very rich.", topic: "5. Society and People", level: "Beginner" },
  { word: "tradition", pos: "noun", meaning: "old customs", nepali: "परम्परा", synonyms: ["custom", "heritage", "practice", "ritual"], antonym: "", example: "Dashain is a Nepali tradition.", topic: "5. Society and People", level: "Intermediate" },
  { word: "rich", pos: "adjective", meaning: "with much money", nepali: "धनी", synonyms: ["wealthy", "affluent", "prosperous", "well-off"], antonym: "poor", example: "He is rich but not happy.", topic: "5. Society and People", level: "Beginner" },
  { word: "poor", pos: "adjective", meaning: "with little money", nepali: "गरिब", synonyms: ["needy", "penniless", "impoverished", "broke"], antonym: "rich", example: "We should help poor people.", topic: "5. Society and People", level: "Beginner" },
  { word: "government", pos: "noun", meaning: "the people who rule a country", nepali: "सरकार", synonyms: ["administration", "authorities", "state", "regime"], antonym: "", example: "The government should build more schools.", topic: "5. Society and People", level: "Intermediate" },
  { word: "public", pos: "adjective", meaning: "for all people", nepali: "सार्वजनिक", synonyms: ["open", "common", "general", "shared"], antonym: "private", example: "This is a public park.", topic: "5. Society and People", level: "Beginner" },
  { word: "help", pos: "verb", meaning: "to make something easier", nepali: "सहयोग", synonyms: ["assist", "support", "aid", "lend a hand"], antonym: "harm", example: "Please help me with English.", topic: "5. Society and People", level: "Beginner" },
  { word: "relationship", pos: "noun", meaning: "how people are connected", nepali: "सम्बन्ध", synonyms: ["connection", "bond", "link", "friendship"], antonym: "", example: "Family relationships are important.", topic: "5. Society and People", level: "Intermediate" },
  { word: "young", pos: "adjective", meaning: "not old", nepali: "जवान", synonyms: ["youthful", "teenage", "adolescent", "junior"], antonym: "old", example: "Young people like new technology.", topic: "5. Society and People", level: "Beginner" },
  { word: "old", pos: "adjective", meaning: "many years", nepali: "बूढो", synonyms: ["elderly", "aged", "senior", "venerable"], antonym: "young", example: "Old people need our respect.", topic: "5. Society and People", level: "Beginner" },
  { word: "city", pos: "noun", meaning: "a big town", nepali: "सहर", synonyms: ["town", "metropolis", "urban area", "municipality"], antonym: "countryside", example: "Kathmandu is the biggest city in Nepal.", topic: "5. Society and People", level: "Beginner" },
  { word: "village", pos: "noun", meaning: "a small place in the country", nepali: "गाउँ", synonyms: ["hamlet", "settlement", "countryside", "rural area"], antonym: "city", example: "I live in a small village near Damak.", topic: "5. Society and People", level: "Beginner" },
  { word: "crime", pos: "noun", meaning: "a bad act against the law", nepali: "अपराध", synonyms: ["offence", "wrongdoing", "misconduct", "felony"], antonym: "", example: "The police try to stop crime.", topic: "5. Society and People", level: "Beginner" },
  { word: "law", pos: "noun", meaning: "the rules of a country", nepali: "कानुन", synonyms: ["rule", "regulation", "legislation", "act"], antonym: "", example: "Everyone must follow the law.", topic: "5. Society and People", level: "Beginner" },
  { word: "job", pos: "noun", meaning: "work you do for money", nepali: "जागिर", synonyms: ["work", "employment", "occupation", "profession"], antonym: "", example: "I have a job as a teacher.", topic: "6. Work and Money", level: "Beginner" },
  { word: "salary", pos: "noun", meaning: "money paid every month for work", nepali: "तलब", synonyms: ["pay", "wages", "income", "earnings"], antonym: "", example: "Teachers get a salary every month.", topic: "6. Work and Money", level: "Beginner" },
  { word: "business", pos: "noun", meaning: "buying and selling to make money", nepali: "व्यवसाय", synonyms: ["trade", "commerce", "company", "enterprise"], antonym: "", example: "He started a small business.", topic: "6. Work and Money", level: "Beginner" },
  { word: "company", pos: "noun", meaning: "a business group", nepali: "कम्पनी", synonyms: ["firm", "business", "corporation", "enterprise"], antonym: "", example: "She works in a big company.", topic: "6. Work and Money", level: "Beginner" },
  { word: "employ", pos: "verb", meaning: "to give someone a job", nepali: "रोजगारी दिनु", synonyms: ["hire", "recruit", "engage", "appoint"], antonym: "dismiss", example: "The school employs ten teachers.", topic: "6. Work and Money", level: "Beginner" },
  { word: "expensive", pos: "adjective", meaning: "costs a lot", nepali: "महँगो", synonyms: ["costly", "pricey", "dear", "high-priced"], antonym: "cheap", example: "A new phone is expensive.", topic: "6. Work and Money", level: "Beginner" },
  { word: "cheap", pos: "adjective", meaning: "costs little", nepali: "सस्तो", synonyms: ["inexpensive", "low-cost", "affordable", "budget"], antonym: "expensive", example: "Vegetables are cheap in the village.", topic: "6. Work and Money", level: "Beginner" },
  { word: "buy", pos: "verb", meaning: "to get with money", nepali: "किन्नु", synonyms: ["purchase", "acquire", "obtain", "get"], antonym: "sell", example: "I want to buy a new book.", topic: "6. Work and Money", level: "Beginner" },
  { word: "sell", pos: "verb", meaning: "to give for money", nepali: "बेच्नु", synonyms: ["trade", "market", "offer", "vend"], antonym: "buy", example: "Farmers sell rice in the market.", topic: "6. Work and Money", level: "Beginner" },
  { word: "economy", pos: "noun", meaning: "the money system of a country", nepali: "अर्थतन्त्र", synonyms: ["market", "finance", "trade", "wealth"], antonym: "", example: "Tourism helps the economy of Nepal.", topic: "6. Work and Money", level: "Intermediate" },
  { word: "career", pos: "noun", meaning: "the work you do in life", nepali: "पेशा", synonyms: ["profession", "occupation", "vocation", "job"], antonym: "", example: "Teaching is a good career.", topic: "6. Work and Money", level: "Beginner" },
  { word: "worker", pos: "noun", meaning: "a person who works", nepali: "कामदार", synonyms: ["employee", "labourer", "staff", "hand"], antonym: "", example: "Workers build the new road.", topic: "6. Work and Money", level: "Beginner" },
  { word: "income", pos: "noun", meaning: "money you get", nepali: "आम्दानी", synonyms: ["earnings", "salary", "revenue", "pay"], antonym: "expense", example: "His income comes from farming.", topic: "6. Work and Money", level: "Beginner" },
  { word: "achieve", pos: "verb", meaning: "to reach a goal", nepali: "हासिल गर्नु", synonyms: ["accomplish", "attain", "reach", "gain"], antonym: "fail", example: "If you study hard, you will achieve a good band.", topic: "6. Work and Money", level: "Beginner" },
  { word: "office", pos: "noun", meaning: "a place where people work", nepali: "कार्यालय", synonyms: ["workplace", "bureau", "headquarters", "branch"], antonym: "", example: "My office is near the school.", topic: "6. Work and Money", level: "Beginner" },
  { word: "criminal", pos: "noun", meaning: "a person who breaks the law", nepali: "अपराधी", synonyms: ["offender", "culprit", "lawbreaker", "felon"], antonym: "", example: "The police caught the criminal.", topic: "7. Crime and Law", level: "Intermediate" },
  { word: "prison", pos: "noun", meaning: "a place where criminals stay", nepali: "जेल", synonyms: ["jail", "cell", "detention", "penitentiary"], antonym: "freedom", example: "He spent two years in prison.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "police", pos: "noun", meaning: "people who keep law and order", nepali: "प्रहरी", synonyms: ["officers", "law enforcement", "authorities", "constables"], antonym: "", example: "Call the police if you see a thief.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "punish", pos: "verb", meaning: "to make someone pay for a crime", nepali: "सजाय दिनु", synonyms: ["penalise", "discipline", "sentence", "fine"], antonym: "reward", example: "The court will punish the thief.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "illegal", pos: "adjective", meaning: "against the law", nepali: "गैरकानुनी", synonyms: ["unlawful", "banned", "forbidden", "criminal"], antonym: "legal", example: "It is illegal to drive without a licence.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "legal", pos: "adjective", meaning: "allowed by law", nepali: "कानुनी", synonyms: ["lawful", "legitimate", "allowed", "permitted"], antonym: "illegal", example: "It is legal to vote at 18.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "victim", pos: "noun", meaning: "a person hurt by a crime", nepali: "पीडित", synonyms: ["sufferer", "casualty", "prey", "target"], antonym: "", example: "The victim told the police everything.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "court", pos: "noun", meaning: "a place where judges decide", nepali: "अदालत", synonyms: ["tribunal", "bench", "judiciary", "hearing"], antonym: "", example: "The case went to court.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "judge", pos: "noun", meaning: "a person who decides in court", nepali: "न्यायाधीश", synonyms: ["magistrate", "justice", "arbiter", "referee"], antonym: "", example: "The judge gave the final answer.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "safe", pos: "adjective", meaning: "not in danger", nepali: "सुरक्षित", synonyms: ["secure", "protected", "harmless", "sound"], antonym: "dangerous", example: "Children must be safe at school.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "steal", pos: "verb", meaning: "to take what is not yours", nepali: "चोर्नु", synonyms: ["rob", "take", "snatch", "loot"], antonym: "", example: "Do not steal other people's things.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "violence", pos: "noun", meaning: "hurting people with force", nepali: "हिंसा", synonyms: ["force", "aggression", "brutality", "assault"], antonym: "peace", example: "We must stop violence in schools.", topic: "7. Crime and Law", level: "Intermediate" },
  { word: "drug", pos: "noun", meaning: "a medicine or a harmful substance", nepali: "लागुऔषध", synonyms: ["medicine", "narcotic", "substance", "pill"], antonym: "", example: "Drugs destroy young lives.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "guilty", pos: "adjective", meaning: "having done wrong", nepali: "दोषी", synonyms: ["culpable", "responsible", "to blame", "at fault"], antonym: "innocent", example: "The court found him guilty.", topic: "7. Crime and Law", level: "Beginner" },
  { word: "innocent", pos: "adjective", meaning: "not guilty", nepali: "निर्दोष", synonyms: ["blameless", "guiltless", "pure", "clean"], antonym: "guilty", example: "The innocent man went free.", topic: "7. Crime and Law", level: "Intermediate" },
  { word: "travel", pos: "verb", meaning: "to go to other places", nepali: "यात्रा गर्नु", synonyms: ["journey", "tour", "trip", "voyage"], antonym: "stay", example: "I want to travel to Europe one day.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "tourist", pos: "noun", meaning: "a person who visits a place", nepali: "पर्यटक", synonyms: ["visitor", "traveller", "holidaymaker", "sightseer"], antonym: "", example: "Many tourists visit Pokhara every year.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "visit", pos: "verb", meaning: "to go and see a place or person", nepali: "भ्रमण गर्नु", synonyms: ["see", "tour", "explore", "call on"], antonym: "", example: "We visited Lumbini last year.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "journey", pos: "noun", meaning: "a long trip", nepali: "यात्रा", synonyms: ["trip", "travel", "voyage", "expedition"], antonym: "", example: "The journey to Kathmandu takes ten hours.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "holiday", pos: "noun", meaning: "a time of rest, no work", nepali: "बिदा", synonyms: ["vacation", "break", "leave", "trip"], antonym: "work", example: "We go to the village on holiday.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "hotel", pos: "noun", meaning: "a place to stay when travelling", nepali: "होटल", synonyms: ["inn", "lodge", "guesthouse", "resort"], antonym: "", example: "We stayed in a small hotel in Pokhara.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "abroad", pos: "adverb", meaning: "in another country", nepali: "विदेश", synonyms: ["overseas", "internationally", "in another country", "in a foreign land"], antonym: "home", example: "He wants to study abroad.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "foreign", pos: "adjective", meaning: "from another country", nepali: "विदेशी", synonyms: ["alien", "overseas", "external", "international"], antonym: "local", example: "I want to learn a foreign language.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "beautiful", pos: "adjective", meaning: "very nice to look at", nepali: "सुन्दर", synonyms: ["lovely", "pretty", "gorgeous", "stunning"], antonym: "ugly", example: "Pokhara is a beautiful place.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "famous", pos: "adjective", meaning: "known by many people", nepali: "प्रसिद्ध", synonyms: ["well-known", "renowned", "celebrated", "notable"], antonym: "unknown", example: "Mount Everest is famous all over the world.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "experience", pos: "noun", meaning: "what you feel or learn by doing", nepali: "अनुभव", synonyms: ["adventure", "encounter", "knowledge", "event"], antonym: "", example: "Travel gives you new experiences.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "explore", pos: "verb", meaning: "to travel and find new things", nepali: "अन्वेषण गर्नु", synonyms: ["discover", "investigate", "examine", "survey"], antonym: "", example: "Tourists explore the mountains of Nepal.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "transport", pos: "noun", meaning: "moving people or things", nepali: "यातायात", synonyms: ["travel", "transit", "conveyance", "carriage"], antonym: "", example: "Buses are the main transport in Nepal.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "arrive", pos: "verb", meaning: "to reach a place", nepali: "पुग्नु", synonyms: ["reach", "come", "get there", "land"], antonym: "leave", example: "We arrived in Kathmandu at night.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "leave", pos: "verb", meaning: "to go away from a place", nepali: "छोड्नु", synonyms: ["depart", "go", "exit", "quit"], antonym: "arrive", example: "The bus leaves at 9 o'clock.", topic: "8. Travel and Tourism", level: "Beginner" },
  { word: "idea", pos: "noun", meaning: "a thought or plan", nepali: "विचार", synonyms: ["thought", "plan", "concept", "notion"], antonym: "", example: "I have a good idea for the essay.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "think", pos: "verb", meaning: "to use your mind", nepali: "सोच्नु", synonyms: ["believe", "consider", "suppose", "reflect"], antonym: "", example: "I think English is important.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "believe", pos: "verb", meaning: "to feel something is true", nepali: "विश्वास गर्नु", synonyms: ["trust", "accept", "assume", "feel"], antonym: "doubt", example: "I believe hard work brings success.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "opinion", pos: "noun", meaning: "what you think about something", nepali: "धारणा", synonyms: ["view", "belief", "judgement", "perspective"], antonym: "", example: "In my opinion, books are better than phones.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "agree", pos: "verb", meaning: "to have the same opinion", nepali: "सहमत हुनु", synonyms: ["accept", "approve", "concur", "consent"], antonym: "disagree", example: "I agree with my teacher.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "disagree", pos: "verb", meaning: "to have a different opinion", nepali: "असहमत हुनु", synonyms: ["differ", "oppose", "object", "argue"], antonym: "agree", example: "I disagree with that idea.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "fact", pos: "noun", meaning: "something true", nepali: "तथ्य", synonyms: ["truth", "reality", "evidence", "certainty"], antonym: "fiction", example: "It is a fact that the sun rises in the east.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "research", pos: "noun", meaning: "careful study to find facts", nepali: "अनुसन्धान", synonyms: ["study", "investigation", "inquiry", "exploration"], antonym: "", example: "Scientists do research on new medicines.", topic: "9. Ideas and Thinking", level: "Intermediate" },
  { word: "discover", pos: "verb", meaning: "to find something new", nepali: "पत्ता लगाउनु", synonyms: ["find", "uncover", "reveal", "detect"], antonym: "", example: "They discovered a new planet.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "evidence", pos: "noun", meaning: "proof", nepali: "प्रमाण", synonyms: ["proof", "data", "facts", "testimony"], antonym: "", example: "There is no evidence for that idea.", topic: "9. Ideas and Thinking", level: "Intermediate" },
  { word: "reason", pos: "noun", meaning: "why something happens", nepali: "कारण", synonyms: ["cause", "motive", "purpose", "explanation"], antonym: "", example: "The reason is simple: no rain.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "cause", pos: "verb", meaning: "what makes something happen", nepali: "निम्त्याउनु", synonyms: ["reason", "source", "origin", "trigger"], antonym: "effect", example: "Smoking causes many diseases.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "effect", pos: "noun", meaning: "the result of a cause", nepali: "असर", synonyms: ["result", "outcome", "impact", "consequence"], antonym: "cause", example: "The effect of hard work is success.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "true", pos: "adjective", meaning: "correct, real", nepali: "सत्य", synonyms: ["correct", "real", "accurate", "genuine"], antonym: "false", example: "It is true that practice makes perfect.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "different", pos: "adjective", meaning: "not the same", nepali: "फरक", synonyms: ["unlike", "distinct", "varied", "separate"], antonym: "same", example: "Every student is different.", topic: "9. Ideas and Thinking", level: "Beginner" },
  { word: "big", pos: "adjective", meaning: "large", nepali: "ठूलो", synonyms: ["large", "huge", "enormous", "gigantic"], antonym: "small", example: "Kathmandu is a big city.", topic: "10. Describing Things", level: "Beginner" },
  { word: "small", pos: "adjective", meaning: "little", nepali: "सानो", synonyms: ["little", "tiny", "miniature", "compact"], antonym: "big", example: "We live in a small house.", topic: "10. Describing Things", level: "Beginner" },
  { word: "good", pos: "adjective", meaning: "nice, fine", nepali: "राम्रो", synonyms: ["excellent", "great", "fine", "wonderful"], antonym: "bad", example: "This is a good book.", topic: "10. Describing Things", level: "Beginner" },
  { word: "bad", pos: "adjective", meaning: "not good", nepali: "नराम्रो", synonyms: ["terrible", "awful", "poor", "harmful"], antonym: "good", example: "Smoking is bad for health.", topic: "10. Describing Things", level: "Beginner" },
  { word: "happy", pos: "adjective", meaning: "feeling joy", nepali: "खुसी", synonyms: ["glad", "joyful", "cheerful", "delighted"], antonym: "sad", example: "I am happy today.", topic: "10. Describing Things", level: "Beginner" },
  { word: "sad", pos: "adjective", meaning: "feeling sorrow", nepali: "दुःखी", synonyms: ["unhappy", "gloomy", "miserable", "sorrowful"], antonym: "happy", example: "He was sad when he failed.", topic: "10. Describing Things", level: "Beginner" },
  { word: "interesting", pos: "adjective", meaning: "makes you want to know more", nepali: "रोचक", synonyms: ["fascinating", "engaging", "exciting", "absorbing"], antonym: "boring", example: "This story is very interesting.", topic: "10. Describing Things", level: "Beginner" },
  { word: "boring", pos: "adjective", meaning: "not interesting", nepali: "बोरिङ", synonyms: ["dull", "tedious", "uninteresting", "monotonous"], antonym: "interesting", example: "The long class was boring.", topic: "10. Describing Things", level: "Beginner" },
  { word: "fast", pos: "adjective", meaning: "quick", nepali: "छिटो", synonyms: ["quick", "rapid", "swift", "speedy"], antonym: "slow", example: "He runs very fast.", topic: "10. Describing Things", level: "Beginner" },
  { word: "slow", pos: "adjective", meaning: "not fast", nepali: "ढिलो", synonyms: ["unhurried", "gradual", "sluggish", "leisurely"], antonym: "fast", example: "The old bus is slow.", topic: "10. Describing Things", level: "Beginner" },
  { word: "easy", pos: "adjective", meaning: "not difficult", nepali: "सजिलो", synonyms: ["simple", "effortless", "straightforward", "plain"], antonym: "difficult", example: "This question is easy.", topic: "10. Describing Things", level: "Beginner" },
  { word: "new", pos: "adjective", meaning: "made recently", nepali: "नयाँ", synonyms: ["fresh", "novel", "recent", "modern"], antonym: "old", example: "I bought a new bag.", topic: "10. Describing Things", level: "Beginner" },
  { word: "hot", pos: "adjective", meaning: "very warm", nepali: "तातो", synonyms: ["warm", "heated", "boiling", "scorching"], antonym: "cold", example: "Tea is hot. Be careful.", topic: "10. Describing Things", level: "Beginner" },
  { word: "cold", pos: "adjective", meaning: "very cool", nepali: "चिसो", synonyms: ["chilly", "freezing", "cool", "icy"], antonym: "hot", example: "The water is cold in winter.", topic: "10. Describing Things", level: "Beginner" },
  { word: "necessary", pos: "adjective", meaning: "needed", nepali: "आवश्यक", synonyms: ["essential", "required", "needed", "vital"], antonym: "unnecessary", example: "Water is necessary for life.", topic: "10. Describing Things", level: "Intermediate" },
];

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

/** The 20-question test from the source, with the correct letter
 *  resolved to the correct option text. */
export const QUIZ_SEED: QuizQuestion[] = [
  { question: "Which word means the same as “important”?", options: ["small", "significant", "bad", "fast"], answer: "significant" },
  { question: "Which word means the same as “difficult”?", options: ["easy", "hard", "happy", "new"], answer: "hard" },
  { question: "Which word means the same as “big”?", options: ["tiny", "huge", "sad", "slow"], answer: "huge" },
  { question: "Which word means the same as “happy”?", options: ["glad", "sad", "cold", "bad"], answer: "glad" },
  { question: "Which word means the same as “buy”?", options: ["sell", "purchase", "steal", "leave"], answer: "purchase" },
  { question: "Which word means the same as “fast”?", options: ["slow", "quick", "boring", "old"], answer: "quick" },
  { question: "Which word means the same as “pollution”?", options: ["contamination", "clean", "forest", "rain"], answer: "contamination" },
  { question: "Which word means the same as “doctor”?", options: ["teacher", "physician", "farmer", "driver"], answer: "physician" },
  { question: "Which word means the same as “rich”?", options: ["poor", "wealthy", "sad", "weak"], answer: "wealthy" },
  { question: "Which word means the same as “travel”?", options: ["stay", "journey", "sleep", "work"], answer: "journey" },
  { question: "Which word means the same as “true”?", options: ["false", "correct", "bad", "new"], answer: "correct" },
  { question: "Which word means the same as “beautiful”?", options: ["ugly", "lovely", "boring", "dirty"], answer: "lovely" },
  { question: "Which word means the same as “protect”?", options: ["damage", "defend", "break", "leave"], answer: "defend" },
  { question: "Which word means the same as “cheap”?", options: ["expensive", "inexpensive", "big", "hot"], answer: "inexpensive" },
  { question: "Which word means the same as “illegal”?", options: ["lawful", "unlawful", "legal", "safe"], answer: "unlawful" },
  { question: "Which word means the same as “increase”?", options: ["rise", "fall", "stop", "break"], answer: "rise" },
  { question: "Which word means the same as “understand”?", options: ["forget", "comprehend", "teach", "fail"], answer: "comprehend" },
  { question: "Which word means the same as “famous”?", options: ["unknown", "well-known", "poor", "small"], answer: "well-known" },
  { question: "Which word means the same as “strong”?", options: ["weak", "powerful", "sad", "slow"], answer: "powerful" },
  { question: "Which word means the same as “easy”?", options: ["difficult", "simple", "boring", "hot"], answer: "simple" },
];

/** Deterministic word of the day: day-of-year mod 150. */
export function wordOfTheDay(date: Date = new Date()): SynonymWord {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - start.getTime()) / 86400000);
  return SYNONYM_WORDS[dayOfYear % SYNONYM_WORDS.length];
}

/** Case-insensitive match against word, synonyms, antonym, and meaning. */
export function searchWords(query: string): SynonymWord[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return SYNONYM_WORDS.filter(
    (w) =>
      w.word.toLowerCase().includes(q) ||
      w.antonym.toLowerCase().includes(q) ||
      w.meaning.toLowerCase().includes(q) ||
      w.synonyms.some((s) => s.toLowerCase().includes(q)),
  );
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Build `count` quiz questions of the form
 *  "Which word means the same as X?" — the correct answer is one of
 *  the word's synonyms, the 3 distractors are synonyms of other words.
 *  No question repeats within one set. When count >= 5, at least 2
 *  questions come from QUIZ_SEED. */
export function buildQuizQuestions(count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  const used = new Set<string>();

  if (count >= 5) {
    for (const seed of shuffle(QUIZ_SEED)) {
      if (questions.length >= 2) break;
      questions.push(seed);
      used.add(seed.question);
    }
  }

  const pool = shuffle(SYNONYM_WORDS);
  for (const word of pool) {
    if (questions.length >= count) break;
    const question = `Which word means the same as “${word.word}”?`;
    if (used.has(question)) continue;
    const correct = word.synonyms[Math.floor(Math.random() * word.synonyms.length)];
    const distractors = new Set<string>();
    for (const other of shuffle(SYNONYM_WORDS)) {
      if (distractors.size >= 3) break;
      if (other.word === word.word) continue;
      for (const syn of shuffle(other.synonyms)) {
        if (distractors.size >= 3) break;
        if (syn === correct) continue;
        if (word.synonyms.includes(syn)) continue;
        // Never offer the target word itself as a distractor: it is a
        // synonym of other words (e.g. "improve" in "develop"'s list),
        // and picking it would be marked wrong.
        if (syn === word.word) continue;
        distractors.add(syn);
      }
    }
    if (distractors.size < 3) continue;
    questions.push({
      question,
      options: shuffle([correct, ...distractors]),
      answer: correct,
    });
    used.add(question);
  }
  return questions;
}
