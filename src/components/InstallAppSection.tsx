"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Download, Share } from "lucide-react";
import {
  getDeferredPrompt,
  initInstallPromptListener,
  isIos,
  isStandalone,
  subscribePrompt,
  triggerInstallPrompt,
} from "@/lib/installPrompt";

// Always-visible "Get the app" section for the home page. Unlike the
// PwaInstall banner, this does NOT wait for the browser's install prompt
// (which many browsers never fire): the button is always there. Tapping
// it triggers the real install prompt when one is available, and otherwise
// shows the short manual steps for that device. Hidden when the site is
// already running as an installed app.
export default function InstallAppSection() {
  const [hasPrompt, setHasPrompt] = useState(false);
  const [alreadyInstalled, setAlreadyInstalled] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [isIosDevice, setIsIosDevice] = useState(false);

  useEffect(() => {
    if (isStandalone()) {
      setAlreadyInstalled(true);
      return;
    }
    setIsIosDevice(isIos());
    initInstallPromptListener();
    setHasPrompt(getDeferredPrompt() !== null);
    const unsubscribe = subscribePrompt((p) => setHasPrompt(p !== null));
    return unsubscribe;
  }, []);

  // Already running as an installed app: nothing to offer.
  if (alreadyInstalled) return null;

  const onInstallClick = async () => {
    if (hasPrompt) {
      const accepted = await triggerInstallPrompt();
      if (accepted) {
        setJustInstalled(true);
      } else {
        // They said no to the browser prompt — show the manual steps.
        setShowSteps(true);
      }
      return;
    }
    setShowSteps(true);
  };

  return (
    <section
      className="mx-auto max-w-6xl px-4 pb-16"
      aria-label="Get the IELTS Pro Practice app"
    >
      <div className="card-sand flex flex-col gap-6 sm:flex-row sm:items-center">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-tint text-accent dark:bg-accent-tintDark dark:text-accent-light">
          <Download className="h-7 w-7" aria-hidden />
        </span>
        <div className="flex-1">
          <h2 className="text-2xl font-extrabold">Get the app</h2>
          <p className="mt-2 max-w-2xl leading-7 text-muted dark:text-mutedDark">
            Install IELTS Pro Practice on your phone or computer — same free
            tests, same website, and it works offline after install. No app
            store, no account.
          </p>
          {showSteps && (
            <div className="mt-4 rounded-xl border border-line bg-paper p-4 dark:border-lineDark dark:bg-paperDark">
              {isIosDevice ? (
                <>
                  <p className="flex items-center gap-2 font-display text-base font-extrabold">
                    <Share className="h-5 w-5 text-accent" aria-hidden />
                    On iPhone or iPad
                  </p>
                  <ol className="mt-2 list-decimal space-y-1 pl-6 text-sm leading-7 text-muted dark:text-mutedDark">
                    <li>
                      Tap <strong>Share</strong> (the square with an arrow)
                      in Safari.
                    </li>
                    <li>
                      Tap <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
                    </li>
                    <li>
                      Tap <strong>Add</strong> — the app appears on your home
                      screen.
                    </li>
                  </ol>
                </>
              ) : (
                <>
                  <p className="font-display text-base font-extrabold">
                    Install it in a moment
                  </p>
                  <ol className="mt-2 list-decimal space-y-1 pl-6 text-sm leading-7 text-muted dark:text-mutedDark">
                    <li>
                      On Android, in Chrome tap the menu (three dots), then{" "}
                      <strong>&ldquo;Install app&rdquo;</strong> or{" "}
                      <strong>&ldquo;Add to Home screen&rdquo;</strong>.
                    </li>
                    <li>
                      On a computer, in Chrome or Edge open the browser menu
                      and choose{" "}
                      <strong>&ldquo;Install IELTS Pro Practice&rdquo;</strong>.
                    </li>
                    <li>
                      In Firefox, open the menu and choose{" "}
                      <strong>&ldquo;Install&rdquo;</strong>.
                    </li>
                  </ol>
                </>
              )}
              <button
                type="button"
                onClick={() => setShowSteps(false)}
                className="btn-secondary mt-3 min-h-[44px]"
              >
                Got it
              </button>
            </div>
          )}
        </div>
        {justInstalled ? (
          <p className="flex min-h-[44px] shrink-0 items-center gap-2 font-display text-base font-extrabold text-accent dark:text-accent-light">
            <CheckCircle2 className="h-5 w-5" aria-hidden />
            Installed — check your home screen
          </p>
        ) : (
          <button
            type="button"
            onClick={() => void onInstallClick()}
            className="btn-primary min-h-[52px] shrink-0 px-7 text-base"
          >
            <Download className="h-4 w-4" aria-hidden />
            Install app
          </button>
        )}
      </div>
    </section>
  );
}
