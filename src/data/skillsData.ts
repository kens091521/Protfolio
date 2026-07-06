export type SkillLevel =
  | "Proficient"
  | "Intermediate"
  | "Basic"
  | "Fair";

export interface SkillCategory {
  title: string;
  type: "rated" | "list";
  skills: {
    name: string;
    level?: SkillLevel;
  }[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Languages",
    type: "rated",
    skills: [
      { name: "Python", level: "Proficient" },
      { name: "Flutter", level: "Proficient" },
      { name: "JavaScript", level: "Intermediate" },
      { name: "TypeScript", level: "Intermediate" },
      { name: "Java", level: "Intermediate" },
      { name: "Git", level: "Intermediate" },
      { name: "C#", level: "Basic" },
    ],
  },

  {
    title: "Frameworks",
    type: "list",
    skills: [
      { name: "Flask" },
      { name: "Django" },
      { name: "Node.js" },
    ],
  },

  {
    title: "Databases",
    type: "rated",
    skills: [
      { name: "MySQL", level: "Proficient" },
      { name: "Firebase Realtime DB (NoSQL)", level: "Fair" },
      { name: "Microsoft SQL Server", level: "Fair" },
    ],
  },

  {
    title: "Software",
    type: "list",
    skills: [
      { name: "NetBeans" },
      { name: "ASP.NET" },
    ],
  },

  {
    title: "Others",
    type: "list",
    skills: [
      { name: "Apache" },
      { name: "Nginx" },
      { name: "Linux (Ubuntu, Debian)" },
      { name: "Firebase" },
      { name: "React Native" },
      { name: "Docker (Basic)" },
    ],
  },

  {
    title: "Engineering Practices",
    type: "list",
    skills: [
      { name: "Object-Oriented Programming" },
      { name: "Modular Design" },
      { name: "Debugging" },
      { name: "System Monitoring" },
      { name: "Basic Automation Testing" },
    ],
  },
];