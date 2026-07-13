"use client";

import { useEffect, useMemo, useState } from "react";
import { X, MapPin, Search, LocateFixed } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchBranches } from "@/lib/mock-data/api";
import { haversineDistanceKm } from "@/lib/utils/haversine";
import { useBranchStore } from "@/store/branch-store";
import { useGeoStore } from "@/store/geo-store";
import { useUiStore } from "@/store/ui-store";
import { useTranslation, pickLocalized } from "@/lib/i18n";

export function BranchModal() {
  const { t, language } = useTranslation();
  const isOpen = useUiStore((state) => state.isBranchModalOpen);
  const closeBranchModal = useUiStore((state) => state.closeBranchModal);
  const { selectedBranchId, setSelectedBranch } = useBranchStore();
  const { coords, status } = useGeoStore();
  const [search, setSearch] = useState("");

  const { data: branches = [] } = useQuery({
    queryKey: ["branches"],
    queryFn: fetchBranches,
  });

  // Prevent the page behind the sheet from scrolling while it's open.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const branchesWithDistance = useMemo(() => {
    return branches
      .map((branch) => ({
        branch,
        distanceKm: coords
          ? haversineDistanceKm(coords.lat, coords.lng, branch.lat, branch.lng)
          : null,
      }))
      .filter(({ branch }) => {
        const name = pickLocalized(language, branch.name, branch.nameUr).toLowerCase();
        const address = pickLocalized(language, branch.address, branch.addressUr).toLowerCase();
        const query = search.trim().toLowerCase();
        return query === "" || name.includes(query) || address.includes(query);
      })
      .sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
  }, [branches, coords, search, language]);

  if (!isOpen) return null;

  function handleSelect(branchId: string, branchName: string) {
    setSelectedBranch(branchId, branchName);
    closeBranchModal();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button
        aria-label="Close"
        onClick={closeBranchModal}
        className="animate-overlay-fade-in absolute inset-0 bg-black/50"
      />

      <div className="animate-sheet-slide-up sm:animate-modal-pop-in relative flex max-h-[88vh] w-full max-w-full flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl sm:max-h-[82vh] sm:w-[min(92vw,48rem)] sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-h3 text-foreground">
            {t("branchModal.title")}
          </h2>
          <button
            onClick={closeBranchModal}
            className="rounded-full p-1.5 text-foreground-muted transition hover:bg-background hover:text-foreground"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-4">
          {status === "locating" && (
            <p className="mb-3 flex items-center gap-2 rounded-xl bg-accent/10 px-3 py-2 text-sm text-accent">
              <LocateFixed size={16} className="animate-pulse" />
              {t("home.locating")}
            </p>
          )}
          <div className="relative">
            <Search
              size={18}
              className="absolute top-1/2 inset-s-3 -translate-y-1/2 text-foreground-muted"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("branchModal.searchPlaceholder")}
              className="w-full rounded-xl border border-border bg-background py-2.5 ps-10 pe-3 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>

        <ul className="w-full flex-1 overflow-y-auto px-3 py-3">
          {branchesWithDistance.map(({ branch, distanceKm }) => {
            const isSelected = branch.id === selectedBranchId;
            return (
              <li key={branch.id}>
                <button
                  onClick={() =>
                    handleSelect(branch.id, pickLocalized(language, branch.name, branch.nameUr))
                  }
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-start transition active:scale-[0.98] ${
                    isSelected
                      ? "bg-accent/10"
                      : "hover:bg-background"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      isSelected
                        ? "brand-gradient text-white"
                        : "bg-background text-foreground-muted"
                    }`}
                  >
                    <MapPin size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-foreground">
                      {pickLocalized(language, branch.name, branch.nameUr)}
                    </span>
                    <span className="block text-sm text-foreground-muted">
                      {pickLocalized(language, branch.address, branch.addressUr)}
                    </span>
                  </span>
                  {distanceKm !== null && (
                    <span className="shrink-0 text-xs font-medium text-accent">
                      {distanceKm.toFixed(1)} km
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
