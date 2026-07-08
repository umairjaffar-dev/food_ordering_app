"use client";

import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchMenuItemsByBranch } from "@/lib/mock-data/api";
import { useBranchStore } from "@/store/branch-store";
import { useUiStore } from "@/store/ui-store";
import { useTranslation } from "@/lib/i18n";
import { MenuItemCard } from "@/components/customer/MenuItemCard";
import { MenuGridSkeleton } from "@/components/customer/MenuItemCardSkeleton";
import { GrillSkewerIllustration } from "@/components/shared/GrillSkewerIllustration";
import { EmptyState } from "@/components/shared/EmptyState";
import { CATEGORY_ICONS } from "@/lib/category-icons";
import type { MenuCategory } from "@/types/menu";

const CATEGORIES: MenuCategory[] = ["BBQ", "FAST_FOOD", "DRINKS", "DESSERTS", "RICE"];

export function HomeStorefront() {
  const { t } = useTranslation();
  const selectedBranchId = useBranchStore((state) => state.selectedBranchId);
  const selectedBranchName = useBranchStore((state) => state.selectedBranchName);
  const openBranchModal = useUiStore((state) => state.openBranchModal);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["menu-items", selectedBranchId],
    queryFn: () => fetchMenuItemsByBranch(selectedBranchId as string),
    enabled: Boolean(selectedBranchId),
  });

  if (!selectedBranchId) {
    return (
      <EmptyState
        icon={MapPin}
        title={t("home.noBranchTitle")}
        message={t("home.noBranchSubtitle")}
        action={{ label: t("home.selectBranch"), onClick: openBranchModal }}
      />
    );
  }

  const popularItems = items.filter((item) => item.isAvailable).slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl">
      {/* Hero */}
      <section className="hero-glow relative mx-4 mt-4 overflow-hidden rounded-3xl border border-border px-6 py-8 sm:mx-6 sm:px-10 sm:py-12">
        <div className="relative z-10 max-w-md">
          <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-accent-secondary">
            <MapPin size={14} /> {t("home.deliverFrom")} {selectedBranchName}
          </p>
          {/* Heading in the display font at its heaviest loaded weight (700)
              vs. subtext at a noticeably smaller size + muted color — the
              two together carry the visual hierarchy so the eye lands on
              the heading first. */}
          <h1 className="font-display text-2xl font-bold text-foreground sm:text-4xl">
            {t("home.heroTitle")}
          </h1>
          <p className="mt-2 max-w-xs text-xs text-foreground-muted sm:text-sm">
            {t("home.heroSubtitle")}
          </p>
          <Link
            href="/menu"
            className="brand-gradient mt-5 inline-flex items-center gap-1 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-black/30 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-black/50 active:scale-95"
          >
            {t("home.viewFullMenu")} <ChevronRight size={16} />
          </Link>
        </div>
        <GrillSkewerIllustration className="pointer-events-none absolute -inset-e-6 -top-6 h-40 w-40 rotate-6 text-accent-secondary opacity-15 select-none sm:h-56 sm:w-56" />
      </section>

      {/* Categories */}
      <section className="mt-6 px-4 sm:px-6">
        <h2 className="mb-3 text-base font-bold text-foreground">{t("home.categories")}</h2>
        {/* Plain links, not a stateful filter, so there's no "active" tab
            here (the concept doesn't apply on an entry-point page) — plain
            focusable <Link>s with a visible focus ring are enough for
            keyboard/screen-reader access; no extra ARIA role needed since
            this is just a scrollable list of links, not a widget. */}
        <div
          aria-label={t("home.categories")}
          className="scrollbar-hide flex gap-3 overflow-x-auto pb-1"
        >
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            return (
              <Link
                key={category}
                href={`/menu?category=${category}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold whitespace-nowrap text-foreground-muted transition-colors hover:border-foreground-muted/60 hover:text-foreground active:scale-95 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-secondary/12 text-accent-secondary">
                  <Icon size={15} />
                </span>
                {t(`categoryLabels.${category}`)}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular picks */}
      {(isLoading || popularItems.length > 0) && (
        <section className="mt-6 px-4 pb-8 sm:px-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-foreground">{t("home.popularPicks")}</h2>
            <Link href="/menu" className="flex items-center text-sm font-medium text-accent">
              {t("home.viewFullMenu")} <ChevronRight size={16} />
            </Link>
          </div>
          {isLoading ? (
            <MenuGridSkeleton count={6} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {popularItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
