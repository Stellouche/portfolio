export const services = [
  {
    id: "web",
    en: ["Web development", "Building modern, high-performing websites, online stores and web applications that work across devices.", "Business websites · E-commerce · Web apps"],
    fr: ["Développement web", "Création de sites vitrines, boutiques en ligne et applications web modernes, performantes et adaptées à tous les écrans.", "Sites vitrines · E-commerce · Web apps"],
  },
  {
    id: "design",
    en: ["Web design & redesign", "Modernizing existing websites and designing intuitive, polished interfaces that reflect your identity.", "UI/UX · Prototyping · Redesign"],
    fr: ["Design & refonte web", "Modernisation de sites existants et conception d'interfaces intuitives, soignées et adaptées à votre identité.", "UI/UX · Maquettes · Refonte"],
  },
  {
    id: "software",
    en: ["Custom software", "Developing business applications and internal tools tailored to your organization and operational needs.", "ERP · Dashboards · Business tools"],
    fr: ["Applications sur mesure", "Développement d'applications métier et d'outils internes conçus autour de votre organisation et de vos besoins.", "ERP · Dashboards · Outils métier"],
  },
  {
    id: "automation",
    en: ["Automation & integration", "Automating repetitive tasks and connecting your applications to simplify everyday workflows.", "APIs · Workflows · Integrations"],
    fr: ["Automatisation & intégration", "Automatisation des tâches répétitives et connexion de vos applications pour simplifier vos processus quotidiens.", "API · Workflows · Intégrations"],
  },
  {
    id: "data",
    en: ["Data & reporting", "Structuring, processing and visualizing data to make it easier to understand, use and support decision-making.", "Databases · Data analysis · Reporting"],
    fr: ["Données & reporting", "Structuration, traitement et visualisation de vos données pour faciliter leur exploitation et la prise de décision.", "Bases de données · Analyse · Reporting"],
  },
  {
    id: "maintenance",
    en: ["Maintenance & improvements", "Resolving technical issues, improving performance and developing new features for existing applications.", "Maintenance · Optimization · Feature development"],
    fr: ["Maintenance & évolution", "Correction de problèmes techniques, optimisation et développement de nouvelles fonctionnalités pour vos applications existantes.", "Maintenance · Optimisation · Évolutions"],
  },
  {
    id: "training",
    en: ["Training & Technical Guidance", "Personalized training, technical guidance and documentation to help you become confident and independent with your tools and applications."],
    fr: ["Formation & accompagnement", "Formations personnalisées, accompagnement technique et documentation pour vous permettre de maîtriser vos outils et applications en toute autonomie."],
  },
] as const;

export type ServiceId = typeof services[number]["id"];

export const serviceLabels = {
  en: {
    eyebrow: "FROM IDEA TO REALITY",
    title: ["How I can", "help."],
    intro: "I design and develop digital solutions tailored to your needs, combining design, functionality and technical quality.",
    cta: "Have a project in mind? Let's talk.",
    previous: "Previous service", next: "Next service", drag: "Drag",
    ownershipTitle: "Your project, your ownership.",
    ownershipDescription: "You retain control of your project, with access to your source code, domain and hosting. I can also provide documentation and training so you can manage your solution independently.",
  },
  fr: {
    eyebrow: "DE L'IDÉE À LA RÉALISATION",
    title: ["Ce que je peux", "vous apporter."],
    intro: "Je conçois et développe des solutions numériques adaptées à vos besoins, en associant design, fonctionnalité et qualité technique.",
    cta: "Un projet en tête ? Discutons-en.",
    previous: "Service précédent", next: "Service suivant", drag: "Glisser",
    ownershipTitle: "Votre projet vous appartient.",
    ownershipDescription: "Vous gardez le contrôle de votre projet et conservez l'accès à votre code source, à votre nom de domaine et à votre hébergement. Je peux également vous accompagner pour vous permettre de gérer votre solution en toute autonomie.",
  },
} as const;
