import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DerivedStatus } from '../engine/types';

interface OnboardingState {
  dismissed: boolean;
  exampleActive: boolean;
  /** Current walkthrough step, starting at 1. */
  exampleStep: number;
  /** Status lit up on the graph while the walkthrough explains the colours. */
  exampleStatus: DerivedStatus;
  ready: boolean;
  startExample: () => void;
  setExampleStep: (step: number) => void;
  setExampleStatus: (status: DerivedStatus) => void;
  markReady: () => void;
  dismiss: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      dismissed: false,
      exampleActive: false,
      exampleStep: 1,
      exampleStatus: 'complete',
      ready: false,
      startExample: () => set({ exampleActive: true, exampleStep: 1, exampleStatus: 'complete' }),
      setExampleStep: (step) => set({ exampleStep: step }),
      setExampleStatus: (status) => set({ exampleStatus: status }),
      markReady: () => set({ ready: true }),
      dismiss: () => set({ dismissed: true, exampleActive: false }),
    }),
    {
      name: 'planscape-onboarding',
      partialize: ({ dismissed }) => ({ dismissed }),
    },
  ),
);

export function useOnboardingReady(): boolean {
  return useOnboardingStore((state) => state.ready);
}
