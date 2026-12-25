# Syed Atiq — Portfolio 2.0

A responsive Next.js portfolio focused on software engineering, selected projects, skills and six certificate links supplied by the owner.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide icons

## Run locally
```bash
npm install
npm run dev
```

## Content
Edit `src/data/portfolio.ts` to update profile details, project descriptions and credential URLs.

## Deployment
Connect this repository to Vercel. Framework preset: Next.js. Build command: `npm run build`.

## Notes
- The profile visual currently uses the public GitHub avatar. Add the owner portrait as `public/images/atiq-portrait.webp` and update `profile.avatar` in `src/data/portfolio.ts` to switch to it.
- Certificate URLs are the exact URLs supplied by the portfolio owner. SoloLearn URLs are used for image previews and direct links; the Forage PDF opens in a new tab.
- No database, login or user-data collection is used.
