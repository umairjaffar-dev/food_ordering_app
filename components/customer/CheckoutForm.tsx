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
  { ssr: false, loading: () => <div className="h-70 w-full rounded-xl bg-background" /> }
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
    return <p className="p-8 text-center text-foreground-muted">{t("cart.empty")}</p>;
  }

  return (
    <div className="mx-auto w-full max-w-5xl p-4 sm:p-6">
      <h1 className="text-h3 mb-5 text-foreground">{t("checkout.title")}</h1>

      <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4">
          <Field label={t("checkout.customerName")} error={errors.customerName}>
            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </Field>

          <Field label={t("checkout.phone")} error={errors.customerPhone}>
            <input
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="03001234567"
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition placeholder:text-foreground-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </Field>

          <Field label={t("checkout.address")} error={errors.addressText}>
            <textarea
              value={addressText}
              onChange={(e) => setAddressText(e.target.value)}
              rows={2}
                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition placeholder:text-foreground-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </Field>
        </div>

          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="mb-2 text-sm font-semibold text-foreground">{t("checkout.pinDrop")}</p>
            <LocationPickerMap
              center={{ lat: branch?.lat ?? pin.lat, lng: branch?.lng ?? pin.lng }}
              markerPosition={pin}
              onPick={setPin}
            />
          </div>

          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="mb-2 text-sm font-semibold text-foreground">
              {t("checkout.paymentMethod")}
            </p>
            <div className="flex flex-col gap-2">
              <label
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 transition ${
                  paymentMethod === "COD"
                    ? "border-accent bg-accent/10"
                    : "border-border bg-background"
                }`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="accent-accent"
                />
                <span className="text-sm font-medium text-foreground">{t("checkout.cod")}</span>
              </label>
              <label className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-foreground-muted">
                <input type="radio" disabled />
                <span className="text-sm">
                  {t("checkout.card")}{" "}
                  <span className="text-xs">{t("checkout.cardComingSoon")}</span>
                </span>
              </label>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-border bg-surface p-4 lg:sticky lg:top-[calc(var(--header-h)+1rem)] lg:h-fit">
          <p className="mb-2 font-semibold text-foreground">
            {t("checkout.orderSummary")}
          </p>
          <ul className="mb-3 flex flex-col gap-1 text-sm text-foreground-muted">
            {items.map((item) => (
              <li key={item.menuItemId} className="flex items-start justify-between gap-3">
                <span className="min-w-0 flex-1">
                  {pickLocalized(language, item.name, item.nameUr)} × {item.quantity}
                </span>
                <span className="shrink-0 whitespace-nowrap">Rs. {item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-border pt-2 text-sm text-foreground-muted">
            <span>{t("cart.subtotal")}</span>
            <span className="whitespace-nowrap">Rs. {subtotal}</span>
          </div>
          <div className="flex justify-between text-sm text-foreground-muted">
            <span>{t("checkout.deliveryFee")}</span>
            <span className="whitespace-nowrap">Rs. {DELIVERY_FEE}</span>
          </div>
          <div className="mt-1 flex justify-between border-t border-border pt-2 font-bold text-foreground">
            <span>{t("checkout.total")}</span>
            <span className="whitespace-nowrap">Rs. {total}</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="brand-gradient mt-4 w-full rounded-2xl py-3.5 font-bold text-white shadow-md shadow-black/30 transition active:scale-[0.98] disabled:opacity-50"
          >
            {t("checkout.placeOrder")}
          </button>
        </aside>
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
      <span className="text-sm font-semibold text-foreground">{label}</span>
      {children}
      {error && <span className="text-sm text-danger">{error}</span>}
    </label>
  );
}
