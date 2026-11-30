# Speaking Rooms — page override

Overrides `../MASTER.md` for `/speaking-rooms` and `/speaking-rooms/[room]` only.
MASTER.md is WRONG for these pages (indigo #4F46E5, Claymorphism, Baloo 2 /
Comic Neue, hero + fake testimonials) — do not apply it here.

Direction: "a calm, warm evening classroom" — warm paper bg, one deep teal
accent (#0F766E light / #2DD4BF dark), rounded soft cards, generous white
space, short simple sentences. No hero, no gradients, no purple-blue.

- Tokens: see `tailwind.config.ts` (paper/surface/sand/ink/muted/accent/
  line + ok/warn/err semantic tokens). No raw hex in components.
- Fonts: Nunito 700/800 headings, DM Sans 400/500/700 body (next/font/google,
  loaded in `app/layout.tsx`, applied only on speaking-rooms pages).
- Directory order: compact header + Today strip → How-it-works strip →
  nickname → Rooms today (timetable) → daily challenge band → create form
  (3 guided steps) → 1-to-1 explainer → Stay safe → hand-raise line.
- Room page: pre-join screen first, then call (16/10, min 480px, 70dvh
  mobile) + topic cards side panel (Part 2 featured, accent tint).
- Rules: no "Jitsi" in UI copy (always "the call"); no fake live data;
  NPT (Asia/Kathmandu) for topic rotation and open-now labels; touch
  targets >= 44px; contrast >= 4.5:1 in both themes.
