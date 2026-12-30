# AGENTS.md

## Commands (npm; `package-lock.json` present)
- `npm run dev` — start Vite dev server.
- `npm run lint` — run Oxlint (`.oxlintrc.json`; React + TS + OXC rules, no type-aware rules configured).
- `npm run build` — runs `tsc -b && vite build` (TypeScript project references + production build). Use this as the typecheck/build verification.
- `npm run preview` — serve the production build.

No test script/test runner is configured in `package.json`.

## Project shape / entrypoints
- Single-package Vite + React + TypeScript app (not a monorepo).
- Runtime flow: `index.html` -> `src/main.tsx` (mounts React, imports `src/index.css`) -> `src/App.tsx` (the `react-router` route table) -> `src/components/site-layout.tsx` (shared frame) -> a page in `src/pages/`.
- Multi-page site: `/`, `/about`, `/education`, `/projects`, `/projects/:slug`, `/contact`, and a `*` 404. Add a page by creating `src/pages/<name>.tsx` and a route in `App.tsx`; add its nav link in `site-layout.tsx` (`NAV`) and the footer columns in `portfolio-sections.tsx` (`SiteFooter`).
- `SiteLayout` renders `<Elias>` with `variant='full'` (whole hero) on `/` and `variant='bar'` (navbar only) elsewhere; the ink splash plays once, on the first page load. On touch screens (`hover: none`) the first load always redirects to `/`, so deep links open the home page on phones. It also turns same-site plain `<a href="/...">` clicks (hero nav, footer, `InkButton`) into client-side navigation; in our own components use `Link` from `react-router`.
- Sections live in `src/components/portfolio-sections.tsx` as exported components taking an `index` (the "01 /" label) and `first` (renders the page's `h1`); pages compose them inside `SectionsRoot`. Project cards: `src/components/project-card.tsx`. Content: `src/data/portfolio.ts` (profile, about, education, courses, links) and `src/data/projects.ts` (client work, SaaS products, personal projects; each has a unique `slug`).
- Shared helpers: `src/lib/utils.ts` (`cn`), `src/lib/use-page-title.ts` (tab title per page).
- Deploy target is Vercel: `vercel.json` rewrites every non-`/api/` path to `index.html` so deep links work; the contact form posts to FormSubmit (`CONTACT.endpoint` in `src/data/portfolio.ts`, `formsubmit.co/ajax/<email>`), so there is no backend.
- Static assets live in `src/assets/` and `public/` (favicon/icons served from `public/`).

## Tooling / conventions that matter
- Path alias: `@/*` maps to `./src/*` (configured in both `vite.config.ts` and `tsconfig.app.json`; keep them in sync).
- Tailwind CSS v4 is wired through `@tailwindcss/vite` and `@import "tailwindcss";` in `src/index.css` (no `tailwind.config.*`).
- TypeScript is strict about unused locals/params (`noUnusedLocals`, `noUnusedParameters`); app TS config uses `moduleResolution: "bundler"` and `jsx: "react-jsx"`.
- `src/components/ui/elias-author-hero.tsx` is a self-contained animated component: it injects its fonts/global CSS at runtime and uses `motion/react` + `lucide-react`. Preserve this pattern when extending it; prefer the `@/` alias for internal imports.
- `README.md` is the stock Vite template (partially stale vs actual deps/scripts); prefer `package.json`/config files as the source of truth.
