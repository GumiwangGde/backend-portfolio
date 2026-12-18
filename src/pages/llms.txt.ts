import type { APIRoute } from "astro";
import { profile } from "../data/profile";
import { workExperiences } from "../data/experience";
import { educations, certifications } from "../data/education";
import { technicalSkills } from "../data/skills";
import { projects } from "../data/projects";

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site?.toString().replace(/\/$/, "") ?? "https://gugum.portfolio.my.id";

  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `> ${profile.titles[0]} based in ${profile.location}.`,
    "",
    profile.summary,
    "",
    "## Links",
    `- Website: ${baseUrl}`,
    `- About: ${baseUrl}/about`,
    `- Experience: ${baseUrl}/experience`,
    `- Projects: ${baseUrl}/projects`,
    `- Contact: ${baseUrl}/contact`,
    `- GitHub: ${profile.social.github}`,
    `- LinkedIn: ${profile.social.linkedin}`,
    `- Email: ${profile.email}`,
    "",
    "## Work Experience",
    ...workExperiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.company} (${exp.period})`,
      `Tech stack: ${exp.stack.join(", ")}`,
      ...exp.points.map((pt) => `- ${pt}`),
      ""
    ]),
    "## Education",
    ...educations.map(
      (edu) => `- ${edu.institution} — ${edu.degree} (${edu.period})${edu.gpa ? ` | GPA: ${edu.gpa}` : ""}`
    ),
    "",
    "## Certifications",
    ...certifications.map(
      (cert) => `- ${cert.title} (${cert.issuer}, ${cert.year})${cert.verifyUrl ? `: ${cert.verifyUrl}` : ""}`
    ),
    "",
    "## Technical Skills",
    ...technicalSkills.map((group) => `- ${group.category}: ${group.items.join(", ")}`),
    "",
    "## Featured Projects",
    ...projects.slice(0, 6).flatMap((proj) => [
      `### ${proj.title} (${proj.role})`,
      `${proj.subtitle}${proj.url ? ` — ${proj.url}` : ""}`,
      `Stack: ${proj.stack.join(", ")}`,
      ""
    ])
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
};
