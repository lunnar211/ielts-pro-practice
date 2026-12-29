import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Contact | IELTS Pro Practice", description: "Contact IELTS Pro Practice about a wrong answer, a broken test, or a suggestion for new free IELTS practice material.", alternates: { canonical: "/contact" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-black sm:text-4xl">Contact</h1>
      <div className="mt-6 space-y-5 leading-7 text-muted dark:text-mutedDark">
        <p>IELTS Pro Practice is made and maintained by Dipesh Karki, a teacher and software builder from Nepal. There is no support team or call centre — messages go to the person who built the site, and corrections from students are genuinely welcome.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">What to write about</h2>
        <p>Tell us if a practice question has a wrong answer key, if audio does not play, if a page is broken on your phone, or if an explanation is confusing. It helps to include the page address, the module and question number, and what you expected to happen. Suggestions for new topics, question types or Nepali explanations are also welcome.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">How to reach us</h2>
        <p>The fastest way is through the owner&apos;s public GitHub profile: <a href="https://github.com/lunnar211" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent hover:underline">github.com/lunnar211</a>. Please do not send passport scans, certificates or other identity documents — they are never needed for a practice-site question.</p>
        <h2 className="pt-3 text-xl font-extrabold text-ink dark:text-inkDark">Before you write</h2>
        <p>Many common questions are already answered on the site: how bands are calculated is in the <Link href="/calculator" className="font-semibold text-accent hover:underline">score calculator</Link>, what examiners look for is in the <Link href="/band-descriptors" className="font-semibold text-accent hover:underline">band descriptors guide</Link>, and how to organise your preparation is in the <Link href="/guides" className="font-semibold text-accent hover:underline">study guides</Link>. For official test booking, dates and fees, contact the official IELTS test centre in your country — this site cannot book a test for you.</p>
      </div>
    </div>
  );
}
