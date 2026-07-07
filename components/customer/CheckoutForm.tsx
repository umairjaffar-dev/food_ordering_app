"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore, getCartSubtotal } from "@/store/cart-store";
import { useBranchStore } from "@/store/branch-store";
import { useTranslation, pickLocalized } from "@/lib/i18n";
import { checkoutSchema } from "@/lib/validations/checkout.schema";
import { generateOrderId, saveOrder } from "@/lib/local-orders";
import { BRANCHES } from "@/lib/mock-data/branches";
import type { PaymentMethod } from "@/types/order";

const DELIVERY_FEE = 100;

// Leaflet reads `window` at import time, which doesn't exist during server
// rendering. `ssr: false` tells Next.js to only ever load this on the client.
const LocationPickerMap = dynamic(
  () => import("@/components/shared/LocationPickerMap").then((mod) => mod.LocationPickerMap),
  { ssr: false, loading: () => <div className="h-[280px] w-full rounded-xl bg-neutral-100 dark:bg-neutral-900" /> }
);

export function CheckoutForm() {
  const router = useRouter();
  const { t, language } = useTranslation();
  const { items, clearCart } = useCartStore();
  // RequireBranch already guarantees this is non-null before mounting this component.
  const { selectedBranchId, selectedBranchName } = useBranchStore();
  const branchId = selectedBranchId ?? "";
  const subtotal = getCartSubtotal(items);
  const total = subtotal + DELIVERY_FEE;

  const branch = useMemo(() => BRANCHES.find((b) => b.id === branchId), [branchId]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [addressText, setAddressText] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");
  const [pin, setPin] = useState({ lat: branch?.lat ?? 33.6844, lng: branch?.lng ?? 73.0479 });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const result = checkoutSchema.safeParse({
      customerName,
      customerPhone,
      addressText,
      lat: pin.lat,
      lng: pin.lng,
      paymentMethod,
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        fieldErrors[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const orderId = generateOrderId();
    saveOrder({
      id: orderId,
      branchId,
      branchName: selectedBranchName ?? branch?.name ?? "",
      items: items.map((item) => ({
        menuItemId: item.menuItemId,
        name: item.name,
        nameUr: item.nameUr,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal,
      deliveryFee: DELIVERY_FEE,
      total,
      paymentMethod: result.data.paymentMethod,
      address: { text: result.data.addressText, lat: result.data.lat, lng: result.data.lng },
      customerName: result.data.customerName,
      customerPhone: result.data.customerPhone,
      status: "RECEIVED",
      createdAt: new Date().toISOString(),
    });

    clearCart();
    router.push(`/orders/${orderId}`);
  }

  if (items.length === 0) {
    return <p className="p-8 text-center text-neutral-500">{t("cart.empty")}</p>;
  }

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6">
      <h1 className="mb-5 text-xl font-extrabold text-neutral-900 dark:text-white">
        {t("checkout.title")}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
          <Field label={t("checkout.customerName")} error={errors.customerName}>
            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:border-neutral-700 dark:bg-neutral-800"
            />
          </Field>

          <Field label={t("checkout.phone")} error={errors.customerPhone}>
            <input
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="03001234567"
              className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:border-neutral-700 dark:bg-neutral-800"
            />
          </Field>

          <Field label={t("checkout.address")} error={errors.addressText}>
            <textarea
              value={addressText}
              onChange={(e) => setAddressText(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:border-neutral-700 dark:bg-neutral-800"
            />
          </Field>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
          <p className="mb-2 text-sm font-semibold text-neutral-700 dark:text-neutral-200">
            {t("checkout.pinDrop")}
          </p>
          <LocationPickerMap
            center={{ lat: branch?.lat ?? pin.lat, lng: branch?.lng ?? pin.lng }}
            markerPosition={pin}
            onPick={setPin}
          />
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
          <p className="mb-2 text-sm font-semibold text-neutral-700 dark:text-neutral-200">
            {t("checkout.paymentMethod")}
          </p>
          <div className="flex flex-col gap-2">
            <label
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 transition ${
                paymentMethod === "COD"
                  ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-950"
                  : "border-neutral-200 dark:border-neutral-700"
              }`}
            >
              <input
                type="radio"
                checked={paymentMethod === "COD"}
                onChange={() => setPaymentMethod("COD")}
                className="accent-emerald-600"
              />
              <span className="text-sm font-medium">{t("checkout.cod")}</span>
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-neutral-100 px-3 py-2.5 text-neutral-400 dark:border-neutral-800">
              <input type="radio" disabled />
              <span className="text-sm">
                {t("checkout.card")}{" "}
                <span className="text-xs">{t("checkout.cardComingSoon")}</span>
              </span>
            </label>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
          <p className="mb-2 font-semibold text-neutral-700 dark:text-neutral-200">
            {t("checkout.orderSummary")}
          </p>
          <ul className="mb-3 flex flex-col gap-1 text-sm text-neutral-500">
            {items.map((item) => (
              <li key={item.menuItemId} className="flex justify-between">
                <span>
                  {pickLocalized(language, item.name, item.nameUr)} × {item.quantity}
                </span>
                <span>Rs. {item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-neutral-100 pt-2 text-sm dark:border-neutral-800">
            <span>{t("cart.subtotal")}</span>
            <span>Rs. {subtotal}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>{t("checkout.deliveryFee")}</span>
            <span>Rs. {DELIVERY_FEE}</span>
          </div>
          <div className="mt-1 flex justify-between border-t border-neutral-100 pt-2 font-bold text-neutral-900 dark:border-neutral-800 dark:text-white">
            <span>{t("checkout.total")}</span>
            <span>Rs. {total}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="brand-gradient rounded-2xl py-3.5 font-bold text-white shadow-md shadow-emerald-200 transition active:scale-[0.98] disabled:opacity-50 dark:shadow-none"
        >
          {t("checkout.placeOrder")}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">{label}</span>
      {children}
      {error && <span className="text-sm text-red-600">{error}</span>}
    </label>
  );
}
