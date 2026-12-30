import type { EventName } from './events';

interface GoogleAdsConfig {
  enabled: boolean;
  tagId: string;
  conversions: Partial<Record<EventName, string>>;
}

/** Public, client-side IDs. To track another conversion, map its event to a Google Ads label. */
export const GOOGLE_ADS: GoogleAdsConfig = {
  enabled: import.meta.env.PROD,
  tagId: 'AW-877092098',
  conversions: {
    'Node Created': 'XdZ9CI2qt9gdEIK6naID',
  },
};
