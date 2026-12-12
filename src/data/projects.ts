import type { Project } from "@/types/portfolio";
import home from "../../public/images/projects/datalens/home.png";
import before from "../../public/images/projects/datalens/analysis-before.png";
import preview from "../../public/images/projects/datalens/cleaning-preview.png";
import after from "../../public/images/projects/datalens/analysis-after.png";
import seleneHome from "../../public/images/projects/selene/home.png";
import { opsBoard } from "./opsboard";
import { grindelwald } from "./grindelwald";
import { theCozyPack } from "./the-cozy-pack";
import { vylox } from "./vylox";

export const projectLabels = {
  en: {
    eyebrow: "From ideas to applications", heading: ["Selected", "projects."],
    intro: "A selection of personal projects exploring software, data and web development.",
    explore: "Explore project", back: "Back to projects", github: "GitHub repository", demo: "Live demo",
    problem: "About the project", features: "Key features", userExperience: "User experience", screenshots: "Screenshots",
    stack: "Technologies used", architecture: "Technical approach", previous: "Previous project", next: "Next project",
    navigation: "Projects",
    inDevelopment: "In development", development: "Development status",
  },
  fr: {
    eyebrow: "Des idées aux applications", heading: ["Mes", "projets."],
    intro: "Une sélection de mes projets en développement logiciel, en traitement de données et sur le web.",
    explore: "Découvrir le projet", back: "Retour aux projets", github: "Dépôt GitHub", demo: "Démo en ligne",
    problem: "À propos du projet", features: "Fonctionnalités principales", userExperience: "Expérience utilisateur", screenshots: "Captures d’écran",
    stack: "Technologies utilisées", architecture: "Approche technique", previous: "Projet précédent", next: "Projet suivant",
    navigation: "Projets",
    inDevelopment: "En cours de développement", development: "État du développement",
  },
} as const;

export const projectCategories = {
  business: { en: "Business application", fr: "Application métier" },
  data: { en: "Data & software", fr: "Traitement de données" },
  interactive: { en: "Interactive web experience", fr: "Expérience web interactive" },
  creative: { en: "Creative web development", fr: "Développement web créatif" },
  multilingual: { en: "Multilingual web application", fr: "Application web multilingue" },
  ecommerce: { en: "Frontend · E-commerce · UI/UX", fr: "Frontend · E-commerce · UI/UX" },
} as const;

export const continuousLearning = {
  institution: "Harvard Online · 2024",
  title: "CS50's Introduction to Artificial Intelligence with Python",
  repository: "https://github.com/Stellouche/CS50-s-Python-class",
  en: {
    eyebrow: "CONTINUOUS LEARNING",
    heading: ["Beyond my", "projects."],
    description: "Six Python projects exploring artificial intelligence, search algorithms, logical reasoning and probabilistic models.",
    topics: ["Python", "Artificial Intelligence", "Algorithms", "Probability"],
    explore: "Explore my Python projects",
  },
  fr: {
    eyebrow: "APPRENDRE EN CONTINU",
    heading: ["Au-delà de mes", "projets."],
    description: "Six projets en Python pour explorer l'intelligence artificielle, les algorithmes de recherche, le raisonnement logique et les modèles probabilistes.",
    topics: ["Python", "Intelligence artificielle", "Algorithmes", "Probabilités"],
    explore: "Découvrir mes projets Python",
  },
} as const;

