"use client";

import { useEffect, useState } from "react";

// Registers the service worker and shows the install prompt.
// - Android Chrome: the real beforeinstallprompt event -> "Install app".
// - iOS Safari: no install event exists, so show the Share -> Add to Home
//   Screen steps instead. Dismissal is remembered in localStorage.
type PromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "ielts-pro-install-dismissed";

function isIos(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export default function PwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<PromptEvent | null>(
    null,
  );
  const [showIosHint, setShowIosHint] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    // Remembered dismissal: never nag.
    try {
      setDismissed(localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      setDismissed(false);
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Offline-first is a bonus; the site still works without it.
      });
    }

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as PromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);

    // iOS Safari never fires beforeinstallprompt.
    if (isIos() && !isStandalone()) {
      setShowIosHint(true);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
    };
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Storage unavailable; the banner just hides for this visit.
    }
    setDismissed(true);
    setDeferredPrompt(null);
    setShowIosHint(false);
  };

  const install = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  if (dismissed || isStandalone()) return null;
  if (!deferredPrompt && !showIosHint) return null;

  return (
    <div
      role="dialog"
      aria-label="Install IELTS Pro Practice as an app"
      className="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-line bg-chalk p-4 text-chalkText shadow-lg dark:border-lineDark"
    >
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="font-display text-base font-extrabold">
            Install IELTS Pro Practice
          </p>
          {deferredPrompt ? (
            <p className="text-sm leading-6 text-chalkMuted">
              Add it to your home screen and practise offline — same free
              tests, same website.
            </p>
          ) : (
            <p className="text-sm leading-6 text-chalkMuted">
              On iPhone or iPad: tap Share, then &ldquo;Add to Home
              Screen&rdquo;.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss install prompt"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-xl text-chalkMuted hover:text-white"
        >
          ×
        </button>
      </div>
      {deferredPrompt && (
        <button
          type="button"
          onClick={install}
          className="mt-3 inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 font-display text-base font-extrabold text-white hover:bg-accent-hover"
        >
          Install app
        </button>
      )}
    </div>
  );
}
