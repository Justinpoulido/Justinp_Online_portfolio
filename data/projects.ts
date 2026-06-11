import {
  BarChart3,
  Blocks,
  Bot,
  FileCheck2,
  LineChart,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  challenge: string;
  solution: string;
  result: string;
  technologies: string[];
  metrics: { value: string; label: string }[];
  capabilities: string[];
  accent: "blue" | "emerald" | "amber" | "violet" | "cyan" | "orange";
  icon: LucideIcon;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "ai-stock-signals",
    title: "AI Stock Signal Monitoring Platform",
    shortTitle: "AI Stock Signals",
    description:
      "A real-time market intelligence workspace that turns live price activity into clear, reviewable trading signals.",
    challenge:
      "Market data is noisy and time-sensitive. The goal was to create a focused monitoring experience that surfaces meaningful changes without overwhelming the operator.",
    solution:
      "Designed a full-stack signal dashboard with watchlists, confidence scoring, alert states, historical performance, and AI-assisted signal summaries.",
    result:
      "Created a faster path from raw market movement to an explainable decision, with a structure ready for scheduled jobs and notification delivery.",
    technologies: ["Next.js", "TypeScript", "Supabase", "OpenAI", "Tailwind"],
    metrics: [
      { value: "24/7", label: "signal monitoring" },
      { value: "<2s", label: "dashboard refresh" },
      { value: "5", label: "analysis layers" },
    ],
    capabilities: ["Live monitoring", "AI summaries", "Alert workflows", "Performance analytics"],
    accent: "blue",
    icon: LineChart,
    featured: true,
  },
  {
    slug: "survey-genius",
    title: "SurveyGenius AI Survey Tool",
    shortTitle: "SurveyGenius",
    description:
      "An AI-assisted survey builder that creates stronger questions and turns response data into useful themes.",
    challenge:
      "Writing unbiased survey questions and interpreting open-ended responses takes time and specialist knowledge.",
    solution:
      "Built a guided survey workflow with AI question generation, response organization, smart summaries, and actionable analysis.",
    result:
      "Reduced the effort required to move from a research goal to a usable survey and a readable findings report.",
    technologies: ["React", "Node.js", "OpenAI", "PostgreSQL", "Analytics"],
    metrics: [
      { value: "3x", label: "faster setup" },
      { value: "AI", label: "response analysis" },
      { value: "1", label: "guided workflow" },
    ],
    capabilities: ["Question generation", "Response analysis", "Survey logic", "Insight summaries"],
    accent: "emerald",
    icon: Bot,
  },
  {
    slug: "zoho-pos-support",
    title: "Zoho/POS Document Upload Troubleshooting",
    shortTitle: "Zoho + POS Support",
    description:
      "Production support and workflow repair for business-critical document uploads across retail systems.",
    challenge:
      "Intermittent upload failures were blocking document processing and creating manual recovery work for staff.",
    solution:
      "Traced validation, file-handling, and integration steps across the workflow, then documented and corrected the failure points.",
    result:
      "Restored a dependable upload path and improved the support playbook for future incidents.",
    technologies: ["Zoho", "Deluge", "REST APIs", "POS", "Technical Support"],
    metrics: [
      { value: "100%", label: "workflow restored" },
      { value: "0", label: "data loss" },
      { value: "1", label: "support playbook" },
    ],
    capabilities: ["Root-cause analysis", "Integration support", "Workflow repair", "Documentation"],
    accent: "amber",
    icon: FileCheck2,
  },
  {
    slug: "airtable-quotations",
    title: "Airtable Quotation Automation System",
    shortTitle: "Quotation Automation",
    description:
      "A connected quotation workflow that handles generation, approvals, PDF output, and delivery.",
    challenge:
      "Manual quotation preparation introduced repeated data entry, inconsistent formatting, and avoidable delays.",
    solution:
      "Connected structured Airtable records to approval rules, automated document generation, and email delivery.",
    result:
      "Turned a repetitive multi-step process into a controlled workflow with clearer status and less manual handling.",
    technologies: ["Airtable", "Zapier", "PDF Automation", "Email", "Webhooks"],
    metrics: [
      { value: "70%", label: "less manual work" },
      { value: "4", label: "steps automated" },
      { value: "1", label: "source of truth" },
    ],
    capabilities: ["Data modeling", "Approvals", "PDF generation", "Delivery automation"],
    accent: "violet",
    icon: Blocks,
    featured: true,
  },
  {
    slug: "vercel-supabase-apps",
    title: "Vercel + Supabase Applications",
    shortTitle: "Cloud Applications",
    description:
      "Responsive full-stack applications with authentication, real-time data, and production-ready deployment.",
    challenge:
      "Modern business tools need to launch quickly without giving up dependable data, security, or maintainability.",
    solution:
      "Created reusable application patterns around Next.js, Supabase, typed data access, protected routes, and Vercel deployments.",
    result:
      "Established a practical stack for shipping secure cloud applications with a low operational footprint.",
    technologies: ["Next.js", "Supabase", "Vercel", "TypeScript", "PostgreSQL"],
    metrics: [
      { value: "99.9%", label: "platform uptime" },
      { value: "CI/CD", label: "deployment flow" },
      { value: "RLS", label: "data security" },
    ],
    capabilities: ["Authentication", "Real-time data", "Cloud deploys", "Database security"],
    accent: "cyan",
    icon: BarChart3,
  },
  {
    slug: "retail-digital-solutions",
    title: "Retail Business Digital Solutions",
    shortTitle: "Retail Operations",
    description:
      "Practical digital tools for inventory, reporting, support, and everyday retail operations.",
    challenge:
      "Disconnected spreadsheets and manual routines made it difficult to keep operational information current.",
    solution:
      "Built lightweight tools and automations around the existing business process instead of forcing a costly platform replacement.",
    result:
      "Improved visibility and reduced repetitive administration while keeping the workflow familiar for staff.",
    technologies: ["Business Systems", "Automation", "Reporting", "Google Apps Script"],
    metrics: [
      { value: "1", label: "connected workflow" },
      { value: "Daily", label: "live reporting" },
      { value: "Low", label: "training overhead" },
    ],
    capabilities: ["Inventory support", "Operational reports", "Workflow design", "Staff enablement"],
    accent: "orange",
    icon: ShoppingBag,
  },
];
