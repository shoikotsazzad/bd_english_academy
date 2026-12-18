import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "white" | "ghost" | "whatsapp";
type Size = "md" | "lg" | "sm";

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  const v = {
    primary: "bg-brand text-white hover:bg-brand-hover shadow-sm shadow-brand/20",
    gold: "bg-white text-brand-deep ring-1 ring-brand/20 hover:bg-lavender-50",
    outline: "border border-brand/30 bg-white text-brand-deep hover:border-brand hover:bg-lavender-50",
    white: "bg-white text-brand-deep hover:bg-lavender-50",
    ghost: "text-brand-deep hover:bg-lavender-50",
    whatsapp: "bg-[#1f8f4d] text-white hover:bg-[#187a40] shadow-sm shadow-[#1f8f4d]/25",
  }[variant];
  const s = { sm: "min-h-10 px-4 text-sm", md: "min-h-11 px-5 text-sm", lg: "min-h-12 px-6 text-base" }[size];
  return `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 disabled:pointer-events-none ${v} ${s} ${extra}`;
}

export function ButtonLink({
  href, children, variant = "primary", size = "md", className = "", external,
}: { href: string; children: ReactNode; variant?: Variant; size?: Size; className?: string; external?: boolean }) {
  const cls = buttonClass(variant, size, className);
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
        {children}
      </a>
    );
  }
  return <Link href={href} className={cls}>{children}</Link>;
}
