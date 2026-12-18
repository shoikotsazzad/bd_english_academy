// Page text: home sections, about page, FAQ, and SEO titles/descriptions.
// History years, values and FAQ answers on fees/refunds are DRAFT text: confirm with the academy.
import type { FaqGroup } from "@/lib/types";

/** SEO title + meta description per page (clean URLs). */
export const pages = {
  home: { path: "/", title: "Bangladesh English Academy | English Coaching in Mirpur 10, Dhaka", description: "IELTS, TOEFL, Spoken English, Grammar and more in small batches at Mirpur 10, Dhaka. Book a free demo class today." },
  courses: { path: "/courses", title: "English Courses", description: "IELTS, TOEFL, Spoken English, Grammar, Academic Writing, Kids, Business and Job Interview English courses are coming soon to Bangladesh English Academy, Mirpur 10." },
  teachers: { path: "/teachers", title: "Our Teachers", description: "Our teacher profiles are coming soon. Call or WhatsApp us to learn more about the team at Bangladesh English Academy." },
  results: { path: "/results", title: "Results & Success Stories", description: "Student results and success stories from Bangladesh English Academy are coming soon." },
  demo: { path: "/demo-class", title: "Book a Free Demo Class", description: "Try a free demo class at Bangladesh English Academy, Mirpur 10. Choose your course, day and time." },
  about: { path: "/about", title: "About Us", description: "Our story, mission, values and facilities at Bangladesh English Academy, Mirpur 10, Dhaka." },
  contact: { path: "/contact", title: "Contact Us", description: "Visit Bangladesh English Academy in Mirpur 10, Dhaka. Phone, WhatsApp, email, office hours and map." },
  faq: { path: "/faq", title: "Frequently Asked Questions", description: "Answers about admission, fees, class schedule, demo classes, certificates and refunds." },
  privacy: { path: "/privacy", title: "Privacy Policy", description: "How Bangladesh English Academy handles the information you share with us." },
  terms: { path: "/terms", title: "Terms of Use", description: "Terms for using the Bangladesh English Academy website." },
} as const;

export type PageKey = keyof typeof pages;

export const home = {
  hero: {
    badge: "Courses launching soon",
    eyebrow: "English coaching in Mirpur 10, Dhaka",
    headline: "Speak Confidently.",
    headlineAccent: "Achieve Globally.",
    text: "Small batches, expert teachers and weekly practice tests. Whether you are aiming for an IELTS band, a university abroad or a better job, we help you get there.",
    image: "/images/936508091_122104135437580086_4783572968248983292_n.jpg", // landscape classroom photo
    imageAlt: "Students in a class at Bangladesh English Academy",
    photoCard: { title: "Real classes", text: "Mirpur 10, Dhaka" },
    link: { label: "Book a free demo class", href: "/demo-class" },
  },
  highlights: [
    { icon: "teacher", title: "Expert Teachers", text: "Qualified English and TESOL teachers." },
    { icon: "users", title: "Small Batches", text: "More speaking time for every student." },
    { icon: "test", title: "Weekly Mock Tests", text: "Know your level every week." },
    { icon: "clock", title: "Flexible Timing", text: "Morning, evening and weekend batches." },
  ],
  featured: { eyebrow: "Our courses", heading: "Courses launching soon", text: "We are preparing these courses now. Message us on WhatsApp to hear first when they open." },
  gallery: {
    eyebrow: "Inside the academy",
    heading: "Real classes, real people",
    text: "A look at our classroom and the students and families who joined us.",
    // Client photos in public/images/. `wide` photos take the larger slot on desktop.
    photos: [
      { src: "/images/936889356_122104135449580086_1959601176424397723_n.jpg", alt: "Students and guests smiling in a classroom at the academy", caption: "A full classroom", wide: true },
      { src: "/images/935958873_122104135521580086_9171908537261504827_n.jpg", alt: "Group of students standing together on the street outside the academy", caption: "Our student community", wide: false },
      { src: "/images/936508091_122104135437580086_4783572968248983292_n.jpg", alt: "Students seated at desks listening during a session", caption: "In session", wide: false },
      { src: "/images/938189405_122104135629580086_3707668789736117222_n.jpg", alt: "Classroom selfie with students and families at their desks", caption: "Students and families", wide: true },
    ],
  },
  soon: [
    { icon: "award", title: "Student results", text: "Success stories and scores will appear here after our first batches.", href: "/results" },
    { icon: "teacher", title: "Our teachers", text: "Teacher profiles are being prepared and will be shared soon.", href: "/teachers" },
  ],
  why: {
    eyebrow: "Why choose us",
    heading: "Learning that fits your goal and your schedule",
    items: [
      { icon: "teacher", title: "Experienced teachers", text: "Every teacher holds a degree in English or TESOL and teaches with clear, practical methods." },
      { icon: "users", title: "Small batches", text: "Classes are kept small so every student speaks, asks questions and gets feedback." },
      { icon: "test", title: "Regular mock tests", text: "Timed practice tests with written feedback show your progress week by week." },
      { icon: "clock", title: "Flexible timing", text: "Morning, evening, Friday and weekend batches for students and working people." },
      { icon: "mic", title: "Speaking practice", text: "Role plays, group talks and one-to-one speaking sessions in every course." },
      { icon: "award", title: "Certificate on completion", text: "Receive an academy certificate when you complete your course." },
    ],
  },
  contact: {
    eyebrow: "Talk to us",
    heading: "Questions? Message or call us directly",
    text: "Ask about upcoming courses, timings or a free demo class. We reply on WhatsApp, or tap Call to ring us straight from your phone.",
  },
  visit: { eyebrow: "Visit us", heading: "Come and see our campus in Mirpur 10", text: "Talk to our counsellors, see the classrooms and language lab, and take a short level test." },
};

