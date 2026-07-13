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
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 text-lg font-extrabold"
        >
          <span className="brand-gradient flex h-8 w-8 items-center justify-center rounded-xl text-white">
            🍗
          </span>
          <span className="hidden text-foreground sm:inline">
            {t("common.appName")}
          </span>
        </Link>

        <button
          onClick={openBranchModal}
          className="flex min-w-fit flex-1 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-start transition hover:border-accent/40 hover:bg-accent/5 sm:max-w-sm"
        >
          <MapPin size={16} className="shrink-0 text-accent" />
          <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
            {selectedBranchName ?? t("home.selectBranch")}
          </span>
          <ChevronDown size={16} className="shrink-0 text-foreground-muted" />
        </button>

        <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
          <Link
            href="/menu"
            className="text-foreground-muted transition hover:text-accent"
          >
            {t("nav.menu")}
          </Link>
          <Link
            href="/orders"
            className="text-foreground-muted transition hover:text-accent"
          >
            {t("nav.orders")}
          </Link>
          <Link
            href="/account"
            className="text-foreground-muted transition hover:text-accent"
          >
            {t("nav.account")}
          </Link>
        </nav>

        <Link
          href="/cart"
          className="relative hidden shrink-0 rounded-full p-2 text-foreground-muted transition hover:bg-accent/10 hover:text-accent md:inline-flex"
        >
          <ShoppingCart size={20} />
          {itemCount > 0 && (
            <span className="absolute -inset-e-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
              {itemCount}
            </span>
          )}
        </Link>

        <LanguageToggle />
      </div>
    </header>
  );
}
