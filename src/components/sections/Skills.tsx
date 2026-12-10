"use client";

import { ArrowUpRight, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { pagePath, ui, type Language } from "@/data/language";
import { skillGroups, type SkillGroupId } from "@/data/skills";
import { SkillLabel } from "./SkillLabel";
import "./TechnicalSkills.css";

const categories = skillGroups.filter((group) => group.id !== "practices");

export default function Skills({ language }: { language: Language }) {
  const section = useRef<HTMLElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<SkillGroupId>("frontend");
  const [paused, setPaused] = useState(false);
  const fr = language === "fr";

  useEffect(() => {
    const root = section.current;
    const stage = orbit.current;
    if (!root || !stage || !("IntersectionObserver" in window)) return;
    let stageVisible = false;
    const syncRotation = () => stage.toggleAttribute("data-running", stageVisible && !document.hidden);
    const viewport = new IntersectionObserver(([entry]) => {
      stageVisible = entry.isIntersecting;
      syncRotation();
    });
    const arrival = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (intersectionRatio >= .12) target.setAttribute("data-arrived", "");
        else if (!isIntersecting) target.removeAttribute("data-arrived");
      }
    }, { threshold: [0, .12] });
    viewport.observe(stage);
    for (const group of root.querySelectorAll("[data-skill-reveal]")) arrival.observe(group);
    document.addEventListener("visibilitychange", syncRotation);
    return () => {
      viewport.disconnect();
      arrival.disconnect();
      document.removeEventListener("visibilitychange", syncRotation);
      stage.removeAttribute("data-running");
    };
  }, []);

  const selected = categories.find(({ id }) => id === active) ?? categories[0];
  return (
    <section ref={section} className="technical-skills botanical" id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <header className="skills-intro" data-skill-reveal>
        <p className="skills-kicker">{fr ? "LES OUTILS QUE J’UTILISE" : "MY TECHNICAL TOOLKIT"}</p>
        <h2 id="skills-title">{fr ? "Mes compétences" : "Skills &"} <em>{fr ? "techniques." : "technologies."}</em></h2>
        <p className="skills-description">{fr ? "Les technologies que j’utilise pour développer des logiciels métier et des applications web." : "The technologies I work with, from business software to modern web applications."}</p>
      </header>
      <div className="skills-composition" data-skill-reveal>
        <div className="skills-categories" role="group" aria-label={fr ? "Catégories de compétences" : "Skill categories"}>
          {categories.map(({ id, title }) => (
            <button type="button" key={id} aria-pressed={active === id} aria-controls="skills-orbit" onClick={() => setActive(id)}>
              <span aria-hidden="true" />{title[language]}
            </button>
          ))}
        </div>
        <div className="skills-orbital">
          <div className="skills-orbit" ref={orbit} id="skills-orbit" data-paused={paused}>
            <span className="skills-track" aria-hidden="true" />
            <span className="skills-track skills-track--inner" aria-hidden="true" />
            {categories.map(({ id, title, featured }) => (
              <div className="skills-constellation" key={id} data-selected={active === id} aria-hidden={active !== id}>
                <h3 className="skills-orbit-center">{title[language]}</h3>
                <ul className="skills-orbit-list" aria-label={title[language]}>
                  {featured.map((label, index) => (
                    <li key={label} style={{ "--orbit-index": index } as CSSProperties}>
                      <SkillLabel label={label} language={language} group={id} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="skills-orbit-description" aria-live="polite" aria-atomic="true">{selected.description[language]}</p>
          <button type="button" className="skills-rotation" aria-controls="skills-orbit" onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            {paused ? (fr ? "Reprendre la rotation" : "Resume rotation") : (fr ? "Mettre la rotation en pause" : "Pause rotation")}
          </button>
        </div>
      </div>
      <div className="skills-link" data-skill-reveal>
        <Link className="about-resume-link" href={pagePath(language, "toolkit")}>
          {ui[language].showSkills}
          <span className="about-resume-icon"><ArrowUpRight size={15} aria-hidden="true" /></span>
        </Link>
      </div>
    </section>
  );
}
