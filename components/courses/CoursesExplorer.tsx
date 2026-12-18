"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import type { Category, CategoryId, Course, Level } from "@/lib/types";
import { buttonClass } from "@/components/ui/Button";
import { CourseCard } from "./CourseCard";
import { CourseRow } from "./CourseRow";

const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced"];
const SORTS = [
  { value: "featured", label: "Recommended" },
  { value: "name", label: "Name (A–Z)" },
  { value: "duration", label: "Duration (shortest)" },
  { value: "fee-asc", label: "Fee (low to high)" },
  { value: "fee-desc", label: "Fee (high to low)" },
] as const;
type Sort = (typeof SORTS)[number]["value"];

const selectCls = "min-h-11 rounded-full border border-line bg-white pr-9 pl-4 text-sm font-medium text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235b5f7a%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_12px_center] bg-no-repeat";

/** Filters (category, level, search), sort and results. State is kept in the URL so links can be shared. */
export function CoursesExplorer({ courses, categories }: { courses: Course[]; categories: Category[] }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const category = (params.get("category") ?? "") as CategoryId | "";
  const level = (params.get("level") ?? "") as Level | "";
  const sort = (SORTS.some((s) => s.value === params.get("sort")) ? params.get("sort") : "featured") as Sort;
  const [q, setQ] = useState(params.get("q") ?? "");

  const update = (patch: Record<string, string>) => {
    // Read the live URL (not the render-time params) so quick consecutive changes do not undo each other.
    const next = new URLSearchParams(window.location.search);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    if (next.get("sort") === "featured") next.delete("sort");
    const s = next.toString();
    window.history.replaceState(null, "", s ? `${pathname}?${s}` : pathname);
  };

  const catLabel = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.label])), [categories]);
  const needle = q.trim().toLowerCase();
  const base = courses.filter((c) =>
    (!level || c.levels.includes(level)) &&
    (!needle || `${c.name} ${c.summary} ${catLabel[c.category]}`.toLowerCase().includes(needle)));
  const counts = Object.fromEntries(categories.map((c) => [c.id, base.filter((x) => x.category === c.id).length]));
  const list = base
    .filter((c) => !category || c.category === category)
    .sort((a, b) => {
      switch (sort) {
        case "name": return a.name.localeCompare(b.name);
        case "duration": return a.durationWeeks - b.durationWeeks || a.name.localeCompare(b.name);
        case "fee-asc": return a.fee - b.fee;
        case "fee-desc": return b.fee - a.fee;
        default: return Number(b.featured) - Number(a.featured);
      }
    });
  const filtered = Boolean(category || level || needle);
  const clearAll = () => { setQ(""); window.history.replaceState(null, "", pathname); };

  return (
    <div>
      {/* Search (app-style) */}
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
        <label htmlFor="course-search" className="sr-only">Search courses</label>
        <input id="course-search" type="search" value={q} placeholder="What do you want to learn? e.g. IELTS, speaking"
          onChange={(e) => { setQ(e.target.value); update({ q: e.target.value.trim() }); }}
          className="min-h-13 w-full rounded-full border border-line bg-white py-3 pr-12 pl-12 text-base text-ink shadow-sm outline-none transition placeholder:text-muted/80 focus:border-brand focus:ring-4 focus:ring-brand/15 sm:text-sm" />
        {q && (
          <button type="button" onClick={() => { setQ(""); update({ q: "" }); }} aria-label="Clear search" className="absolute top-1/2 right-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-lavender-50">
            <X className="h-4 w-4" aria-hidden />
          </button>
        )}
      </div>

      {/* Category chips */}
      <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ id: "", label: "All courses" } as const, ...categories].map((c) => {
          const active = category === c.id;
          const n = c.id ? counts[c.id] : base.length;
          return (
            <button key={c.id || "all"} type="button" aria-pressed={active} onClick={() => update({ category: c.id })}
              className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${active ? "bg-brand text-white shadow-md shadow-brand/25" : "bg-white text-ink ring-1 ring-line hover:ring-brand/40"}`}>
              {c.label}
              <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-lavender-50 text-muted"}`}>{n}</span>
            </button>
          );
        })}
      </div>

      {/* Level + sort */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-3">
          <label className="sr-only" htmlFor="level">Level</label>
          <select id="level" value={level} onChange={(e) => update({ level: e.target.value })} className={selectCls}>
            <option value="">All levels</option>
            {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <label className="sr-only" htmlFor="sort">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => update({ sort: e.target.value })} className={selectCls}>
            {SORTS.map((s) => <option key={s.value} value={s.value}>Sort: {s.label}</option>)}
          </select>
        </div>
        <p className="text-sm text-muted" role="status" aria-live="polite">
          Showing <span className="font-semibold text-ink">{list.length}</span> of {courses.length} courses
          {filtered && <button type="button" onClick={clearAll} className="ml-2 inline-flex min-h-10 items-center font-semibold text-brand underline-offset-4 hover:underline">Clear filters</button>}
        </p>
      </div>

      {list.length ? (
        <>
          <ul className="mt-6 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((c) => <li key={c.slug} className="animate-fade-in"><CourseCard course={c} categoryLabel={catLabel[c.category]} /></li>)}
          </ul>
          <ul className="mt-5 grid gap-3 sm:hidden">
            {list.map((c) => <li key={c.slug} className="animate-fade-in"><CourseRow course={c} categoryLabel={catLabel[c.category]} /></li>)}
          </ul>
        </>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-brand/30 bg-lavender-50 px-6 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand ring-1 ring-line"><SearchX className="h-6 w-6" aria-hidden /></span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-brand-deep">No course matches these filters</h2>
          <p className="mt-2 max-w-md text-muted">Try another level or category, or tell us your goal and we will suggest the right course.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={clearAll} className={buttonClass("primary", "lg")}>Show all courses</button>
            <a href="/demo-class" className={buttonClass("outline", "lg")}>Book a free demo class</a>
          </div>
        </div>
      )}
    </div>
  );
}

/** Server-rendered fallback (and no-JS view): all courses, no filters. */
export function CoursesFallback({ courses, categories }: { courses: Course[]; categories: Category[] }) {
  const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));
  return (
    <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {courses.map((c) => <li key={c.slug}><CourseCard course={c} categoryLabel={catLabel[c.category]} /></li>)}
    </ul>
  );
}
