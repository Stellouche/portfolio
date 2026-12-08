import ProjectPage, { projectMetadata } from "@/components/sections/ProjectPage";

export const metadata = projectMetadata("grindelwald", "fr");

export default function Page() {
  return <ProjectPage slug="grindelwald" language="fr" />;
}
