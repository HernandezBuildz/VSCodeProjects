// src/lib/profileData.ts
// Little TypeScript "brain" for the site — central place for skills & projects
// with some lightweight logic to keep things consistent.

export type SkillCategory =
  | "language"
  | "frontend"
  | "backend"
  | "tool"
  | "concept";

export type SkillLevel = "learning" | "comfortable" | "confident";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  sinceYear: number;
  }

export const skills: Skill[] = [
  // Languages
  {
    id: "html",
    name: "HTML5",
    category: "language",
    level: "comfortable",
    sinceYear: 2025,
  },
  {
    id: "css",
    name: "CSS3",
    category: "language",
    level: "comfortable",
    sinceYear: 2025,
  },
  {
    id: "js",
    name: "JavaScript (ES6+)",
    category: "language",
    level: "comfortable",
    sinceYear: 2025,
  },
  {
    id: "ts",
    name: "TypeScript",
    category: "language",
    level: "comfortable",
    sinceYear: 2025,
  },
  {
    id: "python",
    name: "Python",
    category: "language",
    level: "comfortable",
    sinceYear: 2023,
  },
  {
    id: "java",
    name: "Java",
    category: "language",
    level: "comfortable",
    sinceYear: 2023,
  },

  // Frontend
  {
    id: "react",
    name: "React",
    category: "frontend",
    level: "learning",
    sinceYear: 2025,
  },
  {
    id: "router",
    name: "React Router",
    category: "frontend",
    level: "learning",
    sinceYear: 2025,
  },
  {
    id: "layout",
    name: "Responsive layout (Flexbox / Grid)",
    category: "frontend",
    level: "comfortable",
    sinceYear: 2025,
  },

  // Tools
  {
    id: "git",
    name: "Git & GitHub",
    category: "tool",
    level: "comfortable",
    sinceYear: 2022,
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "tool",
    level: "confident",
    sinceYear: 2024,
  },

  // Concepts
  {
    id: "dsa",
    name: "Data Structures & Algorithms (in progress)",
    category: "concept",
    level: "learning",
    sinceYear: 2024,
  },
];

export function getYearsOfExperience(
  skill: Skill,
  currentYear: number = new Date().getFullYear()
): number {
  // Nothing fancy – just keeps “years” consistent everywhere.
  return Math.max(0, currentYear - skill.sinceYear);
}

export function groupSkillsByCategory(
  list: Skill[]
): Record<SkillCategory, Skill[]> {
  return list.reduce(
    (bucket, skill) => {
      if (!bucket[skill.category]) {
        bucket[skill.category] = [];
      }
      bucket[skill.category].push(skill);
      return bucket;
    },
    {
      language: [],
      frontend: [],
      backend: [],
      tool: [],
      concept: [],
    } as Record<SkillCategory, Skill[]>
  );
}

export function makeSkillSummary(
  list: Skill[],
  currentYear: number = new Date().getFullYear()
): string {
  if (!list.length) return "Always learning and adding new tools to the stack.";

  const totalYears = list.reduce(
    (sum, skill) => sum + getYearsOfExperience(skill, currentYear),
    0
  );
  const avgYears = (totalYears / list.length).toFixed(1);

  const languages = list
    .filter((s) => s.category === "language")
    .map((s) => s.name)
    .join(", ");

  return `Actively learning and using ${languages}, averaging about ${avgYears} years of focused practice across my main stack.`;
}

// ----- Projects -----

export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  techStack: string[];
  focus: "frontend" | "fullstack" | "practice";
  isCourseProject?: boolean;
}

export const projects: Project[] = [
  {
    id: "inventory-manager",
    name: "Inventory Manager (React)",
    shortDescription:
      "A React app that tracks grocery items, stock levels, and product details. Uses React Router for multiple views and dynamic routes.",
    techStack: ["React", "React Router", "JavaScript", "CSS"],
    focus: "frontend",
    isCourseProject: true,
  },
  {
    id: "country-viewer",
    name: "Country Data Viewer (TypeScript)",
    shortDescription:
      "TypeScript app using interfaces and classes to model different country types, then render them into the DOM with typed behavior.",
    techStack: ["TypeScript", "DOM", "OOP"],
    focus: "frontend",
    isCourseProject: true,
  },
  {
    id: "portfolio-layout",
    name: "Portfolio Layout (HTML/CSS)",
    shortDescription:
      "Responsive layout built with Flexbox and Grid, focusing on clean structure and accessibility basics.",
    techStack: ["HTML5", "CSS3", "Flexbox", "Grid"],
    focus: "frontend",
    isCourseProject: true,
  },
  {
    id: "js-mini-apps",
    name: "JavaScript Mini Apps",
    shortDescription:
      "Small projects that handle forms, validation, and DOM updates — basically all the glue logic behind the UI.",
    techStack: ["JavaScript", "DOM", "Forms"],
    focus: "practice",
    isCourseProject: true,
  },
];

export function getProjectsByTech(tech: string): Project[] {
  const lowered = tech.toLowerCase();
  return projects.filter((project) =>
    project.techStack.some((t) => t.toLowerCase().includes(lowered))
  );
}

export function getPrimaryTechStack(): string[] {
  const set = new Set<string>();
  projects.forEach((project) => {
    project.techStack.forEach((t) => set.add(t));
  });
  return Array.from(set);
}
