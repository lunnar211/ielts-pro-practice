import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Privacy Policy | IELTS Pro Practice", description: "How IELTS Pro Practice handles your data: no account, progress on your device, AI marking, analytics and advertising cookies.", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-black sm:text-4xl">Privacy Policy</h1>
      <div className="mt-6 space-y-5 leading-7 text-muted dark:text-mutedDark">
        <p>Last updated: 29 December 2026. IELTS Pro Practice is a free practice website created and owned by Dipesh Karki from Nepal. This policy explains, in plain words, what data the site touches and what it does not.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">No account, no sign-up</h2>
        <p>You do not create an account to use this site, and we do not ask for your name, email address, phone number or payment details. There is nothing to log in to and no profile stored about you.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Your progress stays on your device</h2>
        <p>Your attempts, scores, study plan and lesson progress are saved in your own browser on your own device, so the dashboard can show your history when you come back. Clearing your browser data removes them. We cannot see or recover them.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">AI marking and voice features</h2>
        <p>When you ask for AI marking of a Writing task, or feedback on a Speaking answer, the text you wrote (or the transcript of what you said) is sent to an AI service provider so it can produce the feedback you asked for. When you use voice features, your recording is sent for transcription so the site can show you a transcript and feedback. Only send material you are comfortable sharing for marking, and do not include personal details such as your full name, address or passport number in practice answers — the examiner does not need them, and neither do we.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Analytics</h2>
        <p>We may count page views with PostHog to understand which pages students use. This records the page path only — no cookies, no session recording, and never your answers or recordings. Do Not Track signals from your browser are respected.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Advertising and cookies</h2>
        <p>This site uses Google AdSense to show advertisements, which helps keep the practice material free. Google and its partners may use cookies (including the DoubleClick cookie) to serve ads based on your visits to this and other websites. You can opt out of personalised advertising at Google Ads Settings (adssettings.google.com) and learn how Google uses data from sites that use its services at policies.google.com/technologies/partner-sites. Your browser settings also let you block or delete cookies; the practice tests still work if you do.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Children</h2>
        <p>The site is study material aimed at students preparing for an English test. It does not knowingly collect personal information from anyone, including children, because it does not collect personal information at all beyond what is described above.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Changes and contact</h2>
        <p>If this policy changes, the updated version will be posted on this page with a new date. Questions about privacy can be sent through the <Link href="/contact" className="font-semibold text-accent hover:underline">contact page</Link>.</p>
      </div>
    </div>
  );
}
