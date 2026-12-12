import ProjectPage, { projectMetadata } from "@/components/sections/ProjectPage";

export const metadata = projectMetadata("vylox", "fr");

export default function Page() {
  return <ProjectPage slug="vylox" language="fr" />;
}
