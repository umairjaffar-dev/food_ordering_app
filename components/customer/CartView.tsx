"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCartStore, getCartSubtotal } from "@/store/cart-store";
import { useTranslation, pickLocalized } from "@/lib/i18n";
import { EmptyState } from "@/components/shared/EmptyState";
import type { CartItem } from "@/types/cart";

export function CartView() {
  const { t } = useTranslation();
  const { items, updateQuantity, removeItem } = useCartStore();
  const subtotal = getCartSubtotal(items);

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        message={t("cart.empty")}
        action={{ label: t("cart.backToMenu"), href: "/menu" }}
      />
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 p-4 sm:p-6">
      <h1 className="text-h3 text-foreground">{t("cart.title")}</h1>

      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <CartLineItem
            key={item.menuItemId}
            item={item}
            onIncrease={() => updateQuantity(item.menuItemId, item.quantity + 1)}
            onDecrease={() => updateQuantity(item.menuItemId, item.quantity - 1)}
            onRemove={() => removeItem(item.menuItemId)}
          />
        ))}
      </ul>

      <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-4">
        <span className="font-semibold text-foreground-muted">{t("cart.subtotal")}</span>
        <span className="text-lg font-extrabold whitespace-nowrap text-foreground">Rs. {subtotal}</span>
      </div>

      <Link
        href="/checkout"
        className="brand-gradient block rounded-2xl py-3.5 text-center font-bold text-white shadow-md shadow-black/30 transition-all duration-200 hover:shadow-lg hover:shadow-black/40 active:scale-[0.98]"
      >
        {t("cart.checkout")}
      </Link>
    </div>
  );
}

function CartLineItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}) {
  const { t, language } = useTranslation();
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(item.imageUrl) && !imageFailed;

  return (
    <li className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface p-3 sm:flex-nowrap">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-background">
        {showImage ? (
          <Image
            src={item.imageUrl}
            alt={pickLocalized(language, item.name, item.nameUr)}
            fill
            className="object-cover"
            sizes="64px"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <UtensilsCrossed size={20} className="text-foreground-muted" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 basis-40">
        <p className="truncate font-semibold text-foreground">
          {pickLocalized(language, item.name, item.nameUr)}
        </p>
        <p className="text-sm font-medium whitespace-nowrap text-accent">Rs. {item.price}</p>
      </div>

      {/* Same neutral stepper treatment as MenuItemCard — accent is reserved
          for the price above and the primary CTAs, not this control. */}
      <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-1 py-0.5">
        <button
          onClick={onDecrease}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-surface text-foreground shadow-sm transition active:scale-90"
          aria-label="Decrease quantity"
        >
          <Minus size={13} />
        </button>
        <span className="w-4 text-center text-xs font-bold text-foreground">{item.quantity}</span>
        <button
          onClick={onIncrease}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-surface text-foreground shadow-sm transition active:scale-90"
          aria-label="Increase quantity"
        >
          <Plus size={13} />
        </button>
      </div>

      <button
        onClick={onRemove}
        className="shrink-0 rounded-full p-2 text-foreground-muted transition hover:bg-danger/10 hover:text-danger"
        aria-label={t("cart.remove")}
      >
        <Trash2 size={16} />
      </button>
    </li>
  );
}
