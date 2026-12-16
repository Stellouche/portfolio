import type { PublicLink } from "@/types/portfolio";

export type Language = "en" | "fr";
export type LocalizedPage = "home" | "contact" | "resume" | "toolkit" | { project: string };

export function pagePath(language: Language, page: LocalizedPage = "home"): string {
  if (typeof page === "object") return `/projects/${page.project}${language === "fr" ? "/fr" : ""}`;
  if (page === "contact") return language === "fr" ? "/fr/contact" : "/contact";
  if (page === "resume") return language === "fr" ? "/fr/cv" : "/resume";
  if (page === "toolkit") return language === "fr" ? "/fr/competences" : "/skills";
  return language === "fr" ? "/fr" : "/";
}

const sections = [
  ["home", "Home", "Accueil"], ["services", "Services", "Services"], ["about", "About", "À propos"], ["skills", "Skills", "Compétences"],
  ["experience", "Experience", "Expérience"], ["projects", "Projects", "Projets"],
] as const;

export function navigationLinks(language: Language): PublicLink[] {
  return [
    ...sections.map(([id, en, fr]) => ({ label: language === "fr" ? fr : en, href: `${pagePath(language)}#${id}` })),
    { label: "Contact", href: pagePath(language, "contact") },
  ];
}

export const ui = {
  en: {
    aboutEyebrow: "GET TO KNOW ME", aboutHeading: ["A little", "about", "me."], viewResume: "View my résumé", resumeTitle: "Résumé", backToAbout: "Back to About me",
    aboutDomains: "WHAT I DO",
    pdfLoading: "Loading résumé…", pdfError: "The résumé preview could not be loaded.", pdfZoomIn: "Zoom in", pdfZoomOut: "Zoom out",
    pdfFullscreen: "Full screen", pdfExitFullscreen: "Exit full screen", pdfPreview: "Résumé preview", pdfPages: "Number of pages",
    openPdf: "Open the PDF directly", downloadPdf: "Download PDF", resumeFallback: "If the preview is unavailable, you can open the PDF directly or download it.",
    heroEyebrow: "SOFTWARE & WEB DEVELOPMENT", heroTitle: "Hi, I'm Stella.",
    fullStackDeveloper: "Full-stack developer.", portraitAlt: "Portrait of Stella Petrescu",
    projectCount: "Projects & applications", remoteWork: "Remote work",
    yearsOfExperience: "years of experience", softwareDevelopment: "Software development", remote: "Remote",
    skip: "Skip to content", navigation: "Main navigation", openMenu: "Open navigation", closeMenu: "Close navigation",
    language: "Site language", top: "Back to top",
    contact: "Contact me", about: "About me", projects: "View my projects", skills: "Skills",
    showSkills: "View all technical skills",
    softSkillsTitle: ["Soft", "skills."], softSkillsEyebrow: "BEYOND THE CODE",
    softSkillsIntro: "The way I approach challenges, collaborate and build software.",
    experience: "Experience", present: "Present", details: "View details", closeExperience: "Close experience details",
    experienceEyebrow: "MY PROFESSIONAL JOURNEY", experienceHeading: ["Professional", "experience."],
    experienceIntro: "From learning to taking ownership.", experienceModalEyebrow: "PROFESSIONAL EXPERIENCE",
    experienceDuration: "3.5+ years", experienceContinuation: "And the journey continues.",
    experienceUsers: "ERP users", experienceRoles: "Professional roles", experienceRemote: "Remote since 2025",
    experienceAchievements: "Selected achievements", experienceAchievementsIntro: "A closer look at some of the solutions I've worked on.",
    responsibilities: "Key responsibilities", tools: "Technologies & tools",
    availability: "Open to new opportunities", contactCta: "Get in touch", footerRole: "Full-stack developer",
    together: ["Let's build something", "together."],
    invitation: ["Have a project in mind or an opportunity to share?", "I'd love to hear from you."],
    contactEyebrow: "GET IN TOUCH", contactTitle: ["Let's", "talk."],
    contactIntro: "Whether you have a project, a job opportunity or simply want to connect, feel free to reach out.",
    contactLocation: "Based in Romania · Working remotely",
    contactProfiles: { LinkedIn: "Let's connect", GitHub: "Explore my work" },
    email: "Email", copy: "Copy email", copied: "Email address copied.",
    copyFailed: "Copying is unavailable. You can select and copy the address above.",
    emailApp: "Send an email",
    social: "Social and email links", newTab: "opens in a new tab", emailStella: "Email Stella",
    openImage: "Enlarge screenshot", closeImage: "Close screenshot viewer", previousImage: "Previous screenshot",
    nextImage: "Next screenshot", gallery: "Screenshot viewer",
  },
  fr: {
    aboutEyebrow: "FAISONS CONNAISSANCE", aboutHeading: ["À propos", "de", "moi."], viewResume: "Voir mon CV", resumeTitle: "Mon CV", backToAbout: "Retour à la section À propos",
    aboutDomains: "CE QUE JE FAIS",
    pdfLoading: "Chargement du CV…", pdfError: "Impossible d’afficher l’aperçu du CV.", pdfZoomIn: "Agrandir", pdfZoomOut: "Réduire",
    pdfFullscreen: "Plein écran", pdfExitFullscreen: "Quitter le plein écran", pdfPreview: "Aperçu du CV", pdfPages: "Nombre de pages",
    openPdf: "Ouvrir directement le PDF", downloadPdf: "Télécharger le PDF", resumeFallback: "Si l’aperçu ne s’affiche pas, vous pouvez ouvrir ou télécharger le PDF.",
    heroEyebrow: "DÉVELOPPEMENT LOGICIEL & WEB", heroTitle: "Bonjour, je suis Stella.",
    fullStackDeveloper: "Développeuse full-stack.", portraitAlt: "Portrait de Stella Petrescu",
    projectCount: "Projets et applications", remoteWork: "Télétravail",
    yearsOfExperience: "années d’expérience", softwareDevelopment: "Développement logiciel", remote: "Télétravail",
    skip: "Aller au contenu", navigation: "Navigation principale", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu",
    language: "Langue du site", top: "Retour en haut",
    contact: "Me contacter", about: "À propos", projects: "Voir mes projets", skills: "Compétences",
    showSkills: "Voir toutes mes compétences techniques",
    softSkillsTitle: ["Mes", "soft skills."], softSkillsEyebrow: "AU-DELÀ DU CODE",
    softSkillsIntro: "Comment j’aborde les problèmes, je travaille en équipe et je développe des logiciels.",
    experience: "Expérience", present: "Aujourd’hui", details: "Voir les détails", closeExperience: "Fermer les détails de l’expérience",
    experienceEyebrow: "EXPÉRIENCE", experienceHeading: ["Mon parcours", "professionnel."],
    experienceIntro: "De mes débuts en alternance à mon activité freelance.", experienceModalEyebrow: "EXPÉRIENCE PROFESSIONNELLE",
    experienceDuration: "3,5+ ans", experienceContinuation: "Et l’aventure continue.",
    experienceUsers: "Utilisateurs de l’ERP", experienceRoles: "Postes", experienceRemote: "À distance depuis 2025",
    experienceAchievements: "Quelques réalisations", experienceAchievementsIntro: "Des exemples concrets de ce que j’ai développé ou amélioré.",
    responsibilities: "Principales responsabilités", tools: "Technologies et outils",
    availability: "Ouverte à de nouvelles opportunités", contactCta: "Me contacter", footerRole: "Développeuse full-stack",
    together: ["Travaillons", "ensemble."],
    invitation: ["Un projet en tête ou une opportunité à me proposer ?", "Je serais ravie d'en discuter avec vous."],
    contactEyebrow: "PRENONS CONTACT", contactTitle: ["Et si on", "échangeait ?"],
    contactIntro: "Un projet, une opportunité professionnelle ou simplement envie d'échanger ? N'hésitez pas à me contacter.",
    contactLocation: "Basée en Roumanie · Télétravail",
    contactProfiles: { LinkedIn: "Échangeons ensemble", GitHub: "Découvrir mon travail" },
    email: "Adresse e-mail", copy: "Copier l’adresse", copied: "Adresse e-mail copiée.",
    copyFailed: "Impossible de copier l’adresse automatiquement. Vous pouvez la sélectionner et la copier.",
    emailApp: "Envoyer un e-mail",
    social: "Réseaux sociaux et adresse e-mail", newTab: "s’ouvre dans un nouvel onglet", emailStella: "Écrire à Stella",
    openImage: "Agrandir la capture", closeImage: "Fermer la visionneuse", previousImage: "Capture précédente",
    nextImage: "Capture suivante", gallery: "Visionneuse de captures d’écran",
  },
} as const;
