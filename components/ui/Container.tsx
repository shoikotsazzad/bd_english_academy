import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/** Small gold label above a heading, with a short rule (Northfield-style). */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-[10.5px] font-semibold tracking-[0.14em] uppercase sm:text-xs ${light ? "text-gold" : "text-gold-ink"}`}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow, heading, text, align = "left", light = false, as: As = "h2", action,
}: {
  eyebrow?: string; heading: string; text?: string; align?: "left" | "center"; light?: boolean; as?: "h1" | "h2"; action?: ReactNode;
}) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-3 sm:gap-4 ${center ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <As className={`mt-2 font-display text-[1.4rem] leading-tight font-semibold tracking-tight text-balance sm:text-4xl ${light ? "text-white" : "text-brand-deep"}`}>
          {heading}
        </As>
        <span aria-hidden className={`mt-2.5 block h-0.5 w-10 sm:mt-4 sm:w-12 rounded-full bg-gold ${center ? "mx-auto" : ""}`} />
        {text && <p className={`mt-2.5 text-[13px] leading-relaxed sm:mt-4 sm:text-base ${light ? "text-white/80" : "text-muted"}`}>{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Page banner used at the top of inner pages. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-lavender-50">
      <div aria-hidden className="absolute -top-24 -right-24 h-48 w-48 rounded-full border-[14px] border-gold/25 sm:h-72 sm:w-72 sm:border-[18px]" />
      <div aria-hidden className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-lavender" />
      <Container className="relative py-6 sm:py-16">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-2 max-w-3xl font-display text-[1.6rem] leading-tight font-semibold tracking-tight text-balance text-brand-deep sm:text-5xl">{title}</h1>
        {text && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:mt-4 sm:text-lg">{text}</p>}
        {children}
      </Container>
    </section>
  );
}
