// Teachers and student results.
// EVERY entry below is SAMPLE content (isSample: true), created for the demo as the brief asked.
// Replace with the academy's real teachers and real student results (with the students' consent).
// The site shows a small "Sample" label on any item where isSample is true.
import type { StudentResult, Teacher } from "@/lib/types";

export const teachers: Teacher[] = [
  {
    slug: "mahmudul-hasan",
    name: "Mahmudul Hasan",
    qualification: "MA in Applied Linguistics and ELT",
    experienceYears: 12,
    courses: ["ielts-preparation", "business-english"],
    bio: "Leads the IELTS programme. Known for clear writing feedback and practical exam strategies that help students move up a band.",
    isSample: true,
  },
  {
    slug: "nusrat-jahan",
    name: "Nusrat Jahan",
    qualification: "MA in TESOL",
    experienceYears: 10,
    courses: ["toefl-preparation", "academic-writing"],
    bio: "Teaches TOEFL and academic writing. Helps students prepare essays, statements of purpose and university applications.",
    isSample: true,
  },
  {
    slug: "tanvir-ahmed",
    name: "Tanvir Ahmed",
    qualification: "MA in English",
    experienceYears: 8,
    courses: ["spoken-english", "job-interview-english"],
    bio: "Runs speaking-first classes full of role plays and group talks. Coaches job seekers with realistic mock interviews.",
    isSample: true,
  },
  {
    slug: "farhana-akter",
    name: "Farhana Akter",
    qualification: "BA (Hons) in English, TESOL certificate",
    experienceYears: 6,
    courses: ["english-grammar-mastery", "kids-english"],
    bio: "Makes grammar simple and keeps young learners engaged with stories, phonics and games.",
    isSample: true,
  },
];

export const results: StudentResult[] = [
  {
    id: "r1",
    name: "Sadia Rahman",
    courseSlug: "ielts-preparation",
    result: "IELTS Band 7.5",
    quote: "The weekly mock tests showed me exactly where I was losing marks. My writing went from 6.0 to 7.0.",
    isSample: true,
  },
  {
    id: "r2",
    name: "Arif Hossain",
    courseSlug: "spoken-english",
    result: "Confident speaker in 6 weeks",
    quote: "I used to freeze when someone spoke to me in English. Now I lead the weekly meeting at my office.",
    isSample: true,
  },
  {
    id: "r3",
    name: "Maliha Chowdhury",
    courseSlug: "toefl-preparation",
    result: "TOEFL iBT 104",
    quote: "Practising on the lab computers made the real test feel familiar. I got the score my university asked for.",
    isSample: true,
  },
  {
    id: "r4",
    name: "Imran Kabir",
    courseSlug: "job-interview-english",
    result: "Cleared final-round interview",
    quote: "The recorded mock interviews helped me fix my answers and my body language before the real one.",
    isSample: true,
  },
];
