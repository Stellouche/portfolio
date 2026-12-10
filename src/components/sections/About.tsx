import { AppWindow, ArrowUpRight, ChartNoAxesColumn, ClipboardList, CodeXml, Database, Globe } from "lucide-react";
import Link from "next/link";
import { pagePath, ui, type Language } from "@/data/language";
import { portfolio, portfolioFrench } from "@/data/portfolio";
import BotanicalMotion from "./BotanicalMotion";

const focusAreas = [
  { Icon: CodeXml, en: "Software development", fr: "Développement logiciel" },
  { Icon: Globe, en: "Web development", fr: "Développement web" },
  { Icon: Database, en: "Databases & APIs", fr: "Bases de données et API" },
  { Icon: AppWindow, en: "Business applications", fr: "Applications métier" },
  { Icon: ChartNoAxesColumn, en: "Data & Reporting", fr: "Données et reporting" },
  { Icon: ClipboardList, en: "Business analysis", fr: "Analyse fonctionnelle" },
];

export default function About({ language }: { language: Language }) {
  const copy = language === "fr" ? portfolioFrench : portfolio;
  const { aboutEyebrow, aboutHeading, aboutDomains, viewResume } = ui[language];
  return (
    <BotanicalMotion language={language} variant="about">
      <div className="about-layout">
        <div className="about-heading" data-about-reveal>
          <p className="about-eyebrow">{aboutEyebrow}</p>
          <h2 id="about-title">
            <span className="about-title-line"><span>{aboutHeading[0]}</span></span>{" "}
            <span className="about-title-line"><span>{aboutHeading[1]} <em>{aboutHeading[2]}</em></span></span>
          </h2>
          <Link className="about-resume-link" href={pagePath(language, "resume")}>
            {viewResume}
            <span className="about-resume-icon"><ArrowUpRight size={15} aria-hidden="true" /></span>
          </Link>
        </div>
        <div className="about-copy">
          {copy.about.map((paragraph) => <p key={paragraph} data-about-reveal>{paragraph}</p>)}
        </div>
      </div>
      <div className="about-domains" data-about-reveal>
        <h3 className="about-eyebrow">{aboutDomains}</h3>
        <ul className="focus-list">
          {focusAreas.map(({ Icon, en, fr }) => (
            <li key={en}><Icon size={24} strokeWidth={1.6} aria-hidden="true" />{language === "fr" ? fr : en}</li>
          ))}
        </ul>
      </div>
    </BotanicalMotion>
  );
}

