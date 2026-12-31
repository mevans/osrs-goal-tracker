import { buildFireCapeExampleGraph, EXAMPLE_NODE_IDS } from '../engine/example-graph';
import { loadFromLocalStorage, saveToLocalStorage } from '../engine/serialization';
import { useGraphStore } from './graph-store';
import { useOnboardingStore } from './onboarding-store';
import { useSyncStore } from './sync-store';

export const EXAMPLE_STEP_COUNT = 4;

let started = false;

function storeHasHydrated(store: {
  persist?: { hasHydrated: () => boolean; onFinishHydration: (callback: () => void) => void };
}): boolean {
  return store.persist?.hasHydrated() ?? true;
}

function onStoreHydrated(
  store: {
    persist?: { hasHydrated: () => boolean; onFinishHydration: (callback: () => void) => void };
  },
  callback: () => void,
): void {
  if (storeHasHydrated(store)) callback();
  else store.persist?.onFinishHydration(callback);
}

function currentGraph() {
  const { nodes, edges, notes } = useGraphStore.getState();
  return { nodes, edges, notes };
}

export function isExampleActive(): boolean {
  return useOnboardingStore.getState().exampleActive;
}

function showFireCapeExample(): void {
  // Mark the example active first, so persistence does not save it.
  useOnboardingStore.getState().startExample();
  useGraphStore.getState().loadGraph(buildFireCapeExampleGraph());
  useGraphStore.temporal.getState().clear();
}

function isPrayerDone(nodes: { id: string; complete: boolean }[]): boolean {
  return nodes.some((node) => node.id === EXAMPLE_NODE_IDS.prayer && node.complete);
}

export function useExamplePrayerDone(): boolean {
  return useGraphStore((state) => isPrayerDone(state.nodes));
}

/** The walkthrough's hands-on step: finishing Prayer unlocks Jad. */
export function completeExamplePrayer(): void {
  const { exampleActive, exampleStep } = useOnboardingStore.getState();
  if (!exampleActive || exampleStep !== 3) return;
  if (isPrayerDone(useGraphStore.getState().nodes)) return;
  useGraphStore.getState().toggleNodeComplete(EXAMPLE_NODE_IDS.prayer);
}

function finishExample(): void {
  useGraphStore.temporal.getState().clear();
  saveToLocalStorage(currentGraph());
  useOnboardingStore.getState().dismiss();
}

/** Keep the example as a real plan, without the progress that was only for show. */
export function adoptExample(): void {
  if (!isExampleActive()) return;
  useGraphStore.getState().loadGraph({
    ...currentGraph(),
    nodes: useGraphStore.getState().nodes.map((node) => ({ ...node, complete: false })),
  });
  finishExample();
}

export function startBlankFromExample(): void {
  if (!isExampleActive()) return;
  useGraphStore.getState().clearGraph();
  finishExample();
}

/** Dev only: finishing the walkthrough replaces the saved graph, so this must not ship. */
function isExamplePreview(): boolean {
  if (!import.meta.env.DEV) return false;
  return new URLSearchParams(window.location?.search).get('examplePreview') === '1';
}

function shouldShowExample(): boolean {
  if (isExamplePreview()) return true;
  if (useOnboardingStore.getState().dismissed) return false;
  if (useSyncStore.getState().syncId) return false;
  if (loadFromLocalStorage()) return false;
  return useGraphStore.getState().nodes.length === 0;
}

function resolveExampleSession(): void {
  if (!storeHasHydrated(useOnboardingStore) || !storeHasHydrated(useSyncStore)) return;
  if (useOnboardingStore.getState().ready) return;

  if (shouldShowExample()) {
    showFireCapeExample();
  }
  useOnboardingStore.getState().markReady();
}

export function initExampleSession(): void {
  if (started) return;
  started = true;

  onStoreHydrated(useOnboardingStore, resolveExampleSession);
  onStoreHydrated(useSyncStore, resolveExampleSession);
}

/** Test helper: allow initExampleSession to run again. */
export function resetExampleSessionForTests(): void {
  started = false;
  useOnboardingStore.setState({ dismissed: false, exampleActive: false, ready: false });
}
