import ProjectPage, { projectMetadata } from "@/components/sections/ProjectPage";

export const metadata = projectMetadata("the-cozy-pack", "fr");

export default function Page() {
  return <ProjectPage slug="the-cozy-pack" language="fr" />;
}
