export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    skills: ["C++", "Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Vite", "HTML", "CSS"],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "FastAPI",
      "TypeORM",
      "WebSockets",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    category: "AI / ML",
    skills: ["PyTorch", "Scikit-Learn", "MediaPipe", "Pandas", "NumPy", "XGBoost"],
  },
  {
    category: "Cloud and Devops",
    skills: ["Linux", "Docker(Basic)", "AWS(Basic)", "Cloud(Basic)", "CI/CD(Basic)"],
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Streamlit", "Figma", "Postman"],
  },
  {
    category: "AI Development Tools",
    skills: [
      "Claude Code",
      "ChatGPT",
      "Google Gemini",
      "Antigravity",
      "GitHub Copilot",
    ],
  },
];
