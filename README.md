# Sabhaa

A council of AI agents that runs social media marketing for small businesses. Each customer company signs up, tells Sabhaa about itself, and gets its own council room.

This is a separate product from AM First Marketing HQ, with its own name, logo, theme, code and (soon) database.

## Status

Built and working in preview mode (no database connected yet):

- Animated landing page with a live example council meeting, pricing and FAQ
- Sign up and log in pages
- Five-step company set-up: details, logo and transparent logo, website and social links, a real website read, then an editable brand kit and industry rules
- The company's council room, showing its brand kit and next steps
- Multi-company database design in `supabase/migrations/` (tested locally, not applied)

Not built yet: saving accounts and companies to a database, the full dashboard (calendar, approvals, studio, analytics) per company, live meetings on the Claude API, subscriptions and payments, publishing.

## Run it

```bash
npm install
npm run dev            # http://localhost:3200
node scripts/walkthrough.mjs   # walks through as a new customer, saves screenshots to docs/screens
npm run brand          # exports the logo as transparent PNGs into public/brand
```

Logo files are in `public/brand/`.
