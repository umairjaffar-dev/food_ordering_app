import { create } from "zustand";

interface UiState {
  isBranchModalOpen: boolean;
  openBranchModal: () => void;
  closeBranchModal: () => void;
}

/** Purely ephemeral UI state — never persisted. */
export const useUiStore = create<UiState>((set) => ({
  isBranchModalOpen: false,
  openBranchModal: () => set({ isBranchModalOpen: true }),
  closeBranchModal: () => set({ isBranchModalOpen: false }),
}));
