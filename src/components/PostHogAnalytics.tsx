"use client";

// Mounts optional PostHog pageview analytics (see the posthog lib
// module). Renders nothing; with no NEXT_PUBLIC_POSTHOG_KEY set in
// Vercel it does nothing at all.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { capturePageview, posthogEnabled } from "@/lib/posthog";

export default function PostHogAnalytics() {
  const pathname = usePathname();
  useEffect(() => {
    if (posthogEnabled && pathname) capturePageview(pathname);
  }, [pathname]);
  return null;
}
