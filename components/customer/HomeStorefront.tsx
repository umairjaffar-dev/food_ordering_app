"use client";

import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchMenuItemsByBranch } from "@/lib/mock-data/api";
import { useBranchStore } from "@/store/branch-store";
import { useUiStore } from "@/store/ui-store";
import { useTranslation } from "@/lib/i18n";
import { MenuItemCard } from "@/components/customer/MenuItemCard";
import type { MenuCategory } from "@/types/menu";

const CATEGORIES: { key: MenuCategory; emoji: string }[] = [
  { key: "BBQ", emoji: "🍖" },
  { key: "FAST_FOOD", emoji: "🍔" },
  { key: "DRINKS", emoji: "🥤" },
  { key: "DESSERTS", emoji: "🍨" },
  { key: "RICE", emoji: "🍚" },
];

export function HomeStorefront() {
  const { t } = useTranslation();
  const selectedBranchId = useBranchStore((state) => state.selectedBranchId);
  const selectedBranchName = useBranchStore((state) => state.selectedBranchName);
  const openBranchModal = useUiStore((state) => state.openBranchModal);

  const { data: items = [] } = useQuery({
    queryKey: ["menu-items", selectedBranchId],
    queryFn: () => fetchMenuItemsByBranch(selectedBranchId as string),
    enabled: Boolean(selectedBranchId),
  });

  if (!selectedBranchId) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 p-8 text-center">
        <span className="brand-gradient flex h-16 w-16 items-center justify-center rounded-full text-white">
          <MapPin size={28} />
        </span>
        <div>
          <h1 className="text-lg font-bold text-neutral-900 dark:text-white">
            {t("home.noBranchTitle")}
          </h1>
          <p className="mt-1 max-w-xs text-sm text-neutral-500">{t("home.noBranchSubtitle")}</p>
        </div>
        <button
          onClick={openBranchModal}
          className="brand-gradient rounded-full px-6 py-2.5 font-semibold text-white shadow-md shadow-emerald-200 transition active:scale-95 dark:shadow-none"
        >
          {t("home.selectBranch")}
        </button>
      </div>
    );
  }

  const popularItems = items.filter((item) => item.isAvailable).slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl">
      {/* Hero */}
      <section className="brand-gradient relative mx-4 mt-4 overflow-hidden rounded-3xl px-6 py-8 text-white sm:mx-6 sm:px-10 sm:py-12">
        <div className="relative z-10 max-w-md">
          <p className="mb-1 flex items-center gap-1.5 text-sm font-medium text-emerald-50/90">
            <MapPin size={14} /> {t("home.deliverFrom")} {selectedBranchName}
          </p>
          <h1 className="text-2xl font-extrabold sm:text-3xl">{t("home.heroTitle")}</h1>
          <p className="mt-2 text-sm text-emerald-50/90 sm:text-base">{t("home.heroSubtitle")}</p>
          <Link
            href="/menu"
            className="mt-5 inline-flex items-center gap-1 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-700 shadow-lg transition active:scale-95"
          >
            {t("home.viewFullMenu")} <ChevronRight size={16} />
          </Link>
        </div>
        <span className="pointer-events-none absolute -end-6 -top-6 text-[9rem] opacity-20 select-none">
          🍗
        </span>
      </section>

      {/* Categories */}
      <section className="mt-6 px-4 sm:px-6">
        <h2 className="mb-3 text-base font-bold text-neutral-900 dark:text-white">
          {t("home.categories")}
        </h2>
        <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-1">
          {CATEGORIES.map(({ key, emoji }) => (
            <Link
              key={key}
              href={`/menu?category=${key}`}
              className="flex shrink-0 flex-col items-center gap-1.5 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-neutral-100 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-neutral-900 dark:ring-neutral-800"
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-xs font-semibold whitespace-nowrap text-neutral-600 dark:text-neutral-300">
                {t(`categoryLabels.${key}`)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular picks */}
      {popularItems.length > 0 && (
        <section className="mt-6 px-4 pb-8 sm:px-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-neutral-900 dark:text-white">
              {t("home.popularPicks")}
            </h2>
            <Link
              href="/menu"
              className="flex items-center text-sm font-medium text-emerald-700 dark:text-emerald-400"
            >
              {t("home.viewFullMenu")} <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {popularItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
