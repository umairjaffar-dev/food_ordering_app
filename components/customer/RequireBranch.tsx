"use client";

import { MapPin } from "lucide-react";
import { useBranchStore } from "@/store/branch-store";
import { useUiStore } from "@/store/ui-store";
import { useTranslation } from "@/lib/i18n";

/**
 * Menu and Checkout both require a branch to already be selected
 * (FR-C1 -> FR-C2). Rather than repeating this check on every page, it's
 * centralized here. In practice `BranchAutoDetect` (mounted in the layout)
 * silently picks a branch on first visit, so this fallback mostly only
 * shows up for the brief moment before detection finishes, or if the user
 * closed the branch modal without picking one.
 *
 * `children` must be a plain React element, not a function — Server Component
 * pages render this (a Client Component) and pass their JSX as children, and
 * only serializable values (elements, not functions) are allowed to cross
 * that server -> client boundary.
 */
export function RequireBranch({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const selectedBranchId = useBranchStore((state) => state.selectedBranchId);
  const openBranchModal = useUiStore((state) => state.openBranchModal);

  if (!selectedBranchId) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
        <span className="brand-gradient flex h-14 w-14 items-center justify-center rounded-full text-white">
          <MapPin size={24} />
        </span>
        <p className="max-w-xs text-neutral-500">{t("menu.noBranchSelected")}</p>
        <button
          onClick={openBranchModal}
          className="brand-gradient rounded-full px-6 py-2.5 font-semibold text-white shadow-md shadow-emerald-200 transition active:scale-95 dark:shadow-none"
        >
          {t("menu.selectBranchCta")}
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
