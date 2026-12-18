"use client";

import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { fmtDate } from "@/lib/format";
import type { Batch } from "@/lib/types";
import { SeatsPill } from "@/components/ui/Bits";
import { EnrolButton } from "@/components/forms/Enrol";
import { useUpcoming } from "./useUpcoming";

/** Upcoming batches with a date tile, seats left and an Enrol button. Started batches are hidden in the browser. */
export function BatchList({ batches, courseNames, limit, showCourse = true, empty }: {
  batches: Batch[]; courseNames: Record<string, string>; limit?: number; showCourse?: boolean; empty?: React.ReactNode;
}) {
  const list = useUpcoming(batches).slice(0, limit);
  if (!list.length) return <>{empty ?? <p className="rounded-2xl bg-lavender-50 p-6 text-center text-muted">No upcoming batches right now. Call us to hear about the next one.</p>}</>;
  return (
    <ul className="grid gap-3">
      {list.map((b) => {
        const [day, mon] = fmtDate(b.startDate, { day: "2-digit", month: "short" }).split(" ");
        return (
          <li key={b.id} className="flex flex-col gap-4 rounded-2xl bg-white p-4 ring-1 ring-line transition hover:ring-brand/30 sm:flex-row sm:items-center sm:p-5">
            <div className="flex items-center gap-4 sm:flex-1">
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-night text-white" aria-hidden>
                <span className="text-[11px] font-semibold tracking-wider text-gold uppercase">{mon}</span>
                <span className="text-2xl leading-none font-bold">{day}</span>
              </div>
              <div className="min-w-0">
                {showCourse && (
                  <p className="font-semibold text-ink"><Link href={`/courses/${b.courseSlug}`} className="inline-flex min-h-10 items-center hover:text-brand">{courseNames[b.courseSlug]}</Link></p>
                )}
                <p className={showCourse ? "text-sm text-muted" : "font-semibold text-ink"}>{b.name} · starts {fmtDate(b.startDate)}</p>
                <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                  <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-brand" aria-hidden />{b.days}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand" aria-hidden />{b.time}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <SeatsPill left={b.seatsLeft} total={b.totalSeats} />
              {b.seatsLeft > 0 && <EnrolButton courseSlug={b.courseSlug} batchId={b.id} label="Reserve seat" size="md" variant="outline" />}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
