# Syed Atiq — Portfolio 2.0

A responsive Next.js portfolio focused on software engineering, selected projects, skills and six certificate links supplied by the owner. The legacy root `index.html` now redirects GitHub Pages visitors to the canonical Vercel site.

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

## Live site
[https://atiq-portfolio-tau.vercel.app](https://atiq-portfolio-tau.vercel.app)

## Deployment
Hosted on Vercel using the Next.js framework. Build command: `npm run build`. The `main` branch is the production source.

## Notes
- The hero profile visual uses the owner-provided portrait at `public/images/atiq-portrait.webp`, optimized as WebP for faster loading.
- Certificate URLs are the exact URLs supplied by the portfolio owner. SoloLearn URLs are used for image previews and direct links; the Forage PDF opens in a new tab.
- The GitHub repository banner in `docs/portfolio-banner.svg` uses the current portfolio visual identity.
- No database, login or user-data collection is used.
