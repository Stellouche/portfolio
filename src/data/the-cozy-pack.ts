import type { Project } from "@/types/portfolio";
import home from "../../public/images/projects/the-cozy-pack/home.webp";
import services from "../../public/images/projects/the-cozy-pack/services.webp";
import bookingSteps from "../../public/images/projects/the-cozy-pack/booking-steps-fr.webp";
import pack from "../../public/images/projects/the-cozy-pack/meet-the-pack.webp";
import mobile from "../../public/images/projects/the-cozy-pack/mobile-ro.webp";

export const theCozyPack: Project = {
  slug: "the-cozy-pack",
  title: "The Cozy Pack",
  category: "multilingual",
  repository: "https://github.com/Stellouche/The-cozy-pack",
  demo: { en: "https://the-cozy-pack.vercel.app/en", fr: "https://the-cozy-pack.vercel.app/fr" },
  featuredTools: ["Next.js", "React", "TypeScript"],
  frontend: ["Next.js", "React", "TypeScript", "next-intl", "React DayPicker", "CSS Modules"],
  backend: ["Zod", "Nodemailer"],
  screenshots: [
    { image: home, caption: { en: "Desktop homepage in English with the dog care introduction and booking request buttons", fr: "Accueil sur ordinateur en anglais, avec la présentation de la garde canine et les boutons de demande de réservation" } },
    { image: services, caption: { en: "Four dog care services with descriptions and prices", fr: "Quatre services de garde canine avec leurs descriptions et leurs tarifs" } },
    { image: bookingSteps, caption: { en: "First step of the French booking request form, with service choices and an estimate panel", fr: "Première étape du formulaire en français, avec le choix de la prestation et le panneau d’estimation" } },
    { image: pack, caption: { en: "Meet the Pack section introducing Yuumi and Yoshi", fr: "Section de présentation de Yuumi et Yoshi" } },
    { image: mobile, caption: { en: "Romanian mobile homepage with a language switcher and bottom contact and booking shortcuts", fr: "Accueil mobile en roumain, avec le sélecteur de langue et les raccourcis de contact et de réservation en bas de l’écran" } },
  ],
  copy: {
    en: {
      summary: "A multilingual dog care website featuring service listings, pricing and a booking request flow, with a welcoming and responsive user interface.",
      introduction: "I designed and built The Cozy Pack for a dog care service. The site helps owners get to know the pack, compare services and prices, and prepare a booking request in English, French or Romanian.",
      problem: "Owners need to understand how their dog will be cared for and what a stay may cost. The request flow collects the practical details needed to review availability and confirm each booking personally.",
      features: [
        "Browse overnight stays, daycare, walks and home visits, with descriptions and prices.",
        "Read about the dogs in Meet the Pack and expand the answers in the FAQ.",
        "Switch between English, French and Romanian from the header.",
        "Prepare a request in five steps: service, dates, owner details, dog details and review. See a price estimate before submitting.",
      ],
      userExperience: ["I designed a warm visual identity around cream, navy and gold. On mobile, contact and booking shortcuts remain within reach. Expandable FAQs and pack videos let visitors explore at their own pace, with autoplay respecting reduced-motion preferences."],
      architecture: "Next.js serves the localized routes on Vercel. React and CSS Modules provide the responsive interface, next-intl manages translations, and React DayPicker supports date selection. The request handler uses Zod for server-side validation and supports email delivery through Nodemailer. The public demo lets visitors try the form without sending or storing a request.",
    },
    fr: {
      summary: "Un site web trilingue dédié à la garde canine, proposant une présentation des services, des tarifs et un parcours de demande de réservation, dans une interface chaleureuse et responsive.",
      introduction: "J’ai conçu et développé The Cozy Pack pour une activité de garde canine. Le site permet de découvrir les chiens de la maison, de comparer les prestations et les tarifs, puis de préparer une demande de réservation en français, en anglais ou en roumain.",
      problem: "Les propriétaires ont besoin de savoir comment leur chien sera pris en charge et combien le séjour pourrait coûter. Le formulaire recueille les informations utiles pour vérifier les disponibilités et confirmer chaque réservation personnellement.",
      features: [
        "Consulter les descriptions et les tarifs des gardes de nuit, des gardes de jour, des promenades et des visites à domicile.",
        "Découvrir les chiens de la maison et déplier les réponses de la FAQ.",
        "Passer de l’anglais au français ou au roumain depuis l’en-tête.",
        "Préparer une demande en cinq étapes : prestation, dates, coordonnées, informations sur le chien et récapitulatif. Consulter une estimation avant l’envoi.",
      ],
      userExperience: ["J’ai conçu une identité visuelle chaleureuse autour du crème, du bleu marine et du doré. Sur mobile, les raccourcis de contact et de réservation restent à portée de main. La FAQ dépliable et les vidéos des chiens se consultent à son rythme. La lecture automatique tient compte de la préférence de mouvement réduit."],
      architecture: "Next.js sert les routes localisées sur Vercel. React et les CSS Modules composent l’interface responsive, next-intl gère les traductions et React DayPicker facilite la sélection des dates. Le serveur valide les demandes avec Zod et peut les transmettre par e-mail via Nodemailer. La démo publique permet de tester le formulaire sans envoyer ni enregistrer de demande.",
    },
  },
};
