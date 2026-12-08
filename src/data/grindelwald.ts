import type { Project } from "@/types/portfolio";
import home from "../../public/images/projects/grindelwald/home.png";
import story from "../../public/images/projects/grindelwald/story.png";
import world from "../../public/images/projects/grindelwald/world.png";

export const grindelwald: Project = {
  slug: "grindelwald",
  title: "Fantastic Beasts: The Crimes of Grindelwald",
  repository: "https://github.com/Stellouche/grindelwald",
  demo: "https://fantastic-beasts-alpha.vercel.app",
  featuredTools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  screenshots: [
    { image: home, caption: { en: "Film-inspired landing screen", fr: "Écran d’accueil inspiré du film" } },
    { image: story, caption: { en: "Illustrated story chapters", fr: "Chapitres illustrés de l’histoire" } },
    { image: world, caption: { en: "Interactive guide to the wizarding world", fr: "Guide interactif de l’univers des sorciers" } },
  ],
  copy: {
    en: {
      summary: "An unofficial bilingual companion to the film, with illustrated story chapters and an interactive guide to its characters, creatures, wands and spells.",
      introduction: "An unofficial interactive companion to the film. The site pairs a cinematic landing screen with illustrated chapters and a guide to the wizarding world.",
      objectiveLabel: "Project objective",
      problem: "Translate the atmosphere of the film into a web experience that balances layered visuals with clear reading and navigation on desktop and mobile.",
      features: [
        "Navigate between anchored sections and step through illustrated story chapters.",
        "Explore characters, magical creatures, wands and spells through an interactive carousel.",
        "Switch between French and English, with navigation adapted to compact screens.",
      ],
      userExperience: ["Layered portraits, mist and lightning set the tone. The chapters reveal the story in stages, while the carousel supports buttons, arrow keys and touch swipes."],
      architecture: "The Next.js App Router renders the page and its locale on the server. Shared message dictionaries supply the bilingual copy, while focused React client components handle the menu, chapter state and carousel gestures.",
    },
    fr: {
      summary: "Un site bilingue non officiel consacré au film, avec des chapitres illustrés et un guide interactif de ses personnages, créatures, baguettes et sortilèges.",
      introduction: "Un site interactif non officiel consacré au film. Il associe un écran d’accueil cinématographique, des chapitres illustrés et un guide de l’univers des sorciers.",
      objectiveLabel: "Objectif du projet",
      problem: "Transposer l’atmosphère du film dans une expérience web qui concilie des visuels en plusieurs plans, une lecture claire et une navigation adaptée au mobile comme au bureau.",
      features: [
        "Naviguer entre les sections et avancer dans les chapitres illustrés.",
        "Explorer les personnages, créatures magiques, baguettes et sortilèges dans un carrousel interactif.",
        "Basculer entre le français et l’anglais, avec une navigation adaptée aux petits écrans.",
      ],
      userExperience: ["Les portraits en plusieurs plans, la brume et les éclairs installent l’ambiance. Les chapitres dévoilent le récit par étapes, et le carrousel répond aux boutons, aux flèches du clavier et aux gestes tactiles."],
      architecture: "L’App Router de Next.js détermine la langue et rend la page côté serveur. Les dictionnaires partagés fournissent les textes bilingues. Des composants React côté client gèrent le menu, l’état des chapitres et les gestes du carrousel.",
    },
  },
};
