# ZRM Coaching V3 — feedback iteration

Source: uploaded main-2 ZIP and Zoe's client feedback supplied 17 December 2026.

## Changes
- Retained the original React/Vite/Tailwind project, fonts, palette, supplied portrait and five page URLs.
- Homepage order: Hero (including the five-step questionnaire), pain points, my story, results section, goals, three service options, process, closing CTA.
- First-person copy; standardized Zoe; stronger physical outcomes next to mindset; three options throughout.
- Questionnaire: goal, coaching choice, current situation, readiness, fictional contact details. Progress indicator, validation, back navigation and local-only demo completion; no storage or network submission. Injury question deliberately does not collect medical details.
- Online coaching: Everfit, RPE, technique videos, MyFitnessPal, Sunday check-in and call, WhatsApp, guides and progress measures; proposed three-phase structure; revised FAQ.
- PT: technique, strength, confidence and combination offer; no invented location or session details.
- About: first-person story based on feedback, existing portrait, diploma mentioned without inventing certificate name. Removed Needs confirmation panel.
- Footer: removed duplicate prototype notice and unverified labels, added Instagram contact link. Header retains single notice.
- Retained canonical URLs, page-specific metadata, Open Graph and JSON-LD; updated copy. Kept noindex/nofollow while an academic prototype.
- Removed nested duplicate project under src, including src/src, and macOS metadata. Root GitHub Pages workflow retained.
- Beyond Resolutions included in closing CTA; actual Instagram automation with keyword TRANSFORMATION is external and not connected.

## Outstanding before real launch
- Approved before/after photos, client quotes/results, PT photo/location, exact qualification, session duration/frequency/package terms, app subscription details, WhatsApp number, Zoe approval of English wording and proposed coaching phases.
- Approved real form endpoint/backend, privacy notice and consent process, secure data handling, real email and DM integration. Do not remove prototype notice or noindex until approved.
- Build and browser testing: run npm ci, npm run build, npm run dev; verify all five routes and mobile layout, form steps/back/errors/confirmation; GitHub Actions deploys main. No real applications are accepted in this version.
