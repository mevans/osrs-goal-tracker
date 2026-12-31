import { create } from 'zustand';
import type { NodeType } from '../engine/types';

interface UIState {
  editingNodeId: string | undefined;
  setEditingNodeId: (id: string | undefined) => void;
  showHelp: boolean;
  setShowHelp: (show: boolean) => void;
  showShortcutHints: boolean;
  setShowShortcutHints: (show: boolean) => void;
  showAddNode: boolean;
  /** Type preselected in the add dialog. */
  addNodeType: NodeType;
  setShowAddNode: (show: boolean, type?: NodeType) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  editingNodeId: undefined,
  setEditingNodeId: (id) => set({ editingNodeId: id }),
  showHelp: false,
  setShowHelp: (show) => set({ showHelp: show }),
  showShortcutHints: false,
  setShowShortcutHints: (show) => set({ showShortcutHints: show }),
  showAddNode: false,
  addNodeType: 'task',
  setShowAddNode: (show, type = 'task') => set({ showAddNode: show, addNodeType: type }),
}));
