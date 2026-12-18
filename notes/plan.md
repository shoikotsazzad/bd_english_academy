# Plan — Bangladesh English Academy (approved 2026-12-17)

## Decisions
- Built in the workshop session in `clients/Bangladesh_English_Academy/`.
- TOEFL has its own filter chip (8 categories).
- Contact details from the brief are placeholders.
- Batch dates are fixed in `data/batches.ts`; started batches hide automatically.

## Sitemap (navbar order)
Home · Courses · Results · Teachers · About · FAQ · Contact · CTA "Book a Free Demo Class" (`/demo-class`). Plus `/courses/[slug]`, `/privacy`, `/terms`, 404.
Phones: bottom nav (Home, Courses, Free Demo, Results, Contact), full-screen menu, floating WhatsApp.

| Route | Sections |
|---|---|
| `/` | Hero (badge, headline, intro, 2 buttons, illustration with floating cards) · highlight strip · stats strip (count-up) · 4 featured courses · Why choose us (6) · upcoming batches · success stories slider · 4 teachers · demo CTA · location + hours + map + Get Directions · call-back strip |
| `/courses` | Category chips, level filter, sort (name, duration, fee), cards, empty state, URL state |
| `/courses/[slug]` | Key facts, overview, what you'll learn, syllabus accordion, who it's for, batch timetable, instructor, Enrol (modal, course preselected), FAQ, related |
| `/teachers` | Teacher cards (photo, name, qualification, experience, courses, bio) |
| `/results` | Result cards + course filter |
| `/demo-class` | Booking form + confirmation |
| `/about` | Story, mission & vision, values, timeline, facilities |
| `/contact` | Form, address + directions, phone, WhatsApp, email, hours, Leaflet map |
| `/faq` | Grouped accordion |

## Data (`data/`)
site.ts · courses.ts (categories + courses) · batches.ts · people.ts (teachers, results; samples) · content.ts (page SEO, home copy, about, FAQ) · legal.ts.
Access only through `lib/data.ts`; forms submit through `lib/submit.ts` (swap points for a backend).

## Build order
1. Setup, data, layout, home ✓
2. Courses listing, course detail, teachers, results ✓
3. Demo class, contact, about, FAQ ✓
4. Animation polish, testing at 375 / 768 / 1024 / 1440 ✓
5. README, PROGRESS.md, notes ✓
