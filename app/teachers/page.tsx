import { comingSoon, pages } from "@/data/content";
import { buildMetadata } from "@/lib/seo";
import { Container, PageHero } from "@/components/ui/Container";
import { ComingSoon } from "@/components/site/ComingSoon";

export const metadata = buildMetadata("teachers");

export default function TeachersPage() {
  return (
    <>
      <PageHero eyebrow="Our teachers" title="Meet our teachers" text={pages.teachers.description} />
      <section className="py-10 sm:py-16">
        <Container><ComingSoon {...comingSoon.teachers} message="Hello, I would like to know about your teachers." /></Container>
      </section>
    </>
  );
}
