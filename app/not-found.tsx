import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-lavender-50 py-24">
      <Container className="text-center">
        <p className="text-sm font-semibold tracking-[0.14em] text-gold-ink uppercase">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-brand-deep md:text-5xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The page you are looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">Go to home</ButtonLink>
          <ButtonLink href="/courses" variant="outline" size="lg">Browse courses</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
