import { ui, type Language } from "@/data/language";
import { frenchFocusAreas, portfolio, portfolioFrench } from "@/data/portfolio";
import { focusAreas } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About({ language }: { language: Language }) {
  const copy = language === "fr" ? portfolioFrench : portfolio;
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="about">
      <SectionHeading id="about-title">{ui[language].about}</SectionHeading>
      <div>
        <div className="about-copy">
          {copy.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <ul className="focus-list">
          {focusAreas.map(({ label, symbol }) => (
            <li key={label}><span aria-hidden="true">{symbol}</span>{language === "fr" ? frenchFocusAreas[label] ?? label : label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

