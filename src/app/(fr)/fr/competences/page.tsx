import ToolkitPage from "@/components/sections/ToolkitPage";
import { toolkitMetadata } from "@/data/metadata";

export const metadata = toolkitMetadata("fr");

export default function Page() {
  return <ToolkitPage language="fr" />;
}
