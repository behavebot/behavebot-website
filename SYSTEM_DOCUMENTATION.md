# BehaveBot — Complete System Documentation

**Purpose:** This document describes the current state of the BehaveBot project for handoff to another AI or developer. It covers both the product concept and the contents of this repository.

**Critical note:** This repository contains **only the BehaveBot marketing/landing website** (Next.js). The **Telegram bot application** (Python, aiogram, handlers, database, admin panel, etc.) is **not present in this codebase**. It may exist in a separate repository or be planned for future development. Sections that refer to bot behavior describe the **intended product**; implementation details for the bot must be sought in the bot codebase.

---

## 1. PROJECT OVERVIEW

### What BehaveBot Is

BehaveBot is a **Telegram bot** and future platform designed to track **trader behavior and psychology** rather than executing trades. It does not give trading signals or execute orders; it helps users understand how they trade.

Users manually or automatically record their trading activity and answer behavioral questions. The bot collects data to analyze patterns such as:

- Trading emotions (e.g., FOMO, revenge trading, panic)
- Trading decisions (entry/exit reasoning)
- Holding duration (how long positions are held)
- Token categories (DeFi, Meme, AI, etc.)
- Trading sessions (time of day, session performance)

The stated future goal is **behavioral trading analytics plus AI-driven feedback** (e.g., “You perform best during 14:00–18:00” or “You lose most when entering due to FOMO”).

### What Problem It Solves

Most traders fail because of **behavior**, not strategy. BehaveBot surfaces what actually drives results: emotional exits, poor holding time, lack of self-awareness, FOMO, and revenge trading. It provides visibility into behavioral patterns so users can improve discipline and decisions.

### How It Works Conceptually

1. **Data collection:** Users log trades (and optionally connect a wallet for automatic detection). For each trade or session, the bot can ask behavioral questions (emotion at entry, at exit, etc.).
2. **Storage:** Trade records and answers are stored for analysis.
3. **Analytics:** The system (current or planned) derives insights: emotion vs. PnL, best trading hours, category performance, drawdown behavior.
4. **Future:** AI layer to analyze behavior and give personalized feedback and nudges.

### Philosophy

**“Focus on your behavior, not the market.”**

The product positions the edge in crypto as **better self-awareness**, not better signals. The website tagline reinforces this: *“The market doesn’t make you lose money. Your decisions do.”*

---

## 2. CURRENT SYSTEM ARCHITECTURE

### What This Repository Contains

This repository is a **single-page marketing website** for BehaveBot. It is **not** the Telegram bot.

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Runtime | Node.js (no Python in this repo) |
| Deployment | Static/SSR via Next.js (build + start or similar) |

There is **no** aiogram, FastAPI, or Python in this codebase. There is **no** backend API, database, or bot process here.

### How Components Interact (Website Only)

- **Entry:** Browser requests the site; Next.js serves the root layout and the home page.
- **Routing:** Single route: `/` (home). No API routes.
- **Rendering:** React components render the landing page; client-side interactivity is minimal (e.g., mobile nav toggle, smooth scroll to sections).
- **External links:** All “Try on Telegram” buttons and links point to the Telegram bot: `https://t.me/BehaveAiBot`. The website does not communicate with the bot; it only directs users to it.

### Bot Architecture (Not in This Repo)

The **Telegram bot** (framework, Python version, aiogram usage, FastAPI if any, deployment) is **not** in this repository. For bot architecture, database, and deployment details, the bot codebase must be analyzed separately.

---

## 3. FILE STRUCTURE

Complete folder and file structure of **this repository** (BehaveBot landing website):

```
BehaveBot/
├── .eslintrc.json          # ESLint config for Next.js
├── .gitignore               # Git ignore (node_modules, .next, env, etc.)
├── next-env.d.ts            # Next.js TypeScript env types
├── next.config.js           # Next.js config (empty defaults)
├── package.json             # npm deps: next, react, tailwind, typescript
├── package-lock.json        # Lockfile
├── postcss.config.js       # PostCSS (Tailwind)
├── README.md                # Project readme (stack, run, build)
├── SYSTEM_DOCUMENTATION.md  # This file
├── tailwind.config.ts      # Tailwind theme: colors, fonts, shadows
├── tsconfig.json            # TypeScript: paths @/* -> src/*
├── public/                  # Static assets
│   ├── logo.png             # BehaveBot owl logo (transparent PNG)
│   └── logo.svg             # Optional SVG logo (fallback)
└── src/
    ├── app/
    │   ├── globals.css      # Global styles, Tailwind, button/card classes
    │   ├── layout.tsx       # Root layout, fonts, metadata
    │   └── page.tsx         # Home page: composes all sections
    └── components/
        ├── AnalyticsPreview.tsx  # “Behavioral Analytics Preview” section
        ├── CTA.tsx               # “Start tracking your behavior” + Telegram CTA
        ├── Footer.tsx            # Footer: “Built with discipline”, Telegram, X
        ├── Hero.tsx              # Hero: headline, subheadline, CTAs, watermark
        ├── Nav.tsx               # Navbar: logo, nav links, Telegram button
        ├── Problem.tsx           # “Most traders don’t fail because of strategy”
        ├── Roadmap.tsx           # 4-phase roadmap
        ├── Solution.tsx          # “Track your behavior” + 6 capabilities
        └── StrategicVision.tsx   # “We are predicting the trader”
```

