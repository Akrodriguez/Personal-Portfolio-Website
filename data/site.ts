export type Certification = {
  title: string;
  issuer: string;
  year?: string;
  note?: string;
};

export type CompetitiveStat = {
  platform: string;
  metric: string;
  detail: string;
};

export type EducationEntry = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
  coursework: string[];
};

export type SiteProfile = {
  name: string;
  roleTitle: string;
  headline: string;
  institution: string;
  graduationYear: string;
  period: string;
  positioning: string;
  availability: {
    status: string;
    detail: string;
    roles: string[];
  };
  links: {
    github: string;
    linkedin: string;
    email: string;
    resume: string;
  };
  education: EducationEntry[];
  certifications: Certification[];
  competitiveProgramming: CompetitiveStat[];
};

export const site: SiteProfile = {
  name: "Ansh Kumar",
  roleTitle: "Software Engineer | Full-Stack Development | Systems & AI",
  headline: "B.Tech CSE, JIIT Noida (2023–2027)",
  institution: "Jaypee Institute of Information Technology (JIIT), Noida",
  graduationYear: "2027",
  period: "2023–2027",
  positioning:
    "Software engineer focused on building scalable applications, intelligent systems, and reliable software solutions.",
  availability: {
    status: "Open to SDE Full-Time/Internship Roles & Graduate Roles",
    detail:
      "Actively seeking Software Development Engineer (SDE) Full-time/Internship and Graduate Software Engineer opportunities at product-driven engineering teams.",
    roles: [
      "Software Development Engineer (SDE)",
      "Software Engineering Intern",
      "Graduate Software Engineer",
    ],
  },
  links: {
    github: "https://github.com/Akrodriguez",
    linkedin: "https://www.linkedin.com/in/anshkumar07",
    email: "anshkr11c@gmail.com",
    resume: "/resume.pdf",
  },
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Jaypee Institute of Information Technology (JIIT)",
      location: "Noida, India",
      period: "2023 – 2027",
      grade: "CGPA: 7.0 / 10",
      coursework: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Database Management Systems",
        "Object-Oriented Programming",
        "Computer Networks",
      ],
    },
    {
      degree: "Class XII (ICSE)",
      institution: "St. Dominic Savio School",
      location: "Lucknow, Uttar Pradesh",
      period: "2022",
      grade: "88%",
      coursework: ["Computer Science", "Mathematics", "Physics"],
    },
  ],
  certifications: [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      issuer: "Oracle",
      year: "2025",
    },
    {
      title: "Google Generative AI Student Certification",
      issuer: "Google",
    },
    {
      title: "Postman API Fundamental Student Expert",
      issuer: "Postman",
    },
  ],
  competitiveProgramming: [
    {
      platform: "LeetCode & CP Platforms",
      metric: "200+ Problems",
      detail: "Data Structures, Algorithms & Problem Solving",
    },
    {
      platform: "CodeForces",
      metric: "1268 (Pupil)",
      detail: "Competitive Programming Contests",
    },
  ],
};
