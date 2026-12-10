import type { ExperienceEntry } from "@/types/portfolio";

export const experience: readonly ExperienceEntry[] = [
  {
    id: "login-france-apprentice",
    company: "Login France",
    start: "2023-08",
    end: "2025-08",
    engagement: { en: "Apprenticeship", fr: "Alternance" },
    location: { en: "France", fr: "France" },
    copy: {
      en: {
        shortTitle: "Software Developer",
        title: "Software Developer — ERP & Business Applications",
        summary: "Building a strong foundation in software development and business applications.",
        highlights: ["ERP development & maintenance", "SQL Server & databases", "Technical support", "Technical tutoring"],
        introduction: "Two-year software development apprenticeship focused on maintaining and improving an internal ERP system in a professional environment.",
        responsibilities: [
          "Developed and maintained VB.NET and SQL Server ERP modules while following the application's architecture and coding standards.",
          "Contributed to the development of business application features and corrective maintenance.",
          "Investigated application issues and supported users with existing ERP functionalities.",
          "Provided technical tutoring to fellow BTS students, supporting their projects and explaining object-oriented programming concepts across different languages and frameworks.",
        ],
      },
      fr: {
        shortTitle: "Développeuse logiciel",
        title: "Développeuse logiciel — ERP et applications métier",
        summary: "J’ai acquis des bases solides en développement logiciel en travaillant sur des applications métier.",
        highlights: ["Développement et maintenance de l’ERP", "SQL Server et bases de données", "Assistance technique", "Tutorat technique"],
        introduction: "Pendant deux ans en alternance, j’ai contribué à maintenir et à améliorer un ERP interne.",
        responsibilities: [
          "Développer et maintenir des modules ERP en VB.NET et SQL Server en respectant l’architecture et les conventions de code de l’application.",
          "Contribuer au développement de fonctionnalités métier et aux correctifs.",
          "Diagnostiquer les problèmes de l’ERP et aider les utilisateurs à se servir des fonctionnalités existantes.",
          "Accompagner d’autres étudiants en BTS dans leurs projets et leur expliquer les concepts de programmation orientée objet dans différents langages et frameworks.",
        ],
      },
    },
    tools: ["VB.NET", ".NET Framework", "WinForms", "SQL Server", "T-SQL", "Visual Studio"],
    achievements: [
      {
        id: "erp-features", icon: "code",
        title: { en: "ERP feature development", fr: "Développement de fonctionnalités ERP" },
        description: {
          en: "Contributed to the development and improvement of business application features within an existing production ERP system.",
          fr: "Contribution au développement et à l’amélioration de fonctionnalités métier dans un ERP déjà en production.",
        },
      },
      {
        id: "maintenance", icon: "tools",
        title: { en: "Application maintenance & troubleshooting", fr: "Maintenance et diagnostic applicatif" },
        description: {
          en: "Investigated application issues, implemented corrective changes and worked with SQL Server databases.",
          fr: "J’ai analysé des problèmes applicatifs, apporté des correctifs et travaillé sur les bases SQL Server.",
        },
      },
      {
        id: "tutoring", icon: "mentoring",
        title: { en: "Technical tutoring & knowledge sharing", fr: "Tutorat et partage de connaissances" },
        description: {
          en: "Supported fellow BTS students with their development projects and helped them understand object-oriented programming concepts across different technologies.",
          fr: "Accompagnement d’autres étudiants en BTS dans leurs projets de développement et explication des concepts de programmation orientée objet à travers différentes technologies.",
        },
      },
    ],
  },
  {
    id: "login-france-freelance",
    company: "Login France",
    start: "2025-09",
    engagement: { en: "Freelance", fr: "Freelance" },
    location: { en: "Romania", fr: "Roumanie" },
    workMode: { en: "Remote", fr: "À distance" },
    copy: {
      en: {
        shortTitle: "Freelance Software Developer",
        title: "Software Developer — Business Applications & ERP",
        summary: "Delivering business solutions with greater autonomy and end-to-end responsibility.",
        highlights: ["End-to-end feature delivery", "Business requirements analysis", "Database design & optimization", "Developer mentoring & user training"],
        introduction: "Development and continuous improvement of a production ERP system used by approximately 5,000 people across HR, payroll, scheduling, billing, purchasing, customer operations and hospitality.",
        responsibilities: [
          "Deliver software features end to end, from business requirements and solution design to development, testing, deployment and user support.",
          "Develop VB.NET / WinForms and SQL Server features, including access management, business workflows, notifications, email alerts and automated processes.",
          "Design databases, develop T-SQL stored procedures, manage data history and integrations, and optimize SQL queries.",
          "Investigate blocking database transactions, troubleshoot application issues and resolve production incidents.",
          "Set up a Metabase reporting environment and monitor remote services and scheduled processes.",
          "Work across multiple client business units and contribute to business integrations, including SAP Concur.",
          "Mentor and train an apprentice developer, supporting their technical development and integration into the existing ERP codebase.",
        ],
      },
      fr: {
        shortTitle: "Développeuse logiciel freelance",
        title: "Développeuse logiciel — Applications métier et ERP",
        summary: "Je livre des solutions métier avec davantage d’autonomie, en prenant en charge les fonctionnalités de bout en bout.",
        highlights: ["Livraison de fonctionnalités de bout en bout", "Analyse des besoins métier", "Conception et optimisation de bases de données", "Mentorat technique et formation des utilisateurs"],
        introduction: "Je développe et fais évoluer un ERP en production, utilisé par environ 5 000 personnes pour les RH, la paie, la planification, la facturation, les achats, les opérations clients et l’hôtellerie.",
        responsibilities: [
          "Livrer des fonctionnalités de bout en bout, du recueil des besoins et de la conception au développement, aux tests, au déploiement et à l’assistance aux utilisateurs.",
          "Développer des fonctionnalités en VB.NET, WinForms et SQL Server pour la gestion des accès, les processus métier, les notifications, les alertes par e-mail et les traitements automatisés.",
          "Concevoir des bases de données, développer des procédures stockées T-SQL, gérer l’historique des données et les intégrations, et optimiser les requêtes SQL.",
          "Analyser les transactions bloquantes, diagnostiquer les problèmes applicatifs et résoudre les incidents de production.",
          "Mettre en place un environnement de reporting Metabase et surveiller les services distants et les traitements planifiés.",
          "Travailler avec plusieurs entités métier clientes et contribuer aux intégrations, notamment avec SAP Concur.",
          "Former et accompagner un développeur en alternance dans sa progression technique et sa prise en main du code existant de l’ERP.",
        ],
      },
    },
    tools: ["VB.NET", ".NET Framework", "WinForms", "SQL Server", "T-SQL", "SSMS", "Visual Studio", "Metabase", "Git", "Docker", "PostgreSQL"],
    achievements: [
      {
        id: "approvals", icon: "people",
        title: { en: "Employee management & approval workflows", fr: "Gestion des salariés et circuits de validation" },
        description: {
          en: "Designed and developed employee contract modification and transfer workflows, incorporating multi-level approvals, role-based access controls and automated notifications.",
          fr: "J’ai conçu et développé des circuits de modification des contrats et de mutation des salariés, avec plusieurs niveaux de validation, des droits par rôle et des notifications automatiques.",
        },
        keywords: { en: ["Business logic", "Workflow automation", "Access control"], fr: ["Logique métier", "Automatisation des workflows", "Contrôle des accès"] },
      },
      {
        id: "reporting", icon: "analytics",
        title: { en: "Business intelligence platform", fr: "Plateforme de reporting" },
        description: {
          en: "Deployed and configured a dedicated Metabase reporting environment using Docker, PostgreSQL and SQL Server, including database connectivity and user access management.",
          fr: "J’ai déployé et configuré un environnement Metabase avec Docker, PostgreSQL et SQL Server, en prenant en charge les connexions aux bases et les droits des utilisateurs.",
        },
        keywords: { en: ["Docker", "PostgreSQL", "SQL Server", "Business intelligence"], fr: ["Docker", "PostgreSQL", "SQL Server", "Informatique décisionnelle"] },
      },
      {
        id: "delegation", icon: "security",
        title: { en: "Automated access delegation", fr: "Délégation automatisée des accès" },
        description: {
          en: "Developed a temporary account delegation system allowing authorized employees to cover absent colleagues, with scheduled activation and automatic expiration of delegated access.",
          fr: "J’ai développé un système de délégation temporaire pour que les salariés autorisés puissent remplacer un collègue absent. L’activation est planifiée et les droits expirent automatiquement.",
        },
        keywords: { en: ["Application security", "Permissions", "Scheduled processes"], fr: ["Sécurité applicative", "Permissions", "Traitements planifiés"] },
      },
      {
        id: "billing", icon: "billing",
        title: { en: "Billing & financial operations", fr: "Facturation et opérations financières" },
        description: {
          en: "Developed and improved invoicing, pre-billing and invoice allocation functionalities, incorporating business rules, financial data processing and operation traceability.",
          fr: "J’ai développé et amélioré les fonctions de facturation, de préfacturation et de ventilation, en intégrant les règles métier, le traitement des données financières et le suivi des opérations.",
        },
        keywords: { en: ["Financial workflows", "T-SQL", "Business applications"], fr: ["Processus financiers", "T-SQL", "Applications métier"] },
      },
      {
        id: "training", icon: "training",
        title: { en: "Employee training management", fr: "Gestion de la formation des salariés" },
        description: {
          en: "Developed a training planning and tracking module, including participant management, training requests, status updates and role-based access restrictions.",
          fr: "J’ai développé un module pour planifier et suivre les formations, gérer les participants, les demandes et les statuts, et limiter l’accès selon le rôle.",
        },
        keywords: { en: ["Module development", "User interfaces", "Business workflows"], fr: ["Développement de module", "Interfaces utilisateur", "Processus métier"] },
      },
      {
        id: "mentoring", icon: "mentoring",
        title: { en: "Developer mentoring & onboarding", fr: "Mentorat et intégration technique" },
        description: {
          en: "Took a leading role in training and supporting an apprentice developer, helping them understand the existing ERP architecture, development practices and business application workflows.",
          fr: "J’ai formé et accompagné un développeur en alternance dans sa découverte de l’architecture de l’ERP, des pratiques de développement et des processus métier de l’application.",
        },
        keywords: { en: ["Mentoring", "Knowledge sharing", "Technical onboarding"], fr: ["Mentorat", "Partage de connaissances", "Intégration technique"] },
      },
    ],
  },
];
