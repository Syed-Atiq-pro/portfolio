# Syed Atiq — Software Engineering Portfolio

![Portfolio banner](docs/portfolio-banner.svg)

**A responsive portfolio for software, mobile and connected-system projects.** Built with Next.js, TypeScript and Tailwind CSS.

[Visit the live portfolio](https://atiq-portfolio-tau.vercel.app/) · [GitHub profile](https://github.com/Syed-Atiq-pro) · [LinkedIn](https://www.linkedin.com/in/atiq-syed-159b6b372/)

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

## Overview

The site presents selected projects, technical skills, credentials and contact links. Project cards link to source code and available demos, and expand to show features and limitations. The credentials gallery supports category filtering.

## Selected projects

| Project | Focus | Preview |
| --- | --- | --- |
| [AgriSense](https://github.com/Syed-Atiq-pro/AgriSense) | Flutter crop and expense prototype | [Android preview](https://github.com/Syed-Atiq-pro/AgriSense/releases/tag/v1.0.0) |
| [EduSave-IoT](https://github.com/Syed-Atiq-pro/EduSave-IoT) | ESP32-S3 edge inference and classroom energy reporting | [Sample dashboard](https://syed-atiq-pro.github.io/EduSave-IoT/) |
| [PSCMR-FPAM](https://github.com/Syed-Atiq-pro/PSCMR-FPAM) | Faculty management and CSV reporting | [Portal demo](https://syed-atiq-pro.github.io/PSCMR-FPAM/) |
| [Whub](https://github.com/Syed-Atiq-pro/Whub) | Student risk-monitoring prototype | [Live demo](https://syed-atiq-pro.github.io/Whub/) |
| [Habit Flow](https://github.com/Syed-Atiq-pro/Habit-Flow-Ultimate-v2.0) | Local habit tracking | [Live demo](https://syed-atiq-pro.github.io/Habit-Flow-Ultimate-v2.0/) |
| [WalletX](https://github.com/Syed-Atiq-pro/Wallet-v2.0) | Personal finance dashboard | [Live demo](https://syed-atiq-pro.github.io/Wallet-v2.0/) |

The demos have different capabilities and may use sample data. See each project repository for setup and security limitations.

## Local development

Use Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/Syed-Atiq-pro/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For a production build and local preview, run `npm run build` followed by `npm run start`.

## Structure

```text
src/app/                 Next.js page, layout and styles
src/data/portfolio.ts    Profile, projects, skills and credentials
public/images/           Portrait and project artwork
docs/portfolio-banner.svg Repository banner
index.html               Legacy GitHub Pages redirect
```

## Update content

Edit `src/data/portfolio.ts` to change profile details, project links, features, limitations, skills and credentials. Project artwork lives in `public/images/projects/`. Keep demo labels accurate and use only credentials and links you are authorized to share.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Deployment

The Next.js application is hosted on Vercel. The production source is the `main` branch and the build command is `npm run build`. The root `index.html` redirects legacy GitHub Pages visitors to the canonical site.

The portfolio requires no database, authentication or environment variables. External certificate images and links depend on their providers.

## Author

[Syed Atiq](https://github.com/Syed-Atiq-pro) · [LinkedIn](https://www.linkedin.com/in/atiq-syed-159b6b372/)
