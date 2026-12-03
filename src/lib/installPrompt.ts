// Shared install-prompt state for the PWA.
// The beforeinstallprompt event fires at most once per page load and only
// on browsers that support it (Android Chrome, desktop Chrome/Edge). It
// never fires on iOS Safari, and it may not fire at all on some desktop
// browsers — so the home page "Get the app" section must work without it
// and show manual steps instead. This module lets PwaInstall (the banner)
// and InstallAppSection (the always-visible button) share one deferred
// prompt instead of each registering their own listener.

export type PromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let deferred: PromptEvent | null = null;
const listeners = new Set<(p: PromptEvent | null) => void>();
let listening = false;

export function getDeferredPrompt(): PromptEvent | null {
  return deferred;
}

export function subscribePrompt(
  cb: (p: PromptEvent | null) => void,
): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function initInstallPromptListener(): void {
  if (listening || typeof window === "undefined") return;
  listening = true;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferred = event as PromptEvent;
    listeners.forEach((cb) => cb(deferred));
  });
}

/** Triggers the stored browser install prompt. Returns true if accepted. */
export async function triggerInstallPrompt(): Promise<boolean> {
  if (!deferred) return false;
  const current = deferred;
  deferred = null;
  listeners.forEach((cb) => cb(null));
  await current.prompt();
  const choice = await current.userChoice;
  return choice.outcome === "accepted";
}

export function isIos(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

export function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}
