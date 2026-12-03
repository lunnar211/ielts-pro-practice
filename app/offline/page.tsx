import Link from "next/link";

// Shown by the service worker when a page is opened with no connection
// and no cached copy exists. Plain server component, no client JS.
export const metadata = {
  title: "You are offline — IELTS Pro Practice",
  description:
    "No internet connection. Pages you opened before are still available.",
};

export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <p className="font-display text-5xl font-black text-accent">Offline</p>
      <h1 className="mt-4 font-display text-2xl font-extrabold">
        No internet connection right now
      </h1>
      <p className="mt-3 leading-7 text-muted">
        The pages you already opened — Practice, Dictionary, Calculator and
        the Band Guide — are saved on your device and still work offline.
        AI marking and the speaking rooms need a connection.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 font-display text-base font-extrabold text-white hover:bg-accent-hover"
        >
          Try again
        </Link>
        <Link
          href="/practice"
          className="inline-flex min-h-[44px] items-center rounded-full border-2 border-accent px-6 font-display text-base font-extrabold text-accent hover:bg-accent-tint"
        >
          Open Practice
        </Link>
      </div>
    </div>
  );
}
