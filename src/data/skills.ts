export interface SkillGroup {
  category: string;
  items: string[];
}

export const technicalSkills: SkillGroup[] = [
  {
    category: "Frontend & Mobile",
    items: ["TypeScript", "React", "Next.js", "Vue.js", "Fluent UI", "TanStack Query", "Tailwind CSS", "Flutter"]
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "Azure Functions", "Express.js", "Hono", "Laravel", "Python", "Go", "REST APIs", "WebSockets"]
  },
  {
    category: "Databases & ORM",
    items: ["PostgreSQL", "MySQL", "Azure Cosmos DB", "MongoDB", "SQLite", "Prisma", "Sequelize"]
  },
  {
    category: "Cloud & DevOps",
    items: ["Docker", "Turborepo", "Cloudflare Workers & KV", "Linux", "Nginx", "GitLab CI/CD", "GitHub Actions"]
  },
  {
    category: "CMS & Integrations",
    items: ["WordPress", "Elementor", "DOKU Gateway", "Biteship Logistics", "Python Automation"]
  }
];
