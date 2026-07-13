"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdAnalytics, MdDeliveryDining, MdMenuBook, MdNotificationsNone, MdReceiptLong } from "react-icons/md";

const NAV_ITEMS = [
  { href: "/branch/orders", label: "Orders", icon: MdReceiptLong },
  { href: "/branch/menu", label: "Menu Management", icon: MdMenuBook },
  { href: "/branch/riders", label: "Riders", icon: MdDeliveryDining },
  { href: "/branch/analytics", label: "Analytics", icon: MdAnalytics },
];

export function BranchManagerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="hidden w-72 shrink-0 border-e border-border bg-surface p-4 md:flex md:flex-col md:gap-4">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2">
          <span className="brand-gradient flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white">
            B
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Branch Manager</p>
            <p className="truncate text-xs text-foreground-muted">F-10 Markaz Branch</p>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "border-accent bg-accent/10 text-foreground"
                    : "border-border bg-background text-foreground-muted hover:border-foreground-muted/50 hover:text-foreground"
                }`}
              >
                <Icon className="text-lg" />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-lg font-bold">F-10 Markaz Branch</h1>
              <p className="text-xs text-foreground-muted">Branch Manager Dashboard</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground-muted transition hover:border-accent/40 hover:text-accent"
                aria-label="Notifications"
              >
                <MdNotificationsNone className="text-xl" />
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm font-semibold text-foreground transition hover:border-accent/40"
                aria-label="Account menu"
              >
                <span className="brand-gradient flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white">
                  BM
                </span>
                <span className="hidden sm:inline">Manager</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