/** "Coming soon" panels for pages that are not launched yet. */
export const comingSoon = {
  courses: { title: "Our courses are coming soon", text: "We are finalising course plans and timetables. Message us on WhatsApp or call to hear first when admission opens." },
  results: { title: "Student results are coming soon", text: "Once our first batches finish, we will share their results and stories here, with their consent." },
  teachers: { title: "Teacher profiles are coming soon", text: "We are preparing profiles of our teaching team. Call or WhatsApp us to ask about our teachers." },
};

export const about = {
  heading: "About Bangladesh English Academy",
  sub: "Helping students in Dhaka speak confidently and achieve their goals in English for over 12 years.",
  storyHeading: "From a small spoken English class to 8,000+ students",
  story: [
    "Bangladesh English Academy began in Mirpur 10 with a simple idea: English should be learned by using it, not only by memorising rules. Our first classes were small spoken English groups for students and young professionals.",
    "As more students asked for help with study abroad plans, we added IELTS, TOEFL and academic writing courses, and later classes for children and working professionals.",
    "Today more than 8,000 students have trained with us. We still keep our batches small, because every student deserves time to speak and personal feedback.",
  ],
  mission: "To help every learner use English with confidence, through practical teaching, small classes and honest feedback.",
  vision: "To be the most trusted English learning centre in Dhaka for students, families and professionals with global goals.",
  values: [
    { icon: "heart", title: "Care for every student", text: "We know our students by name and follow their progress." },
    { icon: "target", title: "Results that matter", text: "We set clear goals and measure progress with regular tests." },
    { icon: "shield", title: "Honest guidance", text: "We recommend the course you need, not the most expensive one." },
    { icon: "mic", title: "Practice first", text: "Every class gives students time to speak, write and try." },
  ],
  // DRAFT: confirm the years and milestones with the academy.
  timeline: [
    { year: "2014", title: "First classes", text: "Spoken English classes start in Mirpur 10." },
    { year: "2016", title: "IELTS programme", text: "IELTS preparation with weekly mock tests is added." },
    { year: "2019", title: "Language lab", text: "A computer language lab opens for listening and TOEFL practice." },
    { year: "2021", title: "Kids and Business English", text: "New courses for children and working professionals." },
    { year: "2026", title: "8,000+ students", text: "More than 8,000 students trained across all courses." },
  ],
  facilities: [
    { icon: "class", title: "Modern classrooms", text: "Air-conditioned rooms with projectors and small-group seating." },
    { icon: "headphones", title: "Language lab", text: "Computers and headphones for listening, speaking and TOEFL practice." },
    { icon: "book", title: "Library", text: "Practice books, readers and past exam materials to use at the academy." },
    { icon: "wifi", title: "Free Wi-Fi", text: "Fast internet for students across the campus." },
  ],
};

// DRAFT answers: confirm fees, payment and refund rules with the academy before launch.
export const faqGroups: FaqGroup[] = [
  {
    id: "admission",
    title: "Admission",
    items: [
      { q: "How do I get admitted?", a: "Visit the academy or book a free demo class online. A counsellor checks your level, recommends a course and batch, and completes your admission." },
      { q: "Is there a level test?", a: "Yes, a short free level test helps us place you in the right batch. It takes about 20 minutes." },
      { q: "Which documents do I need?", a: "A copy of your NID or student ID (or birth certificate for children) and one passport-size photo." },
    ],
  },
  {
    id: "fees",
    title: "Fees and payment",
    items: [
      { q: "How much are the courses?", a: "Our courses are launching soon and fees will be announced at launch. Call or WhatsApp us and we will let you know first." },
      { q: "How can I pay?", a: "Payment options will be shared when admission opens. Please ask our office for details." },
    ],
  },
  {
    id: "schedule",
    title: "Class schedule",
    items: [
      { q: "When do classes run?", a: "We plan morning, evening, Friday and weekend batches. Timetables will be shared when courses launch." },
      { q: "What if I miss a class?", a: "Tell your teacher in advance. Where possible you can join the same lesson in another batch of the same course." },
    ],
  },
  {
    id: "demo",
    title: "Demo classes",
    items: [
      { q: "Is the demo class really free?", a: "Yes. A demo class is free and there is no obligation to enrol." },
      { q: "How do I book a demo class?", a: "Use the Book a Free Demo Class form. Our team will call you to confirm the day and time." },
    ],
  },
  {
    id: "certificates",
    title: "Certificates",
    items: [
      { q: "Will I get a certificate?", a: "Yes. Students who complete the course receive a certificate of completion from the academy." },
      { q: "Is the academy certificate the same as an IELTS or TOEFL score?", a: "No. Official IELTS and TOEFL scores come only from the official test providers. Our certificate shows you completed our course." },
    ],
  },
  {
    id: "refunds",
    title: "Refunds",
    items: [
      { q: "Can I get a refund?", a: "Please ask our office about the refund rules before you pay. Rules depend on when you cancel and whether the batch has started." },
      { q: "Can I move to another batch?", a: "Yes, if seats are available. Talk to the office before your batch starts." },
    ],
  },
];
