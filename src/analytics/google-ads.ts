import { useConsentStore, type AdConsent } from '../store/consent-store';
import { GOOGLE_ADS } from './config';
import type { EventName, TrackEvent } from './events';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

let loaded = false;
const pending = new Set<EventName>();

// Google's tag only recognises `arguments` objects, not plain arrays.
const gtag: (...args: unknown[]) => void = function () {
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
};

function loadTag(): void {
  loaded = true;
  gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  gtag('js', new Date());
  gtag('config', GOOGLE_ADS.tagId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS.tagId}`;
  document.head.appendChild(script);
}

function clearAdStorage(): void {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]?.trim();
    if (!name?.startsWith('_gcl')) continue;
    const expired = `${name}=; Max-Age=0; path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; domain=${window.location.hostname}`;
  }
  localStorage.removeItem('_gcl_ls');
}

function sendConversion(event: EventName): void {
  const label = GOOGLE_ADS.conversions[event];
  if (label) gtag('event', 'conversion', { send_to: `${GOOGLE_ADS.tagId}/${label}` });
}

function applyConsent(consent: AdConsent | undefined): void {
  if (consent === 'granted') {
    if (loaded) gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted' });
    else loadTag();
    pending.forEach(sendConversion);
  } else if (consent === 'denied') {
    if (loaded) gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied' });
    clearAdStorage();
  }
  if (consent) pending.clear();
}

export function initGoogleAds(): void {
  if (!GOOGLE_ADS.enabled) return;
  applyConsent(useConsentStore.getState().ads);
  useConsentStore.subscribe((state, prev) => {
    if (state.ads !== prev.ads) applyConsent(state.ads);
  });
}

export const trackGoogleAds: TrackEvent = (event) => {
  if (!GOOGLE_ADS.enabled || !GOOGLE_ADS.conversions[event]) return;
  const { ads } = useConsentStore.getState();
  if (ads === 'granted') sendConversion(event);
  // Held in memory only, and dropped if the visitor declines.
  else if (ads === undefined) pending.add(event);
};
