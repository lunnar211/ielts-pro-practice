import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Terms of Use | IELTS Pro Practice", description: "The terms for using IELTS Pro Practice: free practice material, estimated scores, acceptable use and no affiliation with official IELTS bodies.", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-black sm:text-4xl">Terms of Use</h1>
      <div className="mt-6 space-y-5 leading-7 text-muted dark:text-mutedDark">
        <p>Last updated: 29 December 2026. By using IELTS Pro Practice you agree to these terms. The site is created and owned by Dipesh Karki from Nepal and is provided free for personal study.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">What the site is</h2>
        <p>IELTS Pro Practice provides original practice tests, guides and AI feedback for students preparing for the IELTS test and related English exams. It is a study aid. It is not an official IELTS product and is not affiliated with, endorsed by, or connected to the British Council, IDP, or Cambridge University Press &amp; Assessment. IELTS, PTE, TOEFL and Duolingo are trademarks of their respective owners; names are used only to describe what the practice prepares you for.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Scores are estimates</h2>
        <p>Band scores and AI feedback on this site are practice estimates based on standard conversion tables and the published marking criteria. They are not official results and do not guarantee any score in a real test. Decisions about university admission, visas or employment must be based on an official test taken through official channels.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Acceptable use</h2>
        <p>Use the site for your own study. Do not copy the practice material wholesale to republish or sell it, do not try to break, overload or gain unauthorised access to the site or its services, and do not submit other people&apos;s personal information or abusive content to the AI marking and speaking features. We may limit or block access that abuses the free service, for example automated scraping or flooding the AI features.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Availability</h2>
        <p>The site is provided &quot;as is&quot;. Features that depend on third-party AI services may occasionally be slow or unavailable, and material may be corrected or updated over time. We work to keep practice questions accurate, but if you spot an error, please tell us through the contact page so it can be fixed.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Privacy</h2>
        <p>How data is handled is explained in the <Link href="/privacy" className="font-semibold text-accent hover:underline">Privacy Policy</Link>. In short: no account, progress saved on your device, AI marking sends only the answer you ask to be marked, and advertising is served by Google AdSense.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Contact</h2>
        <p>Questions about these terms can be sent through the <Link href="/contact" className="font-semibold text-accent hover:underline">contact page</Link>.</p>
      </div>
    </div>
  );
}
