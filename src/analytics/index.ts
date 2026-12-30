import type { TrackEvent } from './events';
import { initGoogleAds, trackGoogleAds } from './google-ads';
import { trackPlausible } from './plausible';

const providers: TrackEvent[] = [trackPlausible, trackGoogleAds];

const track: TrackEvent = (event, props) => {
  for (const send of providers) send(event, props);
};

export function initAnalytics(): void {
  initGoogleAds();
}

export const analytics = {
  nodeCreated: (type: string) => track('Node Created', { type }),
  nodeCompleted: (type: string) => track('Node Completed', { type }),
  edgeCreated: () => track('Edge Created'),
  shareGenerated: () => track('Share Generated'),
  exportJson: () => track('Export JSON'),
  importJson: () => track('Import JSON'),
  tidyLayout: () => track('Tidy Layout'),
  undoUsed: () => track('Undo Used'),
  redoUsed: () => track('Redo Used'),
  openInEditor: () => track('Open in Editor'),
  deviceSyncStarted: () => track('Device Sync Started'),
  deviceSyncJoined: () => track('Device Sync Joined'),
  deviceSyncConflict: (choice: string) => track('Device Sync Conflict', { choice }),
};
