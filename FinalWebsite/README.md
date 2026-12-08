# HeritageTrail — Local Heritage Discovery & Responsible Tourism Portal

Academic project developed by **Team 10** (First-year M.Tech CSE Integrated, **26CS101 Software Development Practices**).

## Team Members
- RAGHAV S (`26CJ035`)
- RICKY JACK IMMANUVEL R G (`26CJ036`)
- ROHAN R (`26CJ037`)
- SAMRIDDI S (`26CJ041`)

## Features Included
- **Home (`/`)**: Heritage hero, featured Indian monuments, category links, why HeritageTrail, and responsible tourism preview.
- **Explore (`/explore`) & Site Details (`/sites/$slug`)**: Search bar, category and state filters, favourite toggling, site history, sample visiting hours/fees, Google Maps links, and site-specific guidelines.
- **Visit Planner & Billing (`/visit`)**: Validated visit planning form, simulated slot availability, unique demo booking reference (`HT-2026-XXXX`), and live pass/service billing calculator with 18% demo GST.
- **Gallery (`/gallery`)**: Responsive Indian heritage photo grid with keyboard-accessible lightbox modal.
- **Responsible Tourism (`/responsible-tourism`)**: Six clear preservation principles for heritage travellers.
- **Dashboard (`/dashboard`) & Auth (`/auth`)**: Demo registration followed by password-checked sign-in and guest mode (no plaintext passwords saved; salted verifiers are tab-session only), saved favourites, recently viewed sites, and booking summary.
- **Feedback (`/feedback`), About (`/about`), Contact (`/contact`)**: Star rating feedback board, team table, and contact form demo.

## Project Structure
- `src/styles.css` — Forest green, cream, white, and subtle gold OKLCH design tokens and shared styles
- `src/data/heritage-sites.ts` — Curated Indian heritage sites, billing catalog, principles, and team info
- `src/lib/heritage-store.ts` — Browser `localStorage` persistence for favourites, recently viewed sites, demo bookings, and feedback
- `src/components/` — Reusable header, footer, site cards, and visit billing calculator
- `src/routes/` — Dedicated pages for every portal section

## Running Locally

```sh
bun install
bun run dev
```

## Testing & Deployment
- Run tests with `bunx vitest run`
- Deploy directly with Lovable **Publish**, or build static/worker output with `bun run build`.

## Supplied JavaScript Integration
- `calculation.js` is adapted in `src/lib/calculation.ts` and used by the Visit Billing calculator. It preserves the pass prices, negative/invalid quantity correction, 18% demo GST, and Calculate Bill action; automatic totals remain available.
- `auth.js` is adapted in `src/lib/auth.ts`, called by Auth and the shared visitor store. Registration checks password confirmation and duplicate emails; login checks registered credentials; dashboard welcomes the saved profile or guest and logout returns to Auth. `/dashboard?guest=true` supports the original guest entry.
- React renders the results instead of mutating DOM elements, and TanStack navigation replaces the original `.html` redirects.
- This is academic demonstration authentication, not secure access control. Use made-up credentials only. Accounts and salted PBKDF2 verifiers live in `sessionStorage` until the tab closes; plaintext passwords are never persisted. Favourites and demo visit plans retain their existing browser-local storage. No live authentication or booking service is connected.

## Standalone HTML Deployment
- `html-website/finalwebsite.html` is the single-file frontend version for static hosting. Its CSS, JavaScript, and bundled photographs are embedded; it needs no build step or backend.
- Upload it as `index.html` for the hosting root, or keep the filename and visit `/finalwebsite.html`.
- Wikimedia Commons photo search and Google Maps embeds require internet access. Commons photos are shown only for closely matched places and include source/license attribution; destinations without a verified match keep a location visual.
- Authentication, bookings, feedback, and contact remain browser-only demonstrations and are not sent to a service.
