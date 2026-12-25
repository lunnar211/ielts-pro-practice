import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { DM_Sans, Noto_Sans_Devanagari, Nunito } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Header from "@/components/Header";
import PwaInstall from "@/components/PwaInstall";
import PostHogAnalytics from "@/components/PostHogAnalytics";
import "./globals.css";

// Warm-classroom typography, site-wide: Nunito for headings, DM Sans
// for body. No Inter, no generic sans stack on the page.
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-nunito",
});
const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "700"],
  variable: "--font-devanagari",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

export const viewport: Viewport = {
  viewportFit: "cover",
  // Warm-classroom teal: browser chrome / status bar colour on mobile.
  themeColor: "#0F766E",
};

export const metadata: Metadata = {
  title: "IELTS Pro Practice — Free IELTS mock tests & AI marking",
  description:
    "Practice Listening, Reading, Writing and Speaking with full IELTS mock tests, instant band scores, AI feedback and a free study plan. No card, no sign-in.",
  // PWA: installable on iOS and Android, same website behind the app.
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "IELTS Pro",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
  other: {
    "google-adsense-account": "ca-pub-2231619318636842",
    "mobile-web-app-capable": "yes",
  },
};

const FOOTER_LINKS = [
  { href: "/practice", label: "Practice" },
  { href: "/study-plan", label: "Study Plan" },
  { href: "/learn-english", label: "Learn English" },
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
      <body className={`${dmSans.className} ${nunito.variable} ${dmSans.variable} ${notoDevanagari.variable}`}>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2231619318636842" crossOrigin="anonymous"></script>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="min-h-screen bg-paper font-body text-ink dark:bg-paperDark dark:text-inkDark">
            {children}
          </main>
          <PwaInstall />
          <PostHogAnalytics />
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
              <p className="mt-2 max-w-2xl text-sm leading-6 text-chalkMuted">
                Privacy: we may count page views with PostHog (page path
                only — no cookies, no session recording, never your
                answers or recordings; Do Not Track respected).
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
