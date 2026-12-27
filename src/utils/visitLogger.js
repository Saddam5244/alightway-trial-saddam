import { getAttributionParams } from './attribution.js';

const GOOGLE_SCRIPT_URL = (import.meta.env?.VITE_GOOGLE_SCRIPT_URL || '').trim();
const LOCAL_LOG_KEY = 'awadh_visit_logger_events';

let currentVisitId = null;
let visitLogged = false;

/**
 * Tags a User-Agent string as Googlebot, Meta crawler, Other bot, or Human.
 */
export function classifyVisitor(userAgent = '') {
  const ua = String(userAgent || '');

  if (
    /googlebot|adsbot-google|mediapartners-google|google-inspectiontool|storebot-google|apis-google|googleother/i.test(
      ua,
    )
  ) {
    return 'Googlebot';
  }

  if (/facebookexternalhit|meta-externalagent|meta-externalfetcher|facebot/i.test(ua)) {
    return 'Meta crawler';
  }

  if (
    /bot|crawl|spider|slurp|bingpreview|yandex|baiduspider|duckduckbot|bytespider|gptbot|claudebot|applebot|semrush|ahrefs|mj12bot|whatsapp|telegrambot|linkedinbot|twitterbot|slackbot|discordbot|headlesschrome|puppeteer|playwright|phantomjs|lighthouse|curl|wget|python-requests/i.test(
      ua,
    )
  ) {
    return 'Other bot';
  }

  return 'Human';
}

function createVisitId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `vis_${crypto.randomUUID()}`;
  }
  return `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function getVisitId() {
  if (!currentVisitId) {
    currentVisitId = createVisitId();
  }
  return currentVisitId;
}

function getScreenSize() {
  if (typeof window === 'undefined' || !window.screen) return '';
  return `${window.screen.width}x${window.screen.height}`;
}

function buildBaseEvent(eventType, extra = {}) {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const attribution = getAttributionParams();

  return {
    event_type: eventType,
    visit_id: getVisitId(),
    time: new Date().toISOString(),
    page: typeof window !== 'undefined' ? window.location.href : '',
    referrer: typeof document !== 'undefined' ? document.referrer || '' : '',
    user_agent: ua,
    visitor_tag: classifyVisitor(ua),
    screen_size: getScreenSize(),
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
    utm_content: attribution.utm_content,
    utm_term: attribution.utm_term,
    fbclid: attribution.fbclid,
    ...extra,
  };
}

function saveLocalAuditTrail(payload) {
  if (typeof window === 'undefined') return;
  try {
    const existing = JSON.parse(window.sessionStorage.getItem(LOCAL_LOG_KEY) || '[]');
    const updated = [...existing.slice(-19), payload];
    window.sessionStorage.setItem(LOCAL_LOG_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
}

function dispatchToAppsScript(payload) {
  saveLocalAuditTrail(payload);

  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes('YOUR_SCRIPT_ID')) {
    return;
  }

  // Send as text/plain with no-cors so Google Apps Script accepts POST without CORS preflight failure
  try {
    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Never block user experience if logger fails
  }
}

/**
 * Logs a single page visit per page load (safe under React StrictMode).
 */
export function logPageVisit() {
  if (visitLogged) return getVisitId();
  visitLogged = true;

  const payload = buildBaseEvent('visit');
  dispatchToAppsScript(payload);
  return payload.visit_id;
}

/**
 * Logs a form submission as a separate event linked via the same visit_id.
 */
export function logFormSubmission({ referenceId, name, phone, budget }) {
  const payload = buildBaseEvent('form_submit', {
    reference_id: referenceId || '',
    lead_name: name || '',
    lead_phone: phone || '',
    lead_budget: budget || '',
  });
  dispatchToAppsScript(payload);
  return payload;
}
