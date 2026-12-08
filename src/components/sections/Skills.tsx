import { ui, type Language } from "@/data/language";
import { BookOpen, BriefcaseBusiness, CodeXml, Database, GitBranch, ListChecks, MessageCircle, Monitor, Puzzle, ScanSearch, Target, UsersRound, Workflow, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { frenchSkills, skillGroups, skillLogos, softSkills } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillsDrawer from "./SkillsDrawer";

const groupIcons = { frontend: Monitor, backend: CodeXml, databases: Database, tools: GitBranch, practices: Workflow };
const softSkillIcons = [Puzzle, Workflow, UsersRound, Target, MessageCircle, BriefcaseBusiness, ScanSearch, ListChecks, BookOpen] as const;

function SkillLabel({ label, language, fallback: Icon = CodeXml }: { label: string; language: Language; fallback?: LucideIcon }) {
  const logo = skillLogos[label];

  return (
    <>
      {logo ? (
        <span className="technical-skill-logo">
          <Image src={`/images/skills/${logo}.svg`} width={18} height={18} alt="" unoptimized />
        </span>
      ) : (
        <Icon className="technical-skill-icon" size={19} aria-hidden="true" />
      )}
      <span>{language === "fr" ? frenchSkills[label] ?? label : label}</span>
    </>
  );
}

export default function Skills({ language }: { language: Language }) {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title">
      <SectionHeading id="skills-title">{ui[language].skills}</SectionHeading>
      <div className="featured-skill-groups">
        {skillGroups.filter(({ featured }) => featured.length).map(({ id, title, featured }) => (
          <div className="featured-skill-group" key={id}>
            <h3>{title[language]}</h3>
            <ul className="featured-skills">
              {featured.map((label) => <li className="featured-skill" key={label}><SkillLabel language={language} label={label} fallback={groupIcons[id]} /></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="skills-drawer-entry">
          <SkillsDrawer language={language}>
            {skillGroups.map(({ id, title, featured, additional }) => (
              <section className="technical-skills-group" key={id} aria-labelledby={`skill-group-${id}`}>
                <h3 id={`skill-group-${id}`}>{title[language]}</h3>
                <ul className="technical-skills-grid">
                  {[...featured, ...additional].map((label) => <li key={label}><SkillLabel language={language} label={label} fallback={groupIcons[id]} /></li>)}
                </ul>
              </section>
            ))}
          </SkillsDrawer>
      </div>
      <div className="soft-skills">
        <h3>{language === "fr" ? "Compétences comportementales" : "Soft Skills"}</h3>
        <ul className="featured-skills">
          {softSkills.map((skill, index) => {
            const Icon = softSkillIcons[index];
            return <li key={skill.en}><Icon size={18} aria-hidden="true" />{skill[language]}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
