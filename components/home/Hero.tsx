import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { home } from "@/data/content";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { ContactButtons } from "@/components/site/ContactButtons";

const h = home.hero;

export function Hero() {
  const students = site.stats.find((s) => s.icon === "users");
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-lavender-50 to-white">
      <div aria-hidden className="absolute top-0 right-0 hidden h-full w-[46%] rounded-bl-[4rem] bg-lavender lg:block" />
      <Container className="relative grid items-center gap-6 pt-5 pb-20 sm:gap-8 sm:pt-12 sm:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-16 lg:pb-36">
        <div className="animate-slide-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-deep ring-1 ring-brand/20 sm:px-3.5 sm:py-1.5 sm:text-sm">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-light opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            {h.badge}
          </span>
          <p className="mt-4 text-[11px] font-semibold tracking-[0.14em] text-gold-ink uppercase sm:mt-5 sm:text-xs">{h.eyebrow}</p>
          <h1 className="mt-2 font-display text-[1.85rem] leading-[1.08] font-semibold tracking-tight text-brand-deep sm:mt-3 sm:text-6xl lg:text-[4.1rem]">
            {h.headline}
            <span className="block text-brand">{h.headlineAccent}</span>
          </h1>
          <span aria-hidden className="mt-4 block h-0.5 w-12 rounded-full bg-gold sm:mt-6 sm:w-14" />
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-lg">{h.text}</p>
          <ContactButtons className="mt-5 sm:mt-8" />
          <Link href={h.link.href} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand sm:mt-4 hover:gap-2.5 hover:underline">
            {h.link.label}<ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          {students && (
            <div className="mt-2 flex items-center gap-3 sm:mt-6">
              <div className="flex -space-x-2" aria-hidden>
                {["bg-brand", "bg-brand-deep", "bg-brand-light", "bg-night"].map((c, i) => (
                  <span key={c} className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white sm:h-10 sm:w-10 sm:text-xs ${c}`}>{["S", "A", "M", "R"][i]}</span>
                ))}
              </div>
              <p className="text-xs text-muted sm:text-sm">Join <span className="font-semibold text-ink">{students.value.toLocaleString("en-US")}{students.suffix}</span> students<br className="hidden sm:block" /> trained in Mirpur 10</p>
            </div>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-lg animate-pop-in lg:max-w-none" style={{ animationDelay: "120ms" }}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] sm:aspect-[4/3] bg-lavender shadow-2xl shadow-brand/25 sm:rounded-[2rem] lg:aspect-[5/4]">
            {h.image ? (
              <Image src={h.image} alt={h.imageAlt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            ) : (
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-brand to-brand-light">
                <Image src={site.logoMark} alt="" width={256} height={256} priority className="absolute right-6 bottom-4 h-40 w-40 opacity-25 brightness-0 invert" />
              </div>
            )}
          </div>
          <div className="absolute -bottom-5 left-3 flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 shadow-xl ring-1 ring-line sm:-bottom-6 sm:-left-6 sm:px-4 sm:py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender text-brand-deep sm:h-11 sm:w-11"><MapPin className="h-5 w-5" aria-hidden /></span>
            <span><span className="block text-sm font-bold text-ink sm:text-base">{h.photoCard.title}</span><span className="text-xs text-muted">{h.photoCard.text}</span></span>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Four highlight boxes overlapping the bottom of the hero. 2 columns on phones. */
export function Highlights() {
  return (
    <Container className="relative z-10 -mt-10 sm:-mt-12 lg:-mt-20">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-[0_24px_60px_-30px_rgba(27,31,59,0.35)] sm:rounded-3xl ring-1 ring-line lg:grid-cols-4">
        {home.highlights.map((it, i) => (
          <li key={it.title} className="flex items-center gap-2.5 bg-white p-3 sm:flex-row sm:items-start sm:gap-4 sm:p-6">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12 ${i % 2 ? "bg-lavender text-brand-deep" : "bg-brand text-white"}`}><Icon name={it.icon} className="h-5 w-5" /></span>
            <span>
              <span className="block text-[13px] leading-tight font-semibold text-ink sm:text-base">{it.title}</span>
              <span className="mt-0.5 hidden text-xs leading-snug text-muted sm:block sm:text-sm">{it.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </Container>
  );
}
