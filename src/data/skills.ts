export const skillGroups = [
  {
    id: "frontend", title: { en: "Frontend", fr: "Frontend" }, filter: { en: "Frontend", fr: "Frontend" },
    description: { en: "Building modern, responsive web interfaces.", fr: "Je développe des interfaces web modernes, conçues pour s’adapter à différents écrans." },
    featured: ["React", "Next.js", "Vue.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    additional: ["HTML5", "CSS3", "Vite"],
  },
  {
    id: "backend", title: { en: "Backend & Software", fr: "Backend et logiciels" }, filter: { en: "Backend", fr: "Backend" },
    description: { en: "Building reliable applications and services.", fr: "Je développe des applications et des services fiables." },
    featured: ["VB.NET", ".NET Framework", "WinForms", "Python", "FastAPI", "REST APIs"],
    additional: [".NET", "C#", "Java", "PHP", "JavaFX"],
  },
  {
    id: "databases", title: { en: "Databases & Data", fr: "Bases de données et analyse" }, filter: { en: "Data", fr: "Données" },
    description: { en: "Structuring, processing and understanding data.", fr: "Je structure, traite et exploite des données." },
    featured: ["SQL Server", "T-SQL", "PostgreSQL", "MySQL", "Stored procedures", "SQL optimization"],
    additional: ["IndexedDB", "Database design", "Schema design", "Transactions", "Data imports/exports"],
  },
  {
    id: "tools", title: { en: "Tools & Systems", fr: "Outils et systèmes" }, filter: { en: "Tools", fr: "Outils" },
    description: { en: "Tools for development, delivery and maintenance.", fr: "Les outils que j’utilise pour développer, déployer et maintenir mes applications." },
    featured: ["Git", "Visual Studio", "VS Code", "SSMS", "Metabase", "Docker"],
    additional: ["GitHub", "GitLab", "mRemoteNG", "TeamViewer", "FileZilla", "phpMyAdmin", "Windows", "Linux", "IntelliJ IDEA", "Eclipse", "Figma"],
  },
  {
    id: "practices", title: { en: "Working Practices", fr: "Pratiques professionnelles" }, filter: { en: "Practices", fr: "Pratiques" },
    featured: [],
    additional: ["Requirements analysis", "Object-oriented programming", "Code review", "Debugging & troubleshooting", "Software testing", "Production deployment", "Incident resolution", "User training & technical support", "Business process analysis"],
  },
] as const;

export type SkillGroupId = typeof skillGroups[number]["id"];

export const softSkillGroups = [
  {
    id: "solve",
    title: { en: "Think & solve", fr: "Comprendre et résoudre" },
    description: { en: "Understanding problems before building solutions.", fr: "Je prends le temps de comprendre un problème avant de chercher une solution." },
    skills: [
      { id: "problemSolving", en: "Problem-solving", fr: "Résolution de problèmes" },
      { id: "analysis", en: "Analytical thinking", fr: "Esprit d’analyse" },
      { id: "detail", en: "Attention to detail", fr: "Attention aux détails" },
    ],
  },
  {
    id: "collaborate",
    title: { en: "Connect & collaborate", fr: "Communiquer et collaborer" },
    description: { en: "Working with people, not just with code.", fr: "Je m’appuie autant sur les échanges avec les autres que sur le code." },
    skills: [
      { id: "communication", en: "Communication", fr: "Communication" },
      { id: "teamwork", en: "Team collaboration", fr: "Travail en équipe" },
      { id: "sharing", en: "Knowledge sharing", fr: "Partage de connaissances" },
    ],
  },
  {
    id: "adapt",
    title: { en: "Adapt & deliver", fr: "S’adapter et livrer" },
    description: { en: "Taking ownership and adapting to real business needs.", fr: "Je prends mes responsabilités et j’adapte mon travail aux besoins du métier." },
    skills: [
      { id: "autonomy", en: "Autonomy", fr: "Autonomie" },
      { id: "adaptability", en: "Adaptability", fr: "Adaptabilité" },
      { id: "business", en: "Business understanding", fr: "Compréhension des besoins métier" },
    ],
  },
] as const;

export const skillLogos: Readonly<Partial<Record<string, string>>> = {
  "VB.NET": "visualbasic",
  ".NET": "dotnetcore",
  ".NET Framework": "dot-net",
  WinForms: "dot-net",
  "C#": "csharp",
  Python: "python",
  JavaScript: "javascript",
  TypeScript: "typescript",
  React: "react",
  "Vue.js": "vuejs",
  "Vue 3": "vuejs",
  "Next.js": "nextjs",
  "Tailwind CSS": "tailwindcss",
  HTML5: "html5",
  CSS3: "css3",
  Vite: "vitejs",
  FastAPI: "fastapi",
  PostgreSQL: "postgresql",
  Docker: "docker",
  Java: "java",
  PHP: "php",
  "SQL Server": "microsoftsqlserver",
  MySQL: "mysql",
  "Visual Studio": "visualstudio",
  "VS Code": "vscode",
  Git: "git",
  GitHub: "github",
  GitLab: "gitlab",
  Metabase: "metabase",
  TeamViewer: "teamviewer",
  FileZilla: "filezilla",
  phpMyAdmin: "phpmyadmin",
  Windows: "windows11",
  Linux: "linux",
  "IntelliJ IDEA": "intellij",
  Eclipse: "eclipse",
  Figma: "figma",
};

export const frenchSkills: Readonly<Record<string, string>> = {
  "Database design": "Conception de bases de données", "Schema design": "Conception de schémas",
  "Stored procedures": "Procédures stockées", "SQL optimization": "Optimisation SQL",
  "Data imports/exports": "Import et export de données", "REST APIs": "API REST",
  "Requirements analysis": "Analyse des besoins", "Object-oriented programming": "Programmation orientée objet",
  "Code review": "Revue de code", "Debugging & troubleshooting": "Débogage et diagnostic", "Incident resolution": "Résolution d’incidents",
  "User training & technical support": "Formation des utilisateurs et assistance technique",
  "Software testing": "Tests logiciels", "Production deployment": "Déploiement en production",
  "Business process analysis": "Analyse des processus métier",
};
