import { CodeXml, Database, GitBranch, Monitor, Workflow } from "lucide-react";
import Image from "next/image";
import type { Language } from "@/data/language";
import { frenchSkills, skillLogos, type SkillGroupId } from "@/data/skills";

export const skillGroupIcons = { frontend: Monitor, backend: CodeXml, databases: Database, tools: GitBranch, practices: Workflow };

export function SkillLabel({ label, language, group }: { label: string; language: Language; group: SkillGroupId }) {
  const logo = skillLogos[label];
  const Icon = skillGroupIcons[group];
  return (
    <>
      <span className="toolkit-skill-icon">
        {logo ? <Image src={`/images/skills/${logo}.svg`} width={26} height={26} alt="" unoptimized /> : <Icon size={24} aria-hidden="true" />}
      </span>
      <span>{language === "fr" ? frenchSkills[label] ?? label : label}</span>
    </>
  );
}
