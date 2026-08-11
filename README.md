# Arrival BD — Bangladesh Arrival Assistant

A focused MVP that helps first-time foreign visitors confidently navigate their first
few hours in Bangladesh: getting connected, getting cash, choosing transport, and
knowing where to get help.

This is **not** a general tourism guide — it deliberately does one job well.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build to /dist
npm run preview    # preview the production build
```

Requires Node 18+.

## Architecture

```
src/
  components/   Reusable UI: Header, Footer, Button, TrustTag, StepTimeline,
                TransportCard, EmergencyCard, EmptyState, Disclaimer, HelpFAB...
  pages/        LandingPage, PlanArrival, ArrivalPlanResult, TransportGuide,
                EmergencyHelp, About, NotFound
  data/         Mock/static data for airports, transport options, emergency
                contacts, and arrival-step templates — each factual value is
                labeled with a trust level (general / approximate / unavailable)
  utils/        generatePlan.js (builds a plan from form input), formatters.js
  constants/    nav.js (site nav + name)
```

### Data model

Every piece of factual guidance (cost, timing, contact info) carries a `trust`
level:

- `general` — widely applicable practice, not tied to a specific live source
- `approximate` — a commonly reported figure; verify before relying on it
- `unavailable` — no reliable data available; said plainly instead of guessed

This is surfaced everywhere via the `TrustTag` component so nothing reads as a
guaranteed fact.

### Routing

React Router with 7 routes: `/`, `/plan`, `/plan/result`, `/transport`, `/help`,
`/about`, and a catch-all 404. The arrival plan is generated client-side and
passed to `/plan/result` via router state — if that state is missing (e.g. a
hard refresh), the result page shows an empty state pointing back to the
planner rather than erroring.

### Design system

Tokens live in `tailwind.config.js`: a warm paper background, deep pine-teal
ink, and a signal-amber accent (inspired by airport signage), with Fraunces
for display type, Inter for body copy, and IBM Plex Mono for data/labels
(times, trust tags, step numbers) — echoing a departure-board aesthetic
without leaning on flags or tourist clichés.

## Notes

- No backend, no auth, no payments — this is a static client-side MVP by design.
- No real-time prices, phone numbers, or safety guarantees are fabricated;
  anything not confidently known is labeled "Information unavailable."
