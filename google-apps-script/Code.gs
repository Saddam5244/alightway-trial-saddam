const SHEET_NAME = 'VisitLogs';

const HEADERS = [
  'Server Timestamp',
  'Client Time',
  'Event Type',
  'Visit ID',
  'Visitor Tag',
  'Page URL',
  'Referrer',
  'Screen Size',
  'UTM Source',
  'UTM Medium',
  'UTM Campaign',
  'UTM Content',
  'UTM Term',
  'FBCLID',
  'Reference ID',
  'Lead Name',
  'Lead Phone',
  'Lead Budget',
  'User Agent',
];

function classifyUserAgent(ua) {
  const s = String(ua || '');
  if (
    /googlebot|adsbot-google|mediapartners-google|google-inspectiontool|storebot-google|apis-google|googleother/i.test(
      s,
    )
  ) {
    return 'Googlebot';
  }
  if (/facebookexternalhit|meta-externalagent|meta-externalfetcher|facebot/i.test(s)) {
    return 'Meta crawler';
  }
  if (
    /bot|crawl|spider|slurp|bingpreview|yandex|baiduspider|duckduckbot|bytespider|gptbot|claudebot|applebot|semrush|ahrefs|mj12bot|whatsapp|telegrambot|linkedinbot|twitterbot|slackbot|discordbot|headlesschrome|puppeteer|playwright|phantomjs|lighthouse|curl|wget|python-requests/i.test(
      s,
    )
  ) {
    return 'Other bot';
  }
  return 'Human';
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: 'Awadh Enclave Visit Logger' }),
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const userAgent = String(data.user_agent || '');
    const visitorTag = String(data.visitor_tag || classifyUserAgent(userAgent));

    const row = [
      new Date().toISOString(),
      String(data.time || ''),
      String(data.event_type || 'visit'),
      String(data.visit_id || ''),
      visitorTag,
      String(data.page || ''),
      String(data.referrer || ''),
      String(data.screen_size || ''),
      String(data.utm_source || ''),
      String(data.utm_medium || ''),
      String(data.utm_campaign || ''),
      String(data.utm_content || ''),
      String(data.utm_term || ''),
      String(data.fbclid || ''),
      String(data.reference_id || ''),
      String(data.lead_name || ''),
      String(data.lead_phone || ''),
      String(data.lead_budget || ''),
      userAgent,
    ];

    const sheet = getOrCreateSheet();
    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, visit_id: data.visit_id || '' }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message }),
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
