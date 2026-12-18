// Data model for the whole site. Seed files in data/ follow these types,
// and a future backend/API should return the same shapes.

export type CategoryId = "ielts" | "toefl" | "spoken" | "grammar" | "writing" | "kids" | "business" | "interview";
export type Level = "Beginner" | "Intermediate" | "Advanced";

export interface Category {
  id: CategoryId;
  label: string;
}

export interface SyllabusModule {
  title: string; // e.g. "Week 1–2: Listening foundations"
  topics: string[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface Course {
  slug: string; // URL: /courses/<slug>
  name: string;
  category: CategoryId;
  levels: Level[]; // used by the level filter
  levelLabel: string; // shown on the site, e.g. "Intermediate to Advanced"
  duration: string; // shown, e.g. "8 weeks"
  durationWeeks: number; // used for sorting
  classDays: string; // e.g. "Sat, Mon, Wed"
  schedule: string; // short line on cards, e.g. "3 classes a week · 90 min"
  batchSize: number; // max students per batch
  fee: number; // BDT
  featured: boolean; // shown on the home page (keep 4)
  image?: string; // /images/courses/… ; a brand illustration is used when empty
  summary: string; // one line for cards
  overview: string;
  learn: string[];
  syllabus: SyllabusModule[];
  forWho: string[];
  teacherSlug: string;
  faqs: Faq[];
}

export interface Batch {
  id: string;
  courseSlug: string;
  name: string; // e.g. "Evening batch"
  startDate: string; // ISO date "2027-01-16"
  days: string;
  time: string;
  seatsLeft: number;
  totalSeats: number;
}

export interface Teacher {
  slug: string;
  name: string;
  qualification: string;
  experienceYears: number;
  courses: string[]; // course slugs
  bio: string;
  photo?: string;
  isSample: boolean; // sample profile until the real teacher list arrives
}

export interface StudentResult {
  id: string;
  name: string;
  courseSlug: string;
  result: string; // e.g. "IELTS Band 7.5"
  quote: string;
  photo?: string;
  isSample: boolean; // sample story until real results (with consent) arrive
}

export interface FaqGroup {
  id: string;
  title: string;
  items: Faq[];
}

/** What every form sends. A backend can store these as leads. */
export type FormKind = "enquiry" | "demo" | "enrolment" | "newsletter";

export interface FormPayload {
  kind: FormKind;
  name?: string;
  phone?: string;
  email?: string;
  courseSlug?: string;
  batchId?: string;
  preferredDay?: string;
  preferredTime?: string;
  message?: string;
  page?: string;
}

export type SubmitResult = { ok: true; reference: string } | { ok: false; error: string };
