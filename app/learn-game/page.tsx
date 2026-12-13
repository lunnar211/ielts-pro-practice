import type { Metadata } from "next";
import LearnGame from "@/components/LearnGame";

export const metadata: Metadata = {
  title: "English Quest — Free English Learning Game | IELTS Pro Practice",
  description:
    "Play step-by-step English lessons with XP, streak, hearts and gems. IELTS, PTE, Duolingo and TOEFL exam units, daily exam word and score-readiness estimate. Nepali explanations, free with no sign-up.",
};

export default function LearnGamePage() {
  return <LearnGame />;
}
