import ProjectPage, { projectMetadata } from "@/components/sections/ProjectPage";

export const metadata = projectMetadata("vylox", "en");

export default function Page() {
  return <ProjectPage slug="vylox" language="en" />;
}
