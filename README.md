# BehaveBot — Marketing Website

Premium dark marketing site for **BehaveBot**, a behavioral intelligence product for crypto traders.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Lucide React** (icons)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Structure

- `src/app/` — `layout.tsx`, `page.tsx`, `globals.css`
- `src/components/` — `Navbar`, `Hero`, `Problem`, `Solution`, `Features`, `AIInsight`, `Premium`, `Investor`, `CTA`, `Footer`
- `src/lib/links.ts` — outbound links (e.g. Telegram)

Primary CTA points to the BehaveBot Telegram bot (`START_TRACKING_URL`).
