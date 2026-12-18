# Bangladesh English Academy — Website

## Skills
- Process: `sme-core`
- Industry: `sme-coaching-center`
On "continue" or any build request: follow sme-core workflow from step 1.
Next.js version rules: @AGENTS.md

## Client
- Name: Bangladesh English Academy (BEA)
- Industry: coaching-center (English language)
- Phone + WhatsApp: 01628781842 (same number) · Email: info@bea.example (PLACEHOLDER)
- Address: House 10, Road 2, Block C, Mirpur 10, Dhaka 1216, Bangladesh
- Language: English
- Full details: `notes/client.md` · Missing items: `notes/missing.md` · Plan: `notes/plan.md`

## Pages
Home `/` · Courses `/courses` (coming soon; `/courses/*` redirects here) · Results `/results` (coming soon) · Teachers `/teachers` (coming soon) · About `/about` · FAQ `/faq` · Contact `/contact` · Free Demo `/demo-class` · Privacy · Terms
Navbar CTA: "Book a Free Demo Class". Mobile: bottom nav (Home, Courses, Free Demo, Results, Contact) + full-screen menu.

## Architecture
- Frontend only. No backend, no database, no admin. All pages are static.
- Content lives in `data/` (site, courses, batches, people, content, legal). Pages read it only through `lib/data.ts`. Swap that file for API calls to add a backend.
- Forms (enquiry, demo, enrolment, call-back) validate in the browser and call `lib/submit.ts`, which only simulates a send. Replace its body with a real API call later. `site.formsPreviewNote` shows a "preview" note in success messages until then.
- Batches whose start date has passed are hidden in the browser (`components/courses/useUpcoming.ts`).
- Next.js 16.5.2 (upgraded from the starter's 16.4.0 for a critical advisory). No `cacheComponents`.

## Design
- Colours (contrast checked): brand indigo `#5558d0` (buttons), `#3b3eab` (headings), logo indigo `#7274e0` (decorative), WhatsApp green `#1f8f4d`. No bright yellow (client request): the `gold` tokens are now a muted bronze `#b8916a` / text `#8b6440` for thin rules, eyebrows and small icons only, never big fills. Lavender `#eae6fd` / `#f6f4fe` (section tints), navy text `#1b1f3b`, muted `#5b5f7a`, dark strip/footer `#1e2150`.
- Fonts: Fraunces for headings (`font-display`), Inter for body. Wordmark: bold tracked caps, gold "BANGLADESH" over indigo "ENGLISH ACADEMY", with the bird mark (`public/images/logo-mark.png`).
- Shape: rounded-3xl cards, pill buttons, thin lavender rings, soft indigo shadows; gold rule under section headings.
- Layout: desktop follows the Northfield reference (top info bar, hero with floating badge cards, overlapping highlight strip, dark stats strip, card rows, gold call-back strip, 4-column dark footer). Mobile follows the PlugPro app reference (swipe rows, chip filters, list cards, bottom nav, 44px targets).
- Motion: scroll reveal, card hover lift, count-up stats, Embla story slider, page fade (`app/template.tsx`), modal pop. All off under reduced motion.
- References: `notes/design/` (layout only; never copy their content).

## Status
- Stage: showcase mode (courses not launched), demo-ready, not deployed
- Done: all pages; 2026-12-18 showcase update: courses/results/teachers "Coming soon" (no fees, dates or filters), photo hero + 4-photo gallery, WhatsApp + direct Call buttons (01628781842), yellow removed, smaller mobile sections, call-back strip removed. Old pages backed up in `notes/archive/pre-coming-soon/`. Phone layout compacted (phone-only classes; desktop unchanged) incl. compact phone footer
- Pending: real email, course launch (fees/schedules), real teachers and results, photos, logo file, domain, backend (later)
- Placeholders open: 16 (see `notes/missing.md`)

## Rules
- Only edit files in this folder.
- Do not copy content from other clients.
- Never invent phone numbers, addresses, prices or reviews.
- Do not git commit; the developer commits.
