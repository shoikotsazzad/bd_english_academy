import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/** Accessible accordion built on <details>/<summary>: works with keyboard, screen readers and without JS. */
export function Accordion({ items, defaultOpen = -1, numbered = false }: { items: { title: string; body: ReactNode }[]; defaultOpen?: number; numbered?: boolean }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-line sm:rounded-3xl">
      {items.map((it, i) => (
        <details key={it.title} open={i === defaultOpen} className="group">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 py-3 text-left text-sm font-semibold sm:min-h-14 sm:gap-4 sm:py-4 sm:text-base text-ink transition hover:bg-lavender-50 focus-visible:bg-lavender-50 focus-visible:outline-none sm:px-6 [&::-webkit-details-marker]:hidden">
            {numbered && <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lavender text-sm font-bold text-brand-deep group-open:bg-brand group-open:text-white">{i + 1}</span>}
            <span className="flex-1">{it.title}</span>
            <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-180" aria-hidden />
          </summary>
          <div className={`animate-fade-in px-4 pb-4 text-sm text-muted sm:px-6 sm:pb-5 sm:text-base ${numbered ? "sm:pl-[4.5rem]" : ""}`}>{it.body}</div>
        </details>
      ))}
    </div>
  );
}
