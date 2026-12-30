import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AdConsent = 'granted' | 'denied';

interface ConsentState {
  /** Undefined until the visitor chooses. */
  ads: AdConsent | undefined;
  settingsOpen: boolean;
  setAds: (ads: AdConsent) => void;
  openSettings: () => void;
}

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      ads: undefined,
      settingsOpen: false,
      setAds: (ads) => set({ ads, settingsOpen: false }),
      openSettings: () => set({ settingsOpen: true }),
    }),
    { name: 'planscape-consent', partialize: ({ ads }) => ({ ads }) },
  ),
);
