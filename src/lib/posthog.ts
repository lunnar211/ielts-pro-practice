// Optional PostHog product analytics — OFF by default, privacy-safe.
//
// Turns on only when NEXT_PUBLIC_POSTHOG_KEY is set in Vercel.
// Pageviews only, via PostHog's capture API (no SDK bundle, no
// third-party script, so the site CSP stays strict). Hard rules:
// - No autocapture, no session recording, no identify(), no PII.
// - Only the page PATH is sent — never query strings (they can
//   contain text a visitor typed), never form/tool content.
// - Anonymous id is a random value in sessionStorage (no cookie,
//   gone when the tab closes). Do Not Track / Global Privacy
//   Control signals disable it completely.
// With no key set this module does nothing: no network calls.

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "";
const POSTHOG_HOST = (
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com"
).replace(/\/+$/, "");

export const posthogEnabled = POSTHOG_KEY.length > 0;

function privacySignalOptOut(): boolean {
  if (typeof navigator === "undefined") return true;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack === "1" || nav.globalPrivacyControl === true;
}

function anonymousId(): string {
  try {
    const existing = sessionStorage.getItem("ph-anon-id");
    if (existing) return existing;
    const id = crypto.randomUUID();
    sessionStorage.setItem("ph-anon-id", id);
    return id;
  } catch {
    return "anonymous";
  }
}

/** Send one $pageview for a pathname. No-op when disabled/opted out. */
export function capturePageview(pathname: string): void {
  if (!posthogEnabled || typeof window === "undefined") return;
  if (privacySignalOptOut()) return;
  const path = pathname.split("?")[0].split("#")[0] || "/";
  try {
    void fetch(`${POSTHOG_HOST}/capture/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        api_key: POSTHOG_KEY,
        event: "$pageview",
        properties: {
          distinct_id: anonymousId(),
          $pathname: path,
          $current_url: `${window.location.origin}${path}`,
          $lib: "custom-capture",
        },
      }),
    }).catch(() => {
      // Analytics must never break the app.
    });
  } catch {
    // Analytics must never break the app.
  }
}
