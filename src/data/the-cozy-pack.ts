import type { Project } from "@/types/portfolio";
import home from "../../public/images/projects/the-cozy-pack/home.webp";
import services from "../../public/images/projects/the-cozy-pack/services.webp";
import bookingSteps from "../../public/images/projects/the-cozy-pack/booking-steps-fr.webp";
import faq from "../../public/images/projects/the-cozy-pack/faq.webp";
import mobile from "../../public/images/projects/the-cozy-pack/mobile-ro.webp";

export const theCozyPack: Project = {
  slug: "the-cozy-pack",
  title: "The Cozy Pack",
  category: "multilingual",
  featuredTools: ["Next.js", "React", "TypeScript"],
  frontend: ["Next.js", "React", "TypeScript", "next-intl", "Motion", "CSS Modules"],
  screenshots: [
    { image: home, caption: { en: "Desktop homepage in English with the dog care introduction and booking request buttons", fr: "Accueil sur ordinateur en anglais, avec la présentation de la garde canine et les boutons de demande de réservation" } },
    { image: services, caption: { en: "Four dog care services with descriptions and prices", fr: "Quatre services de garde canine avec leurs descriptions et leurs tarifs" } },
    { image: bookingSteps, caption: { en: "French guide to requesting a stay, from initial contact to confirmation", fr: "Parcours de demande de séjour en français, du premier contact à la confirmation" } },
    { image: faq, caption: { en: "Frequently asked questions with the first answer expanded", fr: "Questions fréquentes avec la première réponse dépliée" } },
    { image: mobile, caption: { en: "Romanian mobile homepage with a language switcher and bottom contact and booking shortcuts", fr: "Accueil mobile en roumain, avec le sélecteur de langue et les raccourcis de contact et de réservation en bas de l’écran" } },
  ],
  copy: {
    en: {
      summary: "A multilingual dog care website combining a welcoming visual identity, an intuitive user experience and a future booking system.",
      introduction: "The Cozy Pack is a personal project built around a real dog care service. The goal is to create a welcoming, intuitive and multilingual website that makes it easy for pet owners to discover services, understand pricing and eventually book a stay for their dogs.",
      problem: "Pet owners need to compare care options and know what to expect before making contact. The site gives services, prices and the steps for arranging a stay a clear place in the same journey.",
      features: [
        "Browse overnight stays, daycare, walks and home visits, with descriptions and prices.",
        "Read about the dogs in Meet the Pack and expand the answers in the FAQ.",
        "Switch between English, French and Romanian from the header.",
        "Use the mobile menu and bottom shortcuts to reach contact and booking information.",
      ],
      architecture: "Next.js App Router serves the language-specific pages. Shared React components read separate next-intl dictionaries for English, French and Romanian. CSS Modules handle the responsive layouts, and Motion adds scroll reveals that respect reduced-motion preferences.",
      development: "Service information and the contact journey are in place. The booking buttons currently lead to information or contact. An online booking workflow is planned. Accounts, a database and a booking backend are outside the current implementation.",
    },
    fr: {
      summary: "Un site dédié à la garde canine, pensé pour présenter les services dans une interface chaleureuse et intuitive, avec un futur système de réservation.",
      introduction: "The Cozy Pack est un projet personnel conçu autour d'une véritable activité de garde canine. L'objectif est de créer un site chaleureux, intuitif et multilingue, permettant aux propriétaires de chiens de découvrir les services, de consulter les tarifs et, à terme, de réserver un séjour.",
      problem: "Avant de prendre contact, les propriétaires doivent pouvoir comparer les prestations et comprendre comment se passe un séjour. Le site réunit les services, les tarifs et les étapes de la demande dans un même parcours.",
      features: [
        "Consulter les descriptions et les tarifs des gardes de nuit, des gardes de jour, des promenades et des visites à domicile.",
        "Découvrir les chiens de la maison et déplier les réponses de la FAQ.",
        "Passer de l’anglais au français ou au roumain depuis l’en-tête.",
        "Accéder au contact et aux informations de réservation depuis le menu et les raccourcis mobiles.",
      ],
      architecture: "L’App Router de Next.js sert une page par langue. Les composants React partagés s’appuient sur les dictionnaires anglais, français et roumain de next-intl. Les CSS Modules adaptent la mise en page aux écrans, et Motion anime certaines apparitions au scroll en respectant la préférence de mouvement réduit.",
      development: "La présentation des services et le parcours de prise de contact sont en place. Les boutons de réservation mènent actuellement aux informations ou au contact. La réservation en ligne reste à développer. La version actuelle ne comporte ni comptes utilisateurs, ni base de données, ni serveur de réservation.",
    },
  },
};
