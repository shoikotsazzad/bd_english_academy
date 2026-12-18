import { Suspense } from "react";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { mailLink, telLink, whatsappLink } from "@/lib/format";
import { getCourses } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { Container, PageHero } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { EnquiryForm, EnquiryFormFromUrl } from "@/components/forms/Forms";
import { MapView } from "@/components/map/MapView";
import { ContactButtons } from "@/components/site/ContactButtons";

export const metadata = buildMetadata("contact");

export default async function ContactPage() {
  const courses = (await getCourses()).map((c) => ({ value: c.slug, label: c.name }));
  const channels = [
    { Icon: Phone, label: "Call us (tap to call)", value: site.phoneDisplay, href: telLink(), tone: "bg-lavender text-brand-deep" },
    { Icon: WhatsAppIcon, label: "WhatsApp (tap to chat)", value: site.whatsappDisplay, href: whatsappLink(), external: true, tone: "bg-[#e3f4ea] text-[#1d7a4f]" },
    { Icon: Mail, label: "Email", value: site.email, href: mailLink(), tone: "bg-lavender-50 text-brand-deep" },
  ];
  return (
    <>
      <PageHero eyebrow="Contact us" title="We are here to help" text="Ask about upcoming courses or a free demo class. Chat with us on WhatsApp or tap Call to ring us directly.">
        <ContactButtons className="mt-4 max-w-md sm:mt-6" />
      </PageHero>
      <section className="py-6 sm:py-16">
        <Container className="grid gap-6 sm:gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div className="rounded-[1.5rem] bg-white p-4 shadow sm:rounded-[2rem]-[0_30px_70px_-40px_rgba(59,62,171,0.55)] ring-1 ring-line sm:p-8">
            <h2 className="font-display text-xl font-semibold text-brand-deep sm:text-3xl">Send us a message</h2>
            <p className="mt-1 mb-4 text-xs text-muted sm:mt-2 sm:mb-6 sm:text-sm">Fields marked <span className="text-danger">*</span> are required.</p>
            <Suspense fallback={<EnquiryForm courses={courses} />}>
              <EnquiryFormFromUrl courses={courses} />
            </Suspense>
          </div>
          <div className="space-y-3 sm:space-y-4">
            <div className="rounded-2xl bg-night p-4 text-white sm:rounded-3xl sm:p-6">
              <p className="flex items-center gap-2 text-sm font-semibold tracking-wider text-gold uppercase"><MapPin className="h-4 w-4" aria-hidden />Our address</p>
              <address className="mt-2 text-sm leading-relaxed not-italic sm:mt-3 sm:text-lg">{site.address.full}</address>
              <ButtonLink href={site.directionsUrl} variant="white" size="lg" className="mt-4 w-full max-sm:min-h-11 sm:mt-5 sm:w-auto"><Navigation className="h-4 w-4" aria-hidden />Get Directions</ButtonLink>
            </div>
            <ul className="grid gap-2.5 sm:gap-3">
              {channels.map(({ Icon, label, value, href, external, tone }) => (
                <li key={label}>
                  <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line transition sm:gap-4 sm:p-4 hover:ring-brand/40">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${tone}`}><Icon className="h-5 w-5" aria-hidden /></span>
                    <span className="min-w-0"><span className="block text-sm text-muted">{label}</span><span className="block font-semibold break-words text-ink">{value}</span></span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-line sm:p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink sm:text-base"><Clock className="h-5 w-5 text-brand" aria-hidden />Office hours</p>
              <dl className="mt-2 space-y-1 text-xs sm:mt-3 sm:space-y-1.5 sm:text-sm">
                {site.hoursList.map((h) => <div key={h.label} className="flex justify-between gap-4"><dt className="text-muted">{h.label}</dt><dd className="font-semibold whitespace-nowrap text-ink">{h.value}</dd></div>)}
              </dl>
            </div>
          </div>
        </Container>
      </section>
      <section aria-labelledby="map-title" className="pb-8 sm:pb-16">
        <Container>
          <h2 id="map-title" className="sr-only">Map</h2>
          <MapView lat={site.geo.lat} lng={site.geo.lng} label={site.name} className="h-[240px] sm:h-[460px]" />
          <p className="mt-3 text-xs text-muted">The map pin shows the approximate location in Mirpur 10. Use Get Directions for turn-by-turn navigation.</p>
        </Container>
      </section>
    </>
  );
}
