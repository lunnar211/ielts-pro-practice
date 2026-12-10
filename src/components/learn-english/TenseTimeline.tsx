import type { TimelineConfig } from "@/lib/learn-english";

const TEAL = "#0F766E";
const TERRA = "#C2410C";

const PAST_X = 90;
const NOW_X = 300;
const FUTURE_X = 510;
const LINE_Y = 42;

/**
 * Pure-SVG tense timeline: PAST — NOW — FUTURE with a marker showing
 * where the action sits. No images, readable on a phone, works in
 * both themes (dots use fixed accent colours, labels use currentColor).
 */
export default function TenseTimeline({ timeline }: { timeline: TimelineConfig }) {
  const position = timeline.position;

  // Thick span shown for the span positions.
  const span =
    position === "past-to-now" ? (
      <line x1={PAST_X} y1={LINE_Y} x2={NOW_X} y2={LINE_Y} stroke={TEAL} strokeWidth={6} strokeLinecap="round" />
    ) : position === "past-span" ? (
      <line x1={PAST_X - 45} y1={LINE_Y} x2={PAST_X + 45} y2={LINE_Y} stroke={TERRA} strokeWidth={6} strokeLinecap="round" />
    ) : position === "future-span" ? (
      <line x1={NOW_X} y1={LINE_Y} x2={FUTURE_X} y2={LINE_Y} stroke={TEAL} strokeWidth={6} strokeLinecap="round" />
    ) : null;

  // Dots shown for the point / double-point positions.
  const dots = [];
  if (position === "past") {
    dots.push(<circle key="past" cx={PAST_X} cy={LINE_Y} r={9} fill={TERRA} />);
  } else if (position === "now") {
    dots.push(<circle key="now" cx={NOW_X} cy={LINE_Y} r={9} fill={TEAL} />);
  } else if (position === "future") {
    dots.push(<circle key="future" cx={FUTURE_X} cy={LINE_Y} r={9} fill={TEAL} />);
  } else if (position === "past-to-now") {
    dots.push(<circle key="now" cx={NOW_X} cy={LINE_Y} r={9} fill={TEAL} />);
  } else if (position === "past-before-past") {
    dots.push(
      <circle key="earlier" cx={PAST_X - 45} cy={LINE_Y} r={8} fill={TERRA} />,
      <circle key="later" cx={PAST_X + 45} cy={LINE_Y} r={8} fill={TERRA} />,
    );
  } else if (position === "future-span") {
    dots.push(<circle key="future" cx={FUTURE_X} cy={LINE_Y} r={9} fill={TEAL} />);
  } else if (position === "past-span") {
    dots.push(<circle key="past" cx={PAST_X} cy={LINE_Y} r={9} fill={TERRA} />);
  }

  return (
    <figure className="card-sand" aria-label={`Timeline: ${timeline.label}`}>
      <svg
        viewBox="0 0 600 96"
        className="w-full text-muted dark:text-mutedDark"
        role="img"
        aria-label={`Timeline showing ${timeline.label}`}
      >
        {/* Base line with an arrow at the future end */}
        <line x1={30} y1={LINE_Y} x2={570} y2={LINE_Y} stroke="currentColor" strokeWidth={2} />
        <polygon points="570,36 586,42 570,48" fill="currentColor" />
        {span}
        {dots}
        {/* Point labels */}
        <text x={PAST_X} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill="currentColor">
          PAST
        </text>
        <text x={NOW_X} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill="currentColor">
          NOW
        </text>
        <text x={FUTURE_X} y={76} textAnchor="middle" fontSize={14} fontWeight={700} fill="currentColor">
          FUTURE
        </text>
      </svg>
      <figcaption className="mt-1 text-center">
        <span className="text-sm font-bold text-ink dark:text-inkDark">{timeline.label}</span>
        <span className="block text-sm text-muted dark:text-mutedDark">{timeline.example}</span>
      </figcaption>
    </figure>
  );
}