### Role of Each Folder / Key Files

- **`public/`** — Static assets. `logo.png` is the main BehaveBot logo used in the navbar and hero watermark. Served at `/logo.png`, etc.
- **`src/app/`** — Next.js App Router: root layout, global CSS, and the single page route.
- **`src/components/`** — All React components for the landing page. No shared “bot” logic.
- **`tailwind.config.ts`** — Design tokens: colors (e.g. navy-deep, gold-primary), fonts (display, sans, mono), shadows, animations.
- **`src/app/globals.css`** — Tailwind base + utilities (e.g. `.text-gradient-gold`) and components (e.g. `.btn-telegram`, `.btn-secondary`, `.glass-card`, `.section-divider`).
- **`src/app/layout.tsx`** — Root HTML, font loading (Inter, Playfair Display, Space Grotesk), metadata (title, description).
- **`src/app/page.tsx`** — Home page: renders Nav and then main content as a single column of sections (Hero → Problem → Solution → AnalyticsPreview → Roadmap → StrategicVision → CTA → Footer).

There are **no** `bot/`, `handlers/`, `database/`, `middlewares/`, `keyboards/`, or `routers/` in this repo; those would belong to the Telegram bot codebase.

---

## 4. BOT ENTRY POINT

**Not applicable in this repository.**

This codebase has **no** `main.py`, dispatcher, routers, middleware, or database initialization. The only “entry point” is the Next.js app:

