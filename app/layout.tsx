import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { DM_Sans, Nunito } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Header from "@/components/Header";
import "./globals.css";

// Warm-classroom typography, site-wide: Nunito for headings, DM Sans
// for body. No Inter, no generic sans stack on the page.
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-nunito",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

export const viewport: Viewport = {
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "IELTS Pro Practice — Free IELTS mock tests & AI marking",
  description:
    "Practice Listening, Reading, Writing and Speaking with full IELTS mock tests, instant band scores and AI feedback. Free tier, no card required.",
};

const FOOTER_LINKS = [
  { href: "/practice", label: "Practice" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/speaking-rooms", label: "Speaking Rooms" },
  { href: "/ai-speaking-partner", label: "AI Speaking Partner" },
  { href: "/calculator", label: "Calculator" },
  { href: "/band-descriptors", label: "Band Guide" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.className} ${nunito.variable} ${dmSans.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="min-h-screen bg-paper font-body text-ink dark:bg-paperDark dark:text-inkDark">
            {children}
          </main>
          <footer className="bg-chalk text-chalkText">
            <div className="mx-auto max-w-6xl px-4 py-10">
              <p className="font-display text-lg font-extrabold">
                IELTS <span className="text-accent-light">Pro Practice</span>
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-chalkMuted">
                Free IELTS preparation — practise all four modules, get instant
                band scores and AI marking. No account needed. Not affiliated
                with the British Council, IDP or Cambridge.
              </p>
              <nav className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
                {FOOTER_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-semibold text-chalkText hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
