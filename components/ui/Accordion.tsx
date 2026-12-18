import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/** Accessible accordion built on <details>/<summary>: works with keyboard, screen readers and without JS. */
export function Accordion({ items, defaultOpen = -1, numbered = false }: { items: { title: string; body: ReactNode }[]; defaultOpen?: number; numbered?: boolean }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl bg-white ring-1 ring-line">
      {items.map((it, i) => (
        <details key={it.title} open={i === defaultOpen} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 px-5 py-4 text-left font-semibold text-ink transition hover:bg-lavender-50 focus-visible:bg-lavender-50 focus-visible:outline-none sm:px-6 [&::-webkit-details-marker]:hidden">
            {numbered && <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lavender text-sm font-bold text-brand-deep group-open:bg-brand group-open:text-white">{i + 1}</span>}
            <span className="flex-1">{it.title}</span>
            <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-180" aria-hidden />
          </summary>
          <div className={`animate-fade-in px-5 pb-5 text-muted sm:px-6 ${numbered ? "sm:pl-[4.5rem]" : ""}`}>{it.body}</div>
        </details>
      ))}
    </div>
  );
}
