import { ui, type Language } from "@/data/language";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import SideDrawer from "@/components/ui/SideDrawer";

export default function SkillsDrawer({ children, language }: { children: ReactNode; language: Language }) {
  return (
    <SideDrawer
      id="technical-skills"
      title={ui[language].technical}
      triggerLabel={ui[language].showSkills}
      triggerContent={<>{ui[language].showSkills} <ArrowUpRight size={17} aria-hidden="true" /></>}
      triggerClassName="skills-more button button--outline"
      closeLabel={ui[language].closeSkills}
    >
      {children}
    </SideDrawer>
  );
}
