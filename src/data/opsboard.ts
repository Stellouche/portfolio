import type { Project } from "@/types/portfolio";
import overview from "../../public/images/projects/opsboard/overview.png";
import requests from "../../public/images/projects/opsboard/requests.png";
import workload from "../../public/images/projects/opsboard/workload.png";
import activity from "../../public/images/projects/opsboard/activity.png";

export const opsBoard: Project = {
  slug: "opsboard",
  title: "OpsBoard",
  category: "business",
  repository: "https://github.com/Stellouche/opsboard",
  demo: "https://opsboard-nu.vercel.app/",
  featuredTools: ["Vue 3", "TypeScript", "IndexedDB"],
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
      summary: "A functional prototype for tracking operational requests, assigning them to teams and visualizing workloads, with local storage in IndexedDB.",
      introduction: "OpsBoard is a bilingual operations management prototype. Its dashboard makes it easy to track requests, see who is assigned to them and review team workloads. The demo uses fictional data and stores changes locally in IndexedDB.",
      problem: "Bring requests, ownership, deadlines and team workload into one workspace so a team can see what needs attention and who is handling it.",
      features: [
        "Create and edit requests, assign work to teams and members, and follow changes in status.",
        "Use the dashboard to track deadlines and workload, then open a filtered list to investigate.",
        "Search by reference or title, combine filters, and follow comments and activity history.",
        "Switch between French and English and between light and dark themes.",
      ],
      userExperience: ["The dashboard gives a quick overview and leads directly to the relevant requests. The interface supports French and English, light and dark themes, and a keyboard shortcut to focus search."],
      galleryNote: "The screenshots show fictional requests from the demo workspace.",
      architecture: "Vue Router handles navigation and Pinia exposes reactive data to the interface. A Dexie service writes request changes and their activity entries together in an IndexedDB transaction. Data persists in the current browser and can be reset to the original sample workspace.",
    },
    fr: {
      summary: "Un prototype fonctionnel pour suivre les demandes, les attribuer aux équipes et visualiser leur charge de travail. Les données sont stockées dans IndexedDB.",
      introduction: "OpsBoard est un prototype bilingue de gestion des opérations. Le tableau de bord permet de suivre les demandes, de voir à qui elles sont attribuées et de visualiser la charge des équipes. La démo utilise des données fictives et enregistre les modifications dans IndexedDB, dans le navigateur.",
      problem: "Réunir les demandes, leurs responsables, les échéances et la répartition du travail pour que l'équipe puisse repérer les priorités.",
      features: [
        "Créer et modifier les demandes, les attribuer aux équipes et à leurs membres, puis suivre les changements de statut.",
        "Suivre les échéances et la charge de travail dans le tableau de bord, puis accéder aux listes filtrées.",
        "Rechercher par référence ou par titre, combiner les filtres et consulter les commentaires et l’historique d’activité.",
        "Choisir la langue, française ou anglaise, et le thème, clair ou sombre.",
      ],
      userExperience: ["Le tableau de bord donne une vue d’ensemble et mène directement aux demandes concernées. L’interface est disponible en français et en anglais, avec des thèmes clair et sombre et un raccourci clavier pour accéder à la recherche."],
      galleryNote: "Les captures présentent les demandes fictives de l’espace de démonstration.",
      architecture: "Vue Router gère la navigation et Pinia met les données réactives à disposition de l’interface. Un service Dexie enregistre les modifications et leurs entrées d’historique dans une même transaction IndexedDB. Les données restent dans le navigateur et l’espace de démonstration peut être réinitialisé.",
    },
  },
};
