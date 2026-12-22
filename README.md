# MB Aesthetics House

Website for MB Aesthetics House (MB ესთეტიკის სახლი), a beauty salon by Didube metro in Tbilisi. Georgian and English.

**Live:** https://airshock72.github.io/mb-georgia/

> **Demo.** This is not the salon's official website. The prices are samples, the booking form does not send anything, and search engines are asked not to index the site.

Developed by **Gela Lomidze**.

![Home page](docs/screenshot.webp)

## Features

- Services with prices, gallery, reviews, booking form, opening hours and map
- Booking request that becomes a ready WhatsApp message
- One gold line, taken from the salon's emblem, that draws itself down the page as you scroll
- Light and dark themes
- Georgian at `/`, English at `/en/`, each pre-rendered to static HTML with its own meta tags
- Works with a keyboard, with reduced motion and, for reading, without JavaScript

## Tech stack

React, TypeScript, Vite, Tailwind CSS, GSAP with ScrollTrigger, i18next, React Router.

## Setup

Needs Node.js 24 or newer.

```bash
npm install
npm run dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run build` | Production build in `dist/`, with every page pre-rendered |
| `npm run preview` | Serves the production build |
| `npm run deploy` | Checks, builds and publishes to GitHub Pages |

## Folders

```text
build/prerender.ts     writes the static HTML, sitemap.xml and robots.txt
build/deploy.ts        publishes dist/ to the gh-pages branch
public/                photos, icons, social image
src/
├── assets/            fonts and styles (theme.css holds the design tokens)
├── core/              shared components, i18n, motion, SEO, theme, helpers
├── data/              business facts, services, reviews, images
├── hooks/
├── layouts/
├── modules/           header, footer, home, services, notFound
├── entry-server.tsx   renders the pages for build/prerender.ts
└── main.tsx           starts the site in the browser
```

## Editing content

- **Phone, address, hours, links:** `src/data/business.ts`
- **Services and prices:** `src/data/services.ts`
- **Reviews:** `src/data/reviews.ts`
- **Text and translations:** `src/core/i18n/ka.ts` and `en.ts`. The type check fails if a key is missing in either.
- **Photos:** add `<name>-400` and `<name>-<width>` in AVIF and WebP to `public/images`, then list the photo in `src/data/images.ts`

### Going live

Replace the sample prices, then set `SITE_STATUS` to `'live'` in `src/data/business.ts`. This removes the demo notices and `noindex`, and makes the form open WhatsApp.

## Deployment

`npm run deploy` checks and builds the site, then commits `dist/` to the `gh-pages` branch, which GitHub Pages serves. Commit and push `main` separately.

In the repository settings, **Pages → Source** must be **Deploy from a branch**, with `gh-pages` and `/ (root)`.

For a custom domain, change `base` in `vite.config.ts` to `/` and `SITE_ORIGIN` in `src/data/business.ts`.
