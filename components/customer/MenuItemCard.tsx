"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Minus, UtensilsCrossed } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useTranslation, pickLocalized } from "@/lib/i18n";
import type { MenuItem } from "@/types/menu";

/** Compact food-app-style card used on both the home storefront and the full menu grid. */
export function MenuItemCard({ item }: { item: MenuItem }) {
  const { t, language } = useTranslation();
  const { items, addItem, updateQuantity } = useCartStore();
  const [imageFailed, setImageFailed] = useState(false);
  const quantity =
    items.find((cartItem) => cartItem.menuItemId === item.id)?.quantity ?? 0;
  const showImage = Boolean(item.imageUrl) && !imageFailed;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_4px_16px_-4px_rgba(0,0,0,0.55)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_10px_28px_-6px_rgba(0,0,0,0.7)]">
      <div className="relative aspect-4/3 w-full bg-background">
        {showImage ? (
          <Image
            src={item.imageUrl}
            alt={pickLocalized(language, item.name, item.nameUr)}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 25vw"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-background">
            <UtensilsCrossed size={28} className="text-foreground-muted" />
          </div>
        )}

        {!item.isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase backdrop-blur-sm">
              {t("menu.outOfStock")}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 space-y-3 p-2.5">
        <h3 className="text-sm font-semibold text-foreground">
          {pickLocalized(language, item.name, item.nameUr)}
        </h3>
        <p className="text-xs text-foreground-muted">
          {pickLocalized(language, item.description, item.descriptionUr)}
        </p>

        <div className="mt-1 flex items-center justify-between">
          <span className="text-sm font-bold text-accent">Rs. {item.price}</span>

          {!item.isAvailable ? null : quantity === 0 ? (
            <button
              onClick={() => addItem(item)}
              className="brand-gradient flex h-7 w-7 items-center justify-center rounded-full text-white shadow-sm transition active:scale-90"
              aria-label="Add to cart"
            >
              <Plus size={16} />
            </button>
          ) : (
            <div className="flex items-center gap-1.5 rounded-full border border-border bg-background px-1 py-0.5">
              <button
                onClick={() => updateQuantity(item.id, quantity - 1)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-surface text-foreground shadow-sm transition active:scale-90"
                aria-label="Decrease quantity"
              >
                <Minus size={13} />
              </button>
              <span className="w-4 text-center text-xs font-bold text-foreground">
                {quantity}
              </span>
              <button
                onClick={() => addItem(item)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-surface text-foreground shadow-sm transition active:scale-90"
                aria-label="Increase quantity"
              >
                <Plus size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