- **Development:** `npm run dev` → Next.js dev server (e.g. http://localhost:3000).
- **Production:** `npm run build` then `npm start` (or host the exported output).

Polling, webhooks, and bot startup are properties of the **Telegram bot** application, which is not in this repo.

---

## 5. COMMAND SYSTEM

**Not applicable to this repository.**

This is a **website**, not the Telegram bot. There are no Telegram commands (e.g. `/start`, `/guide`, `/mystats`, `/positions`, `/premium`, `/feedback`, `/command_list`, `/admin_feedback`) implemented here.

All “Try on Telegram” links point to `https://t.me/BehaveAiBot`. Command behavior, handlers, and routers must be documented from the **bot codebase**.

---

## 6. USER FLOW

**Website user flow (this repo):**

1. User opens the landing page.
2. User sees: Hero (headline, subheadline, “Try on Telegram”, “View Roadmap”).
3. User can scroll through: Problem → Solution → Analytics Preview → Roadmap → Strategic Vision → CTA.
4. User can use navbar: Problem, Solution, Analytics, Roadmap (anchor links), and “Try on Telegram” (opens Telegram).
5. User can click “Try on Telegram” in Hero or CTA or Footer → opens Telegram to @BehaveAiBot.
6. “View Roadmap” scrolls to the Roadmap section. Footer “Telegram” and “X” open external links.

**Bot user flow (intended product; not implemented in this repo):**

As described in the project overview: start flow, token/position detection, open position flow, emotion questions, close position flow, statistics, invalid trade handling — these are **bot** behaviors and must be documented from the bot codebase.

---

## 7. BUTTON SYSTEM

**In this repository there are no Telegram reply keyboards or inline keyboards.** The only “buttons” are web UI elements:

- **Navbar:** “Try on Telegram” (primary gold CTA), “Problem”, “Solution”, “Analytics”, “Roadmap” (anchor links). On mobile, a hamburger toggles the same links and CTA.
- **Hero:** “Try on Telegram” (primary), “View Roadmap” (secondary).
- **CTA section:** “Try on Telegram” (primary).
- **Footer:** “Telegram” and “X” (text links).

Styling is defined in `globals.css`: `.btn-telegram` (gold gradient, navy text), `.btn-secondary` (outline, gold border). Navigation is via anchor hashes and external URLs. Telegram keyboard and inline button logic belong to the **bot** codebase.

---

## 8. DATABASE STRUCTURE

**Not applicable to this repository.**

This project has **no** database, no ORM, no trade records, and no feedback storage. It is a static/marketing site. Database type, tables, columns, trade records, and feedback records are part of the **Telegram bot** and must be documented from the bot codebase.

---

## 9. ADMIN SYSTEM

**Not applicable to this repository.**

There is no admin feedback viewer, admin panel, maintenance system, admin restrictions, or admin IDs in this codebase. Admin features and authentication belong to the **Telegram bot** and must be documented from the bot codebase.

---

## 10. ANALYTICS SYSTEM

**In this repository:**

The **AnalyticsPreview** component is a **static mock** of a future analytics dashboard. It is not connected to any backend or real data. It shows:

- A “Live” indicator and 7D / 30D / 90D tabs (30D emphasized).
- “Emotion vs PnL” — a bar chart (placeholder heights).
- “Best trading hour” — 14:00–16:00 UTC, +18% avg return (example).
- “Drawdown behavior” — -12% avg, note on emotional exits (example).
- “Category performance” — DeFi (+12.4%), Meme (-8.2%), AI (+5.1%) (example).

No calculations or user data are performed; this is UI only. Real analytics (user activity, trade stats, emotion analysis) would be implemented in the **bot** or a separate analytics service.

---

## 11. FEEDBACK SYSTEM

**Not applicable to this repository.**

There is no feedback collection, storage, admin viewer, or file export in this codebase. Those features belong to the **Telegram bot** and must be documented from the bot codebase.

---

## 12. DEPLOYMENT ARCHITECTURE

**Website (this repo):**

- **Build:** `npm run build` (Next.js production build).
- **Run:** `npm start` or hosting of the built output (e.g. Node server or static export depending on config).
- **Environment:** No env vars are referenced in the repo; `.env*.local` is gitignored.
- **Git:** Standard Git; no deployment scripts or CI/CD are present in the described structure. Updates are deployed by rebuilding and redeploying the Next.js app (e.g. via GitHub + VPS, or a platform like Vercel).

**Bot deployment (not in this repo):**

GitHub usage, VPS, pm2, `git pull`, and restart workflows for the **Telegram bot** must be documented from the bot repository.

---

## 13. CURRENT LIMITATIONS

**Website (this repo):**

- Single page; no blog, docs, or app.
- No backend; no auth, no API, no database.
- Analytics section is mock data only.
- All bot interaction is via external link to Telegram.

**Product / bot (from stated design):**

Limitations that are commonly implied or stated for the overall BehaveBot product (and would apply to the bot, not this site) include:

- Manual contract address (CA) input for trades, unless wallet integration exists.
- Manual close-position flow unless wallet integration automates it.
- Analytics may be limited until more data and features are built.
- No wallet connection in current or documented state unless implemented in the bot.
- Premium features (AI analysis, reports) are planned, not necessarily implemented.

---

## 14. FUTURE FEATURE ROADMAP (DO NOT MODIFY)

The following roadmap is included exactly as provided for the next AI or team. Do not change, summarize, or remove anything.

---

**FUTURE ROADMAP NOTES**

BehaveBot planned upgrades:

1. **Premium System**

Clear premium tier with features such as:

- AI behavioral analysis
- weekly trading reports
- psychological pattern detection
- advanced analytics

2. **Timezone Adaptation**

Bot should automatically adjust trading session analysis based on the user's geographic location.

3. **Wallet Connection**

Users will connect their wallet.

The bot will detect transactions.

When a buy transaction happens:

- Bot asks: "Do you want to record this trade?"
- If user confirms: Bot asks entry psychology questions.

When sell transaction detected:

- Bot automatically triggers close position flow.
- User no longer needs manual CA entry.

4. **Trade Notification System**

When a wallet transaction is detected:

- Bot sends notification: "New trade detected. Record this trade?"
- This improves engagement.

5. **Behavioral AI Layer**

Future AI module that analyzes user trading behavior and gives feedback.

Example insights:

- "You perform best during 14:00–18:00 trading sessions."
- "You lose most trades when entering due to FOMO."

---

## 15. PRODUCT STRATEGY NOTES (DO NOT MODIFY)

The following notes are included exactly as provided. Do not modify.

---

**PRODUCT STRATEGY**

BehaveBot is intended to evolve into a behavioral trading analytics platform.

Potential monetization models:

1. **Premium subscription**
   - $10–$25 per month
   - Features: AI analysis, advanced stats, behavior insights

2. **Web dashboard**
   - Advanced visualization for trading behavior.

3. **Potential exit**
   - If user base grows (10k+ users), the project could be sold to:
     - crypto analytics companies
     - trading platforms
     - Web3 startups

4. **Data intelligence**
   - Long-term possibility: Behavioral dataset for trading research.

---

**END OF DOCUMENT**
