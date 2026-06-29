<div align="center">

# Prohori

**প্রহরী — the sentinel.**

A tamper-evident audit ledger for compliance and security teams.
This repository holds the marketing and product site.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

</div>

---

## Overview

Prohori records who did what, when, and to which resource, then cryptographically
chains every event so the history can be proven untouched. Once an event is
written it is never updated or deleted — records are appended to a per-tenant
hash chain, so any attempt to rewrite history breaks the chain and is immediately
detectable.

This is the front of house: a single-page site that explains the product, walks
through the integrity model, and previews the audit console. It is intentionally
backend-free — the focus is the experience and the story, not live data.

## Highlights

- **Hash-chain explainer** — a visual walk through emit → chain → seal → verify.
- **Audit console preview** — a realistic, filterable event table with live
  verification status.
- **Compliance framework marquee** — SOC 2, ISO 27001, HIPAA, PCI-DSS, and more.
- **Bilingual accents** — Bengali typography woven through an English layout.
- **Motion with manners** — marquees pause on hover and respect
  `prefers-reduced-motion`.
- **Static and fast** — the whole page prerenders to static HTML.

## Tech Stack

| Concern        | Choice                                  |
| -------------- | --------------------------------------- |
| Framework      | Next.js 16 (App Router)                 |
| UI library     | React 19                                |
| Styling        | Tailwind CSS v4 (CSS-first theme)       |
| Language       | TypeScript 5                            |
| Typography     | Sora, Plus Jakarta Sans, Hind Siliguri  |
| Hosting        | Vercel                                  |

## Getting Started

**Prerequisites:** Node.js 20 or newer and npm.

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the local development server       |
| `npm run build` | Create an optimized production build     |
| `npm run start` | Serve the production build locally       |
| `npm run lint`  | Run ESLint across the project            |

## Project Structure

```
.
├── public/                 static assets
└── src/
    ├── app/
    │   ├── layout.tsx      fonts, metadata, root shell
    │   ├── page.tsx        section composition
    │   └── globals.css     theme tokens + marquee animation
    └── components/
        ├── Navbar.tsx      sticky navigation
        ├── Hero.tsx        headline + ledger mockup
        ├── TrustBar.tsx    compliance framework marquee
        ├── Features.tsx    platform capabilities grid
        ├── HowItWorks.tsx  hash-chain explainer
        ├── Console.tsx     audit console preview
        ├── Testimonials.tsx client marquee + quotes
        ├── Pricing.tsx     plans
        ├── CTA.tsx         demo call to action
        ├── Footer.tsx      site footer
        ├── Marquee.tsx     reusable scrolling primitive
        └── Logo.tsx        wordmark + mark
```

## Design Notes

The palette leans on a heritage deep green with a gold accent, drawing on the
visual language of Bangladeshi enterprise brands. Type pairs a geometric display
face (Sora) with a humanist body (Plus Jakarta Sans), and Hind Siliguri carries
the Bengali text. Theme values live as tokens in `globals.css` and are consumed
through Tailwind v4's `@theme`, so colors, fonts, and shadows stay in one place.

## Deployment

The site deploys to Vercel with zero configuration. Connect the repository in the
Vercel dashboard, or from the project root:

```bash
npx vercel        # preview deployment
npx vercel --prod # production deployment
```

## License

Released under the [MIT License](LICENSE).
