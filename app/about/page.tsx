import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "About IELTS Pro Practice | IELTS Pro Practice", description: "What IELTS Pro Practice is, who made it, and how its free IELTS mock tests, AI marking and study guides work.", alternates: { canonical: "/about" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-black sm:text-4xl">About IELTS Pro Practice</h1>
      <div className="mt-6 space-y-5 leading-7 text-muted dark:text-mutedDark">
        <p>IELTS Pro Practice is a free practice website for students preparing for the IELTS English test, Academic and General Training. It was created and is owned by Dipesh Karki, a teacher and software builder from Nepal, who built it because good IELTS practice material is often locked behind expensive courses and paywalls — a real barrier for students in Nepal and similar countries who are preparing for study or work abroad.</p>
        <p>Everything on the site is free and needs no account and no card. You can open a test, answer under real exam timing, and see your estimated band score straight away.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">What you can practise here</h2>
        <p>All four IELTS modules are covered. Listening has four sections and 40 questions with audio, transcripts and instant band conversion. Reading uses Academic and General Training passages with True / False / Not Given, matching and completion questions. Writing covers Task 1 (charts, maps and letters) and Task 2 essays, marked by AI against the four official marking criteria. Speaking covers Parts 1, 2 and 3 with a recorder, a transcript of what you said, and AI feedback on fluency, vocabulary and grammar.</p>
        <p>Beyond the tests, the site includes a band score calculator, a plain-English guide to the band descriptors, a study-plan builder that works back from your test date, a dictionary, speaking rooms, an AI speaking partner, and Learn English lessons with simple Nepali explanations for students who are still building basic English. There is also free practice for PTE, the Duolingo English Test, TOEFL iBT and German A1–B1, for students comparing tests.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">How the scores work — and their limits</h2>
        <p>Listening and Reading scores are converted to bands using the standard conversion tables. Writing and Speaking are marked by an AI model using the published IELTS marking criteria (task achievement, coherence and cohesion, lexical resource, and grammatical range and accuracy for Writing; fluency, vocabulary, grammar and pronunciation for Speaking). These are practice estimates to show you what to improve — they are not official results, and no practice site can guarantee the band you will get on test day. Treat a score here as a guide, and re-test after you have worked on the weaknesses it points out.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Original material, no affiliation</h2>
        <p>The practice questions, passages, guides and explanations on this site are written for IELTS Pro Practice. The site is not affiliated with, endorsed by, or connected to the British Council, IDP, or Cambridge University Press &amp; Assessment, and IELTS is a registered trademark of its owners. For official test dates, fees and booking, always use the official IELTS channels in your country.</p>
        <p>Start with a <Link href="/practice" className="font-semibold text-accent hover:underline">practice test</Link>, read the <Link href="/guides" className="font-semibold text-accent hover:underline">free study guides</Link>, or build a <Link href="/study-plan" className="font-semibold text-accent hover:underline">study plan to your test date</Link>.</p>
      </div>
    </div>
  );
}
