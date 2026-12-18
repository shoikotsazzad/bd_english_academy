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
        <CourseArt course={course} chip="Coming soon" className="aspect-[16/9] sm:aspect-[16/10]" />
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-deep shadow-sm">{categoryLabel}</span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-gold-ink"><Sparkles className="h-3.5 w-3.5" aria-hidden />Coming soon</p>
        <h3 className="mt-1 font-display text-lg leading-snug font-semibold text-brand-deep sm:text-xl">{course.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted">{course.summary}</p>
        <a href={whatsappLink(`Hello, please let me know when the ${course.name} course opens.`)} target="_blank" rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 items-center gap-2 pt-3 text-sm font-semibold text-[#1d7a4f] hover:underline">
          <WhatsAppIcon className="h-4 w-4" />Notify me on WhatsApp
        </a>
      </div>
    </article>
  );
}
