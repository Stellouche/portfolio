import ProjectPage, { projectMetadata } from "@/components/sections/ProjectPage";

export const metadata = projectMetadata("grindelwald", "en");

export default function Page() {
  return <ProjectPage slug="grindelwald" language="en" />;
}
