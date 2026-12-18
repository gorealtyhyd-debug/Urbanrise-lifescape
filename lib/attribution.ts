export type LeadAttribution = {
  leadSource: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  referrer: string;
  landingUrl: string;
};

const STORAGE_KEY = 'lifescape_lead_attribution';

const PAID_MEDIUMS = new Set([
  'cpc',
  'ppc',
  'paid',
  'paid_search',
  'paid-search',
  'paid_social',
  'paid-social',
  'paidsocial',
  'display',
  'pmax',
  'cpm',
  'ad',
  'ads',
  'sponsored',
  'retargeting',
  'remarketing',
]);

const SEARCH_HOSTS = [
  'google.',
  'bing.com',
  'search.yahoo.',
  'yahoo.com',
  'duckduckgo.com',
  'search.brave.com',
  'ecosia.org',
  'yandex.',
  'baidu.com',
];

function clean(value: string | null | undefined): string {
  return (value ?? '').trim();
}

function titleCase(text: string): string {
  return text
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function detectLeadSource(params: URLSearchParams, referrer: string, currentHost: string): string {
  const utmSource = clean(params.get('utm_source')).toLowerCase();
  const utmMedium = clean(params.get('utm_medium')).toLowerCase();
  const utmCampaign = clean(params.get('utm_campaign'));
  const hasPaidMedium = PAID_MEDIUMS.has(utmMedium) || utmMedium.includes('paid') || utmMedium.includes('cpc') || utmMedium.includes('ad');

  // 1. Explicit ad click IDs
  const hasGoogleClick = Boolean(
    params.get('gclid') || params.get('gbraid') || params.get('wbraid') || params.get('gad_source'),
  );
  const hasMetaClick = Boolean(params.get('fbclid'));
  const hasLinkedInClick = Boolean(params.get('li_fat_id'));
  const hasBingClick = Boolean(params.get('msclkid'));

  if (hasGoogleClick) {
    if (utmSource.includes('youtube') || utmMedium.includes('youtube') || utmMedium === 'video') {
      return 'YouTube Ad';
    }
    return 'Google Ad';
  }
  if (hasMetaClick) {
    return 'Meta Ad';
  }
  if (hasLinkedInClick) {
    return 'LinkedIn Ad';
  }
  if (hasBingClick) {
    return 'Bing Ad';
  }

  // 2. UTM parameters
  if (utmSource) {
    if (utmSource === 'google' || utmSource === 'adwords' || utmSource === 'gads' || utmSource.includes('google_ad') || utmSource.includes('google-ad') || utmSource === 'googleads') {
      if (utmMedium === 'organic') return 'Organic';
      return hasPaidMedium || utmCampaign || utmSource !== 'google' ? 'Google Ad' : 'Google';
    }
    if (utmSource === 'youtube' || utmSource === 'yt') {
      return hasPaidMedium || utmCampaign ? 'YouTube Ad' : 'YouTube Organic';
    }
    if (
      utmSource === 'meta' ||
      utmSource === 'facebook' ||
      utmSource === 'fb' ||
      utmSource === 'instagram' ||
      utmSource === 'ig' ||
      utmSource.includes('meta_ad') ||
      utmSource.includes('meta-ad') ||
      utmSource.includes('fb_ad') ||
      utmSource.includes('ig_ad')
    ) {
      if (utmMedium === 'organic') return 'Meta Organic';
      return hasPaidMedium || utmCampaign || utmSource.includes('ad') || utmSource === 'meta'
        ? 'Meta Ad'
        : 'Meta Organic';
    }
    if (utmSource === 'linkedin' || utmSource === 'li') {
      return hasPaidMedium || utmCampaign ? 'LinkedIn Ad' : 'LinkedIn Organic';
    }
    if (utmSource === 'bing' || utmSource === 'microsoft') {
      return hasPaidMedium || utmCampaign ? 'Bing Ad' : 'Organic';
    }
    if (utmSource === 'whatsapp' || utmSource === 'wa') {
      return 'WhatsApp';
    }
    if (utmSource === 'email' || utmSource === 'newsletter' || utmMedium === 'email') {
      return 'Email';
    }
    if (utmMedium === 'organic') {
      return 'Organic';
    }
    return utmMedium ? `${titleCase(utmSource)} (${utmMedium})` : titleCase(utmSource);
  }

  if (utmMedium === 'organic') {
    return 'Organic';
  }

  // 3. External referrer
  if (referrer) {
    try {
      const host = new URL(referrer).hostname.replace(/^www\./, '').toLowerCase();
      if (host && host !== currentHost.replace(/^www\./, '').toLowerCase()) {
        if (SEARCH_HOSTS.some(s => host.includes(s))) {
          return 'Organic';
        }
        if (host.includes('facebook.com') || host.includes('fb.com') || host.includes('instagram.com')) {
          return 'Meta Organic';
        }
        if (host.includes('youtube.com') || host.includes('youtu.be')) {
          return 'YouTube Organic';
        }
        if (host.includes('linkedin.com')) {
          return 'LinkedIn Organic';
        }
        if (host === 't.co' || host.includes('twitter.com') || host === 'x.com') {
          return 'X Organic';
        }
        return `Referral (${host})`;
      }
    } catch {
      // ignore invalid referrer URL
    }
  }

  // 4. Direct / Organic fallback
  return 'Direct / Organic';
}

export function captureLeadAttribution(): LeadAttribution {
  const empty: LeadAttribution = {
    leadSource: 'Direct / Organic',
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    utmTerm: '',
    utmContent: '',
    referrer: '',
    landingUrl: '',
  };

  if (typeof window === 'undefined') return empty;

  const params = new URLSearchParams(window.location.search);
  const hasTrackingParams = Boolean(
    params.get('utm_source') ||
      params.get('utm_medium') ||
      params.get('utm_campaign') ||
      params.get('gclid') ||
      params.get('gbraid') ||
      params.get('wbraid') ||
      params.get('gad_source') ||
      params.get('fbclid') ||
      params.get('li_fat_id') ||
      params.get('msclkid'),
  );

  // If no fresh campaign params on this URL, reuse the stored first-touch attribution from this session
  if (!hasTrackingParams) {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as LeadAttribution;
        if (parsed && parsed.leadSource) return parsed;
      }
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    }
  }

  const referrer = clean(document.referrer);
  const attribution: LeadAttribution = {
    leadSource: detectLeadSource(params, referrer, window.location.hostname),
    utmSource: clean(params.get('utm_source')),
    utmMedium: clean(params.get('utm_medium')),
    utmCampaign: clean(params.get('utm_campaign')),
    utmTerm: clean(params.get('utm_term')),
    utmContent: clean(params.get('utm_content')),
    referrer,
    landingUrl: window.location.href,
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // ignore storage errors
  }

  return attribution;
}

/** Reads the project name from the Hero section first, falling back to document.title / fallbackName. */
export function readProjectName(fallbackName: string): string {
  if (typeof document === 'undefined') return fallbackName;
  const heroText = document.querySelector<HTMLElement>('#top [data-project-name]')?.textContent?.trim();
  if (heroText) {
    return heroText.replace(/\s*·\s*/g, ' - ').replace(/\s+/g, ' ');
  }
  const titlePart = document.title.split('|')[0]?.trim();
  return titlePart || fallbackName;
}
