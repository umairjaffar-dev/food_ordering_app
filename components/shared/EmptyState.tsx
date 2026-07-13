import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface EmptyStateAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

/**
 * One shared visual pattern (icon badge + title + message + optional CTA)
 * for every "nothing to show here" screen — empty cart, no search/category
 * results, no branch selected yet. Before this, each page hand-rolled its
 * own version with different icon colors/sizes/spacing, which is exactly
 * the kind of drift a consistency pass is supposed to catch.
 */
export function EmptyState({
  icon: Icon,
  title,
  message,
  action,
}: {
  icon: LucideIcon;
  title?: string;
  message: string;
  action?: EmptyStateAction;
}) {
  return (
    <div className="flex min-h-[50vh] w-full justify-center p-4 sm:p-8">
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
          <Icon size={28} />
        </span>
        <div className="w-full space-y-1">
          {title && <h2 className="text-h3 text-foreground">{title}</h2>}
          <p className="mx-auto text-sm text-foreground-muted sm:text-base">
            {message}
          </p>
        </div>
        {action &&
          (action.href ? (
            <Link
              href={action.href}
              className="brand-gradient rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-black/30 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-black/40 active:scale-95 sm:w-auto"
            >
              {action.label}
            </Link>
          ) : (
            <button
              onClick={action.onClick}
              className="brand-gradient rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-black/30 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-black/40 active:scale-95 sm:w-auto"
            >
              {action.label}
            </button>
          ))}
      </div>
    </div>
  );
}
