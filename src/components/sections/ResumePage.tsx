import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { pagePath, ui, type Language } from "@/data/language";
import { contact, resumeFiles } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { publicPortfolioOrigin } from "@/data/site";
import ResumePreview from "./ResumePreview";

// Both public PDFs contain these same five links.
const documentLinks = [
  { label: "Portfolio", href: publicPortfolioOrigin },
  ...[...contact.profiles].reverse(),
  ...["opsboard", "datalens"].flatMap((slug) => {
    const project = projects.find((entry) => entry.slug === slug);
    return project?.repository ? [{ label: project.title, href: project.repository }] : [];
  }),
];

export default function ResumePage({ language }: { language: Language }) {
  const labels = ui[language];
  const resume = resumeFiles[language];

  return (
    <div className="site-shell botanical resume-shell">
      <a className="skip-link" href="#main-content">{labels.skip}</a>
      <Header page="resume" language={language} />
      <main className="resume-page" id="main-content" tabIndex={-1}>
        <Link className="project-back" href={pagePath(language) + "#about"}><ArrowLeft size={18} aria-hidden="true" />{labels.backToAbout}</Link>
        <div className="resume-heading">
          <h1>{labels.resumeTitle}</h1>
          <Button href={resume} download><Download size={17} aria-hidden="true" />{labels.downloadPdf}</Button>
        </div>
        <p className="resume-fallback">{labels.resumeFallback}{" "}
          <a href={resume} target="_blank" rel="noopener noreferrer">{labels.openPdf}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </p>
        <nav className="resume-links" aria-labelledby="resume-links-title">
          <h2 id="resume-links-title">{language === "fr" ? "Liens du CV" : "Links from the résumé"}</h2>
          <ul>
            {documentLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}<ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only"> ({labels.newTab})</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ResumePreview file={resume} language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}
