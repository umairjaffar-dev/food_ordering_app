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
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        aria-label="Close"
        onClick={closeBranchModal}
        className="animate-overlay-fade-in absolute inset-0 bg-black/50"
      />

      <div className="animate-sheet-slide-up sm:animate-modal-pop-in relative flex max-h-[85vh] w-full flex-col rounded-t-3xl bg-white shadow-2xl sm:max-w-md sm:rounded-3xl dark:bg-neutral-900">
        <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 dark:border-neutral-800">
          <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
            {t("branchModal.title")}
          </h2>
          <button
            onClick={closeBranchModal}
            className="rounded-full p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-600 dark:hover:bg-neutral-800"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-4">
          {status === "locating" && (
            <p className="mb-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <LocateFixed size={16} className="animate-pulse" />
              {t("home.locating")}
            </p>
          )}
          <div className="relative">
            <Search
              size={18}
              className="absolute top-1/2 start-3 -translate-y-1/2 text-neutral-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("branchModal.searchPlaceholder")}
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 ps-10 pe-3 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100 dark:border-neutral-700 dark:bg-neutral-800 dark:focus:bg-neutral-800"
            />
          </div>
        </div>

        <ul className="flex-1 overflow-y-auto px-3 py-3">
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
                      ? "bg-emerald-50 dark:bg-emerald-950"
                      : "hover:bg-neutral-50 dark:hover:bg-neutral-800"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      isSelected
                        ? "brand-gradient text-white"
                        : "bg-neutral-100 text-neutral-500 dark:bg-neutral-800"
                    }`}
                  >
                    <MapPin size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-neutral-900 dark:text-white">
                      {pickLocalized(language, branch.name, branch.nameUr)}
                    </span>
                    <span className="block truncate text-sm text-neutral-500">
                      {pickLocalized(language, branch.address, branch.addressUr)}
                    </span>
                  </span>
                  {distanceKm !== null && (
                    <span className="shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400">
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
