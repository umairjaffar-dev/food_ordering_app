import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface BranchState {
  selectedBranchId: string | null;
  selectedBranchName: string | null;
  setSelectedBranch: (id: string, name: string) => void;
  clearSelectedBranch: () => void;
}

/**
 * FR-C1 says the selected branch "persists for the session" — unlike language/cart,
 * that means it should survive a page reload but NOT still be there next time the
 * customer opens the browser days later. sessionStorage (cleared when the tab/browser
 * closes) matches that requirement exactly, whereas localStorage would persist forever.
 */
export const useBranchStore = create<BranchState>()(
  persist(
    (set) => ({
      selectedBranchId: null,
      selectedBranchName: null,
      setSelectedBranch: (id, name) =>
        set({ selectedBranchId: id, selectedBranchName: name }),
      clearSelectedBranch: () =>
        set({ selectedBranchId: null, selectedBranchName: null }),
    }),
    {
      name: "sjf-selected-branch",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
