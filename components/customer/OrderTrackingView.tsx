"use client";

import dynamic from "next/dynamic";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { getOrderById, updateOrderStatus } from "@/lib/local-orders";
import { BRANCHES } from "@/lib/mock-data/branches";
import { useTranslation, pickLocalized } from "@/lib/i18n";
import type { Order, OrderStatus } from "@/types/order";

const STATUS_STEPS: OrderStatus[] = ["RECEIVED", "PREPARING", "ON_WAY", "DELIVERED"];

const RiderTrackingMap = dynamic(
  () => import("@/components/shared/RiderTrackingMap").then((mod) => mod.RiderTrackingMap),
  { ssr: false, loading: () => <div className="h-[280px] w-full rounded-xl bg-neutral-100 dark:bg-neutral-900" /> }
);

export function OrderTrackingView({ orderId }: { orderId: string }) {
  const { t, language } = useTranslation();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  // 0 -> rider at branch, 1 -> rider at customer's door. Purely a UI simulation
  // until Step 9 wires this up to real Socket.io GPS broadcasts.
  const [riderProgress, setRiderProgress] = useState(0);

  useEffect(() => {
    queueMicrotask(() => setOrder(getOrderById(orderId)));
  }, [orderId]);

  useEffect(() => {
    if (order?.status !== "ON_WAY") return;

    const interval = setInterval(() => {
      setRiderProgress((prev) => Math.min(prev + 0.1, 1));
    }, 1500);

    return () => clearInterval(interval);
  }, [order?.status]);

  function simulateNextStatus() {
    if (!order) return;
    const currentIndex = STATUS_STEPS.indexOf(order.status);
    const nextStatus = STATUS_STEPS[currentIndex + 1];
    if (!nextStatus) return;

    updateOrderStatus(order.id, nextStatus);
    setOrder({ ...order, status: nextStatus });
    if (nextStatus === "ON_WAY") setRiderProgress(0);
  }

  if (order === undefined) return null;

  if (order === null) {
    return <p className="p-8 text-center text-neutral-500">Order not found.</p>;
  }

  const branch = BRANCHES.find((b) => b.id === order.branchId);
  const currentIndex = STATUS_STEPS.indexOf(order.status);
  const etaMinutes = Math.max(1, Math.round((1 - riderProgress) * 15));

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6">
      <h1 className="mb-1 text-xl font-extrabold text-neutral-900 dark:text-white">
        {t("tracking.orderId")} {order.id}
      </h1>
      <p className="mb-5 text-sm text-neutral-500">{order.branchName}</p>

      <ol className="mb-6 flex justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
        {STATUS_STEPS.map((step, index) => (
          <li key={step} className="flex flex-1 flex-col items-center gap-2 text-center">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition ${
                index < currentIndex
                  ? "brand-gradient text-white"
                  : index === currentIndex
                    ? "brand-gradient text-white ring-4 ring-emerald-100 dark:ring-emerald-950"
                    : "bg-neutral-100 text-neutral-400 dark:bg-neutral-800"
              }`}
            >
              {index < currentIndex ? <CheckCircle2 size={18} /> : index + 1}
            </div>
            <span
              className={`text-[11px] font-medium ${
                index <= currentIndex
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-neutral-400"
              }`}
            >
              {t(`tracking.status.${step}`)}
            </span>
          </li>
        ))}
      </ol>

      {order.status === "ON_WAY" && branch && (
        <div className="mb-5 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
          <RiderTrackingMap
            branchPos={{ lat: branch.lat, lng: branch.lng }}
            destinationPos={{ lat: order.address.lat, lng: order.address.lng }}
            riderPos={{
              lat: branch.lat + (order.address.lat - branch.lat) * riderProgress,
              lng: branch.lng + (order.address.lng - branch.lng) * riderProgress,
            }}
          />
          <p className="mt-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            {t("tracking.eta")}: ~{etaMinutes} min
          </p>
        </div>
      )}

      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
        <ul className="mb-3 flex flex-col gap-1 text-sm text-neutral-500">
          {order.items.map((item) => (
            <li key={item.menuItemId} className="flex justify-between">
              <span>
                {pickLocalized(language, item.name, item.nameUr)} × {item.quantity}
              </span>
              <span>Rs. {item.price * item.quantity}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-neutral-100 pt-2 font-bold text-neutral-900 dark:border-neutral-800 dark:text-white">
          <span>{t("checkout.total")}</span>
          <span>Rs. {order.total}</span>
        </div>
      </div>

      {order.status !== "DELIVERED" && (
        <button
          onClick={simulateNextStatus}
          className="mt-5 w-full rounded-2xl border border-dashed border-emerald-300 py-2.5 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950"
        >
          {t("tracking.simulateNext")}
        </button>
      )}
    </div>
  );
}
