"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchMenuItemsByBranch } from "@/lib/mock-data/api";
import { useBranchStore } from "@/store/branch-store";
import { useTranslation, pickLocalized } from "@/lib/i18n";
import { MenuItemCard } from "@/components/customer/MenuItemCard";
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

  return (
    <div className="mx-auto max-w-6xl">
      <div className="sticky top-14.25 z-10 bg-neutral-50/95 px-4 pt-4 pb-3 backdrop-blur sm:px-6 dark:bg-neutral-950/95">
        <h1 className="mb-3 text-xl font-extrabold text-neutral-900 dark:text-white">
          {t("menu.title")}
        </h1>

        <div className="relative mb-3">
          <Search size={18} className="absolute top-1/2 inset-s-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("menu.searchPlaceholder")}
            className="w-full rounded-full border border-neutral-200 bg-white py-2.5 ps-10 pe-4 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 sm:max-w-sm dark:border-neutral-700 dark:bg-neutral-900"
          />
        </div>

        <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-1">
          <CategoryChip
            label={t("menu.allCategories")}
            active={activeCategory === "ALL"}
            onClick={() => setActiveCategory("ALL")}
          />
          {CATEGORIES.map((category) => (
            <CategoryChip
              key={category}
              label={t(`categoryLabels.${category}`)}
              active={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </div>
      </div>

      <div className="px-4 pt-4 pb-8 sm:px-6">
        {isLoading ? (
          <MenuGridSkeleton />
        ) : filteredItems.length === 0 ? (
          <p className="py-16 text-center text-neutral-400">No dishes found.</p>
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

function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border px-4 py-2 text-center text-sm font-semibold whitespace-nowrap transition active:scale-95 ${
        active
          ? "brand-gradient border-transparent text-white shadow-sm"
          : "border-neutral-200 bg-white text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
      }`}
    >
      {label}
    </button>
  );
}

function MenuGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="h-48 animate-pulse rounded-2xl bg-neutral-100 dark:bg-neutral-900"
        />
      ))}
    </div>
  );
}
