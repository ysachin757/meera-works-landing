# Meera Works — Marketing Landing Page

A high-fidelity, mobile-first single-page marketing website for Meera Works, a workspace SaaS product for small teams.

## Tech Stack

| Tool | Version |
|---|---|
| React | 18.3.1 |
| Vite | 5.4.21 |
| Tailwind CSS | 3.4.17 |
| PostCSS | 8.4.49 |
| Autoprefixer | 10.4.20 |

## Prerequisites

- Node.js 22 LTS
- npm

## Setup

```bash
git clone <repo-url>
cd meera-works-landing
npm install
npm run dev
```

Opens at http://localhost:5173

## Build for Production

```bash
npm run build      # outputs to dist/
npm run preview    # preview production build at http://localhost:4173
```

## Project Structure

```
meera-works-landing/
├── public/
│   ├── logo.svg          # Brand logo (SVG)
│   └── workspace.svg     # Dashboard illustration (SVG)
├── src/
│   ├── components/
│   │   ├── Header.jsx    # Sticky nav, hamburger, Escape key handler
│   │   ├── Hero.jsx      # Two-column hero, CTAs, workspace image
│   │   ├── Features.jsx  # Responsive 3-column feature cards
│   │   └── Footer.jsx    # Dark footer, About anchor section
│   ├── App.jsx           # Root component, assembles all sections
│   ├── content.json      # Single source of truth for all page copy
│   ├── index.css         # Tailwind directives, global styles
│   └── main.jsx          # React entry point
├── index.html
├── tailwind.config.js    # Brand tokens (colors, typography, radius)
├── postcss.config.js
└── vite.config.js
```

## Features

- **Header** — Sticky, white background, responsive hamburger menu on mobile, Escape key closes drawer
- **Hero** — Two-column layout on desktop, stacked on mobile, dashboard illustration always visible
- **Features** — 3-column grid on desktop, 2-column on tablet, 1-column on mobile, DRY rendering via Array.map()
- **Footer** — Dark background, left-aligned brand tagline, `section#about` anchor for navigation

## Responsive Breakpoints

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile | 390px | Stacked, hamburger nav, 1-col cards |
| Tablet | 768px | 2-col feature cards |
| Desktop | 1024px+ | Desktop nav, 2-col hero, 3-col cards |
| Max content | 1200px | Centered with mx-auto |

## Accessibility

- WCAG 2.1 compliant
- Single `<h1>` on page
- Semantic HTML landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- `aria-label`, `aria-expanded`, `aria-controls` on navigation
- Visible focus rings on all interactive elements (`focus-visible:outline-brand-green`)
- Escape key returns focus to hamburger button
- Meaningful alt text on all images
- `scroll-behavior: smooth` for anchor navigation

## Deployment

Deployed via Vercel:
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22
