import ResumePage from "@/components/sections/ResumePage";
import { resumeMetadata } from "@/data/metadata";

export const metadata = resumeMetadata("en");

export default function Page() {
  return <ResumePage language="en" />;
}
