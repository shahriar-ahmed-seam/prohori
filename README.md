# Prohori

প্রহরী — "the sentinel." A marketing and product site for a tamper-evident audit
ledger built for compliance and security teams.

Prohori records who did what, when, and to which resource, then cryptographically
chains every event so the history can be proven untouched. This repository is the
front-end: a single-page Next.js site that presents the product, the console, and
the integrity model.

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Deploy

The site deploys to Vercel with zero configuration — push to the connected
repository or run `vercel`.

## Structure

```
src/
  app/
    layout.tsx      fonts, metadata, global shell
    page.tsx        section composition
    globals.css     theme tokens and marquee animation
  components/        navbar, hero, features, console, pricing, footer, ...
```
