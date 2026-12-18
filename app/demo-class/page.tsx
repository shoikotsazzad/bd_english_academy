import { Suspense } from "react";
import { CalendarCheck, Clock, MessageCircle, Phone, UserRound } from "lucide-react";
import { pages } from "@/data/content";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/format";
import { getCourses } from "@/lib/data";
import { Container, PageHero } from "@/components/ui/Container";
import { DemoForm, DemoFormFromUrl } from "@/components/forms/Forms";
import { WhatsAppIcon } from "@/components/ui/Icon";

export const metadata = buildMetadata("demo");

const STEPS = [
  { Icon: CalendarCheck, title: "Book your slot", text: "Choose a course, day and time that suits you." },
  { Icon: Phone, title: "We confirm by phone", text: "Our counsellor calls to confirm and answer questions." },
  { Icon: UserRound, title: "Join the class", text: "Meet the teacher, try a real lesson and check your level." },
  { Icon: MessageCircle, title: "Get a recommendation", text: "We suggest the right course and batch. No obligation." },
];

export default async function DemoPage() {
  const courses = (await getCourses()).map((c) => ({ value: c.slug, label: c.name }));
  return (
    <>
      <PageHero eyebrow="Free demo class" title="Try a class before you decide" text={pages.demo.description} />
      <section className="py-6 sm:py-16">
        <Container className="grid gap-7 sm:gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-14">
          <div>
            <h2 className="font-display text-xl font-semibold text-brand-deep sm:text-3xl">How it works</h2>
            <ol className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:block sm:space-y-4">
              {STEPS.map(({ Icon, title, text }, i) => (
                <li key={title} className="flex flex-col gap-2 rounded-2xl bg-white p-3 ring-1 ring-line sm:flex-row sm:gap-4 sm:p-4">
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lavender sm:h-12 sm:w-12 sm:rounded-2xl text-brand-deep">
                    <Icon className="h-5 w-5" aria-hidden />
                    <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
                  </span>
                  <span><span className="block text-[13px] leading-tight font-semibold text-ink sm:text-base">{title}</span><span className="mt-0.5 block text-xs text-muted sm:text-sm">{text}</span></span>
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-2xl bg-night p-4 text-white sm:mt-6 sm:rounded-3xl sm:p-6">
              <p className="flex items-center gap-2 text-sm font-semibold sm:text-base"><Clock className="h-5 w-5 text-gold" aria-hidden />Demo classes run during office hours</p>
              <ul className="mt-3 space-y-1 text-sm text-white/80">
                {site.hoursList.map((h) => <li key={h.label} className="flex justify-between gap-4"><span>{h.label}</span><span>{h.value}</span></li>)}
              </ul>
              <p className="mt-4 text-sm text-white/80">Prefer to talk first?</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a href={telLink()} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold hover:bg-white/20"><Phone className="h-4 w-4" aria-hidden />{site.phoneDisplay}</a>
                <a href={whatsappLink("Hello, I would like to book a free demo class.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold hover:bg-white/20"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
              </div>
            </div>
          </div>
          <div id="book" className="order-first scroll-mt-28 rounded-[1.5rem] bg-white p-4 shadow sm:rounded-[2rem] lg:order-none-[0_30px_70px_-40px_rgba(59,62,171,0.55)] ring-1 ring-line sm:p-8">
            <h2 className="font-display text-xl font-semibold text-brand-deep sm:text-3xl">Book your free demo class</h2>
            <p className="mt-1 mb-4 text-xs text-muted sm:mt-2 sm:mb-6 sm:text-sm">Fields marked <span className="text-danger">*</span> are required.</p>
            <Suspense fallback={<DemoForm courses={courses} />}>
              <DemoFormFromUrl courses={courses} />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
