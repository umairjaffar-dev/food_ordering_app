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
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 p-4 sm:p-6">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4">
        <span className="brand-gradient flex h-12 w-12 items-center justify-center rounded-full text-white">
          <User size={22} />
        </span>
        <div className="min-w-0">
          <h1 className="text-h3 text-foreground">{t("account.title")}</h1>
          <p className="text-sm text-foreground-muted">{t("account.guest")}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
        <h2 className="flex items-center gap-1.5 font-semibold text-foreground">
          <MapPinned size={16} className="text-accent" />
          {t("account.savedAddresses")}
        </h2>

        <ul className="flex flex-col gap-2">
          {addresses.map((address) => (
            <li
              key={address.id}
              className="flex items-center justify-between gap-2 rounded-xl bg-background px-4 py-2.5"
            >
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">{address.label}</span>
              <button
                onClick={() => removeAddress(address.id)}
                className="shrink-0 rounded-full p-1.5 text-foreground-muted transition hover:bg-danger/10 hover:text-danger"
                aria-label={t("cart.remove")}
              >
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleAdd} className="flex flex-col gap-2 sm:flex-row">
          <input
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
            placeholder={t("checkout.address")}
            className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition placeholder:text-foreground-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
          <button
            type="submit"
            className="brand-gradient inline-flex items-center justify-center gap-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition active:scale-95 sm:shrink-0"
          >
            <Plus size={16} />
            {t("account.addAddress")}
          </button>
        </form>
      </div>
    </div>
  );
}
