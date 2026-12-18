import { ArrowRight } from "lucide-react";
import { home } from "@/data/content";
import { buildMetadata } from "@/lib/seo";
import { getCategories, getFeaturedCourses } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CourseCard } from "@/components/courses/CourseCard";
import { Hero, Highlights } from "@/components/home/Hero";
import { ContactCta, Gallery, SoonTeasers, StatsStrip, VisitUs, WhyChooseUs } from "@/components/home/Sections";

export const metadata = buildMetadata("home");

export default async function HomePage() {
  const [featured, categories] = await Promise.all([getFeaturedCourses(), getCategories()]);
  const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));

  return (
    <>
      <Hero />
      <Highlights />
      <StatsStrip />
      <Gallery />

      {/* Courses (coming soon): grid on desktop, swipeable row on phones */}
      <section className="bg-lavender-50 py-9 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow={home.featured.eyebrow} heading={home.featured.heading} text={home.featured.text}
              action={<ButtonLink href="/courses" variant="outline" className="max-sm:hidden">See all courses<ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>} />
          </Reveal>
          <ul className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {featured.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 80} className="w-[58%] shrink-0 snap-start sm:w-auto">
                <CourseCard course={c} categoryLabel={catLabel[c.category]} />
              </Reveal>
            ))}
          </ul>
          <div className="mt-3 sm:hidden"><ButtonLink href="/courses" variant="outline" className="w-full">See all courses<ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink></div>
        </Container>
      </section>

      <WhyChooseUs />
      <div className="pt-3 sm:pt-8"><SoonTeasers /></div>
      <ContactCta />
      <VisitUs />
    </>
  );
}
