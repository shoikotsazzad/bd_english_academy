import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Navigation } from "lucide-react";
import { home } from "@/data/content";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { MapView } from "@/components/map/MapView";
import { ContactButtons } from "@/components/site/ContactButtons";

/** Dark statistics strip with animated counters. */
export function StatsStrip() {
  return (
    <section aria-label="Academy in numbers" className="mt-8 bg-night text-white sm:mt-20">
      <Container>
        <ul className="grid grid-cols-2 divide-white/10 py-3 sm:py-10 lg:grid-cols-4 lg:divide-x">
          {site.stats.map((s) => (
            <li key={s.label} className="flex items-center gap-2.5 px-1 py-2.5 sm:gap-4 sm:px-2 sm:py-4 lg:justify-center lg:px-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold sm:h-12 sm:w-12 sm:rounded-2xl"><Icon name={s.icon} className="h-5 w-5 sm:h-6 sm:w-6" /></span>
              <span>
                <span className="block font-display text-xl font-semibold sm:text-4xl"><CountUp value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} /></span>
                <span className="mt-0.5 block text-[10.5px] leading-snug text-white/75 sm:mt-1 sm:text-sm">{s.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function WhyChooseUs() {
  const w = home.why;
  return (
    <section className="pt-9 sm:pt-24">
      <Container>
        <Reveal><SectionHeading eyebrow={w.eyebrow} heading={w.heading} align="center" /></Reveal>
        <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-5 lg:grid-cols-3">
          {w.items.map((it, i) => (
            <Reveal as="li" key={it.title} delay={(i % 3) * 80}
              className="group flex items-center gap-2.5 rounded-2xl bg-white p-3 ring-1 sm:block sm:rounded-3xl sm:p-6 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-28px_rgba(59,62,171,0.5)] motion-reduce:hover:translate-y-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lavender text-brand-deep transition group-hover:bg-brand group-hover:text-white sm:h-12 sm:w-12 sm:rounded-2xl">
                <Icon name={it.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <h3 className="text-[13px] leading-tight font-semibold text-ink sm:mt-5 sm:text-lg">{it.title}</h3>
              <p className="mt-2 hidden text-sm leading-relaxed text-muted sm:block">{it.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Two-way contact block: WhatsApp chat + direct call, with a link to the free demo class. */
export function ContactCta() {
  const c = home.contact;
  return (
    <section className="py-9 sm:py-20">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-brand-deep to-brand px-4 py-6 text-white sm:rounded-[2rem] sm:px-12 sm:py-14">
          <span aria-hidden className="absolute -top-20 -right-10 h-64 w-64 rounded-full border-[12px] border-white/10" />
          <span aria-hidden className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-white/10" />
          <div className="relative flex flex-col gap-5 sm:gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[10.5px] font-semibold tracking-[0.14em] text-white/80 uppercase sm:text-xs">{c.eyebrow}</p>
              <h2 className="mt-2 font-display text-xl leading-tight font-semibold text-balance sm:mt-3 sm:text-4xl">{c.heading}</h2>
              <p className="mt-2 text-[13px] text-white/85 sm:mt-3 sm:text-lg">{c.text}</p>
            </div>
            <div className="shrink-0">
              <ContactButtons onDark />
              <Link href="/demo-class" className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white/90 sm:mt-3 hover:text-white hover:underline">
                Book a free demo class<ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Photo gallery of the academy (client photos). Swipe row on phones, editorial grid on desktop. */
export function Gallery() {
  const g = home.gallery;
  return (
    <section className="py-9 sm:py-24">
      <Container>
        <Reveal><SectionHeading eyebrow={g.eyebrow} heading={g.heading} text={g.text} /></Reveal>
        <ul className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-6 sm:gap-5 sm:overflow-visible sm:px-0">
          {g.photos.map((p, i) => (
            <Reveal as="li" key={p.src} delay={(i % 2) * 80}
              className={`relative aspect-[16/11] w-[78%] shrink-0 snap-center overflow-hidden rounded-2xl bg-lavender sm:aspect-auto sm:h-64 sm:w-auto sm:rounded-3xl lg:h-80 2xl:h-96 ${p.wide ? "sm:col-span-4" : "sm:col-span-2"}`}>
              <Image src={p.src} alt={p.alt} fill sizes={p.wide ? "(min-width: 640px) 66vw, 85vw" : "(min-width: 640px) 33vw, 85vw"}
                className="object-cover transition duration-500 hover:scale-[1.03] motion-reduce:hover:scale-100" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/75 to-transparent px-3 pt-8 pb-2.5 text-xs font-semibold text-white sm:px-4 sm:pt-10 sm:pb-3 sm:text-sm">{p.caption}</span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Small "coming soon" cards for results and teachers on the home page. */
export function SoonTeasers() {
  return (
    <section className="pb-4">
      <Container>
        <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-5">
          {home.soon.map((it, i) => (
            <Reveal as="li" key={it.href} delay={i * 80}>
              <Link href={it.href} className="group flex h-full items-center gap-3 rounded-2xl bg-white p-3 ring-1 sm:items-start sm:gap-4 ring-line transition hover:ring-brand/40 sm:rounded-3xl sm:p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lavender text-brand-deep sm:h-12 sm:w-12"><Icon name={it.icon} className="h-5 w-5" /></span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-ink sm:text-lg">{it.title}</span>
                    <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[11px] font-semibold text-gold-ink">Coming soon</span>
                  </span>
                  <span className="mt-1 hidden text-sm text-muted sm:block">{it.text}</span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-brand transition group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function VisitUs() {
  const v = home.visit;
  return (
    <section className="bg-lavender-50 py-9 sm:py-24">
      <Container className="grid items-stretch gap-5 sm:gap-8 lg:grid-cols-[1fr_1.15fr]">
        <Reveal className="flex flex-col">
          <SectionHeading eyebrow={v.eyebrow} heading={v.heading} text={v.text} />
          <ul className="mt-5 space-y-2.5 sm:mt-8 sm:space-y-4">
            <li className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-line sm:gap-4 sm:p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lavender text-brand-deep sm:h-11 sm:w-11"><MapPin className="h-5 w-5" aria-hidden /></span>
              <span><span className="block font-semibold text-ink">Address</span><span className="text-sm text-muted">{site.address.full}</span></span>
            </li>
            <li className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-line sm:gap-4 sm:p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lavender text-brand-deep sm:h-11 sm:w-11"><Clock className="h-5 w-5" aria-hidden /></span>
              <span className="flex-1">
                <span className="block font-semibold text-ink">Office hours</span>
                {site.hoursList.map((h) => (
                  <span key={h.label} className="flex justify-between gap-3 text-xs text-muted sm:gap-4 sm:text-sm"><span>{h.label}</span><span className="font-medium whitespace-nowrap text-ink">{h.value}</span></span>
                ))}
              </span>
            </li>
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:gap-3">
            <ButtonLink href={site.directionsUrl} size="lg" className="max-sm:min-h-11 max-sm:px-3 max-sm:text-sm"><Navigation className="h-4 w-4" aria-hidden />Get Directions</ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg" className="max-sm:min-h-11 max-sm:px-3 max-sm:text-sm">Contact details</ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={100} className="min-h-[200px] sm:min-h-[320px]">
          <MapView lat={site.geo.lat} lng={site.geo.lng} label={site.name} className="h-full min-h-[200px] sm:min-h-[320px]" />
        </Reveal>
      </Container>
    </section>
  );
}
