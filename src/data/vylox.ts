import type { Project } from "@/types/portfolio";
import home from "../../public/images/projects/vylox/home.webp";

export const vylox: Project = {
  slug: "vylox",
  title: "VYLOX",
  category: "ecommerce",
  repository: "https://github.com/Stellouche/vylox",
  demo: "https://vylox-peach.vercel.app/",
  featuredTools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion for React"],
  frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion for React"],
  screenshots: [{
    image: home,
    caption: {
      en: "VYLOX homepage hero with bold white typography and a blue-toned training photograph",
      fr: "Hero de l’accueil VYLOX avec une typographie blanche affirmée et une photo d’entraînement aux tons bleus",
    },
  }],
  copy: {
    en: {
      title: "VYLOX — Sportswear E-commerce",
      summary: "A fictional premium sportswear storefront combining bold commercial art direction, immersive animations and a fully interactive shopping experience. Built with Next.js and TypeScript, it features a searchable product catalogue, product variants, persistent shopping bag and favorites, and responsive interfaces.",
      introduction: "VYLOX is an independent portfolio project that explores the design and development of a fictional premium sportswear storefront. The shopping journey ends with a demonstration checkout.",
      problem: "The challenge was to give a fictional sportswear brand a strong visual identity while making it easy to find products, compare options and return to a selection later.",
      features: [
        "Premium sportswear art direction with bold typography, training photography and animated transitions.",
        "Interactive product catalogue with search, filtering and sorting.",
        "Product quick view with size and color selection.",
        "Shopping bag and favorites that persist between visits.",
        "Demonstration checkout with no real payment or order.",
        "Responsive layouts, keyboard-accessible interactions and reduced-motion support.",
      ],
      architecture: "Next.js and TypeScript support the storefront, with React components for the catalogue and shopping interactions. Tailwind CSS handles responsive styling, and Motion for React adds transitions that respect reduced-motion preferences.",
    },
    fr: {
      title: "VYLOX — E-commerce sportif",
      summary: "Une boutique fictive de vêtements de sport premium, associant une direction artistique commerciale affirmée, des animations immersives et une expérience d'achat interactive. Développée avec Next.js et TypeScript, elle propose un catalogue avec recherche et filtres, des variantes de produits, un panier et des favoris persistants, ainsi qu'une interface responsive.",
      introduction: "VYLOX est un projet de portfolio indépendant consacré à la conception et au développement d’une boutique fictive de vêtements de sport premium. Le parcours d’achat se termine par une simulation de commande.",
      problem: "Le défi était de créer une identité visuelle forte pour une marque fictive tout en facilitant la recherche des produits, la comparaison des options et la reprise d’une sélection lors d’une prochaine visite.",
      features: [
        "Direction artistique sportive premium, avec une typographie affirmée, des photos d’entraînement et des transitions animées.",
        "Catalogue interactif avec recherche, filtres et tri.",
        "Aperçu rapide des produits avec choix de la taille et de la couleur.",
        "Panier et favoris conservés d’une visite à l’autre.",
        "Simulation de commande, sans paiement ni commande réelle.",
        "Interface responsive, interactions accessibles au clavier et prise en compte du mouvement réduit.",
      ],
      architecture: "La boutique repose sur Next.js et TypeScript. Les composants React gèrent le catalogue et les interactions d’achat. Tailwind CSS adapte les styles aux écrans, tandis que Motion for React gère les transitions en tenant compte de la préférence de mouvement réduit.",
    },
  },
};
