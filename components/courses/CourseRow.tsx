import Link from "next/link";
import { CalendarDays, ChevronRight, Signal } from "lucide-react";
import { fee } from "@/lib/format";
import type { Course } from "@/lib/types";
import { CourseArt } from "@/components/ui/CourseArt";

/** Compact list card for phones (app-style: image left, details right). */
export function CourseRow({ course, categoryLabel }: { course: Course; categoryLabel: string }) {
  return (
    <article className="relative flex gap-3 rounded-3xl bg-white p-3 ring-1 ring-line transition active:scale-[0.99]">
      <CourseArt course={course} className="h-28 w-28 shrink-0 rounded-2xl" sizes="112px" compact />
      <div className="flex min-w-0 flex-1 flex-col py-0.5">
        <p className="text-[11px] font-semibold tracking-wide text-gold-ink uppercase">{categoryLabel}</p>
        <h3 className="mt-0.5 font-display text-lg leading-snug font-semibold text-brand-deep">
          <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none after:focus-visible:ring-2 after:focus-visible:ring-brand">{course.name}</Link>
        </h3>
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
          <span className="flex items-center gap-1"><Signal className="h-3.5 w-3.5" aria-hidden />{course.levelLabel}</span>
          <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" aria-hidden />{course.duration}</span>
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="rounded-full bg-gold-soft px-2.5 py-1 text-sm font-bold text-gold-ink"><span className="sr-only">Fee </span>{fee(course.fee)}</span>
          <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-lavender text-brand-deep"><ChevronRight className="h-4 w-4" /></span>
        </div>
      </div>
    </article>
  );
}
