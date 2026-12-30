import type { EventProperties, TrackEvent } from './events';

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProperties }) => void;
  }
}

/** Cookieless, so it does not wait for advertising consent. */
export const trackPlausible: TrackEvent = (event, props) => {
  window.plausible?.(event, props ? { props } : undefined);
};
