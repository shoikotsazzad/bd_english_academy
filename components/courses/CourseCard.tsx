import { Sparkles } from "lucide-react";
import { whatsappLink } from "@/lib/format";
import type { Course } from "@/lib/types";
import { CourseArt } from "@/components/ui/CourseArt";
import { WhatsAppIcon } from "@/components/ui/Icon";

/** Course card while courses are not launched: name, category, summary and a "Coming soon" badge. No fees or dates. */
export function CourseCard({ course, categoryLabel }: { course: Course; categoryLabel: string }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(59,62,171,0.45)] motion-reduce:hover:translate-y-0">
      <div className="relative">
        <CourseArt course={course} chip="Coming soon" className="aspect-[3/2] sm:aspect-[16/10]" />
        <span className="absolute top-2 left-2 rounded-full bg-white/95 px-2 py-0.5 text-[10.5px] sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-xs font-semibold text-brand-deep shadow-sm">{categoryLabel}</span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="hidden items-center gap-1.5 text-xs font-semibold text-gold-ink sm:flex"><Sparkles className="h-3.5 w-3.5" aria-hidden />Coming soon</p>
        <h3 className="font-display text-[15px] leading-snug sm:mt-1 font-semibold text-brand-deep sm:text-xl">{course.name}</h3>
        <p className="mt-1.5 line-clamp-2 hidden text-sm text-muted sm:block">{course.summary}</p>
        <a href={whatsappLink(`Hello, please let me know when the ${course.name} course opens.`)} target="_blank" rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-10 items-center gap-1.5 pt-2 text-xs font-semibold sm:min-h-11 sm:gap-2 sm:pt-3 sm:text-sm text-[#1d7a4f] hover:underline">
          <WhatsAppIcon className="h-4 w-4 shrink-0" /><span>Notify me<span className="max-sm:hidden"> on WhatsApp</span></span>
        </a>
      </div>
    </article>
  );
}
