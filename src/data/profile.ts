export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  titles: string[];
  summary: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  status: {
    available: boolean;
    text: string;
  };
  social: {
    github: string;
    linkedin: string;
    email: string;
    phone: string;
  };
}

export const profile: Profile = {
  name: "Gumiwang Gde Derazatna",
  shortName: "Gumiwang Gde",
  initials: "GD",
  titles: [
    "Software Developer",
    "Full Stack & Backend Specialist",
    "Informatics Engineering (PENS)"
  ],
  summary:
    "Software Engineer specializing in full-stack web, backend, and mobile development with TypeScript, Node.js, Next.js, Vue 3, Flutter, and PostgreSQL, with experience in caching, security, third-party integrations, and CI/CD.",
  tagline: "Software Developer specializing in full-stack web applications, distributed backend services, and mobile development.",
  location: "Bangkalan, Indonesia",
  email: "gugumgde26@gmail.com",
  phone: "0877-6272-8242",
  status: {
    available: true,
    text: "Open for Opportunities"
  },
  social: {
    github: "https://github.com/GumiwangGde",
    linkedin: "https://www.linkedin.com/in/gumiwang-gde-derazatna",
    email: "mailto:gugumgde26@gmail.com",
    phone: "https://wa.me/6287762728242"
  }
};
