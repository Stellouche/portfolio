import ProjectPage, { projectMetadata } from "@/components/sections/ProjectPage";

export const metadata = projectMetadata("the-cozy-pack", "en");

export default function Page() {
  return <ProjectPage slug="the-cozy-pack" language="en" />;
}
