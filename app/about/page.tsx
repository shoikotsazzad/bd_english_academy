import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Target } from "lucide-react";
import { about } from "@/data/content";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow, PageHero, SectionHeading } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCta, StatsStrip } from "@/components/home/Sections";

export const metadata = buildMetadata("about");

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title={about.heading} text={about.sub}>
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:gap-3">
          <ButtonLink href="/courses" size="lg" className="max-sm:min-h-11 max-sm:px-3 max-sm:text-sm">Our Courses<ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
          <ButtonLink href="/demo-class" variant="outline" size="lg" className="max-sm:min-h-11 max-sm:px-3 max-sm:text-sm">Free Demo<span className="max-sm:hidden">&nbsp;Class</span></ButtonLink>
        </div>
      </PageHero>

      {/* Story */}
      <section className="py-9 sm:py-24">
        <Container className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="relative mx-auto w-full max-w-[16rem] sm:max-w-md lg:max-w-none">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-lavender">
              <span aria-hidden className="absolute -top-10 -right-10 h-56 w-56 rounded-full border-[12px] border-gold/60" />
              <Image src={site.logo} alt={`${site.name} logo`} width={480} height={480} priority className="relative w-4/5" />
            </div>
            <div className="absolute -right-2 -bottom-5 rounded-2xl bg-night px-4 py-3 sm:-bottom-6 sm:px-5 sm:py-4 text-white shadow-xl sm:-right-6">
              <p className="font-display text-2xl font-semibold text-gold sm:text-3xl">12+</p>
              <p className="text-sm text-white/80">years in Mirpur 10</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="Our story" heading={about.storyHeading} />
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85 sm:mt-6 sm:space-y-4 sm:text-lg">
              {about.story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="bg-lavender-50 py-9 sm:py-20">
        <Container className="grid gap-3 sm:gap-6 md:grid-cols-2">
          {[{ Icon: Target, title: "Our mission", text: about.mission, tone: "bg-brand text-white" }, { Icon: Eye, title: "Our vision", text: about.vision, tone: "bg-lavender text-brand-deep" }].map(({ Icon: I, title, text, tone }, i) => (
            <Reveal key={title} delay={i * 100} className="rounded-2xl bg-white p-4 ring-1 ring-line sm:rounded-3xl sm:p-9">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl ${tone}`}><I className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden /></span>
              <h2 className="mt-3 font-display text-lg font-semibold text-brand-deep sm:mt-5 sm:text-2xl">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/85 sm:mt-3 sm:text-lg">{text}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* Values */}
      <section className="py-9 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Our values" heading="What we believe in" align="center" /></Reveal>
          <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-5 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="rounded-2xl bg-white p-3 text-center ring-1 ring-line transition sm:rounded-3xl sm:p-6 hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-lavender text-brand-deep sm:h-14 sm:w-14"><Icon name={v.icon} className="h-5 w-5 sm:h-6 sm:w-6" /></span>
                <h3 className="mt-2 text-[13px] leading-tight font-semibold text-ink sm:mt-4 sm:text-base">{v.title}</h3>
                <p className="mt-1 text-xs text-muted sm:mt-2 sm:text-sm">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <StatsStrip />

      {/* Timeline */}
      <section className="py-9 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Our journey" heading="A short history" align="center" /></Reveal>
          <ol className="relative mx-auto mt-6 max-w-3xl sm:mt-12">
            <span aria-hidden className="absolute top-2 bottom-2 left-[1.125rem] w-0.5 sm:left-[1.375rem] bg-line sm:left-1/2 sm:-translate-x-1/2" />
            {about.timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 60} className={`relative flex gap-3 pb-4 last:pb-0 sm:w-1/2 sm:gap-5 sm:pb-10 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:flex-row-reverse sm:pr-10 sm:text-right"}`}>
                <span className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-4 sm:h-11 sm:w-11 ring-white sm:absolute sm:top-0 ${i % 2 ? "sm:-left-[1.375rem]" : "sm:-right-[1.375rem]"} ${i === about.timeline.length - 1 ? "bg-brand-deep text-white" : "bg-brand text-white"}`}>
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-current" />
                </span>
                <div className="flex-1 rounded-2xl bg-lavender-50 p-3 ring-1 ring-line sm:p-5">
                  <p className="font-display text-lg font-semibold text-gold-ink sm:text-2xl">{t.year}</p>
                  <h3 className="mt-0.5 text-sm font-semibold text-ink sm:mt-1 sm:text-base">{t.title}</h3>
                  <p className="mt-0.5 text-xs text-muted sm:mt-1 sm:text-sm">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Facilities */}
      <section className="bg-lavender-50 py-9 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Facilities" heading="A campus made for learning" text="Everything you need to practise English comfortably, in one place in Mirpur 10." /></Reveal>
          <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-5 lg:grid-cols-4">
            {about.facilities.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 80} className="group rounded-2xl bg-white p-3 ring-1 ring-line sm:rounded-3xl sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-night text-gold transition group-hover:bg-brand group-hover:text-white sm:h-14 sm:w-14 sm:rounded-2xl"><Icon name={f.icon} className="h-5 w-5 sm:h-6 sm:w-6" /></span>
                <h3 className="mt-2 text-[13px] leading-tight font-semibold text-ink sm:mt-5 sm:text-lg">{f.title}</h3>
                <p className="mt-1 text-xs text-muted sm:mt-2 sm:text-sm">{f.text}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-6 sm:mt-10"><Eyebrow>Want to see it yourself?</Eyebrow><p className="mt-2 text-sm text-muted sm:text-base">Visit us any day during office hours or <Link href="/demo-class" className="font-semibold text-brand underline-offset-4 hover:underline">book a free demo class</Link>.</p></div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
