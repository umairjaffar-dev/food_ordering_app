"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore, getCartSubtotal } from "@/store/cart-store";
import { useTranslation, pickLocalized } from "@/lib/i18n";

export function CartView() {
  const { t, language } = useTranslation();
  const { items, updateQuantity, removeItem } = useCartStore();
  const subtotal = getCartSubtotal(items);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 p-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950">
          <ShoppingBag size={28} />
        </span>
        <p className="text-neutral-500">{t("cart.empty")}</p>
        <Link
          href="/menu"
          className="brand-gradient rounded-full px-6 py-2.5 font-semibold text-white shadow-md shadow-emerald-200 transition active:scale-95 dark:shadow-none"
        >
          {t("cart.backToMenu")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6">
      <h1 className="mb-5 text-xl font-extrabold text-neutral-900 dark:text-white">
        {t("cart.title")}
      </h1>

      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.menuItemId}
            className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-800">
              <Image
                src={item.imageUrl}
                alt={pickLocalized(language, item.name, item.nameUr)}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-neutral-900 dark:text-white">
                {pickLocalized(language, item.name, item.nameUr)}
              </p>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                Rs. {item.price}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-1.5 py-1 dark:bg-emerald-950">
              <button
                onClick={() => updateQuantity(item.menuItemId, item.quantity - 1)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-700 shadow-sm transition active:scale-90 dark:bg-neutral-800 dark:text-emerald-400"
                aria-label="Decrease quantity"
              >
                <Minus size={13} />
              </button>
              <span className="w-4 text-center text-sm font-bold text-emerald-800 dark:text-emerald-300">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.menuItemId, item.quantity + 1)}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-emerald-700 shadow-sm transition active:scale-90 dark:bg-neutral-800 dark:text-emerald-400"
                aria-label="Increase quantity"
              >
                <Plus size={13} />
              </button>
            </div>

            <button
              onClick={() => removeItem(item.menuItemId)}
              className="shrink-0 rounded-full p-2 text-neutral-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950"
              aria-label={t("cart.remove")}
            >
              <Trash2 size={16} />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
        <span className="font-semibold text-neutral-600 dark:text-neutral-300">
          {t("cart.subtotal")}
        </span>
        <span className="text-lg font-extrabold text-neutral-900 dark:text-white">
          Rs. {subtotal}
        </span>
      </div>

      <Link
        href="/checkout"
        className="brand-gradient mt-4 block rounded-2xl py-3.5 text-center font-bold text-white shadow-md shadow-emerald-200 transition active:scale-[0.98] dark:shadow-none"
      >
        {t("cart.checkout")}
      </Link>
    </div>
  );
}
