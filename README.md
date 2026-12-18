# Bangladesh English Academy — Website

Website for Bangladesh English Academy, an English coaching centre in Mirpur 10, Dhaka.
It is built with Next.js 16 and Tailwind CSS 4, and every page is static.

The site is **frontend only**: there is no backend, no database and no admin panel. All content comes from easy-to-edit files in `data/`. The forms check what visitors type and show a success message, but they do not send data anywhere yet.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to the real domain when you have it
npm run dev                  # http://localhost:3000
```

Production check:

```bash
npm run build
npm start                    # http://localhost:3000
npm run lint
```

## Hosting
Every page is pre-rendered, so any Node host works, including Vercel, Netlify and a VPS. On Vercel, import the project, set `NEXT_PUBLIC_SITE_URL`, and deploy. No other settings are needed.

## Editing content

All text, fees, dates and people live in `data/`. Change a file, save, and the site updates everywhere.

| What | File |
|---|---|
| Name, tagline, phone, WhatsApp, email, address, map pin, hours, socials, statistics, menu | `data/site.ts` |
| Courses: name, level, duration, class days, batch size, fee, overview, syllabus, FAQs | `data/courses.ts` |
| Filter categories (IELTS, TOEFL, …) | `data/courses.ts` → `categories` |
| Upcoming batches: start date, days, time, seats left | `data/batches.ts` |
| Teachers and student results | `data/people.ts` |
| Home page text, About page, FAQ page, page titles and descriptions | `data/content.ts` |
| Privacy and Terms | `data/legal.ts` |

### Common edits
- **Fee change:** edit `fee` on the course in `data/courses.ts` (a plain number, e.g. `18000`).
- **New batch:** add a line to `data/batches.ts`. Dates use the `YYYY-MM-DD` format. Batches whose start date has passed are hidden automatically. Set `seatsLeft: 0` to show "Batch full".
- **Featured courses on the home page:** set `featured: true` on exactly 4 courses.
- **Photos:**
  - Put the image in `public/images/`.
  - For a course, set `image: "/images/<file>.jpg"`.
  - For a teacher or student, set `photo: "/images/<file>.jpg"`. Use square photos.
  - For the home hero, set `home.hero.image` in `data/content.ts` (landscape).
  - Until a photo is added, the site shows a brand illustration or the person's initials.
- **Sample content:** the 4 teachers and 4 student stories are samples and show a small "Sample" label. Replace them with real ones and set `isSample: false`. Only publish student results with the students' permission.

## Pages
| Route | Page |
|---|---|
| `/` | Home |
| `/courses` | Courses with search, category, level and sort filters (kept in the URL, e.g. `/courses?category=ielts&sort=fee-asc`) |
| `/courses/<slug>` | Course detail (one page per course in `data/courses.ts`) |
| `/teachers` | Teachers |
| `/results` | Results and success stories (filter: `/results?course=<slug>`) |
| `/demo-class` | Free demo class booking (`?course=<slug>` pre-selects a course) |
| `/about` | About us |
| `/contact` | Contact form, details and map (`?course=<slug>` pre-selects a course) |
| `/faq` | FAQ |
| `/privacy`, `/terms` | Legal |

## Forms
There are four forms:
- Contact enquiry
- Free demo class
- Enrolment (a pop-up opened from course and batch buttons)
- Home page call-back

Every form checks the visitor's input in the browser:
- Required fields must be filled in.
- Phone numbers must be Bangladesh mobile numbers (`01XXXXXXXXX` or `+8801XXXXXXXXX`).
- Email addresses must be valid.

Each form shows a loading state, a success message with a reference number, and an error message with "Try again" (for example, when the visitor is offline).

While no backend is connected, each success message reminds visitors to also call or WhatsApp. To turn this off, set `formsPreviewNote: false` in `data/site.ts`.

## Connecting a backend later
The interface never touches the data files or a server directly. It only uses two files:

1. **`lib/data.ts`** is where every page reads content (`getCourses()`, `getCourse(slug)`, `getBatches()`, `getTeachers()`, `getResults()`, `getFaqGroups()`…). Rewrite these functions to fetch from your API or database and return the same shapes (types are in `lib/types.ts`).
2. **`lib/submit.ts`** is where every form sends its data. `submitForm(payload)` receives a `FormPayload` (kind, name, phone, email, course, batch, preferred day and time, message, page). Replace the simulated delay with a `fetch` to your API, and return `{ ok: true, reference }` or `{ ok: false, error }`. The success, error and retry screens already handle both.

Also repeat the validation rules from `lib/validate.ts` on the server.

## Design
- **Colours** come from the logo. The exact values are in `app/globals.css`, and every pair has been checked for readable contrast.
  - Indigo for buttons and headings
  - Gold for badges, icons and highlights
  - Lavender for section backgrounds
  - Navy for text
- **Fonts:** Fraunces for headings and Inter for body text.
- **Animations:**
  - Sections fade in on scroll.
  - Course and teacher cards lift on hover.
  - Statistics count up.
  - The success stories slider moves smoothly.
  - Pages and pop-ups fade in.
  - All of these turn off when the visitor's device asks for reduced motion.
- **Map:** OpenStreetMap through Leaflet. No API key is needed.

## Tech
Next.js 16.5 (App Router) · React 19 · Tailwind CSS 4 · Embla Carousel · Leaflet / react-leaflet · lucide-react.
