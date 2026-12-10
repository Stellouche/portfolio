import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { pagePath, ui, type Language } from "@/data/language";
import ToolkitSearch from "./ToolkitSearch";
import "./TechnicalSkills.css";

export default function ToolkitPage({ language }: { language: Language }) {
  const fr = language === "fr";
  return (
    <div className="site-shell botanical toolkit-shell">
      <a className="skip-link" href="#main-content">{ui[language].skip}</a>
      <Header page="toolkit" language={language} />
      <main className="toolkit-page" id="main-content" tabIndex={-1}>
        <Link className="toolkit-back" href={pagePath(language) + "#skills"}>
          <ArrowLeft size={17} aria-hidden="true" />{fr ? "Retour aux compétences" : "Back to skills"}
        </Link>
        <header className="toolkit-intro">
          <h1>{fr ? <>Mon environnement <em>technique.</em></> : <>My technical <em>toolkit.</em></>}</h1>
          <p>{fr ? "Les outils, technologies et pratiques que j’utilise pour développer des logiciels." : "A closer look at the technologies and tools I work with."}</p>
        </header>
        <ToolkitSearch language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}
