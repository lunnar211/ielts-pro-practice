import type { Metadata } from "next";
import LearnGame from "@/components/LearnGame";

export const metadata: Metadata = {
  title: "English Quest — Free English Learning Game | IELTS Pro Practice",
  description:
    "Play step-by-step English lessons with XP, streak, hearts, gems and achievements. Nepali explanations, speaking and listening practice, free with no sign-up.",
};

export default function LearnGamePage() {
  return <LearnGame />;
}
