import { ArrowUpRight, GraduationCap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { continuousLearning, projectCategories, projectLabels, projects } from "@/data/projects";
import { pagePath, type Language } from "@/data/language";
import ProjectsMotion from "./ProjectsMotion";
import "./Projects.css";

export default function Projects({ language }: { language: Language }) {
  const labels = projectLabels[language];
  const learning = continuousLearning[language];
  return (
    <ProjectsMotion>
      <header className="projects-heading" data-project-reveal>
        <p className="projects-kicker">{labels.eyebrow}</p>
        <h2 id="projects-title">{labels.heading[0]} <em>{labels.heading[1]}</em></h2>
        <p>{labels.intro}</p>
      </header>
      <div className="project-list">
        {projects.map(({ slug, title, cardTitle, category, featuredTools, copy, screenshots }, index) => {
          const cover = screenshots[0];
          const heading = cardTitle ?? copy[language].title ?? title;
          return (
            <article id={`project-${slug}`} className="project-entry" key={slug} data-project-reveal>
              <div className="project-preview">
                <div className="project-preview-frame">
                  <Image src={cover.image} alt={cover.caption[language]} fill sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1280px) 48vw, 610px" quality={92} />
                </div>
              </div>
              <div className="project-summary">
                <p className="projects-kicker">{String(index + 1).padStart(2, "0")} / {projectCategories[category][language]}</p>
                <h3>{heading}</h3>
                {copy[language].development && <p className="project-status">{labels.inDevelopment}</p>}
                <p className="project-description">{copy[language].summary}</p>
                <ul className="project-technologies">
                  {featuredTools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <Link className="about-resume-link" href={pagePath(language, { project: slug })} aria-label={`${labels.explore}: ${heading}`}>
                  {labels.explore}
                  <span className="about-resume-icon"><ArrowUpRight size={15} aria-hidden="true" /></span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <section className="projects-learning" id="project-learning" aria-labelledby="projects-learning-title" data-project-reveal>
        <header>
          <p className="projects-kicker">{learning.eyebrow}</p>
          <h3 id="projects-learning-title">{learning.heading[0]} <em>{learning.heading[1]}</em></h3>
        </header>
        <div className="projects-learning-course">
          <span className="projects-learning-icon"><GraduationCap size={24} strokeWidth={1.6} aria-hidden="true" /></span>
          <div className="projects-learning-content">
            <p className="projects-learning-institution">{continuousLearning.institution}</p>
            <h4>{continuousLearning.title}</h4>
            <p className="project-description">{learning.description}</p>
            <ul className="project-technologies">
              {learning.topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
            <a className="about-resume-link justify-self-start" href={continuousLearning.repository} target="_blank" rel="noopener noreferrer">
              {learning.explore}
              <span className="about-resume-icon"><ArrowUpRight size={15} aria-hidden="true" /></span>
            </a>
          </div>
        </div>
      </section>
    </ProjectsMotion>
  );
}
