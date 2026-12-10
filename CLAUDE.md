@AGENTS.md

# Keeping the project clean

Follow these rules on every change. Before calling work done, run `npm run lint` and `npm run build` — both must pass with no new warnings.

## Folder layout — put things where they belong
- `src/components/ui/` — reusable, self-contained UI pieces (hero, marquee, buttons…).
- `src/pages/` — one file per route (`about.tsx`, `project.tsx`…): composes sections, sets the tab title. No styling of its own beyond what the sections provide.
- `src/components/` — sections and site-level pieces that compose UI pieces (`portfolio-sections.tsx`, `site-layout.tsx`, `project-card.tsx`).
- `src/data/` — content only (projects, skills, links). No JSX, no styling. Edit text here, not inside components.
- `src/lib/` — small shared helpers and hooks (`cn`, `usePageTitle`). No React components.
- `src/assets/` — images imported from code (bundled/hashed by Vite).
- `public/` — files served as-is by URL (favicon, `logos/*.svg`).
- Do not create new top-level folders. `images/` is a scratch drop folder for raw source images: optimise them (WebP, sensible size) into `src/assets/` or `public/` and never import from `images/` directly.

## Naming
- Files: `kebab-case.tsx` / `kebab-case.ts`. Components: `PascalCase`. Hooks: `useSomething`. Constants: `camelCase` objects or `UPPER_SNAKE` for true constants.
- No spaces or capitals in asset file names (`project-shot.webp`, not `Screenshot 2026-12-10.png`).

## Code
- Import internal code with the `@/` alias, never long `../../` chains.
- Internal navigation uses `Link` from `react-router` (or a plain `<a href="/...">`, which the layout routes in-app). Never link to `#section` anchors for other pages.
- TypeScript strict: no `any`, no `@ts-ignore`, no unused imports/variables/params — delete them rather than prefixing with `_`.
- One component per file for anything reusable; keep files under ~300 lines — split when they grow past that.
- Style with Tailwind classes; merge conditional classes with `cn()`. No inline `style={{}}` except for values computed at runtime (motion values, measured sizes).
- Animation with `motion/react` (see the `motion` skill); respect `prefers-reduced-motion`.
- No `console.log`, commented-out code, or TODOs left behind in committed code.
- Images: always set `alt`, `width`/`height` (or aspect ratio), and `loading="lazy"` below the fold.
- Don't add a dependency for something a few lines of code can do; remove packages that are no longer imported.

## Leave nothing behind
- Delete unused files and assets (e.g. Vite template leftovers like `src/assets/react.svg`, `vite.svg`) once nothing references them — check with a search first.
- Never commit `node_modules/`, `dist/`, `.env*`, `*.local`, logs or screenshots; keep `.gitignore` up to date.
- Keep `AGENTS.md` accurate when structure, scripts or entrypoints change.

## Git
- Commit with `/commit`, commit + push with `/push` (in `.claude/skills/`).
- Conventional Commit messages: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`.
- Small, focused commits — one logical change each. Never force-push without being asked.
