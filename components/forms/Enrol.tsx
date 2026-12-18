"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { fee, fmtDate } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";
import { ErrorNote, SubmitButton, SuccessCard } from "./FormStates";
import { SelectField, TextAreaField, TextField } from "./Fields";
import { useLeadForm } from "./useLeadForm";
import { useUpcoming } from "@/components/courses/useUpcoming";

const EVENT = "bea:enrol";
type Detail = { courseSlug?: string; batchId?: string };

export function openEnrol(detail: Detail = {}) {
  window.dispatchEvent(new CustomEvent<Detail>(EVENT, { detail }));
}

/** Button that opens the enrolment form for a course (and optionally a batch). */
export function EnrolButton({ courseSlug, batchId, label = "Enrol Now", variant = "primary", size = "lg", className = "" }: {
  courseSlug?: string; batchId?: string; label?: string; variant?: "primary" | "gold" | "outline" | "white"; size?: "md" | "lg" | "sm"; className?: string;
}) {
  return (
    <button type="button" onClick={() => openEnrol({ courseSlug, batchId })} className={buttonClass(variant, size, className)} aria-haspopup="dialog">
      {label}
    </button>
  );
}

type CourseLite = { slug: string; name: string; fee: number; duration: string };
type BatchLite = { id: string; courseSlug: string; name: string; startDate: string; time: string; days: string; seatsLeft: number };

/** Enrolment modal, mounted once in the layout and opened by EnrolButton. */
export function EnrolModal({ courses, batches }: { courses: CourseLite[]; batches: BatchLite[] }) {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<Detail>({});
  const [key, setKey] = useState(0);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const on = (e: Event) => {
      lastFocus.current = document.activeElement as HTMLElement;
      setDetail((e as CustomEvent<Detail>).detail ?? {});
      setKey((k) => k + 1); // fresh form each time
      setOpen(true);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  const close = () => { setOpen(false); lastFocus.current?.focus(); };

  if (!open) return null;
  return <EnrolDialog key={key} courses={courses} batches={batches} detail={detail} onClose={close} />;
}

function EnrolDialog({ courses, batches, detail, onClose }: { courses: CourseLite[]; batches: BatchLite[]; detail: Detail; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const f = useLeadForm("enrolment", { name: "", phone: "", email: "", courseSlug: detail.courseSlug ?? "", batchId: detail.batchId ?? "", message: "" }, {
    name: { required: true, min: 2, label: "Full name" },
    phone: { required: true, phone: true, label: "Phone number" },
    email: { email: true, label: "Email" },
    courseSlug: { required: true, label: "Course" },
  });
  const upcoming = useUpcoming(batches);
  const course = courses.find((c) => c.slug === f.values.courseSlug);
  const courseBatches = upcoming.filter((b) => b.courseSlug === f.values.courseSlug && b.seatsLeft > 0);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("input, select, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex="0"]')];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  const changeCourse = (v: string) => { f.set("courseSlug")(v); f.set("batchId")(""); };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 animate-fade-in bg-ink/50 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="enrol-title"
        className="relative max-h-[92vh] w-full animate-slide-up overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:max-w-xl sm:animate-pop-in sm:rounded-3xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-gold-ink uppercase">Enrolment</p>
            <h2 id="enrol-title" className="mt-1 font-display text-2xl font-semibold text-brand-deep">{course ? `Enrol in ${course.name}` : "Enrol in a course"}</h2>
            {course && <p className="mt-1 text-sm text-muted">{course.duration} · Course fee {fee(course.fee)}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lavender-50 text-brand-deep ring-1 ring-line hover:bg-lavender">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="mt-5">
          {f.status === "success" ? (
            <SuccessCard title="Enrolment request received" reference={f.reference}
              text={`Thank you, ${f.values.name.split(" ")[0]}. Our office will call you to confirm your seat${course ? ` in ${course.name}` : ""} and explain the next steps.`} />
          ) : (
            <form onSubmit={f.onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
              <SelectField label="Course" name="courseSlug" required value={f.values.courseSlug} onChange={changeCourse} error={f.errors.courseSlug} className="sm:col-span-2"
                options={courses.map((c) => ({ value: c.slug, label: c.name }))} placeholder="Choose a course" />
              {f.values.courseSlug && (
                <SelectField label="Batch" name="batchId" value={f.values.batchId} onChange={f.set("batchId")} className="sm:col-span-2"
                  placeholder={courseBatches.length ? "Any batch / not sure" : "No open batch: we will contact you about the next one"}
                  options={courseBatches.map((b) => ({ value: b.id, label: `${b.name} · starts ${fmtDate(b.startDate, { day: "numeric", month: "short" })} · ${b.time}` }))} />
              )}
              <TextField label="Full Name" name="name" required autoComplete="name" value={f.values.name} onChange={f.set("name")} error={f.errors.name} className="sm:col-span-2" />
              <TextField label="Phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" value={f.values.phone} onChange={f.set("phone")} error={f.errors.phone} hint="e.g. 01712345678" />
              <TextField label="Email" name="email" type="email" inputMode="email" autoComplete="email" value={f.values.email} onChange={f.set("email")} error={f.errors.email} />
              <TextAreaField label="Message" name="message" rows={2} value={f.values.message} onChange={f.set("message")} className="sm:col-span-2" placeholder="Questions, or the student's age for Kids English" />
              <div className="space-y-3 sm:col-span-2">
                <ErrorNote message={f.status === "error" ? f.serverError : ""} />
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <button type="button" onClick={onClose} className={buttonClass("ghost", "lg")}>Cancel</button>
                  <SubmitButton status={f.status} label={f.status === "error" ? "Try again" : "Send Enrolment Request"} />
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
