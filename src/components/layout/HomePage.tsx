import { ui, type Language } from "@/data/language";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function HomePage({ language }: { language: Language }) {
  return (
    <div className="site-shell" lang={language}>
      <a className="skip-link" href="#main-content">{ui[language].skip}</a>
      <Header language={language} page="home" />
      <main id="main-content" tabIndex={-1}>
        <Hero language={language} />
        <div className="content">
          <svg className="section-thread" aria-hidden="true" focusable="false" viewBox="0 0 1200 2400" preserveAspectRatio="none">
            <path d="M1260 25C820 120 1250 360 1120 550S-130 760 10 1100 1260 1350 1180 1710 180 2060 40 2420" />
            <path d="M1260 95C890 170 1280 400 1150 575S-90 785 50 1105 1300 1370 1220 1740 205 2080 75 2420" />
          </svg>
          <About language={language} />
          <Skills language={language} />
          <Experience language={language} />
          <Projects language={language} />
          <Contact language={language} />
        </div>
      </main>
      <Footer language={language} />
    </div>
  );
}

