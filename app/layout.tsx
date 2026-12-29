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

const SITE_URL = "https://ielts-pro-practice.vercel.app";
const OWNER = { "@type": "Person", name: "Dipesh Karki", url: "https://github.com/lunnar211", sameAs: ["https://github.com/lunnar211"] } as const;
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "IELTS Pro Practice",
      url: SITE_URL,
      description:
        "Free IELTS mock tests with instant band scores and AI marking, created and owned by Dipesh Karki from Nepal.",
      author: OWNER,
      creator: OWNER,
      publisher: OWNER,
    },
    {
      "@type": "WebApplication",
      name: "IELTS Pro Practice",
      url: SITE_URL,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any (web browser), Android, iOS",
      description:
        "Practice Listening, Reading, Writing and Speaking with full IELTS mock tests, instant band scores and AI feedback. Created and owned by Dipesh Karki from Nepal.",
      author: OWNER,
      creator: OWNER,
      publisher: OWNER,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: SITE_URL },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "IELTS Pro Practice — Free IELTS mock tests & AI marking",
  description:
    "Practice Listening, Reading, Writing and Speaking with full IELTS mock tests, instant band scores, AI feedback and a free study plan. No card, no sign-in. Created and owned by Dipesh Karki from Nepal.",
  applicationName: "IELTS Pro Practice",
  authors: [{ name: "Dipesh Karki", url: "https://github.com/lunnar211" }],
  creator: "Dipesh Karki",
  publisher: "Dipesh Karki",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "IELTS Pro Practice",
    title: "IELTS Pro Practice — Free IELTS mock tests & AI marking",
    description:
      "Full IELTS mock tests, instant band scores and AI feedback — free, no card, no sign-in. Created and owned by Dipesh Karki from Nepal.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Pro Practice — Free IELTS mock tests & AI marking",
    description:
      "Full IELTS mock tests, instant band scores and AI feedback — free. Created and owned by Dipesh Karki from Nepal.",
  },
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
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.className} ${nunito.variable} ${dmSans.variable} ${notoDevanagari.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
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
              <p className="mt-2 max-w-2xl text-sm leading-6 text-chalkMuted">
                IELTS Pro Practice was created and is owned by{" "}
                <a href="https://github.com/lunnar211" target="_blank" rel="noopener noreferrer" className="font-semibold text-chalkText hover:text-white">
                  Dipesh Karki
                </a>{" "}
                from Nepal.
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
