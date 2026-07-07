"use client";

import { useState } from "react";
import { User, MapPinned, Plus, Trash2 } from "lucide-react";
import { useAddressesStore } from "@/store/addresses-store";
import { useTranslation } from "@/lib/i18n";

export function AccountView() {
  const { t } = useTranslation();
  const { addresses, addAddress, removeAddress } = useAddressesStore();
  const [newAddress, setNewAddress] = useState("");

  function handleAdd(event: React.FormEvent) {
    event.preventDefault();
    if (!newAddress.trim()) return;
    addAddress(newAddress.trim());
    setNewAddress("");
  }

  return (
    <div className="mx-auto max-w-2xl p-4 sm:p-6">
      <div className="mb-5 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
        <span className="brand-gradient flex h-12 w-12 items-center justify-center rounded-full text-white">
          <User size={22} />
        </span>
        <div>
          <h1 className="font-bold text-neutral-900 dark:text-white">{t("account.title")}</h1>
          <p className="text-sm text-neutral-500">{t("account.guest")}</p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 dark:bg-neutral-900 dark:ring-neutral-800">
        <h2 className="mb-3 flex items-center gap-1.5 font-semibold text-neutral-700 dark:text-neutral-200">
          <MapPinned size={16} className="text-emerald-600 dark:text-emerald-400" />
          {t("account.savedAddresses")}
        </h2>

        <ul className="mb-4 flex flex-col gap-2">
          {addresses.map((address) => (
            <li
              key={address.id}
              className="flex items-center justify-between rounded-xl bg-neutral-50 px-4 py-2.5 dark:bg-neutral-800"
            >
              <span className="text-sm">{address.label}</span>
              <button
                onClick={() => removeAddress(address.id)}
                className="rounded-full p-1.5 text-neutral-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950"
                aria-label={t("cart.remove")}
              >
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleAdd} className="flex gap-2">
          <input
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
            placeholder={t("checkout.address")}
            className="flex-1 rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:border-neutral-700 dark:bg-neutral-800"
          />
          <button
            type="submit"
            className="brand-gradient flex items-center gap-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition active:scale-95"
          >
            <Plus size={16} />
            {t("account.addAddress")}
          </button>
        </form>
      </div>
    </div>
  );
}
