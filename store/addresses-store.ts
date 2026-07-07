import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface SavedAddress {
  id: string;
  label: string;
}

interface AddressesState {
  addresses: SavedAddress[];
  addAddress: (label: string) => void;
  removeAddress: (id: string) => void;
}

/**
 * Stands in for the future `GET/POST /api/addresses` calls tied to a logged-in
 * user (FR-C6). Once Neon Auth exists (Step 3), this will be swapped for a
 * TanStack Query mutation instead of writing straight to localStorage.
 */
export const useAddressesStore = create<AddressesState>()(
  persist(
    (set) => ({
      addresses: [],
      addAddress: (label) =>
        set((state) => ({
          addresses: [...state.addresses, { id: crypto.randomUUID(), label }],
        })),
      removeAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((address) => address.id !== id),
        })),
    }),
    {
      name: "sjf-addresses",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
