# Progress — Bangladesh English Academy

Last update: 2026-12-17

## Finished
| Step | What | Checked |
|---|---|---|
| 1 | Setup from starter (DB code removed, Next.js upgraded to 16.5.2), data model and seed files, theme from the logo, header with top bar, full-screen mobile menu, app-style bottom nav, footer, floating WhatsApp, home page (all 10 sections), enrolment pop-up | build ✓ lint ✓, screenshots 375/1440 ✓ |
| 2 | Courses listing (search, 8 category chips with counts, level filter, sort, URL state, empty state, phone list cards); 8 course detail pages (facts, overview, learn list, syllabus accordion, who it's for, batch timetable, instructor, enrol, FAQ, related, Course JSON-LD); teachers; results with course filter + empty state | filter/sort/deep-link tests ✓ |
| 3 | Free demo class page (form + how it works), contact (form, details, Get Directions, Leaflet map), about (story, mission, vision, values, timeline, facilities), FAQ (grouped accordion, FAQPage JSON-LD) | form tests ✓ |
| 4 | Animations: scroll reveal, card hover lift, count-up stats, story slider (autoplay, swipe, arrows, dots), page fade, modal pop. All off with reduced motion. Focus ring, skip link, focus trap in pop-ups | Playwright ✓ |
| 5 | README, PROGRESS.md, CLAUDE.md status, notes | ✓ |

## Test results (production build)
- All 23 routes are pre-rendered as static pages. `npm run build` and `npm run lint` are clean.
- Widths 375 / 768 / 1024 / 1440:
  - No sideways scrolling on any page.
  - One h1 per page, and every image has alt text.
  - No console errors.
  - Buttons and links are at least 40–44px tall (text links inside sentences are exempt).
- Forms:
  - Required fields, Bangladesh phone (`01…` / `+8801…`) and email format are checked, and focus moves to the first wrong field.
  - Loading → success with a reference number.
  - Offline → an error message with "Try again", and the retry works.
  - Course pre-selected from `?course=`.
- Enrolment pop-up:
  - Opens with the course and batch pre-selected.
  - Keeps focus inside, closes with Esc, and returns focus to the button.
- Mobile menu: focus moves into it, page scroll is locked, it closes with Esc and on navigation.
- Reduced motion: all content is visible immediately, counters show their final values and the slider stays still.
- Unknown course URL → 404 page.

## Open (see `notes/missing.md`)
- **Contact details:** the phone, WhatsApp and email are placeholders (the `.example` email cannot receive mail).
- **Social links** are placeholders.
- **Map pin** is approximate.
- **To confirm with the academy:** course fees, class days, batch sizes, batch dates and seats.
- **Sample content to replace:** the 4 teachers and the 4 student stories.
- **Draft text to confirm:** the history timeline, the FAQ answers on fees, payment and refunds, and the admission and refund terms.
- **Photos to add:** hero, courses and people. Brand illustrations and initials are shown until then.
- **Logo:** a transparent PNG or SVG is needed.
- **Domain** → `NEXT_PUBLIC_SITE_URL`.
- **Later:** connect a backend in `lib/submit.ts` and `lib/data.ts`, then set `formsPreviewNote: false`.
