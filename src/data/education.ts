export interface Education {
  institution: string;
  degree: string;
  major: string;
  period: string;
  gpa?: string;
  highlights: string[];
}

export const educations: Education[] = [
  {
    institution: "BINUS ONLINE",
    degree: "Bachelor's degree, Computer Science",
    major: "Computer Science",
    period: "2026 – 2028",
    gpa: "0.00 / 4.00",
    highlights: []
  },
  {
    institution: "Politeknik Elektronika Negeri Surabaya (PENS)",
    degree: "Associate Degree in Informatics",
    major: "Informatics Engineering",
    period: "2023 – 2026",
    gpa: "3.69 / 4.00",
    highlights: [
      "Core curriculum in Computer Science fundamentals, Algorithms, and Data Structures.",
      "Distributed systems, Operating Systems, Database Architecture, and Computer Networks.",
      "Published production-grade applications as final year graduation project."
    ]
  }
];

export const education: Education = educations[1];

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  verifyUrl?: string;
}

export const certifications: Certification[] = [
  {
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    year: "2026",
    verifyUrl: "https://www.dicoding.com/certificates/1RXYDW49MXVM"
  },
  {
    title: "Belajar Membuat Aplikasi Web dengan React",
    issuer: "Dicoding Indonesia",
    year: "2026",
    verifyUrl: "https://www.dicoding.com/certificates/53XEMKYY9PRN"
  },
  {
    title: "Junior Mobile Programmer",
    issuer: "Vocational School Graduate Academy",
    year: "2025",
    verifyUrl: "https://drive.google.com/file/d/14pve7dDXjcHBJtuduRM5Y97Beq_MgjPH/view"
  },
  {
    title: "UI/UX Design",
    issuer: "Sanbercode",
    year: "2024",
    verifyUrl: "https://sanbercode.com/certificate/in/408c2e71-bd3e-41a5-8338-6574aed2a8ef"
  }
];

export interface Language {
  language: string;
  proficiency: string;
}

export const languages: Language[] = [
  { language: "Indonesian", proficiency: "Native / Fluent" },
  { language: "English", proficiency: "Intermediate / Professional Working Proficiency" }
];
