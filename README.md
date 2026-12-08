# Stella Petrescu — Developer Portfolio

My bilingual portfolio presents my software development experience, technical skills and selected projects. The interface is available in English and French, with a language switcher that keeps readers on the corresponding page.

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
| [DataLens](https://stella-petrescu-portfolio.vercel.app/projects/datalens) | Inspect, clean and export CSV and Excel data. |
| [OpsBoard](https://stella-petrescu-portfolio.vercel.app/projects/opsboard) | Track operational requests, ownership and team workloads in a browser-based demo. |
| [Fantastic Beasts: The Crimes of Grindelwald](https://stella-petrescu-portfolio.vercel.app/projects/grindelwald) | An unofficial bilingual film companion with illustrated chapters and an interactive guide. |

Each project has an English and French case study with a screenshot gallery. The home page includes expandable skills and experience panels, and the contact page offers email copying and profile links.

## Stack and prerequisites

Next.js App Router, React, TypeScript, Tailwind CSS and Lucide icons. Use Node.js 24 LTS and npm. The portfolio uses local assets and has no database or backend credentials.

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
- `public/images/` contains the portrait, skill logos and project screenshots.

| Page | English | Français |
| --- | --- | --- |
| Home | `/` | `/fr` |
| Contact | `/contact` | `/fr/contact` |
| DataLens | `/projects/datalens` | `/projects/datalens/fr` |
| OpsBoard | `/projects/opsboard` | `/projects/opsboard/fr` |
| Fantastic Beasts | `/projects/grindelwald` | `/projects/grindelwald/fr` |

The header switcher selects the equivalent route in the other language and preserves the current section anchor. Each page declares its language in the initial HTML.

The home cards and project pages share the catalog in `src/data/projects.ts`. To publish a new project, register its content and screenshots, then add its two route files using the shared `ProjectPage` component.

## Deployment on Vercel

Import the Git repository with the Next.js preset, select Node.js 24.x and keep the default install and build commands. Vercel runs this as a Next.js project with image optimization.

Set `SITE_URL` to the public origin, including `https://` and without a path, when the final domain is known. If omitted, the portfolio uses `VERCEL_PROJECT_PRODUCTION_URL` when Vercel exposes it. Without either value, the site still builds and omits domain-dependent canonical, alternate and Open Graph URLs. Rebuild after changing the public origin.
