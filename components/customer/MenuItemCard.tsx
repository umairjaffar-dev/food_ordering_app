"use client";

import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useTranslation, pickLocalized } from "@/lib/i18n";
import type { MenuItem } from "@/types/menu";

/** Compact food-app-style card used on both the home storefront and the full menu grid. */
export function MenuItemCard({ item }: { item: MenuItem }) {
  const { t, language } = useTranslation();
  const { items, addItem, updateQuantity } = useCartStore();
  const quantity =
    items.find((cartItem) => cartItem.menuItemId === item.id)?.quantity ?? 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-neutral-900 dark:ring-neutral-800">
      <div className="relative h-28 w-full bg-neutral-100 sm:h-32 dark:bg-neutral-800">
        <Image
          src={item.imageUrl}
          alt={pickLocalized(language, item.name, item.nameUr)}
          fill
          className={`object-cover transition group-hover:scale-105 ${!item.isAvailable ? "opacity-50 grayscale" : ""}`}
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {!item.isAvailable && (
          <span className="absolute inset-s-2 top-2 rounded-full bg-neutral-900/80 px-2 py-0.5 text-[10px] font-semibold text-white">
            {t("menu.outOfStock")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-2.5 space-y-3">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
          {pickLocalized(language, item.name, item.nameUr)}
        </h3>
        <p className="text-xs text-neutral-400">
          {pickLocalized(language, item.description, item.descriptionUr)}
        </p>

        <div className="mt-1 flex items-center justify-between">
          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
            Rs. {item.price}
          </span>

          {!item.isAvailable ? null : quantity === 0 ? (
            <button
              onClick={() => addItem(item)}
              className="brand-gradient flex h-7 w-7 items-center justify-center rounded-full text-white shadow-sm transition active:scale-90"
              aria-label="Add to cart"
            >
              <Plus size={16} />
            </button>
          ) : (
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-1 py-0.5 dark:bg-emerald-950">
              <button
                onClick={() => updateQuantity(item.id, quantity - 1)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-700 shadow-sm transition active:scale-90 dark:bg-neutral-800 dark:text-emerald-400"
                aria-label="Decrease quantity"
              >
                <Minus size={13} />
              </button>
              <span className="w-4 text-center text-xs font-bold text-emerald-800 dark:text-emerald-300">
                {quantity}
              </span>
              <button
                onClick={() => addItem(item)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-700 shadow-sm transition active:scale-90 dark:bg-neutral-800 dark:text-emerald-400"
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
