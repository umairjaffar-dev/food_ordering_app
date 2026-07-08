/**
 * Decorative line-art for the hero banner — a skewer threaded with kebab
 * chunks over a grill grate with a couple of smoke curls. Kept intentionally
 * simple (a handful of strokes, no fills) so it reads as a soft background
 * texture rather than competing with the heading/CTA for attention.
 * `stroke="currentColor"` lets the parent set both color and opacity via
 * Tailwind classes; strokeWidth/linecap/linejoin match lucide-react's
 * defaults so it feels like part of the same icon language, not a foreign
 * asset. `aria-hidden` because it's purely decorative — screen readers
 * should skip straight past it to the actual hero text.
 */
export function GrillSkewerIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="88" x2="88" y2="12" />
      <circle cx="90" cy="10" r="3" fill="currentColor" stroke="none" />
      <rect x="24" y="58" width="16" height="16" rx="4" transform="rotate(-45 32 66)" />
      <rect x="42" y="40" width="16" height="16" rx="4" transform="rotate(-45 50 48)" />
      <rect x="60" y="22" width="16" height="16" rx="4" transform="rotate(-45 68 30)" />
      <line x1="6" y1="92" x2="28" y2="92" />
      <line x1="6" y1="98" x2="24" y2="98" />
      <path d="M14 86c-3-4-3-8 0-11" />
      <path d="M22 90c-2-5 1-9 3-12" />
    </svg>
  );
}
