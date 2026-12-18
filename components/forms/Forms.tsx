"use client";

import { useSearchParams } from "next/navigation";
import { ErrorNote, SubmitButton, SuccessCard } from "./FormStates";
import { SelectField, TextAreaField, TextField } from "./Fields";
import { useLeadForm } from "./useLeadForm";

export type Option = { value: string; label: string };

const NAME = { required: true, min: 2, label: "Full name" };
const PHONE = { required: true, phone: true, label: "Phone number" };
const EMAIL = { email: true, label: "Email" };
const PHONE_HINT = "Bangladesh mobile, e.g. 01712345678 or +8801712345678";

/** Contact page form: Full Name, Phone, Email, Course of interest, Message. */
export function EnquiryForm({ courses, defaultCourse = "" }: { courses: Option[]; defaultCourse?: string }) {
  const f = useLeadForm("enquiry", { name: "", phone: "", email: "", courseSlug: defaultCourse, message: "" }, {
    name: NAME, phone: PHONE, email: EMAIL, message: { required: true, min: 5, label: "Message" },
  });
  if (f.status === "success")
    return <SuccessCard title={`Thank you, ${f.values.name.split(" ")[0]}!`} text="We have received your message. Our counsellor will call you soon." reference={f.reference} onReset={f.reset} />;
  return (
    <form onSubmit={f.onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <TextField label="Full Name" name="name" required autoComplete="name" value={f.values.name} onChange={f.set("name")} error={f.errors.name} className="sm:col-span-2" />
      <TextField label="Phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" value={f.values.phone} onChange={f.set("phone")} error={f.errors.phone} hint={PHONE_HINT} />
      <TextField label="Email" name="email" type="email" inputMode="email" autoComplete="email" value={f.values.email} onChange={f.set("email")} error={f.errors.email} />
      <SelectField label="Course of interest" name="courseSlug" value={f.values.courseSlug} onChange={f.set("courseSlug")} options={courses} placeholder="Not sure yet" className="sm:col-span-2" />
      <TextAreaField label="Message" name="message" required value={f.values.message} onChange={f.set("message")} error={f.errors.message} className="sm:col-span-2" placeholder="Your question, preferred batch time, or anything else" />
      <div className="space-y-3 sm:col-span-2">
        <ErrorNote message={f.status === "error" ? f.serverError : ""} />
        <SubmitButton status={f.status} label={f.status === "error" ? "Try again" : "Send Message"} className="w-full sm:w-auto" />
        <p className="text-xs text-muted">We only use your details to reply to you. We never share them.</p>
      </div>
    </form>
  );
}

const DAYS = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((d) => ({ value: d, label: d }));
const TIMES = [
  { value: "morning", label: "Morning (9 AM – 12 PM)" },
  { value: "afternoon", label: "Afternoon (12 PM – 4 PM)" },
  { value: "evening", label: "Evening (4 PM – 8 PM)" },
];

/** Free demo class booking. */
export function DemoForm({ courses, defaultCourse = "" }: { courses: Option[]; defaultCourse?: string }) {
  const f = useLeadForm("demo", { name: "", phone: "", email: "", courseSlug: defaultCourse, preferredDay: "", preferredTime: "", message: "" }, {
    name: NAME, phone: PHONE, email: EMAIL,
    courseSlug: { required: true, label: "Course" },
    preferredDay: { required: true, label: "Preferred day" },
    preferredTime: { required: true, label: "Preferred time" },
  });
  if (f.status === "success") {
    const day = f.values.preferredDay;
    const time = TIMES.find((t) => t.value === f.values.preferredTime)?.label.split(" (")[0].toLowerCase();
    return (
      <SuccessCard title="Your demo class request is in!" reference={f.reference} onReset={f.reset} resetLabel="Book another"
        text={`Thanks, ${f.values.name.split(" ")[0]}. We will call you to confirm your free demo class on ${day} ${time}.${day === "Friday" && time === "morning" ? " (Our Friday hours start at 3 PM, so we may suggest another time.)" : ""}`} />
    );
  }
  return (
    <form onSubmit={f.onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <TextField label="Full Name" name="name" required autoComplete="name" value={f.values.name} onChange={f.set("name")} error={f.errors.name} className="sm:col-span-2" />
      <TextField label="Phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" value={f.values.phone} onChange={f.set("phone")} error={f.errors.phone} hint={PHONE_HINT} />
      <TextField label="Email" name="email" type="email" inputMode="email" autoComplete="email" value={f.values.email} onChange={f.set("email")} error={f.errors.email} />
      <SelectField label="Course of interest" name="courseSlug" required value={f.values.courseSlug} onChange={f.set("courseSlug")} options={courses} placeholder="Choose a course" error={f.errors.courseSlug} className="sm:col-span-2" />
      <SelectField label="Preferred day" name="preferredDay" required value={f.values.preferredDay} onChange={f.set("preferredDay")} options={DAYS} placeholder="Choose a day" error={f.errors.preferredDay} />
      <SelectField label="Preferred time" name="preferredTime" required value={f.values.preferredTime} onChange={f.set("preferredTime")} options={TIMES} placeholder="Choose a time" error={f.errors.preferredTime}
        hint={f.values.preferredDay === "Friday" ? "Friday classes run 3 PM – 8 PM." : undefined} />
      <TextAreaField label="Message" name="message" rows={3} value={f.values.message} onChange={f.set("message")} className="sm:col-span-2" placeholder="Your goal, current level, or questions for the teacher" />
      <div className="space-y-3 sm:col-span-2">
        <ErrorNote message={f.status === "error" ? f.serverError : ""} />
        <SubmitButton status={f.status} label={f.status === "error" ? "Try again" : "Book My Free Demo"} className="w-full sm:w-auto" />
      </div>
    </form>
  );
}

/** Compact call-back strip for the home page: name + phone + optional course. */
export function CallbackForm({ courses }: { courses: Option[] }) {
  const f = useLeadForm("enquiry", { name: "", phone: "", courseSlug: "" }, { name: NAME, phone: PHONE });
  if (f.status === "success")
    return <SuccessCard title="We will call you back" text={`Thanks, ${f.values.name.split(" ")[0]}. A counsellor will call ${f.values.phone} soon.`} reference={f.reference} onReset={f.reset} resetLabel="Send another" />;
  return (
    <form onSubmit={f.onSubmit} noValidate className="grid items-start gap-3 rounded-3xl bg-white p-4 shadow-xl shadow-ink/10 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_auto]">
      <TextField label="Your name" name="name" required autoComplete="name" value={f.values.name} onChange={f.set("name")} error={f.errors.name} />
      <TextField label="Phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" value={f.values.phone} onChange={f.set("phone")} error={f.errors.phone} placeholder="01XXXXXXXXX" />
      <SelectField label="Course" name="courseSlug" value={f.values.courseSlug} onChange={f.set("courseSlug")} options={courses} placeholder="Not sure yet" className="sm:col-span-2 lg:col-span-1" />
      <div className="sm:col-span-2 lg:col-span-1 lg:pt-7">
        <SubmitButton status={f.status} label="Call Me Back" className="w-full whitespace-nowrap" />
      </div>
      {f.status === "error" && <div className="sm:col-span-2 lg:col-span-4"><ErrorNote message={f.serverError} /></div>}
    </form>
  );
}

/** Reads ?course=slug so course pages can link straight to a pre-filled demo form. Wrap in <Suspense>. */
export function DemoFormFromUrl({ courses }: { courses: Option[] }) {
  const slug = useSearchParams().get("course") ?? "";
  return <DemoForm courses={courses} defaultCourse={courses.some((c) => c.value === slug) ? slug : ""} />;
}

export function EnquiryFormFromUrl({ courses }: { courses: Option[] }) {
  const slug = useSearchParams().get("course") ?? "";
  return <EnquiryForm courses={courses} defaultCourse={courses.some((c) => c.value === slug) ? slug : ""} />;
}
