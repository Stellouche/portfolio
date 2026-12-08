import portrait from "../../public/images/hero/stella-petrescu.png";
import type { PublicLink } from "@/types/portfolio";

export const portfolio = {
  title: "Developer Portfolio",
  name: "Stella P.",
  role: "Software Developer",
  introduction: "I develop and improve business applications, with a focus on scalable, reliable and user-friendly solutions.",
  heroIntroduction: "I build and improve software that solves real-world problems, simplifies everyday work and makes technology more useful for people.",
  about: [
    "I'm a full-stack software developer with over 3 years of experience building and improving business applications.",
    "My work goes beyond writing code. I develop new features, design and work with databases, solve technical problems and collaborate directly with users to turn business needs into practical solutions.",
    "I enjoy understanding how systems work, improving existing applications and adapting to new technologies and environments. My goal is to build software that is reliable, useful and makes people's work easier.",
  ],
};

export const portfolioFrench = {
  role: "Développeuse de logiciels",
  heroIntroduction: "Je développe et améliore des logiciels qui répondent à des problèmes concrets, simplifient le travail quotidien et rendent la technologie plus utile.",
  about: [
    "Je suis développeuse full-stack et je développe et améliore des applications métier depuis plus de trois ans.",
    "Mon travail va au-delà du code. Je développe de nouvelles fonctionnalités, je conçois et exploite des bases de données, je résous des problèmes techniques et je collabore directement avec les utilisateurs pour transformer leurs besoins en solutions concrètes.",
    "J’aime comprendre le fonctionnement des systèmes, améliorer les applications existantes et m’adapter à de nouvelles technologies et à de nouveaux environnements. Mon objectif est de créer des logiciels fiables et utiles qui facilitent le travail au quotidien.",
  ],
};

export const frenchFocusAreas: Readonly<Record<string, string>> = {
  Development: "Développement",
  Databases: "Bases de données",
  "Business applications": "Applications métier",
  "Data & Reporting": "Données et rapports",
  Infrastructure: "Infrastructure",
};

export const contact: { email: string; profiles: readonly (PublicLink & { label: "GitHub" | "LinkedIn" })[]; resume?: string } = {
  email: "stellapetrescu6@gmail.com",
  profiles: [
    { label: "GitHub", href: "https://github.com/Stellouche" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/stella-petrescu-630209269/" },
  ],
};

export const portraitImage = portrait;
