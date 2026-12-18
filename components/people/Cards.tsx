import Link from "next/link";
import { Award, BookOpen, Quote } from "lucide-react";
import type { StudentResult, Teacher } from "@/lib/types";
import { Avatar, SampleBadge } from "@/components/ui/Bits";

type CourseName = { slug: string; name: string };

export function TeacherCard({ teacher, courses, compact = false }: { teacher: Teacher; courses: CourseName[]; compact?: boolean }) {
  const taught = teacher.courses.map((s) => courses.find((c) => c.slug === s)).filter(Boolean) as CourseName[];
  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(59,62,171,0.45)] motion-reduce:hover:translate-y-0">
      <div className="flex items-center gap-4">
        <Avatar name={teacher.name} photo={teacher.photo} size={compact ? 64 : 76} className="ring-4 ring-lavender-50" />
        <div>
          <h3 className="font-display text-xl font-semibold text-brand-deep">{teacher.name}</h3>
          <p className="mt-0.5 text-sm text-muted">{teacher.qualification}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-ink">
          <Award className="h-3.5 w-3.5" aria-hidden />{teacher.experienceYears} years of teaching
        </p>
        {teacher.isSample && <SampleBadge />}
      </div>
      {!compact && <p className="mt-4 text-sm leading-relaxed text-ink/80">{teacher.bio}</p>}
      <div className="mt-auto pt-5">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted uppercase"><BookOpen className="h-3.5 w-3.5" aria-hidden />Teaches</p>
        <ul className="flex flex-wrap gap-2">
          {taught.map((c) => (
            <li key={c.slug}>
              <Link href={`/courses/${c.slug}`} className="relative z-10 inline-flex min-h-10 items-center rounded-full bg-lavender-50 px-3 text-xs font-semibold text-brand-deep ring-1 ring-line hover:bg-lavender">{c.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ResultCard({ result, courseName, variant = "card" }: { result: StudentResult; courseName: string; variant?: "card" | "slide" }) {
  return (
    <article className={`relative flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-line ${variant === "slide" ? "shadow-[0_20px_40px_-28px_rgba(27,31,59,0.4)]" : ""}`}>
      {result.isSample && <SampleBadge className="absolute top-4 right-4" />}
      <Quote className="h-8 w-8 text-gold" aria-hidden />
      <span className="mt-4 inline-flex w-fit rounded-full bg-brand px-3 py-1 text-sm font-semibold text-white">{result.result}</span>
      <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink/85">“{result.quote}”</blockquote>
      <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <Avatar name={result.name} photo={result.photo} size={48} />
        <div>
          <p className="font-semibold text-ink">{result.name}</p>
          <p className="text-sm text-muted">{courseName}</p>
        </div>
      </div>
    </article>
  );
}
