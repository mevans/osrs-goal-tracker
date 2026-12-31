import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EXAMPLE_NODE_IDS } from '../engine/example-graph';
import { computeAllStatuses } from '../engine/graph-engine';
import { loadFromLocalStorage, saveToLocalStorage } from '../engine/serialization';
import {
  adoptExample,
  completeExamplePrayer,
  initExampleSession,
  resetExampleSessionForTests,
  startBlankFromExample,
} from './example-session';
import { useGraphStore } from './graph-store';
import { useOnboardingStore } from './onboarding-store';
import { useSyncStore } from './sync-store';

function installMemoryStorage() {
  const memory = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, value: string) => {
      memory.set(key, value);
    },
    removeItem: (key: string) => {
      memory.delete(key);
    },
  });
}

describe('example session', () => {
  beforeEach(() => {
    installMemoryStorage();
    vi.stubGlobal('window', {});
    resetExampleSessionForTests();
    useGraphStore.getState().clearGraph();
    useGraphStore.temporal.getState().clear();
    useSyncStore.setState({ syncId: undefined });
  });

  afterEach(() => {
    resetExampleSessionForTests();
    vi.unstubAllGlobals();
  });

  it('shows the Fire Cape example on a first visit without saving it', () => {
    initExampleSession();

    expect(useOnboardingStore.getState().exampleActive).toBe(true);
    expect(useGraphStore.getState().nodes.map((node) => node.id)).toContain(
      EXAMPLE_NODE_IDS.fireCape,
    );
    expect(loadFromLocalStorage()).toBeUndefined();
  });

  it('saves the example without its demo progress when the user keeps it', () => {
    initExampleSession();
    adoptExample();

    expect(useOnboardingStore.getState().exampleActive).toBe(false);
    expect(useOnboardingStore.getState().dismissed).toBe(true);
    expect(loadFromLocalStorage()?.nodes).toHaveLength(9);
    expect(loadFromLocalStorage()?.nodes.some((node) => node.complete)).toBe(false);
  });

  it('clears the canvas when the user starts blank', () => {
    initExampleSession();
    startBlankFromExample();

    expect(useGraphStore.getState().nodes).toHaveLength(0);
    expect(loadFromLocalStorage()?.nodes).toHaveLength(0);
    expect(useOnboardingStore.getState().dismissed).toBe(true);
  });

  it('does not replace a saved graph', () => {
    saveToLocalStorage({
      nodes: [
        {
          id: 'kept',
          type: 'goal',
          title: 'Fire cape',
          position: { x: 0, y: 0 },
          complete: false,
          notes: undefined,
          skillData: undefined,
          questData: undefined,
          bossData: undefined,
          itemData: undefined,
          diaryData: undefined,
          quantity: undefined,
          groupData: undefined,
          tags: [],
        },
      ],
      edges: [],
      notes: undefined,
    });
    useGraphStore.getState().loadGraph(loadFromLocalStorage()!);

    initExampleSession();

    expect(useOnboardingStore.getState().exampleActive).toBe(false);
    expect(useGraphStore.getState().nodes[0]?.id).toBe('kept');
  });

  it('skips the example when onboarding was already dismissed', () => {
    useOnboardingStore.setState({ dismissed: true });
    initExampleSession();

    expect(useOnboardingStore.getState().exampleActive).toBe(false);
    expect(useGraphStore.getState().nodes).toHaveLength(0);
  });

  it('shows the example preview even after onboarding was dismissed', () => {
    vi.stubGlobal('window', { location: { search: '?examplePreview=1' } });
    useOnboardingStore.setState({ dismissed: true });
    initExampleSession();

    expect(useOnboardingStore.getState().exampleActive).toBe(true);
    expect(useGraphStore.getState().nodes.map((node) => node.id)).toContain(
      EXAMPLE_NODE_IDS.fireCape,
    );
    expect(loadFromLocalStorage()).toBeUndefined();
  });

  it('skips the example when this device is linked for sync', () => {
    useSyncStore.setState({ syncId: 'abc123' });
    initExampleSession();

    expect(useOnboardingStore.getState().exampleActive).toBe(false);
    expect(useGraphStore.getState().nodes).toHaveLength(0);
  });

  it('only ticks off Prayer on the hands-on step, which unlocks Jad without saving', () => {
    const jadStatus = () => {
      const { nodes, edges } = useGraphStore.getState();
      return computeAllStatuses(nodes, edges).get(EXAMPLE_NODE_IDS.jad);
    };
    initExampleSession();

    completeExamplePrayer();
    expect(jadStatus()).toBe('blocked');

    useOnboardingStore.getState().setExampleStep(3);
    completeExamplePrayer();
    completeExamplePrayer();
    expect(jadStatus()).toBe('available');
    expect(useOnboardingStore.getState().exampleActive).toBe(true);
    expect(loadFromLocalStorage()).toBeUndefined();
  });
});
