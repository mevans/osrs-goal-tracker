import { useState } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { GraphEditor } from '../components/GraphEditor';
import { Toolbar } from '../components/toolbar/Toolbar';
import { SidePanel } from '../components/panels/SidePanel';
import { EditorGraphActions } from '../components/graph-actions';
import { KeyboardHelp } from '../components/KeyboardHelp';
import { ChangelogDialog } from '../components/ChangelogDialog';
import { SyncConflictDialog } from '../components/SyncConflictDialog';
import { useAutoSyncPlayer } from '../hooks/useAutoSyncPlayer';
import { useGraphSync } from '../hooks/useGraphSync';
import { useSyncStore } from '../store/sync-store';
import {
  CHANGELOG,
  getUnseenChangelog,
  getEngagedNodeCount,
  hasUnseenChangelog,
} from '../changelog';
import { useChangelogHydrated, useChangelogStore } from '../store/changelog-store';
import { useGraphStore } from '../store/graph-store';
import { useOnboardingReady, useOnboardingStore } from '../store/onboarding-store';
import { ExampleChromeDim, ExampleWalkthrough } from '../components/ExampleWalkthrough';

export function EditorPage() {
  const [manualOpen, setManualOpen] = useState(false);
  const [autoDismissed, setAutoDismissed] = useState(false);
  const hydrated = useChangelogHydrated();
  const lastSeenId = useChangelogStore((s) => s.lastSeenId);
  const nodes = useGraphStore((s) => s.nodes);
  const exampleActive = useOnboardingStore((s) => s.exampleActive);
  const onboardingReady = useOnboardingReady();
  const engagedNodeCount = !onboardingReady || exampleActive ? 0 : getEngagedNodeCount(nodes);
  useAutoSyncPlayer();
  useGraphSync();
  const syncConflict = useSyncStore((s) => s.status === 'conflict');

  const unseenEntries = hydrated ? getUnseenChangelog(lastSeenId, engagedNodeCount) : [];
  const showAutoPrompt = unseenEntries.length > 0 && !autoDismissed;
  const showChangelog = manualOpen || showAutoPrompt;

  const openChangelog = () => setManualOpen(true);

  const closeChangelog = () => {
    if (manualOpen) {
      setManualOpen(false);
      return;
    }
    setAutoDismissed(true);
  };

  return (
    <ReactFlowProvider>
      <KeyboardHelp />
      <div className="h-screen flex flex-col bg-surface-900 text-white">
        <div className="relative" inert={exampleActive || undefined}>
          <Toolbar
            onOpenChangelog={openChangelog}
            hasUnseenChangelog={
              hydrated && hasUnseenChangelog(lastSeenId, engagedNodeCount) && !autoDismissed
            }
          />
          {exampleActive && <ExampleChromeDim />}
        </div>

        <EditorGraphActions>
          <div className="relative flex-1 flex overflow-hidden">
            <div
              className={`relative flex-1 ${exampleActive ? 'example-focus bg-[#1a1714] pb-64' : ''}`}
            >
              <GraphEditor />
              {exampleActive && <ExampleWalkthrough />}
            </div>
            <div className="relative shrink-0" inert={exampleActive || undefined}>
              <SidePanel />
              {exampleActive && <ExampleChromeDim />}
            </div>
          </div>
        </EditorGraphActions>
      </div>

      {showChangelog && (
        <ChangelogDialog
          entries={manualOpen ? CHANGELOG : unseenEntries}
          markSeenOnClose={!manualOpen}
          onClose={closeChangelog}
        />
      )}
      {syncConflict && <SyncConflictDialog />}
    </ReactFlowProvider>
  );
}
