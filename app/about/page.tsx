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
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/courses" size="lg">Explore Courses<ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
          <ButtonLink href="/demo-class" variant="outline" size="lg">Book a Free Demo Class</ButtonLink>
        </div>
      </PageHero>

      {/* Story */}
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2.5rem] bg-lavender">
              <span aria-hidden className="absolute -top-10 -right-10 h-56 w-56 rounded-full border-[12px] border-gold/60" />
              <Image src={site.logo} alt={`${site.name} logo`} width={480} height={480} priority className="relative w-4/5" />
            </div>
            <div className="absolute -right-2 -bottom-6 rounded-2xl bg-night px-5 py-4 text-white shadow-xl sm:-right-6">
              <p className="font-display text-3xl font-semibold text-gold">12+</p>
              <p className="text-sm text-white/80">years in Mirpur 10</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="Our story" heading={about.storyHeading} />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">
              {about.story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Mission & vision */}
      <section className="bg-lavender-50 py-16 sm:py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          {[{ Icon: Target, title: "Our mission", text: about.mission, tone: "bg-brand text-white" }, { Icon: Eye, title: "Our vision", text: about.vision, tone: "bg-lavender text-brand-deep" }].map(({ Icon: I, title, text, tone }, i) => (
            <Reveal key={title} delay={i * 100} className="rounded-3xl bg-white p-7 ring-1 ring-line sm:p-9">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${tone}`}><I className="h-6 w-6" aria-hidden /></span>
              <h2 className="mt-5 font-display text-2xl font-semibold text-brand-deep">{title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink/85">{text}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Our values" heading="What we believe in" align="center" /></Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="rounded-3xl bg-white p-6 text-center ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg motion-reduce:hover:translate-y-0">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lavender text-brand-deep"><Icon name={v.icon} className="h-6 w-6" /></span>
                <h3 className="mt-4 font-semibold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm text-muted">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <StatsStrip />

      {/* Timeline */}
      <section className="py-16 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Our journey" heading="A short history" align="center" /></Reveal>
          <ol className="relative mx-auto mt-12 max-w-3xl">
            <span aria-hidden className="absolute top-2 bottom-2 left-[1.375rem] w-0.5 bg-line sm:left-1/2 sm:-translate-x-1/2" />
            {about.timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 60} className={`relative flex gap-5 pb-10 last:pb-0 sm:w-1/2 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:flex-row-reverse sm:pr-10 sm:text-right"}`}>
                <span className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-4 ring-white sm:absolute sm:top-0 ${i % 2 ? "sm:-left-[1.375rem]" : "sm:-right-[1.375rem]"} ${i === about.timeline.length - 1 ? "bg-brand-deep text-white" : "bg-brand text-white"}`}>
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-current" />
                </span>
                <div className="rounded-2xl bg-lavender-50 p-5 ring-1 ring-line sm:flex-1">
                  <p className="font-display text-2xl font-semibold text-gold-ink">{t.year}</p>
                  <h3 className="mt-1 font-semibold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm text-muted">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Facilities */}
      <section className="bg-lavender-50 py-16 sm:py-24">
        <Container>
          <Reveal><SectionHeading eyebrow="Facilities" heading="A campus made for learning" text="Everything you need to practise English comfortably, in one place in Mirpur 10." /></Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.facilities.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 80} className="group rounded-3xl bg-white p-6 ring-1 ring-line">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-night text-gold transition group-hover:bg-brand group-hover:text-white"><Icon name={f.icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.text}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10"><Eyebrow>Want to see it yourself?</Eyebrow><p className="mt-2 text-muted">Visit us any day during office hours or <Link href="/demo-class" className="font-semibold text-brand underline-offset-4 hover:underline">book a free demo class</Link>.</p></div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
