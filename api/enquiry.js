export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const budget = String(body.budget || '').trim();

  if (name.length < 2) {
    return res.status(400).json({ ok: false, error: 'Valid full name is required.' });
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return res.status(400).json({ ok: false, error: 'Valid 10-digit Indian mobile number is required.' });
  }
  if (!budget) {
    return res.status(400).json({ ok: false, error: 'Budget selection is required.' });
  }

  const attribution = {
    visit_id: String(body.visit_id || ''),
    utm_source: String(body.utm_source || ''),
    utm_campaign: String(body.utm_campaign || ''),
    utm_content: String(body.utm_content || ''),
    fbclid: String(body.fbclid || ''),
  };

  const referenceId = `AE-LKO-${Math.floor(100000 + Math.random() * 900000)}`;

  return res.status(200).json({
    ok: true,
    referenceId,
    enquiry: {
      name,
      phone,
      budget,
      ...attribution,
      receivedAt: new Date().toISOString(),
    },
  });
}
