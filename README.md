# Owen Makhuwila's portfolio

My portfolio website: who I am, the products and client projects I have built, and how to reach me.

**[Visit the site](https://owentech-official-portfolio.vercel.app)**

[![Owen Makhuwila, full-stack developer](https://raw.githubusercontent.com/Owentech-beep/Owentech-beep/main/assets/banner.svg)](https://owentech-official-portfolio.vercel.app)

## Highlights

- **An animated hero** with an ink splash, a portrait, a rotating shelf of projects and a letter that writes itself
- **A page for every project**, generated from one data file
- **A halftone footer** drawn on canvas, where the dots move away from your pointer
- **A tech stack strip** that pauses when you point at it
- **Made for phones too:** hover effects have a touch version
- **Respects reduced motion:** animations switch off for visitors who ask for that

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, Motion and React Router. It runs on Vercel with no backend; the contact form uses FormSubmit.

## Run it locally

You need Node.js.

```bash
git clone https://github.com/Owentech-beep/owentech-official-portfolio.git
cd owentech-official-portfolio
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs Oxlint |
| `npm run build` | Checks types and builds for production |
| `npm run preview` | Serves the production build |

## Where things are

| Path | What is in it |
|---|---|
| `src/data/` | All the text: profile, education, courses and projects |
| `src/pages/` | One file per page |
| `src/components/` | Sections and site-wide pieces |
| `src/components/ui/` | Reusable interface pieces |
| `src/lib/` | Small helpers and hooks |

To add a project, add an entry to `src/data/projects.ts` and a screenshot to `public/projects/`.

The hero and the footer started from [21st.dev](https://21st.dev) components and were adapted for this site. Logos come from Simple Icons.

---

Built by **[Owen Makhuwila](https://github.com/Owentech-beep)** · [LinkedIn](https://www.linkedin.com/in/owen-makhuwila-3772a5428/)
