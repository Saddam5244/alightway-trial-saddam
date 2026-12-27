export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { Allow: 'POST', 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Method not allowed' }),
    };
  }

  let body = {};
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Invalid JSON body' }),
    };
  }

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const budget = String(body.budget || '').trim();

  if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone) || !budget) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: false,
        error: 'Please provide valid name, 10-digit Indian mobile, and budget.',
      }),
    };
  }

  const referenceId = `AE-LKO-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ok: true,
      referenceId,
      enquiry: {
        name,
        phone,
        budget,
        visit_id: String(body.visit_id || ''),
        utm_source: String(body.utm_source || ''),
        utm_campaign: String(body.utm_campaign || ''),
        utm_content: String(body.utm_content || ''),
        fbclid: String(body.fbclid || ''),
        receivedAt: new Date().toISOString(),
      },
    }),
  };
}
