export type EventProperties = Record<string, string | number | boolean>;

export type EventName =
  | 'Node Created'
  | 'Node Completed'
  | 'Edge Created'
  | 'Share Generated'
  | 'Export JSON'
  | 'Import JSON'
  | 'Tidy Layout'
  | 'Undo Used'
  | 'Redo Used'
  | 'Open in Editor'
  | 'Device Sync Started'
  | 'Device Sync Joined'
  | 'Device Sync Conflict';

export type TrackEvent = (event: EventName, props?: EventProperties) => void;