export const projects: readonly Project[] = [
  theCozyPack,
  {
    slug: "selene",
    title: "Sélène",
    category: "interactive",
    repository: "https://github.com/Stellouche/selene",
    demo: "https://selene-ruby.vercel.app/",
    featuredTools: ["Next.js", "React", "TypeScript"],
    frontend: ["Next.js", "React", "TypeScript"],
    screenshots: [{ image: seleneHome, caption: { en: "Sélène lunar observatory", fr: "Observatoire lunaire de Sélène" } }],
    copy: {
      en: {
        summary: "An interactive experience for exploring the eight phases of the Moon, available in French and English.",
        introduction: "Sélène is a bilingual lunar observatory that brings together an interactive phase explorer and a gallery of Apollo photographs.",
        problem: "I wanted to make the lunar cycle easier to explore visually, with a quiet, astronomy-inspired design that leaves room for the images.",
        features: [
          "Select any of eight representative phases as seen from the Northern Hemisphere.",
          "See the Moon’s appearance, a short description and its approximate illuminated fraction for the selected image.",
          "Explore three Apollo archive photographs with their credits and sources.",
          "Switch between the French and English editions.",
        ],
        architecture: "Next.js prerenders the two language versions, with the copy kept in shared dictionaries. A React client component handles phase selection. NASA images are served locally as WebP files, with transparent lunar discs layered in the explorer and the archival photographs presented in grayscale.",
      },
      fr: {
        summary: "Une expérience interactive pour explorer les huit phases de la Lune, disponible en français et en anglais.",
        introduction: "Sélène est un mini-observatoire lunaire bilingue où l’on peut explorer les phases de la Lune et découvrir des photos des missions Apollo.",
        problem: "J’ai voulu rendre le cycle lunaire plus facile à découvrir, avec une interface sobre qui met les images au premier plan.",
        features: [
          "Sélectionner l’une des huit phases représentatives du cycle, vues depuis l’hémisphère Nord.",
          "Observer la Lune, lire une courte description et voir quelle proportion du disque est éclairée, avec un pourcentage approximatif.",
          "Découvrir trois photographies d’archives Apollo avec leurs crédits et leurs sources.",
          "Passer d’une version à l’autre, en français ou en anglais.",
        ],
        architecture: "Next.js prérend les deux versions linguistiques à partir de dictionnaires partagés. Un composant React côté client gère la sélection des phases. Les images de la NASA sont servies localement au format WebP, avec des disques lunaires détourés dans l’explorateur et des photographies d’archives en niveaux de gris.",
      },
    },
  },
  vylox,
  {
    slug: "datalens",
    title: "DataLens",
    category: "data",
    repository: "https://github.com/Stellouche/DataLens",
    featuredTools: ["React", "Python", "FastAPI"],
    frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "Lucide"],
    backend: ["Python", "FastAPI", "Pydantic", "openpyxl"],
    screenshots: [
      { image: home, caption: { en: "Home and file import", fr: "Accueil et import de fichiers" } },
      { image: before, caption: { en: "Analysis before cleaning", fr: "Analyse avant nettoyage" } },
      { image: preview, caption: { en: "Cleaning preview", fr: "Prévisualisation du nettoyage" } },
      { image: after, caption: { en: "Analysis after cleaning", fr: "Analyse après nettoyage" } },
    ],
    copy: {
      en: {
        galleryNote: "The analysis and cleaning screens use the fictional invoice dataset.",
        summary: "Inspect, clean and export tabular data from CSV and Excel files.",
        introduction: "DataLens is a bilingual application for inspecting and cleaning tabular data. Import a CSV or select a worksheet from an XLSX file, review data quality issues, and export the corrected table.",
        problem: "Duplicates, missing values and inconsistent formats can get in the way of analysing a spreadsheet. DataLens brings those issues into one view and lets you see the impact of a correction before applying it.",
        features: [
          "Search and filter a paginated preview for duplicates, missing values or likely type inconsistencies. Review completeness and column statistics, or edit a cell directly.",
          "Preview corrections such as removing duplicates or empty rows and columns, trimming whitespace or filling missing values. Undo the last correction or restore the imported table.",
          "Export the working table as CSV or XLSX, or download a JSON report with statistics and correction counts.",
          "Try the workflow with one of three fictional datasets included in the application.",
        ],
        userExperience: [
          "DataLens was designed to make data cleaning accessible to everyone, including users without a technical background.",
          "The interface guides users through each step, from importing a file to identifying issues and applying corrections. Clear indicators, correction previews and confirmation steps help users understand what will change before taking action.",
          "The goal is simple: make working with data easier, without requiring technical knowledge.",
        ],
        architecture: "The React interface uses a typed API client and shared English and French dictionaries. In the local development setup, Vite proxies API requests to FastAPI. The API reads CSV with Python’s CSV module and XLSX with openpyxl, and keeps working sessions in memory. The processing layer applies corrections to immutable tables. Stable row and column IDs keep edits consistent, and revision checks reject changes based on outdated data.",
      },
      fr: {
        galleryNote: "Les écrans d’analyse et de nettoyage montrent le jeu de données fictif de factures.",
        summary: "Une application pour analyser, nettoyer et exporter les données de fichiers CSV et Excel.",
        introduction: "DataLens permet de vérifier et de nettoyer les données d’un tableau, en français et en anglais. On peut importer un CSV ou choisir une feuille dans un fichier XLSX, vérifier les données, puis exporter le tableau corrigé.",
        problem: "Les doublons, les valeurs manquantes et les formats incohérents rendent un tableau plus difficile à analyser. DataLens les rassemble au même endroit et montre ce que chaque correction changerait avant de l’appliquer.",
        features: [
          "Rechercher et filtrer les doublons, les valeurs manquantes ou les incohérences de type probables dans un aperçu paginé. Consulter le taux de remplissage et les statistiques par colonne, ou modifier une cellule directement.",
          "Prévisualiser la suppression de doublons, de lignes ou de colonnes vides, le retrait d’espaces superflus ou le remplissage de cellules. Annuler la dernière correction ou restaurer le tableau importé.",
          "Exporter le tableau de travail en CSV ou XLSX, ou télécharger un rapport JSON avec les statistiques et le nombre de corrections.",
          "Tester l’application avec l’un des trois jeux de données fictifs fournis.",
        ],
        userExperience: [
          "DataLens a été conçu pour rendre le nettoyage des données accessible à tous, y compris aux personnes sans formation technique.",
          "L’interface guide les utilisateurs à chaque étape, de l’importation d’un fichier au repérage des anomalies et à l’application des corrections. Des indicateurs clairs, des aperçus et des étapes de confirmation permettent de comprendre ce qui va changer avant d’agir.",
          "Le but est de faciliter le travail avec les données, même sans connaissances techniques.",
        ],
        architecture: "L’interface React utilise un client API typé et des dictionnaires partagés en français et en anglais. En développement local, Vite transmet les requêtes API à FastAPI. L’API lit les CSV avec le module CSV de Python et les XLSX avec openpyxl, puis conserve les sessions de travail en mémoire. Le traitement applique les corrections à des tableaux immuables. Des identifiants stables rattachent chaque modification à la bonne ligne et à la bonne colonne, et les contrôles de révision rejettent les modifications fondées sur un état périmé.",
      },
    },
  },
  opsBoard,
  grindelwald,
];
