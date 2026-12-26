# Awadh Enclave — Residential Plots in Aliganj, Lucknow

A one-page, mobile-first residential plot landing page built with React and Vite, featuring:

- **Hero Section**: Project headline, price-from line (`₹36.5 Lakhs*`), Enquire Now CTA, and key project stats bar.
- **Project Highlights & Plot Matrix**: Infrastructure highlights and interactive plot configurations (`1,000`–`2,000 sq.ft.`) with budget pre-fill.
- **Location & Connectivity**: Aliganj, Lucknow map embed and drive-time landmarks.
- **Site Gallery & Lightbox**: Responsive photo gallery with keyboard-accessible lightbox (`Esc`, `Prev`, `Next`).
- **FAQ Accordion**: Common buyer and investor questions.
- **Enquiry Form & Attribution Tracking**:
  - Validates required fields (`name`, `phone`, `budget`) and 10-digit Indian mobile numbers (`/^[6-9]\d{9}$/`).
  - Captures `utm_source`, `utm_campaign`, `utm_content`, and `fbclid` from the URL, persists them across the session, and sends them with `POST /api/enquiry`.
- **Deployment Ready**: Configured for both Vercel (`vercel.json`, `api/enquiry.js`) and Netlify (`netlify.toml`, `netlify/functions/enquiry.js`).

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```
