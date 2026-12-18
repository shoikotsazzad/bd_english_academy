import { site } from "@/data/site";
import type { Course } from "@/lib/types";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const DAYS: Record<string, string> = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" };

export function OrganizationJsonLd() {
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": site.schemaType,
      name: site.name,
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: new URL(site.logo, site.url).toString(),
      image: new URL(site.ogImage, site.url).toString(),
      telephone: site.phone,
      email: site.email,
      address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: `${site.address.area}, ${site.address.city}`, postalCode: site.address.postalCode, addressCountry: site.address.country },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      openingHoursSpecification: site.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days.map((d) => DAYS[d]), opens: h.opens, closes: h.closes })),
      sameAs: Object.values(site.socials),
    }} />
  );
}

export function CourseJsonLd({ course }: { course: Course }) {
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Course",
      name: course.name,
      description: course.overview,
      url: new URL(`/courses/${course.slug}`, site.url).toString(),
      provider: { "@type": "EducationalOrganization", name: site.name, sameAs: site.url },
      offers: { "@type": "Offer", price: course.fee, priceCurrency: "BDT", category: "Paid" },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "Onsite", location: site.address.full, courseSchedule: { "@type": "Schedule", repeatFrequency: "Weekly", byDay: course.classDays } },
    }} />
  );
}
