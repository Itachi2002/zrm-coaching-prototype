# V4 — Motion design

Based on V3 client feedback, with no new dependencies. DMS was used as a broad creative reference; its exact animation timing was not inspected or copied.

- Hero: one-time portrait zoom and staggered copy entrance.
- Sections: progressive IntersectionObserver reveal, modest stagger for cards, content visible without observer support.
- Buttons/cards: restrained hover and tap feedback; desktop hover only for cards.
- Questionnaire: step fade, animated progress, selection transitions; no network submission added.
- Mobile navigation and FAQ opening animations.
- Reduced-motion preferences respected; keyboard focus reveals pending content.

All V3 copy, prototype disclaimers, SEO metadata, routes and deployment configuration retained. Still an academic prototype, not a live lead collection system.

Validation: JavaScript/JSX parser and local import path checks. Full Vite build and browser visual testing require installed dependencies and are not verified here. Run `npm ci`, `npm run build`, and `npm run dev` locally or check GitHub Actions before merging.
