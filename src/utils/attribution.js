const TRACKED_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
];
const STORAGE_KEY = 'awadh_enclave_attribution';

/**
 * Extracts UTM parameters (utm_source, utm_medium, utm_campaign, utm_content, utm_term)
 * and fbclid from the current URL. Persists non-empty values in sessionStorage.
 */
export function getAttributionParams(
  search = typeof window !== 'undefined' ? window.location.search : '',
) {
  const urlParams = new URLSearchParams(search);
  let stored = {};

  if (typeof window !== 'undefined') {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) stored = JSON.parse(raw);
    } catch {
      stored = {};
    }
  }

  const result = {};
  let hasNewParam = false;

  for (const key of TRACKED_KEYS) {
    const fromUrl = urlParams.get(key);
    if (fromUrl !== null && fromUrl.trim() !== '') {
      result[key] = fromUrl.trim();
      hasNewParam = true;
    } else if (typeof stored[key] === 'string' && stored[key].trim() !== '') {
      result[key] = stored[key].trim();
    } else {
      result[key] = '';
    }
  }

  if (hasNewParam && typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    } catch {
      // Ignore storage quota / privacy-mode errors
    }
  }

  return result;
}
