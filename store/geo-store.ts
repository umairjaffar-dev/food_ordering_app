import { create } from "zustand";

export type GeoStatus = "idle" | "locating" | "granted" | "denied" | "error";

interface GeoState {
  status: GeoStatus;
  coords: { lat: number; lng: number } | null;
  setStatus: (status: GeoStatus) => void;
  setCoords: (coords: { lat: number; lng: number }) => void;
}

/**
 * Deliberately NOT persisted (unlike the other stores) — geolocation should be
 * re-checked fresh each time the app loads, not remembered from days ago.
 * `BranchAutoDetect` is the only component that writes to this; everything
 * else (BranchModal, etc.) just reads coords/status to sort branches by
 * distance without triggering a second browser permission prompt.
 */
export const useGeoStore = create<GeoState>((set) => ({
  status: "idle",
  coords: null,
  setStatus: (status) => set({ status }),
  setCoords: (coords) => set({ coords }),
}));
