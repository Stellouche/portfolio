# Stella Petrescu — Developer Portfolio

My bilingual portfolio brings together my experience as a full-stack developer, the tools I work with, and personal projects in software, data and web development.

[View the live portfolio](https://stella-petrescu-portfolio.vercel.app/)

![Desktop home page with the introduction, portrait and experience highlights](docs/screenshots/home-desktop.jpg)

<details>
<summary>Mobile view and project page</summary>

<img src="docs/screenshots/home-mobile.jpg" alt="Portfolio home page on a mobile screen" width="360">

![OpsBoard project page with its case study and screenshot gallery](docs/screenshots/project-opsboard.jpg)

</details>

## Selected projects

| Project | Overview |
| --- | --- |
| [The Cozy Pack](https://the-cozy-pack.vercel.app/en) | A trilingual dog care website with services, pricing and a booking request flow. |
| [Sélène](https://stella-petrescu-portfolio.vercel.app/projects/selene) | Explore the eight phases of the Moon in an interactive bilingual observatory. |
| [DataLens](https://stella-petrescu-portfolio.vercel.app/projects/datalens) | Inspect, clean and export CSV and Excel data. |
| [OpsBoard](https://stella-petrescu-portfolio.vercel.app/projects/opsboard) | Track operational requests, ownership and team workloads in a browser-based demo. |
| [Fantastic Beasts: The Crimes of Grindelwald](https://stella-petrescu-portfolio.vercel.app/projects/grindelwald) | An unofficial bilingual film companion with illustrated chapters and an interactive guide. |

Each project has a case study and keyboard-accessible screenshot gallery. The home page includes a pausable skills orbit, scroll-triggered counters and experience dialogs. The Technical Toolkit offers search and category filters. The contact page offers email copying and profile links, and each résumé has a PDF preview and download.

The Harvard Online section links to [six Python projects from CS50’s Introduction to Artificial Intelligence with Python](https://github.com/Stellouche/CS50-s-Python-class), covering search, logical reasoning and probabilistic models.

## Stack and prerequisites

Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons and React-PDF. Use Node.js 24 LTS and npm. The portfolio uses local assets and has no database or backend credentials.

## Local development

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm run lint
npm run build
npx tsc --noEmit --incremental false
npm start
```

Run the build before the standalone TypeScript check on a clean checkout, since Next.js generates route types during the build. Use `npm start` to preview the production build.

## Project structure

- `src/app/` defines the routes and the EN/FR document layouts.
- `src/components/` contains the shared page sections, navigation and interactive components.
- `src/data/` contains portfolio copy, translations and metadata configuration.
- `public/images/` contains the portrait, social preview, skill logos and project screenshots. `public/documents/` contains the two public résumé PDFs.

| Page | English | Français |
| --- | --- | --- |
| Home | `/` | `/fr` |
| Contact | `/contact` | `/fr/contact` |
| Technical Toolkit | `/skills` | `/fr/competences` |
| Résumé | `/resume` | `/fr/cv` |
| The Cozy Pack | `/projects/the-cozy-pack` | `/projects/the-cozy-pack/fr` |
| Sélène | `/projects/selene` | `/projects/selene/fr` |
| DataLens | `/projects/datalens` | `/projects/datalens/fr` |
| OpsBoard | `/projects/opsboard` | `/projects/opsboard/fr` |
| Fantastic Beasts | `/projects/grindelwald` | `/projects/grindelwald/fr` |

The header switcher selects the equivalent route in the other language and preserves the current section anchor. Each page declares its language in the initial HTML.

The home cards and project pages share the catalog in `src/data/projects.ts`. To publish a new project, register its content and screenshots, then add its two route files using the shared `ProjectPage` component.

## Deployment on Vercel

Import the Git repository with the Next.js preset, select Node.js 24.x and keep the default install and build commands. Vercel runs this as a Next.js project with image optimization.

Set `SITE_URL` to the canonical production origin, including `https://` and without a path. If omitted, the portfolio uses `VERCEL_PROJECT_PRODUCTION_URL` when exposed, then falls back to the current public origin. Rebuild after changing it. Keep Vercel's system variables enabled so builds with `VERCEL_ENV=preview` emit `noindex` and an empty sitemap.

The résumé pages and PDF responses carry `noindex`. Recruiters can still open and download both documents directly.
