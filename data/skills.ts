import {
  Bot,
  Braces,
  Cloud,
  Database,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type SkillCategory = {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
  skills: { name: string; level: number; note: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    icon: Braces,
    description: "Languages I use to model problems and build dependable systems.",
    skills: [
      { name: "JavaScript", level: 91, note: "Application logic" },
      { name: "TypeScript", level: 88, note: "Typed systems" },
      { name: "Python", level: 82, note: "Automation + AI" },
      { name: "C++", level: 72, note: "Core CS concepts" },
      { name: "SQL", level: 86, note: "Data design" },
    ],
  },
  {
    id: "web",
    label: "Web Development",
    icon: Cloud,
    description: "Modern tools for accessible, responsive, production-ready applications.",
    skills: [
      { name: "React", level: 91, note: "Interactive UI" },
      { name: "Next.js", level: 89, note: "Full-stack web" },
      { name: "Tailwind", level: 92, note: "Design systems" },
      { name: "Vercel", level: 88, note: "Cloud delivery" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    icon: Database,
    description: "Structured data systems that stay useful as products grow.",
    skills: [
      { name: "Supabase", level: 89, note: "Backend platform" },
      { name: "PostgreSQL", level: 84, note: "Relational data" },
      { name: "SQLite", level: 77, note: "Embedded storage" },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    icon: Workflow,
    description: "Connected workflows that reduce repetitive work and improve visibility.",
    skills: [
      { name: "Airtable", level: 91, note: "Operations systems" },
      { name: "Zapier", level: 86, note: "Workflow triggers" },
      { name: "Zoho", level: 84, note: "Business platform" },
      { name: "Microsoft Access", level: 79, note: "Legacy operations" },
    ],
  },
  {
    id: "ai",
    label: "AI Tools",
    icon: Bot,
    description: "Applied AI for software workflows, analysis, and practical productivity.",
    skills: [
      { name: "OpenAI", level: 90, note: "AI integration" },
      { name: "Codex", level: 91, note: "Agentic development" },
      { name: "Prompt Engineering", level: 88, note: "Reliable outputs" },
    ],
  },
];
