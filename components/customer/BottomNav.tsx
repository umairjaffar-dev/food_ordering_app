"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, ShoppingCart, ClipboardList, User } from "lucide-react";
import { useCartStore, getCartItemCount } from "@/store/cart-store";
import { useTranslation } from "@/lib/i18n";

/**
 * iOS/Android-app-style fixed tab bar, shown only below the `md` breakpoint —
 * on tablet/desktop the same destinations live in the Header's nav instead
 * (see Header.tsx's `hidden md:flex` nav).
 */
export function BottomNav() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const items = useCartStore((state) => state.items);
  const itemCount = getCartItemCount(items);

  const tabs = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/menu", label: t("nav.menu"), icon: UtensilsCrossed },
    { href: "/cart", label: t("nav.cart"), icon: ShoppingCart, badge: itemCount },
    { href: "/orders", label: t("nav.orders"), icon: ClipboardList },
    { href: "/account", label: t("nav.account"), icon: User },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-20 border-t border-neutral-100 bg-white/95 backdrop-blur md:hidden dark:border-neutral-800 dark:bg-neutral-950/95"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto flex max-w-6xl items-stretch justify-between px-1">
        {tabs.map(({ href, label, icon: Icon, badge }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={`relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition ${
                  isActive ? "text-emerald-600 dark:text-emerald-400" : "text-neutral-400"
                }`}
              >
                <span className="relative">
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                  {!!badge && (
                    <span className="absolute -end-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-600 px-1 text-[9px] font-semibold text-white">
                      {badge}
                    </span>
                  )}
                </span>
                {label}
                {isActive && (
                  <span className="absolute -top-px h-0.5 w-8 rounded-full bg-emerald-600" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
