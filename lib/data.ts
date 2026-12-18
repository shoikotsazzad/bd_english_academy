// The ONLY place pages read content from. Today it returns the seed files in data/.
// To connect a backend later, re-implement these functions (fetch from an API or DB)
// with the same return types. No page or component needs to change.
import { batches } from "@/data/batches";
import { categories, courses } from "@/data/courses";
import { faqGroups } from "@/data/content";
import { results, teachers } from "@/data/people";
import type { Batch, Category, Course, FaqGroup, StudentResult, Teacher } from "./types";

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCourses(): Promise<Course[]> {
  return courses;
}

export async function getFeaturedCourses(): Promise<Course[]> {
  return courses.filter((c) => c.featured).slice(0, 4);
}

export async function getCourse(slug: string): Promise<Course | undefined> {
  return courses.find((c) => c.slug === slug);
}

export async function getRelatedCourses(course: Course, limit = 3): Promise<Course[]> {
  const same = courses.filter((c) => c.slug !== course.slug && c.levels.some((l) => course.levels.includes(l)));
  const rest = courses.filter((c) => c.slug !== course.slug && !same.includes(c));
  return [...same, ...rest].slice(0, limit);
}

/** All batches sorted by start date. Already-started batches are filtered in the browser (see UpcomingOnly). */
export async function getBatches(courseSlug?: string): Promise<Batch[]> {
  return batches
    .filter((b) => !courseSlug || b.courseSlug === courseSlug)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export async function getTeachers(): Promise<Teacher[]> {
  return teachers;
}

export async function getTeacher(slug: string): Promise<Teacher | undefined> {
  return teachers.find((t) => t.slug === slug);
}

export async function getResults(): Promise<StudentResult[]> {
  return results;
}

export async function getFaqGroups(): Promise<FaqGroup[]> {
  return faqGroups;
}
