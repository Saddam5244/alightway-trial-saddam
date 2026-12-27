# Awadh Enclave — Aliganj, Lucknow (Property Landing Page & Visit Logger)

**Live Demo:** https://alightway-trial-saddam.netlify.app/

**Test Link (with UTM & `fbclid`):** https://alightway-trial-saddam.netlify.app/?utm_source=meta&utm_campaign=aliganj_launch&utm_content=reel_1&fbclid=IwAR123456789

---

## Task 1: Property Landing Page

A one-page, mobile-first residential plot landing page built with React and Vite:

- **Hero Section:** Project headline, price-from line (`₹36.5 Lakhs*`), **Enquire Now** CTA button, and 4-column summary stats bar.
- **Sections:** Highlights & Plot Size Matrix (`1,000`–`2,000 sq.ft.`), Aliganj Location & Connectivity map, Site Gallery with Lightbox, and FAQ Accordion.
- **Enquiry Form & Validation:** Validates required fields (`name`, `phone`, `budget`) and enforces 10-digit Indian mobile numbers (`/^[6-9]\d{9}$/`).
- **Attribution Tracking:** Captures `utm_source`, `utm_campaign`, `utm_content`, and `fbclid` from the URL, persists them across the session, and sends them with `POST /api/enquiry`.

---

## Task 2: Visit Logger (Google Sheets via Google Apps Script)

A lightweight client-side visit and lead logger (`src/utils/visitLogger.js`) paired with a Google Apps Script webhook (`google-apps-script/Code.gs`).

### How It Works

1. **Page Visit Logging (`visit` event):**
   - When the landing page loads, `logPageVisit()` runs once per page load and generates a unique `visit_id` (for example, `vis_...`).
   - It collects the timestamp (`time`), full page URL (`page`), `referrer`, `user_agent`, `screen_size` (`width x height`), and any UTM/`fbclid` values from the URL or `sessionStorage`.
   - It classifies the visitor based on the `user-agent` string into one of four tags:
     - **Googlebot** (matches `Googlebot`, `AdsBot-Google`, `Google-InspectionTool`, etc.)
     - **Meta crawler** (matches `facebookexternalhit`, `meta-externalagent`, `Facebot`, etc.)
     - **Other bot** (matches other crawlers/tools such as `bingpreview`, `yandex`, `gptbot`, `puppeteer`, `curl`, etc.)
     - **Human** (all regular browser visits)
2. **Form Submission Logging (`form_submit` event):**
   - When a visitor submits a valid enquiry form, `logFormSubmission()` sends a second row with `event_type = "form_submit"` and the **exact same `visit_id`**, along with the lead's `reference_id`, `name`, `phone`, and `budget`.
   - Because both rows share the same `visit_id`, you can easily match every form lead back to its original page visit, referrer, device screen size, and UTM parameters in Google Sheets.
3. **Sending Data to Google Sheets:**
   - Events are sent using `fetch(..., { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=UTF-8' } })` to your deployed Google Apps Script Web App URL (`VITE_GOOGLE_SCRIPT_URL`).
   - Using `text/plain` avoids browser CORS preflight errors with Google Apps Script.
   - Inside Google Sheets, `Code.gs` uses `LockService` to safely append rows without overwriting concurrent visits and automatically creates the `VisitLogs` header row on the first event.

### How to Connect Your Google Sheet (3 Steps)

1. Create a new Google Sheet and open **Extensions → Apps Script**.
2. Paste the code from `google-apps-script/Code.gs` and save.
3. Click **Deploy → New deployment → Web app**, set **Execute as: Me** and **Who has access: Anyone**, then copy the Web App URL.
4. Add `VITE_GOOGLE_SCRIPT_URL=<your-web-app-url>` to `.env` locally (see `.env.example`) or in **Netlify → Site configuration → Environment variables**, then redeploy.

### Limits of This Approach

- **JavaScript-only crawlers are missed:** Because the logger runs in client-side JavaScript, simple bots or scrapers that fetch raw HTML without executing JavaScript (like basic `curl` scripts or non-JS link previewers) will not trigger `logPageVisit()`. Server-side edge/CDN logs are needed to catch 100% of non-JS bots.
- **User-Agent spoofing:** Bot tagging relies on the `navigator.userAgent` string. Any bot or script can fake a normal browser User-Agent and appear as `Human`.
- **Ad blockers & privacy browsers:** Extensions like uBlock Origin or Brave Shields may block third-party POST requests or strip `referrer` and `fbclid`/UTM query parameters.
- **No delivery confirmation in browser (`no-cors`):** Google Apps Script Web Apps do not support custom CORS preflight headers cleanly, so `fetch` uses `mode: 'no-cors'`. The browser sends the data, but client-side JavaScript cannot read the server's HTTP response status to retry failed writes.
- **Google Apps Script quotas & speed:** Apps Script has Google account daily execution quotas (for example, around 20,000 URL/trigger operations/day on free Gmail accounts and concurrent execution limits). Under heavy ad traffic spikes, `LockService` queues writes and very high traffic should use a real backend database or GA4/server-side endpoint instead.
- **PII in Google Sheets:** Logging lead names and phone numbers in a spreadsheet means access to the Google Sheet must be restricted carefully.

---

## Local Development

```bash
npm install
npm run dev
```

## Lint & Build

```bash
npm run lint
npm run build
```
