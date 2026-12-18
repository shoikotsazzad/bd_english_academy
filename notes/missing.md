# Missing info

- [x] Phone and WhatsApp: 01628781842 (same number for both) — `data/site.ts`
- [ ] Real email (current one is a placeholder; `.example` cannot receive mail) — `data/site.ts`
- [ ] Real social links (Facebook, YouTube, Instagram) — `data/site.ts`
- [ ] Exact map pin for the academy building (now approximate 23.8069, 90.3686) — `data/site.ts`
- [ ] Confirm course fees (placeholders from the brief) — `data/courses.ts`
- [ ] Confirm class days, schedules, batch sizes and syllabus details (draft values) — `data/courses.ts`
- [ ] Real batch dates and seats left — `data/batches.ts`
- [ ] Real teachers (names, qualifications, photos) — the 4 current ones are SAMPLES — `data/people.ts`
- [ ] Real student results with consent (names, scores, photos, quotes) — the 4 current ones are SAMPLES — `data/people.ts`
- [ ] Confirm history timeline years and milestones (draft) — `data/content.ts` → `about.timeline`
- [ ] Confirm FAQ answers on fees, payment and refunds (draft) — `data/content.ts` → `faqGroups`
- [ ] Admission, payment and refund terms — `data/legal.ts`
- [x] Classroom photos (4) — hero + home gallery, `data/content.ts` → `home.hero.image`, `home.gallery`
- [ ] Course photos (optional; illustrations shown) — `data/courses.ts` image
- [ ] Course launch: fees, dates, teachers and results are hidden ("Coming soon"). To launch, restore pages from `notes/archive/pre-coming-soon/` and remove the redirect in `next.config.ts`
- [ ] Logo as transparent PNG or SVG (current one is cut from the JPG) — `public/images/`
- [ ] Domain name → `NEXT_PUBLIC_SITE_URL`
- [ ] Backend for forms (optional, later) — `lib/submit.ts`; then set `formsPreviewNote: false`
