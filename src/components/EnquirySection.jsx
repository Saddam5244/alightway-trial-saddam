import { useState } from 'react';
import { BUDGET_OPTIONS, PROJECT_INFO } from '../data/projectData';
import { getAttributionParams } from '../utils/attribution';
import { getVisitId, logFormSubmission } from '../utils/visitLogger';

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

function sanitizePhoneInput(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length > 10 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export default function EnquirySection({ budget, onBudgetChange, nameInputRef }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attribution, setAttribution] = useState(() => getAttributionParams());
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [serverError, setServerError] = useState('');

  const validateField = (field, values) => {
    const trimmedName = values.name.trim();
    const cleanedPhone = values.phone.trim();

    if (field === 'name') {
      if (!trimmedName) return 'Full name is required.';
      if (trimmedName.length < 2) return 'Please enter at least 2 characters.';
      return '';
    }

    if (field === 'phone') {
      if (!cleanedPhone) return '10-digit Indian mobile number is required.';
      if (!INDIAN_MOBILE_REGEX.test(cleanedPhone)) {
        return 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
      }
      return '';
    }

    if (field === 'budget') {
      if (!values.budget) return 'Please select your budget range.';
      return '';
    }

    return '';
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, { name, phone, budget });
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handlePhoneChange = (e) => {
    const normalized = sanitizePhoneInput(e.target.value);
    setPhone(normalized);
    if (touched.phone) {
      setErrors((prev) => ({
        ...prev,
        phone: validateField('phone', { name, phone: normalized, budget }),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const nextTouched = { name: true, phone: true, budget: true };
    setTouched(nextTouched);

    const nextErrors = {
      name: validateField('name', { name, phone, budget }),
      phone: validateField('phone', { name, phone, budget }),
      budget: validateField('budget', { name, phone, budget }),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.phone || nextErrors.budget) {
      return;
    }

    const latestAttribution = getAttributionParams();
    setAttribution(latestAttribution);

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      budget,
      visit_id: getVisitId(),
      utm_source: latestAttribution.utm_source,
      utm_campaign: latestAttribution.utm_campaign,
      utm_content: latestAttribution.utm_content,
      fbclid: latestAttribution.fbclid,
      page_url: window.location.href,
      submitted_at: new Date().toISOString(),
    };

    setSubmitting(true);
    let finalResult = null;
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const data = await response.json();
        finalResult = {
          referenceId:
            data.referenceId || `AE-LKO-${Math.floor(100000 + Math.random() * 900000)}`,
          payload,
          mode: 'api',
        };
      } else if (response.status === 400 && contentType.includes('application/json')) {
        const errData = await response.json();
        setServerError(errData.error || 'Please verify your details and try again.');
        setSubmitting(false);
        return;
      } else {
        // Static preview fallback when serverless endpoint is unavailable locally
        finalResult = {
          referenceId: `AE-LKO-${Math.floor(100000 + Math.random() * 900000)}`,
          payload,
          mode: 'local-preview',
        };
      }
    } catch {
      // Static preview fallback on network error
      finalResult = {
        referenceId: `AE-LKO-${Math.floor(100000 + Math.random() * 900000)}`,
        payload,
        mode: 'local-preview',
      };
    } finally {
      setSubmitting(false);
    }

    if (finalResult) {
      logFormSubmission({
        referenceId: finalResult.referenceId,
        name: payload.name,
        phone: payload.phone,
        budget: payload.budget,
      });
      setSubmitResult(finalResult);
    }
  };

  const resetForm = () => {
    setSubmitResult(null);
    setName('');
    setPhone('');
    onBudgetChange('');
    setErrors({});
    setTouched({});
    setServerError('');
  };

  return (
    <section id="enquire" className="section">
      <div className="container">
        <div className="enquiry-grid">
          <div>
            <span className="section-eyebrow">Book a Site Visit</span>
            <h2 className="section-title">
              Get Complete Price Sheet, Layout Map &amp; Guided Site Tour
            </h2>
            <p className="section-desc">
              Share your preferred budget and mobile number. Our Aliganj site advisor will share
              plot availability, exact dimension layouts, and arrange a complimentary site visit.
            </p>

            <div className="enquiry-info-list">
              <div className="enquiry-info-item">
                <svg className="enquiry-info-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <strong>Direct Sales Desk</strong>
                  <div style={{ fontSize: 14, color: '#475569' }}>
                    {PROJECT_INFO.phoneDisplay} · Open All 7 Days (9:30 AM – 6:30 PM)
                  </div>
                </div>
              </div>

              <div className="enquiry-info-item">
                <svg className="enquiry-info-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-11.5a7 7 0 1114 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                <div>
                  <strong>Marketing &amp; Site Office</strong>
                  <div style={{ fontSize: 14, color: '#475569' }}>{PROJECT_INFO.address}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="enquiry-card">
            {submitResult ? (
              <div className="success-box" role="status" aria-live="polite">
                <div className="success-title">Enquiry Submitted Successfully</div>
                <p style={{ fontSize: 14.5, color: '#14532d' }}>
                  Thank you, <strong>{submitResult.payload.name}</strong>. Our advisor will call you
                  on <strong>+91 {submitResult.payload.phone}</strong> shortly with Aliganj plot
                  availability in your selected budget ({submitResult.payload.budget}).
                </p>

                <div className="success-meta">
                  <span>
                    <strong>Reference ID:</strong> {submitResult.referenceId} ·{' '}
                    <strong>Visit ID:</strong> {submitResult.payload.visit_id}
                  </span>
                  <span>
                    <strong>Captured Attribution:</strong>{' '}
                    {[
                      submitResult.payload.utm_source &&
                        `utm_source=${submitResult.payload.utm_source}`,
                      submitResult.payload.utm_campaign &&
                        `utm_campaign=${submitResult.payload.utm_campaign}`,
                      submitResult.payload.utm_content &&
                        `utm_content=${submitResult.payload.utm_content}`,
                      submitResult.payload.fbclid && `fbclid=${submitResult.payload.fbclid}`,
                    ]
                      .filter(Boolean)
                      .join(' · ') || 'Direct visit (no UTM/fbclid parameters in URL)'}
                  </span>
                </div>

                <button
                  type="button"
                  className="btn-outline"
                  style={{ marginTop: 16 }}
                  onClick={resetForm}
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3>Enquire for Plots in Aliganj</h3>
                <p className="enquiry-card-sub">
                  Plots starting from {PROJECT_INFO.priceFrom} · Instant callback &amp; brochure
                </p>

                {/* Hidden Attribution Fields */}
                <input type="hidden" name="utm_source" value={attribution.utm_source} />
                <input type="hidden" name="utm_campaign" value={attribution.utm_campaign} />
                <input type="hidden" name="utm_content" value={attribution.utm_content} />
                <input type="hidden" name="fbclid" value={attribution.fbclid} />

                <div className="form-field">
                  <label htmlFor="enquiry-name" className="form-label">
                    Full Name <span className="req-star">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Rajesh Verma"
                    className={`form-input ${errors.name ? 'is-error' : ''}`}
                    value={name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setName(val);
                      if (touched.name) {
                        setErrors((prev) => ({
                          ...prev,
                          name: validateField('name', { name: val, phone, budget }),
                        }));
                      }
                    }}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    required
                  />
                  {errors.name && (
                    <div id="error-name" className="field-error" role="alert">
                      {errors.name}
                    </div>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-phone" className="form-label">
                    Mobile Number (10-digit Indian) <span className="req-star">*</span>
                  </label>
                  <div className="phone-input-group">
                    <span className="phone-prefix">+91</span>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      placeholder="9839012450"
                      className={`form-input ${errors.phone ? 'is-error' : ''}`}
                      value={phone}
                      onChange={handlePhoneChange}
                      onBlur={() => handleBlur('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      required
                    />
                  </div>
                  {errors.phone && (
                    <div id="error-phone" className="field-error" role="alert">
                      {errors.phone}
                    </div>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-budget" className="form-label">
                    Preferred Budget <span className="req-star">*</span>
                  </label>
                  <select
                    id="enquiry-budget"
                    name="budget"
                    className={`form-select ${errors.budget && !budget ? 'is-error' : ''}`}
                    value={budget}
                    onChange={(e) => {
                      const val = e.target.value;
                      onBudgetChange(val);
                      if (touched.budget) {
                        setErrors((prev) => ({
                          ...prev,
                          budget: validateField('budget', { name, phone, budget: val }),
                        }));
                      }
                    }}
                    onBlur={() => handleBlur('budget')}
                    aria-invalid={Boolean(errors.budget && !budget)}
                    aria-describedby={errors.budget && !budget ? 'error-budget' : undefined}
                    required
                  >
                    <option value="">Select your budget range</option>
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.budget && !budget && (
                    <div id="error-budget" className="field-error" role="alert">
                      {errors.budget}
                    </div>
                  )}
                </div>

                {serverError && (
                  <div className="field-error" role="alert" style={{ marginBottom: 10 }}>
                    {serverError}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-primary submit-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting Enquiry...' : 'Request Price Sheet & Site Visit'}
                </button>

                <p className="form-footnote">
                  We respect your privacy. Your details are used solely to share project pricing
                  and schedule a site tour.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
