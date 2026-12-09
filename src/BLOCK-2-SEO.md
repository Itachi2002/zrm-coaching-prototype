# Block 2 — SEO prototype v2

This version uses five Vite HTML entry points and shared React components. It remains an academic prototype, with noindex,nofollow on every entry, no analytics and a local-only demo form. Use fictional form data. Original JPEGs remain in the source archive; the rendered images use WebP. Canonicals and Open Graph URLs refer to the current GitHub Pages project; update them if the deployment address changes. Structured data describes a WebPage, not verified ratings or a commercial service. No invented prices or credentials.

## Run and review
Node 22: `npm ci`, `npm run build`, `npm run preview`. Test all five routes by opening them directly and refreshing, check mobile navigation, FAQ, and fictional enquiry. GitHub Actions already builds and deploys main. Upload these files on a separate branch, review the diff, then merge only when approved. The current workflow deploys on main, not on the review branch.

## Research connection
SEO Site Checkup baseline 73/100, PageSpeed SEO 63/100, reported performance 100/100. Metadata, headings, links, FAQ accessibility and responsive images address the audit and Block 1 persona and usability feedback. Font optimization remains a follow-up; avoid changing typography before testing. The production-only sitemap, robots.txt, Search Console, analytics consent and indexing decisions are deferred. No actual rankings, conversions or post-change audit results are claimed. English page copy is retained; Dutch keyword data does not validate English translations.

## Validation performed
Source syntax parsed with TypeScript; all five HTML entries checked for unique titles, robots directives, canonicals and valid JSON-LD. Dependency installation was blocked by missing offline cache / network timeout, so the Vite build, rendered layout, navigation and new SEO audit are not yet verified.
