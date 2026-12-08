import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projectLabels, projects } from "@/data/projects";
import { pagePath, type Language } from "@/data/language";
import SectionHeading from "@/components/ui/SectionHeading";
import Artwork from "@/components/ui/Artwork";

export default function Projects({ language }: { language: Language }) {
  const labels = projectLabels[language];

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <SectionHeading id="projects-title">{labels.selected}</SectionHeading>
      <div className="project-list">
        {projects.map(({ slug, title, featuredTools, repository, copy, screenshots, demo }) => {
          const detailPath = pagePath(language, { project: slug }) + "#project-introduction";
          const cover = screenshots[0];
          const preview = <Artwork image={{ src: cover.image, alt: cover.caption[language] }} className="project-art" sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 869px) 88vw, (max-width: 1360px) 44vw, 600px" quality={92} />;
          return (
            <article className="project-card" key={slug}>
              {preview}
              <div className="project-summary">
                <h3 className="project-card-heading">
                  <Link className="project-title-link" href={detailPath}>{title}<ArrowUpRight className="project-arrow" size={20} aria-hidden="true" /></Link>
                </h3>
                <p>{copy[language].summary}</p>
                <ul className="skill-list">{featuredTools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                <div className="project-card-actions">
                  <a className="button button--outline" href={repository} target="_blank" rel="noopener noreferrer">
                    {labels.github}<ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  {demo && <a className="button button--primary" href={demo} target="_blank" rel="noopener noreferrer">
                    {labels.demo}<ArrowUpRight size={16} aria-hidden="true" />
                  </a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
