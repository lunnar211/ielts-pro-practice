import type { ReactNode } from "react";

/**
 * Renders text with **bold** markers as <strong>.
 * The lesson data marks verb parts with **...** — split on the markers
 * and render the odd segments bold. Unmatched markers are left as-is.
 */
export default function RichText({ text }: { text: string }) {
  const parts = text.split("**");
  if (parts.length === 1) return <>{text}</>;
  const nodes: ReactNode[] = parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>,
  );
  return <>{nodes}</>;
}
