import type { Project } from "@/types/portfolio";
import overview from "../../public/images/projects/opsboard/overview.png";
import requests from "../../public/images/projects/opsboard/requests.png";
import workload from "../../public/images/projects/opsboard/workload.png";
import activity from "../../public/images/projects/opsboard/activity.png";

export const opsBoard: Project = {
  slug: "opsboard",
  title: "OpsBoard",
  repository: "https://github.com/Stellouche/opsboard",
  demo: "https://opsboard-nu.vercel.app/",
  featuredTools: ["Vue 3", "TypeScript", "Vite", "IndexedDB"],
  frontend: ["Vue 3", "TypeScript", "Vite", "Vue Router", "Pinia", "Vue I18n", "Tailwind CSS", "Lucide"],
  storage: ["IndexedDB", "Dexie"],
  screenshots: [
    { image: overview, caption: { en: "Operations dashboard", fr: "Tableau de bord des opérations" } },
    { image: requests, caption: { en: "Requests and filters", fr: "Demandes et filtres" } },
    { image: workload, caption: { en: "Team workload", fr: "Charge de travail des équipes" } },
    { image: activity, caption: { en: "Activity history", fr: "Historique d’activité" } },
  ],
  copy: {
    en: {
      summary: "An operations management demo for tracking requests, assigning them to teams and monitoring workloads. The bilingual interface includes light and dark themes, and data is stored locally in the browser.",
      introduction: "OpsBoard is a bilingual web app for managing operational requests across teams. The demo starts with a fictional workspace that can be used to explore the full workflow.",
      objectiveLabel: "Project objective",
      problem: "Bring requests, ownership, deadlines and team workload into one workspace so a team can see what needs attention and who is handling it.",
      features: [
        "Create and edit requests, assign work to teams and members, and follow changes in status.",
        "Use the dashboard to track deadlines and workload, then open a filtered list to investigate.",
        "Search by reference or title, combine filters, and follow comments and activity history.",
      ],
      userExperience: ["The dashboard gives a quick overview and leads directly to the relevant requests. The interface supports French and English, light and dark themes, and a keyboard shortcut to focus search."],
      galleryNote: "The screenshots show fictional requests from the demo workspace.",
      architecture: "Vue Router handles navigation and Pinia exposes reactive data to the interface. A Dexie service writes request changes and their activity entries together in an IndexedDB transaction. Data persists in the current browser and can be reset to the original sample workspace.",
    },
    fr: {
      summary: "Une application de démonstration pour suivre les demandes opérationnelles, les attribuer aux équipes et visualiser leur charge de travail. L’interface bilingue propose deux thèmes et conserve les données dans le navigateur.",
      introduction: "OpsBoard est une application web bilingue de gestion des demandes opérationnelles. La démonstration propose un espace de travail fictif pour découvrir le parcours complet, de la création d’une demande au suivi de son activité.",
      objectiveLabel: "Objectif du projet",
      problem: "Réunir les demandes, leur attribution, les échéances et la charge des équipes pour repérer les sujets prioritaires et savoir qui s’en occupe.",
      features: [
        "Créer et modifier les demandes, les attribuer aux équipes et à leurs membres, puis suivre les changements de statut.",
        "Suivre les échéances et la charge de travail dans le tableau de bord, puis accéder aux listes filtrées.",
        "Rechercher par référence ou par titre, combiner les filtres et consulter les commentaires et l’historique d’activité.",
      ],
      userExperience: ["Le tableau de bord donne une vue d’ensemble et mène directement aux demandes concernées. L’interface est disponible en français et en anglais, avec des thèmes clair et sombre et un raccourci clavier pour accéder à la recherche."],
      galleryNote: "Les captures présentent les demandes fictives de l’espace de démonstration.",
      architecture: "Vue Router gère la navigation et Pinia met les données réactives à disposition de l’interface. Un service Dexie enregistre les modifications et leurs entrées d’historique dans une même transaction IndexedDB. Les données restent dans le navigateur et l’espace de démonstration peut être réinitialisé.",
    },
  },
};
