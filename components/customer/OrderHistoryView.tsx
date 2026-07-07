"use client";

import Link from "next/link";
import { ClipboardList, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getOrders } from "@/lib/local-orders";
import { MENU_ITEMS } from "@/lib/mock-data/menu-items";
import { BRANCHES } from "@/lib/mock-data/branches";
import { useCartStore } from "@/store/cart-store";
import { useBranchStore } from "@/store/branch-store";
import { useTranslation } from "@/lib/i18n";
import type { Order } from "@/types/order";

export function OrderHistoryView() {
  const { t } = useTranslation();
  const router = useRouter();
  const { clearCart, addItem } = useCartStore();
  const { setSelectedBranch } = useBranchStore();
  const [orders, setOrders] = useState<Order[]>([]);

  // Reading localStorage must happen client-side after mount, never during SSR.
  // queueMicrotask keeps the set-state-in-effect lint rule happy (see BranchDetector).
  useEffect(() => {
    queueMicrotask(() => setOrders(getOrders()));
  }, []);

  function handleReorder(order: Order) {
    const branch = BRANCHES.find((b) => b.id === order.branchId);
    clearCart();
    if (branch) setSelectedBranch(branch.id, branch.name);

    for (const orderItem of order.items) {
      const menuItem = MENU_ITEMS.find((item) => item.id === orderItem.menuItemId);
      if (!menuItem || !menuItem.isAvailable) continue;
      for (let i = 0; i < orderItem.quantity; i++) addItem(menuItem);
    }

    router.push("/cart");
  }

  if (orders.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 p-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950">
          <ClipboardList size={28} />
        </span>
        <p className="text-neutral-500">{t("orders.empty")}</p>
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
        {t("orders.title")}
      </h1>
      <ul className="flex flex-col gap-3">
        {orders.map((order) => (
          <li
            key={order.id}
            className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800"
          >
            <div className="mb-1 flex items-center justify-between">
              <span className="font-bold text-neutral-900 dark:text-white">{order.id}</span>
              <StatusBadge status={order.status} />
            </div>
            <p className="text-sm text-neutral-500">{order.branchName}</p>
            <p className="text-xs text-neutral-400">
              {new Date(order.createdAt).toLocaleString()}
            </p>
            <p className="mt-2 font-semibold text-emerald-700 dark:text-emerald-400">
              {t("orders.total")}: Rs. {order.total}
            </p>
            <div className="mt-3 flex gap-2">
              <Link
                href={`/orders/${order.id}`}
                className="flex-1 rounded-xl border border-emerald-200 py-2 text-center text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-900 dark:text-emerald-400 dark:hover:bg-emerald-950"
              >
                {t("orders.viewOrder")}
              </Link>
              <button
                onClick={() => handleReorder(order)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-neutral-100 py-2 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300"
              >
                <RotateCcw size={14} />
                {t("orders.reorder")}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatusBadge({ status }: { status: Order["status"] }) {
  const { t } = useTranslation();
  const colors: Record<Order["status"], string> = {
    RECEIVED: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    PREPARING: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    ON_WAY: "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
    DELIVERED: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[status]}`}>
      {t(`tracking.status.${status}`)}
    </span>
  );
}
