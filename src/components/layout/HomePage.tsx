import { ui, type Language } from "@/data/language";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import SoftSkills from "@/components/sections/SoftSkills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import { metadataBase } from "@/data/metadata";
import { contact, portfolio } from "@/data/portfolio";
import { portfolioName } from "@/data/site";

const personId = new URL("/#person", metadataBase).href;
const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": personId, name: portfolioName, jobTitle: "Full-stack developer",
      url: metadataBase.href, sameAs: contact.profiles.map(({ href }) => href) },
    { "@type": "WebSite", "@id": new URL("/#website", metadataBase).href, name: portfolio.title,
      url: metadataBase.href, inLanguage: ["en", "fr"], publisher: { "@id": personId } },
  ],
}).replace(/</g, "\\u003c");

export default function HomePage({ language }: { language: Language }) {
  return (
    <div className="site-shell" lang={language}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      <a className="skip-link" href="#main-content">{ui[language].skip}</a>
      <Header language={language} page="home" />
      <main id="main-content" tabIndex={-1}>
        <Hero language={language} />
        <Services language={language} />
        <About language={language} />
        <Skills language={language} />
        <SoftSkills language={language} />
        <Experience language={language} />
        <Projects language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}

