export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces that feel fast, precise, and production-ready.",
    skills: ["React", "Angular", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs and services designed for scale, security, and clarity.",
    skills: ["Java", "Spring Boot", "Node.js", "Python", "FastAPI", "GraphQL", "REST APIs"],
  },
  {
    id: "ai",
    title: "AI & Data",
    description: "Applied Generative AI for real enterprise workflows.",
    skills: ["Generative AI", "RAG", "Redis", "Business Analytics"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description: "Reliable delivery from commit to production.",
    skills: ["AWS", "Azure", "Docker", "CI/CD"],
  },
];

export const coreSkills = [
  "React",
  "Angular",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Java",
  "Spring Boot",
  "Node.js",
  "Python",
  "FastAPI",
  "Redis",
  "Docker",
  "AWS",
  "Azure",
  "Generative AI",
  "RAG",
  "GraphQL",
  "REST APIs",
  "CI/CD",
] as const;
