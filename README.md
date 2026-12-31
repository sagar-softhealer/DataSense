# Data Sense Website

An Astro multi-page marketing and product overview website for **Data Sense** — a unified email and WhatsApp contact-verification workflow.

## Pages

- `/` — Home (hero verification pipeline, workflow pillars, interactive token estimator, plans preview, 7-day trial)
- `/how-it-works` — Five-step verification workflow, token consumption rules, interactive estimator, and result clarification
- `/pricing` — Monthly/Yearly (Save 20%) and USD/INR pricing controls, feature matrix, token coverage, 7-day trial, top-ups, and 10 billing rules
- `/about` — Product purpose, audience, and core principles
- `/contact` — General enquiry and Custom Organization request form
- `/support` — Technical/billing support request form with validation, guidance, and availability tiers
- `/privacy` — Privacy Policy overview and pre-publication structure
- `/terms` — Terms of Service commercial terms, verification limitations, and legal outline
- `/testing` — Internal staging/playground (`noindex`) for testing new design and GSAP animation sections before moving them to production pages

## Color System

- **Cyprus, Sand Dune & Gold** — Deep Cyprus teal-green (`#004643`) primary, Sand Dune (`#F0EDE5`) canvas, and classic Gold (`#D4AF37`) secondary accent.

## Motion & Accessibility

- GSAP and ScrollTrigger drive the hero verification pipeline, SVG signal packets, channel check demos, staggered reveals, and scroll-linked workflow rail.
- View Transitions (`ClientRouter`) manage navigation across all eight pages with lifecycle cleanup on `astro:page-load`.
- `prefers-reduced-motion` is respected across CSS transitions and GSAP timelines.
- Contact and Support forms validate required fields and email formatting client-side; no network submission backend is wired in this static site.

## Run locally

```sh
npm install
npm run dev
npm run build
```

Homepage hero uses a centered vertical composition: headline, actions, trial note, then the responsive connected verification demo. Existing sequential results and filters are preserved. Pillar badges, pricing inclusions, and trial allowances use reduced-motion-aware GSAP entrances.
