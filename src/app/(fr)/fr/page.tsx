import { pageMetadata } from "@/data/metadata";
import HomePage from "@/components/layout/HomePage";

const title = "Stella Petrescu | Développeuse full-stack";
const description = "Développeuse full-stack, je conçois et améliore des applications métier et web. Découvrez mon parcours et mes projets autour du logiciel et des données.";

export const metadata = pageMetadata({ language: "fr", page: "home", title, description });

export default function Page() {
  return <HomePage language="fr" />;
}
