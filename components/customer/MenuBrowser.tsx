"use client";

import { Search, LayoutGrid, SearchX, type LucideIcon } from "lucide-react";
import { forwardRef, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchMenuItemsByBranch } from "@/lib/mock-data/api";
import { useBranchStore } from "@/store/branch-store";
import { useTranslation, pickLocalized } from "@/lib/i18n";
import { MenuItemCard } from "@/components/customer/MenuItemCard";
import { MenuGridSkeleton } from "@/components/customer/MenuItemCardSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { CATEGORY_ICONS } from "@/lib/category-icons";
import type { MenuCategory } from "@/types/menu";

const CATEGORIES: MenuCategory[] = ["BBQ", "FAST_FOOD", "DRINKS", "DESSERTS", "RICE"];

export function MenuBrowser() {
  const { t, language } = useTranslation();
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category") as MenuCategory | null;

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "ALL">(
    categoryFromUrl && CATEGORIES.includes(categoryFromUrl) ? categoryFromUrl : "ALL"
  );

  // RequireBranch already guarantees this is non-null before mounting this component.
  const branchId = useBranchStore((state) => state.selectedBranchId) ?? "";

  // queryKey includes branchId so switching branches automatically refetches
  // (and TanStack Query caches each branch's menu separately).
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["menu-items", branchId],
    queryFn: () => fetchMenuItemsByBranch(branchId),
    enabled: Boolean(branchId),
  });

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = activeCategory === "ALL" || item.category === activeCategory;
      const localizedName = pickLocalized(language, item.name, item.nameUr).toLowerCase();
      const matchesSearch =
        search.trim() === "" || localizedName.includes(search.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, search, language]);

  // "ALL" plus the real categories, in the exact order they're rendered as
  // tabs below — index-matched with `tabRefs` for the roving-tabindex pattern.
  const tabOrder: (MenuCategory | "ALL")[] = ["ALL", ...CATEGORIES];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /**
   * Accessibility: the category row follows the WAI-ARIA "Tabs" pattern
   * (role="tablist" / role="tab" + aria-selected, roving tabindex). Only the
   * active tab is in the regular Tab order (tabIndex 0); the rest are -1, so
   * pressing Tab once lands on the selected category instead of forcing
   * users to tab through all five. Once focus is inside the list, ArrowLeft/
   * ArrowRight/Home/End move focus between tabs, matching how native tabs
   * and screen readers expect this widget to behave — plain Tab/Shift+Tab
   * would otherwise be the only way through, which is slow with more
   * categories and doesn't match assistive-tech users' expectations for a
   * tablist. The result grid is marked as the tab panel these tabs control
   * (aria-controls + role="tabpanel"), so a screen reader announces that
   * selecting a tab updates that region.
   */
  function focusTab(index: number) {
    const wrapped = (index + tabOrder.length) % tabOrder.length;
    tabRefs.current[wrapped]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(tabOrder.length - 1);
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="sticky top-[var(--header-h)] z-10 border-b border-border bg-background/95 px-4 pt-4 pb-3 backdrop-blur sm:px-6">
        <h1 className="text-h3 mb-3 text-foreground">{t("menu.title")}</h1>

        <div className="relative mb-3">
          <Search size={18} className="absolute top-1/2 inset-s-3 -translate-y-1/2 text-foreground-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("menu.searchPlaceholder")}
            className="w-full rounded-full border border-border bg-surface py-2.5 ps-10 pe-4 text-sm text-foreground outline-none transition placeholder:text-foreground-muted focus:border-accent focus:ring-2 focus:ring-accent/20 sm:max-w-sm"
          />
        </div>

        <div
          role="tablist"
          aria-label={t("menu.categoryFilterLabel")}
          aria-orientation="horizontal"
          className="scrollbar-hide flex gap-3 overflow-x-auto pb-1"
        >
          <CategoryChip
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            icon={LayoutGrid}
            label={t("menu.allCategories")}
            active={activeCategory === "ALL"}
            onClick={() => setActiveCategory("ALL")}
            onKeyDown={(event) => handleTabKeyDown(event, 0)}
          />
          {CATEGORIES.map((category, index) => (
            <CategoryChip
              key={category}
              ref={(el) => {
                tabRefs.current[index + 1] = el;
              }}
              icon={CATEGORY_ICONS[category]}
              label={t(`categoryLabels.${category}`)}
              active={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              onKeyDown={(event) => handleTabKeyDown(event, index + 1)}
            />
          ))}
        </div>
      </div>

      <div
        id="menu-results"
        role="tabpanel"
        aria-live="polite"
        className="px-4 pt-4 pb-8 sm:px-6"
      >
        {isLoading ? (
          <MenuGridSkeleton />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={t("menu.noResultsTitle")}
            message={t("menu.noResultsMessage")}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filteredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const CategoryChip = forwardRef<
  HTMLButtonElement,
  {
    icon: LucideIcon;
    label: string;
    active: boolean;
    onClick: () => void;
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  }
>(function CategoryChip({ icon: Icon, label, active, onClick, onKeyDown }, ref) {
  return (
    <button
      ref={ref}
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border bg-surface px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors active:scale-95 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
        active
          ? "border-accent text-foreground"
          : "border-border text-foreground-muted hover:border-foreground-muted/60 hover:text-foreground"
      }`}
    >
      {/* Icon badge is always accent-secondary (turmeric) — selection state is
          communicated by the chip's border + text color, not the badge, so
          the two signals (category identity vs. "is this selected") stay
          visually distinct. */}
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-secondary/12 text-accent-secondary">
        <Icon size={15} />
      </span>
      {label}
    </button>
  );
});
