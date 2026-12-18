"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Trophy } from "lucide-react";
import type { StudentResult } from "@/lib/types";
import { buttonClass } from "@/components/ui/Button";
import { ResultCard } from "./Cards";

/** Result cards with a course filter (kept in the URL: ?course=slug). */
export function ResultsExplorer({ results, courses }: { results: StudentResult[]; courses: { slug: string; name: string }[] }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const course = params.get("course") ?? "";
  const names = Object.fromEntries(courses.map((c) => [c.slug, c.name]));
  const list = results.filter((r) => !course || r.courseSlug === course);
  const setCourse = (slug: string) => window.history.replaceState(null, "", slug ? `${pathname}?course=${slug}` : pathname);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <label htmlFor="result-course" className="text-sm font-semibold text-ink">Filter by course</label>
          <select id="result-course" value={course} onChange={(e) => setCourse(e.target.value)}
            className="min-h-11 flex-1 rounded-full border border-line bg-white px-4 text-sm font-medium text-ink outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 sm:flex-none">
            <option value="">All courses ({results.length})</option>
            {courses.map((c) => {
              const n = results.filter((r) => r.courseSlug === c.slug).length;
              return <option key={c.slug} value={c.slug}>{c.name} ({n})</option>;
            })}
          </select>
        </div>
        <p role="status" aria-live="polite" className="text-sm text-muted">{list.length} {list.length === 1 ? "story" : "stories"}</p>
      </div>

      {list.length ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => <li key={r.id} className="animate-fade-in"><ResultCard result={r} courseName={names[r.courseSlug] ?? ""} /></li>)}
        </ul>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-brand/30 bg-lavender-50 px-6 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-gold-ink ring-1 ring-line"><Trophy className="h-6 w-6" aria-hidden /></span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-brand-deep">No stories for {names[course] ?? "this course"} yet</h2>
          <p className="mt-2 max-w-md text-muted">We are adding new student results regularly. You could be next!</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setCourse("")} className={buttonClass("primary", "lg")}>Show all stories</button>
            {names[course] && <Link href={`/courses/${course}`} className={buttonClass("outline", "lg")}>View {names[course]}</Link>}
          </div>
        </div>
      )}
    </div>
  );
}
