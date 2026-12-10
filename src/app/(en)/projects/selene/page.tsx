import ProjectPage, { projectMetadata } from "@/components/sections/ProjectPage";

export const metadata = projectMetadata("selene", "en");

export default function Page() {
  return <ProjectPage slug="selene" language="en" />;
}
