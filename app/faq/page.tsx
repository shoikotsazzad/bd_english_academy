import { MessageCircle, Phone } from "lucide-react";
import { pages } from "@/data/content";
import { buildMetadata } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/format";
import { getFaqGroups } from "@/lib/data";
import { buttonClass } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Container, PageHero } from "@/components/ui/Container";
import { JsonLd } from "@/components/site/JsonLd";

export const metadata = buildMetadata("faq");

export default async function FaqPage() {
  const groups = await getFaqGroups();
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: groups.flatMap((g) => g.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))),
      }} />
      <PageHero eyebrow="FAQ" title="Frequently asked questions" text={pages.faq.description} />
      <section className="py-6 sm:py-16">
        <Container className="grid gap-6 sm:gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          <nav aria-label="FAQ topics" className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 hidden text-xs font-semibold tracking-[0.14em] text-gold-ink uppercase lg:block">Topics</p>
            <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0">
              {groups.map((g) => (
                <li key={g.id} className="shrink-0">
                  <a href={`#${g.id}`} className="flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold text-ink ring-1 ring-line hover:text-brand lg:rounded-xl lg:bg-transparent lg:ring-0 lg:hover:bg-lavender-50">{g.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0 space-y-7 sm:space-y-10">
            {groups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
                <h2 id={`${g.id}-h`} className="mb-3 font-display text-lg font-semibold text-brand-deep sm:mb-4 sm:text-2xl">{g.title}</h2>
                <Accordion items={g.items.map((f) => ({ title: f.q, body: <p>{f.a}</p> }))} />
              </section>
            ))}
            <div className="flex flex-col gap-4 rounded-2xl bg-night p-4 text-white sm:gap-5 sm:rounded-3xl sm:p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <h2 className="font-display text-lg font-semibold sm:text-2xl">Still have a question?</h2>
                <p className="mt-1 text-sm text-white/80 sm:text-base">Our counsellors are happy to help during office hours.</p>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:flex">
                <a href={telLink()} className={buttonClass("white", "lg", "whitespace-nowrap")}><Phone className="h-4 w-4" aria-hidden />Call us</a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg", "whitespace-nowrap")}><MessageCircle className="h-4 w-4" aria-hidden />WhatsApp</a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
