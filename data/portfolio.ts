export interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export const hero = {
  name: "Usema",
  role: "Full Stack Developer",
  intro:
    "I build polished web platforms with Next.js, .NET, AWS, Docker, and PostgreSQL. I specialize in scalable SaaS experiences with clean interfaces and fast delivery.",
};

export const projects: Project[] = [
  {
    title: "Finance Dashboard",
    description:
      "A modern finance command center connecting QuickBooks, Zoho, and Xero to surface cash flow, invoicing, and forecasting insights in one place.",
    tech: ["Next.js", "TypeScript", "AWS Lambda", "PostgreSQL"],
    liveUrl: "https://finance.example.com",
    repoUrl: "https://github.com/usema/finance-dashboard",
  },
  {
    title: "AI Chat Integration",
    description:
      "A conversational assistant for enterprise teams with context-aware prompts, secure API orchestration, and a friendly UI for faster decision-making.",
    tech: ["Next.js", "Azure OpenAI", "Tailwind CSS", "Serverless"],
    liveUrl: "https://ai-chat.example.com",
    repoUrl: "https://github.com/usema/ai-chat-integration",
  },
  {
    title: "Multi-company SaaS Platform",
    description:
      "A multi-tenant SaaS platform engineered for rapid onboarding, billing orchestration, and customizable team workflows at scale.",
    tech: [".NET", "PostgreSQL", "Docker", "AWS"],
    liveUrl: "https://saas.example.com",
    repoUrl: "https://github.com/usema/multi-company-saas",
  },
];

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: [".NET", "Node.js", "PostgreSQL", "REST APIs", "GraphQL"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD", "Infrastructure as Code", "Monitoring"],
  },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/usema" },
  { label: "LinkedIn", href: "https://linkedin.com/in/usema" },
  { label: "Twitter", href: "https://twitter.com/usema_dev" },
];

export const contactEmail = "hello@usema.dev";
