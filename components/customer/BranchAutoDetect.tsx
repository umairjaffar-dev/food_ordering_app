"use client";

import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchBranches } from "@/lib/mock-data/api";
import { haversineDistanceKm } from "@/lib/utils/haversine";
import { useBranchStore } from "@/store/branch-store";
import { useGeoStore } from "@/store/geo-store";
import { useUiStore } from "@/store/ui-store";
import { pickLocalized } from "@/lib/i18n";
import { useLanguageStore } from "@/store/language-store";

/**
 * Mounted once in the customer layout. Renders nothing — it just silently
 * finds and selects the nearest branch on first visit (FR-C1), the same way
 * Foodpanda/KFC-style apps do it: no interruption, no confirmation screen.
 * If location isn't available, it opens the branch picker modal instead of
 * guessing, since we have no ranking signal to auto-pick from at that point.
 */
export function BranchAutoDetect() {
  const { selectedBranchId, setSelectedBranch } = useBranchStore();
  const { status, coords, setStatus, setCoords } = useGeoStore();
  const openBranchModal = useUiStore((state) => state.openBranchModal);
  const language = useLanguageStore((state) => state.language);

  const { data: branches = [] } = useQuery({
    queryKey: ["branches"],
    queryFn: fetchBranches,
  });

  useEffect(() => {
    if (selectedBranchId || status !== "idle") return;

    if (!("geolocation" in navigator)) {
      queueMicrotask(() => setStatus("error"));
      return;
    }

    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({ lat: position.coords.latitude, lng: position.coords.longitude });
        setStatus("granted");
      },
      () => setStatus("denied"),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, [selectedBranchId, status, setStatus, setCoords]);

  const nearestBranch = useMemo(() => {
    if (!coords || branches.length === 0) return null;
    return [...branches].sort(
      (a, b) =>
        haversineDistanceKm(coords.lat, coords.lng, a.lat, a.lng) -
        haversineDistanceKm(coords.lat, coords.lng, b.lat, b.lng)
    )[0];
  }, [coords, branches]);

  useEffect(() => {
    if (selectedBranchId || !nearestBranch) return;
    setSelectedBranch(nearestBranch.id, pickLocalized(language, nearestBranch.name, nearestBranch.nameUr));
  }, [selectedBranchId, nearestBranch, setSelectedBranch, language]);

  useEffect(() => {
    if (selectedBranchId) return;
    if (status === "denied" || status === "error") openBranchModal();
  }, [selectedBranchId, status, openBranchModal]);

  return null;
}
