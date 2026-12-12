import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitBranch, Languages, LayoutList, ScanSearch, Workflow } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { pagePath, ui, type Language } from "@/data/language";
import { pageMetadata } from "@/data/metadata";
import { projectCategories, projectLabels, projects } from "@/data/projects";
import { skillLogos } from "@/data/skills";
import ProjectGallery from "./ProjectGallery";
import { SkillLabel } from "./SkillLabel";
import "./Projects.css";

const featureIcons = [LayoutList, ScanSearch, Workflow, Languages];

function findProject(slug: string) {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export function projectMetadata(slug: string, language: Language): Metadata {
  const project = findProject(slug);
  const cover = project.screenshots[0];
  return pageMetadata({
    language, page: { project: slug }, title: `${project.copy[language].title ?? project.title} | ${language === "fr" ? "Projet de Stella Petrescu" : "Project by Stella Petrescu"}`, description: project.copy[language].summary,
    image: { url: cover.image.src, width: cover.image.width, height: cover.image.height, alt: cover.caption[language] },
  });
}

export default function ProjectPage({ slug, language }: { slug: string; language: Language }) {
  const project = findProject(slug);
  const labels = projectLabels[language];
  const copy = project.copy[language];
  const demo = typeof project.demo === "string" ? project.demo : project.demo?.[language];
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const tools = [...new Set([...project.frontend, ...(project.backend ?? []), ...(project.storage ?? [])])];
  const back = pagePath(language) + `#project-${slug}`;
  return (
    <div className="site-shell botanical project-shell" lang={language}>
      <a className="skip-link" href="#main-content">{ui[language].skip}</a>
      <Header language={language} page={{ project: slug }} />
      <main id="main-content" className="project-page" tabIndex={-1}>
        <Link className="project-back" href={back}><ArrowLeft size={18} aria-hidden="true" />{labels.back}</Link>
        <header className="project-page-header">
          <p className="projects-kicker">{String(index + 1).padStart(2, "0")} / {projectCategories[project.category][language]}</p>
          <h1 id="project-introduction" tabIndex={-1}>{copy.title ?? project.title}</h1>
          {copy.development && <p className="project-status">{labels.inDevelopment}</p>}
          <p className="project-description">{copy.introduction}</p>
          {(demo || project.repository) && <div className="project-page-actions">
            {demo && <a className="button button--primary" href={demo} target="_blank" rel="noopener noreferrer">
              {labels.demo}<ArrowUpRight size={17} aria-hidden="true" />
            </a>}
            {project.repository && <a className="button button--outline" href={project.repository} target="_blank" rel="noopener noreferrer">
              <GitBranch size={16} aria-hidden="true" />{labels.github}<ArrowUpRight size={16} aria-hidden="true" />
            </a>}
          </div>}
        </header>
        <section className="project-media" id="project-screenshots" aria-label={labels.screenshots}>
          <ProjectGallery language={language} screenshots={project.screenshots.map(({ image, caption }) => ({ image, caption: caption[language] }))} />
          {copy.galleryNote && <p className="project-gallery-note">{copy.galleryNote}</p>}
        </section>
        <section className="project-page-block" aria-labelledby="project-problem">
          <h2 id="project-problem">{labels.problem}</h2><p>{copy.problem}</p>
        </section>
        <section className="project-page-block" aria-labelledby="project-features">
          <h2 id="project-features">{labels.features}</h2>
          <ul className="project-features">
            {copy.features.map((feature, i) => {
              const Icon = featureIcons[i % featureIcons.length];
              return <li key={feature}><Icon size={20} aria-hidden="true" /><span>{feature}</span></li>;
            })}
          </ul>
        </section>
        {copy.userExperience && <section className="project-page-block" aria-labelledby="project-user-experience">
          <h2 id="project-user-experience">{labels.userExperience}</h2>
          {copy.userExperience.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>}
        <section className="project-page-block" aria-labelledby="project-stack">
          <h2 id="project-stack">{labels.stack}</h2>
          <ul className="project-technologies">{tools.map((tool) => <li key={tool}>{skillLogos[tool] ? <SkillLabel label={tool} language={language} group="frontend" /> : tool}</li>)}</ul>
        </section>
        <section className="project-page-block" aria-labelledby="project-architecture">
          <h2 id="project-architecture">{labels.architecture}</h2><p>{copy.architecture}</p>
        </section>
        {copy.development && <section className="project-page-block" aria-labelledby="project-development">
          <h2 id="project-development">{labels.development}</h2><p>{copy.development}</p>
        </section>}
        <nav className="project-pagination" aria-label={labels.navigation}>
          {previous && <Link className="project-previous" href={pagePath(language, { project: previous.slug })}><span>{labels.previous}</span><strong><ArrowLeft size={16} aria-hidden="true" />{previous.cardTitle ?? previous.title}</strong></Link>}
          {next && <Link className="project-next" href={pagePath(language, { project: next.slug })}><span>{labels.next}</span><strong>{next.cardTitle ?? next.title}<ArrowRight size={16} aria-hidden="true" /></strong></Link>}
          <Link className="project-back project-bottom-back" href={back}><ArrowLeft size={17} aria-hidden="true" />{labels.back}</Link>
        </nav>
      </main>
      <Footer language={language} />
    </div>
  );
}
