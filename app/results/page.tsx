import { comingSoon, pages } from "@/data/content";
import { buildMetadata } from "@/lib/seo";
import { Container, PageHero } from "@/components/ui/Container";
import { ComingSoon } from "@/components/site/ComingSoon";

export const metadata = buildMetadata("results");

export default function ResultsPage() {
  return (
    <>
      <PageHero eyebrow="Results" title="Student results" text={pages.results.description} />
      <section className="py-10 sm:py-16">
        <Container><ComingSoon {...comingSoon.results} /></Container>
      </section>
    </>
  );
}
