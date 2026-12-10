"use client";

import { BookOpen, Brain, BriefcaseBusiness, Compass, ListChecks, MessageCircle, Puzzle, ScanSearch, Target, UsersRound, Workflow } from "lucide-react";
import { useEffect, useRef } from "react";
import { ui, type Language } from "@/data/language";
import { softSkillGroups } from "@/data/skills";
import "./SoftSkills.css";

const groupIcons = { solve: Brain, collaborate: UsersRound, adapt: Compass };
const skillIcons = {
  problemSolving: Puzzle, analysis: ScanSearch, detail: ListChecks,
  communication: MessageCircle, teamwork: UsersRound, sharing: BookOpen,
  autonomy: Target, adaptability: Workflow, business: BriefcaseBusiness,
};

export default function SoftSkills({ language }: { language: Language }) {
  const section = useRef<HTMLElement>(null);
  const { softSkillsTitle, softSkillsEyebrow, softSkillsIntro } = ui[language];

  useEffect(() => {
    const root = section.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const targets = root.querySelectorAll("[data-soft-reveal]");
    const enter = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio >= .12) target.setAttribute("data-soft-arrived", "");
      }
    }, { threshold: .12 });
    const leave = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) target.removeAttribute("data-soft-arrived");
      }
    }, { rootMargin: "32px 0px" });
    for (const target of targets) {
      enter.observe(target);
      leave.observe(target);
    }
    return () => {
      enter.disconnect();
      leave.disconnect();
      for (const target of targets) target.removeAttribute("data-soft-arrived");
    };
  }, []);

  return (
    <section ref={section} className="soft-skills botanical" id="soft-skills" aria-labelledby="soft-skills-title">
      <header className="soft-skills-intro" data-soft-reveal>
        <h2 id="soft-skills-title">{softSkillsTitle[0]} <em>{softSkillsTitle[1]}</em></h2>
        <p className="soft-skills-eyebrow">{softSkillsEyebrow}</p>
        <p>{softSkillsIntro}</p>
      </header>
      <div className="soft-skills-groups">
        {softSkillGroups.map(({ id, title, description, skills }, index) => {
          const Icon = groupIcons[id];
          return (
            <section className="soft-skills-group" key={id} aria-labelledby={`soft-skills-${id}`} data-soft-reveal>
              <div className="soft-skills-marker" aria-hidden="true">
                <span className="soft-skills-medallion"><Icon size={23} strokeWidth={1.5} /></span>
                <span className="soft-skills-number">0{index + 1}</span>
                {index < softSkillGroups.length - 1 && <span className="soft-skills-connector" />}
              </div>
              <h3 id={`soft-skills-${id}`}>{title[language]}</h3>
              <p>{description[language]}</p>
              <ul>
                {skills.map((skill) => {
                  const SkillIcon = skillIcons[skill.id];
                  return <li className="soft-skill-pill" key={skill.id}><SkillIcon size={18} strokeWidth={1.55} aria-hidden="true" />{skill[language]}</li>;
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
