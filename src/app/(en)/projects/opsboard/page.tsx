import ProjectPage, { projectMetadata } from "@/components/sections/ProjectPage";

export const metadata = projectMetadata("opsboard", "en");

export default function Page() {
  return <ProjectPage slug="opsboard" language="en" />;
}
