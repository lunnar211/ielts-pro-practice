# Backend stack — IELTS Pro Practice

Audit/integration record (20 Dec 2026): OpenCode, GitHub, Neon,
Cloudflare, PostHog, Dodo Payments. Rule for every integration:
env-gated (off until the owner sets the variable in Vercel), no
keys or secrets in code/chat/GitHub, free tiers only, and nothing
added that duplicates a working service.

| Service | Status here | Owner tap to activate |
|---|---|---|
| GitHub | Repo lunnar211/ielts-pro-practice + CI workflow (lint, tests, build) | None — runs on push |
| OpenCode | opencode.json added (instructions -> this doc) | Install OpenCode locally; own login |
| Cloudflare | Deferred: Groq/Gemini cover AI marking; no captcha on a free practice site (would add friction for students). Turnstile named if AI-route abuse appears | Only if abuse appears: Turnstile site + TURNSTILE_SECRET_KEY/NEXT_PUBLIC_TURNSTILE_SITE_KEY in Vercel, plus code |
| PostHog | INTEGRATED, env-gated, privacy-safe: pageview-only via capture API (src/lib/posthog.ts), autocapture/session-recording/identify/PII/query strings all off, DNT/GPC respected, anonymous session id, no cookies. Off until key set | Create free PostHog project (EU cloud), set NEXT_PUBLIC_POSTHOG_KEY (+ optional NEXT_PUBLIC_POSTHOG_HOST) in Vercel, redeploy |
| Neon | INTEGRATED as env-gated standby health check only (SELECT 1 via Neon HTTP API, GET /api/health/db; status enum only, no data read/written). Supabase stays primary — duplicating it into Neon without a sync design would create two disagreeing databases, so no live migration/sync. Off until DATABASE_URL set | Create free Neon project, copy its connection string into Vercel as DATABASE_URL (never chat/code), redeploy; health shows ok |
| Dodo Payments | Deferred: site is free, no paid product. No checkout added to a free site | Only with a real paid plan: Dodo products/webhook + env vars + code |

## Notes
PostHog sends only the page path (e.g. /resources). It never sees
answers, essays, recordings, scores, or anything a student typed.

## Secrets rule
Real values live only in Vercel environment variables (or the
provider dashboard). `.env.example` lists names with empty values.
Anything pasted in chat is treated as exposed and must be rotated.

## OpenCode
`opencode.json` points the OpenCode dev tool at this file so an
agent session starts with the backend rules above. It contains no
keys; provider keys for OpenCode itself stay in the owner's own
OpenCode login/config on their machine, never in this repo.

## GitHub CI
`docs/github-ci.yml` is the ready CI workflow. OWNER TAP (one time): in GitHub, Add file -> `.github/workflows/ci.yml`, paste that file's contents, commit — the push credential here lacks GitHub's `workflow` scope, so it cannot create workflow files. Once added it runs on push/PR: `npm ci` (cached),
lint, tests, and a production build with dummy placeholder env
values only — CI never sees real secrets.

## Database matrix
Supabase primary (auth/RLS/storage) · Neon standby health-only · localStorage for practice progress · no other DB.
