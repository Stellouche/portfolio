export const skillGroups = [
  {
    id: "frontend", title: { en: "Frontend", fr: "Frontend" },
    featured: ["React", "Next.js", "Vue.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    additional: ["HTML5", "CSS3"],
  },
  {
    id: "backend", title: { en: "Backend & Software", fr: "Backend et logiciels" },
    featured: ["VB.NET", ".NET Framework", "WinForms", "Python", "FastAPI", "REST APIs"],
    additional: [".NET", "C#", "Java", "PHP", "JavaFX"],
  },
  {
    id: "databases", title: { en: "Databases & Data", fr: "Bases de données et traitement des données" },
    featured: ["SQL Server", "T-SQL", "PostgreSQL", "MySQL", "Stored procedures", "SQL optimization"],
    additional: ["database design", "schema design", "transactions", "data imports/exports"],
  },
  {
    id: "tools", title: { en: "Tools & Systems", fr: "Outils et systèmes" },
    featured: ["Git", "Visual Studio", "VS Code", "SSMS", "Metabase", "Docker"],
    additional: ["GitHub", "GitLab", "mRemoteNG", "TeamViewer", "FileZilla", "phpMyAdmin", "Windows", "Linux", "IntelliJ IDEA", "Eclipse", "Figma"],
  },
  {
    id: "practices", title: { en: "Working Practices", fr: "Pratiques professionnelles" },
    featured: [],
    additional: ["Requirements analysis", "object-oriented programming", "code review", "debugging", "incident resolution", "user training and technical support"],
  },
] as const;

export const softSkills = [
  { en: "Problem-solving", fr: "Résolution de problèmes" },
  { en: "Adaptability", fr: "Adaptabilité" },
  { en: "Team collaboration", fr: "Travail en équipe" },
  { en: "Autonomy", fr: "Autonomie" },
  { en: "Communication", fr: "Communication" },
  { en: "Business understanding", fr: "Compréhension des besoins métiers" },
  { en: "Analytical thinking", fr: "Esprit d’analyse" },
  { en: "Attention to detail", fr: "Rigueur et souci du détail" },
  { en: "Knowledge sharing", fr: "Transmission des connaissances" },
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
  "Next.js": "nextjs",
  "Tailwind CSS": "tailwindcss",
  HTML5: "html5",
  CSS3: "css3",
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

export const focusAreas: readonly { label: string; symbol: string }[] = [
  { label: "Development", symbol: "‹/›" },
  { label: "Databases", symbol: "▤" },
  { label: "Business applications", symbol: "▱" },
  { label: "Data & Reporting", symbol: "▥" },
  { label: "Infrastructure", symbol: "⚙" },
];


export const frenchSkills: Readonly<Record<string, string>> = {
  "database design": "Conception de bases de données", "schema design": "Conception de schémas",
  "Stored procedures": "Procédures stockées", "SQL optimization": "Optimisation SQL",
  "data imports/exports": "Import et export de données", "REST APIs": "API REST",
  "Requirements analysis": "Analyse des besoins", "object-oriented programming": "Programmation orientée objet",
  "code review": "Revue de code", debugging: "Débogage", "incident resolution": "Résolution d’incidents",
  "user training and technical support": "Formation des utilisateurs et assistance technique",
};
