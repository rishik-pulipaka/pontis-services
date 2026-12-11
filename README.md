# Pontis Services

Agency site for Pontis Services, a web design studio for independent local
businesses with no website or a clearly weak one. Instead of pitching with
slides, Pontis builds each qualified prospect a personalized concept website,
deploys it live, and reaches out with the link. A signed client gets a full,
bespoke multi-page build; the free concept demo is the teaser.

Live at https://pontis-services.com

Early-stage and pre-revenue; first paying client not yet closed — as of
Dec 11, 2026.

## Where things stand (dated numbers)

- Prospect bank: 1,051 researched entries (1,015 unique emails), as of
  Dec 8–9, 2026.
- Concept demo sites deployed: ~805, as of Dec 11, 2026.
- Outreach emails sent: 224, as of Nov 26, 2026.

These are point-in-time counts, not live totals.

## How the system works

The pipeline behind the studio, at a high level:

1. **Qualification** — independent local businesses are researched and only
   enter the pipeline with a publicly listed email and a missing or weak web
   presence.
2. **Demo generation** — each qualified prospect gets a one-page concept site
   by token-filling a niche template with their real services, reviews, and
   branding. The template CSS is locked, so per-prospect fills cannot break
   the design system.
3. **Deployment** — demos deploy as subpaths of a single Cloudflare Pages
   project and are verified live (HTTP 200, byte-matched against the local
   file) before anything is sent.
4. **QA gates** — two independent gates: a mechanical checker (unreplaced
   tokens, locked CSS intact, mobile rules, links, consent elements) and a
   fresh-eyes review. The builder never grades its own work.
5. **Outreach** — governed, deduplicated outreach: a governor acts as a
   rate limiter with a kill switch, and no prospect is ever contacted twice.

Execution is by eight agent teams (not employees) with separation of duties,
running under written specs and QA gates. State lives in JSON files. The
stack is Python automation plus static HTML/CSS/vanilla JS, integrating the
Gmail and Cloudflare REST APIs. There is explicitly no Node backend: the
sites are static, and the automation is Python.

The internal pipeline code is private by design. This repo contains only the
public agency site.

## This repo

A static site: plain HTML, CSS, and vanilla JavaScript, no build step, no
framework.

- `index.html` — homepage: positioning, services, process, concept work, contact
- `privacy.html`, `terms.html` — policy pages
- `styles.css`, `main.js` — styling and interactivity
- `assets/` — logo mark, favicon, and concept mockup imagery

The portfolio pieces on the site are concept mockups, labeled as such. No
invented clients, testimonials, or results.

## Run locally

```sh
python3 -m http.server
```

Then open http://localhost:8000.

## Deployment

The site is hosted on Cloudflare Pages (custom domain pontis-services.com).
Deploys are direct uploads of this repo's static files; merging to `main`
does not by itself update the live site.
