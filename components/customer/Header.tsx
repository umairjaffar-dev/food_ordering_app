"use client";

import Link from "next/link";
import { ShoppingCart, MapPin, ChevronDown } from "lucide-react";
import { useCartStore, getCartItemCount } from "@/store/cart-store";
import { useBranchStore } from "@/store/branch-store";
import { useUiStore } from "@/store/ui-store";
import { useTranslation } from "@/lib/i18n";
import { LanguageToggle } from "@/components/shared/LanguageToggle";

export function Header() {
  const { t } = useTranslation();
  const items = useCartStore((state) => state.items);
  const { selectedBranchName } = useBranchStore();
  const openBranchModal = useUiStore((state) => state.openBranchModal);
  const itemCount = getCartItemCount(items);

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-100 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-1.5 text-lg font-extrabold">
          <span className="brand-gradient flex h-8 w-8 items-center justify-center rounded-xl text-white">
            🍗
          </span>
          <span className="hidden text-emerald-700 sm:inline dark:text-emerald-400">
            {t("common.appName")}
          </span>
        </Link>

        <button
          onClick={openBranchModal}
          className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-start transition hover:border-emerald-300 hover:bg-emerald-50 sm:max-w-xs dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800"
        >
          <MapPin size={16} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span className="min-w-0 flex-1 truncate text-sm font-medium text-neutral-700 dark:text-neutral-200">
            {selectedBranchName ?? t("home.selectBranch")}
          </span>
          <ChevronDown size={16} className="shrink-0 text-neutral-400" />
        </button>

        <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
          <Link href="/menu" className="text-neutral-600 transition hover:text-emerald-700 dark:text-neutral-300">
            {t("nav.menu")}
          </Link>
          <Link href="/orders" className="text-neutral-600 transition hover:text-emerald-700 dark:text-neutral-300">
            {t("nav.orders")}
          </Link>
          <Link href="/account" className="text-neutral-600 transition hover:text-emerald-700 dark:text-neutral-300">
            {t("nav.account")}
          </Link>
        </nav>

        <Link
          href="/cart"
          className="relative hidden shrink-0 rounded-full p-2 text-neutral-600 transition hover:bg-emerald-50 hover:text-emerald-700 md:inline-flex dark:text-neutral-300 dark:hover:bg-emerald-950"
        >
          <ShoppingCart size={20} />
          {itemCount > 0 && (
            <span className="absolute -end-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-semibold text-white">
              {itemCount}
            </span>
          )}
        </Link>

        <LanguageToggle />
      </div>
    </header>
  );
}
