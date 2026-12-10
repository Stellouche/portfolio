import portrait from "../../public/images/hero/photo-no-bg.png";
import type { PublicLink } from "@/types/portfolio";

export const portfolio = {
  title: "Developer Portfolio",
  role: "Software Developer",
  introduction: "I'm a full-stack developer building and improving business and web applications. Explore my experience and selected software and data projects.",
  heroIntroduction: "I build and improve software that solves real-world problems, simplifies everyday work and makes technology more useful for people.",
  about: [
    "I'm Stella, a software developer with a background in business applications and an interest in modern web development.",
    "I've spent the past few years working on an ERP system, building new features, working with databases and helping users with the software they rely on every day.",
    "What I enjoy most is understanding how things work. I like exploring new technologies, improving existing applications and experimenting with ideas through my own projects. I'm always looking for something new to learn.",
  ],
};

export const portfolioFrench = {
  heroIntroduction: "Je développe et améliore des logiciels pour résoudre des problèmes concrets, simplifier le quotidien et rendre la technologie plus utile.",
  about: [
    "Je suis développeuse logiciel. J’ai de l’expérience dans les applications métier et je m’intéresse particulièrement au développement web.",
    "Depuis plusieurs années, je développe de nouvelles fonctionnalités pour un ERP, j’interviens sur ses bases de données et j’accompagne les utilisateurs au quotidien.",
    "Ce qui me plaît avant tout, c’est de comprendre comment les choses fonctionnent. J’aime découvrir de nouvelles technologies, améliorer l’existant et tester de nouvelles idées dans mes projets personnels.",
  ],
};

export const contact: { email: string; profiles: readonly (PublicLink & { label: "GitHub" | "LinkedIn" })[] } = {
  email: "stellapetrescu6@gmail.com",
  profiles: [
    { label: "GitHub", href: "https://github.com/Stellouche" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/stella-petrescu-630209269/" },
  ],
};

export const portraitImage = portrait;
export const featuredProjectCount = 7;

export const resumeFiles = {
  en: "/documents/CV_Stella_Petrescu_EN_2026.pdf",
  fr: "/documents/CV_Stella_Petrescu_FR_2026_.pdf",
} as const;
