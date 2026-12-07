# Pratham Verma · Portfolio v2

A warm, playful cybersecurity portfolio built with Next.js (static export) and hosted on GitHub Pages.

## Features
- Terminal-style boot loader (once per session, skippable)
- "Byte", a padlock mascot whose eyes follow your cursor (click it for tips)
- Interactive terminal (`help`, `whoami`, `projects`, `sudo hire`, …) and a tap-to-ping network canvas
- Tour chatbot, light/dark "lights" toggle, live IST clock, smooth scrolling, scroll reveals
- Respects `prefers-reduced-motion`; smooth scroll and cursor effects are off on touch devices

## Edit content
All text, links, projects, certifications, blogs and the journey timeline live in [`lib/data.ts`](lib/data.ts).
Images and the CV live in [`public/assets/`](public/assets/). Styles are in [`app/globals.css`](app/globals.css).

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy
Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds and publishes to GitHub Pages.
One-time setup: **GitHub repo → Settings → Pages → Source: GitHub Actions**.

