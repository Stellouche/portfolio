import ResumePage from "@/components/sections/ResumePage";
import { resumeMetadata } from "@/data/metadata";

export const metadata = resumeMetadata("fr");

export default function Page() {
  return <ResumePage language="fr" />;
}
