import { comingSoon, pages } from "@/data/content";
import { buildMetadata } from "@/lib/seo";
import { getCategories, getCourses } from "@/lib/data";
import { Container, PageHero } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CourseCard } from "@/components/courses/CourseCard";
import { ComingSoon } from "@/components/site/ComingSoon";

export const metadata = buildMetadata("courses");

export default async function CoursesPage() {
  const [courses, categories] = await Promise.all([getCourses(), getCategories()]);
  const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));
  return (
    <>
      <PageHero eyebrow="Our courses" title="English courses, coming soon" text={pages.courses.description} />
      <section className="py-10 sm:py-14">
        <Container>
          <ComingSoon {...comingSoon.courses} message="Hello, please let me know when your courses open." />
          <h2 className="mt-12 font-display text-xl font-semibold text-brand-deep sm:mt-16 sm:text-2xl">Courses we are preparing</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {courses.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={(i % 4) * 60}><CourseCard course={c} categoryLabel={catLabel[c.category]} /></Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
