export type ProjectMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  problem: string;
  architecture: string[];
  techDecisions: {
    choice: string;
    rationale: string;
  }[];
  challenges: {
    challenge: string;
    solution: string;
  }[];
  results: string[];
};

export type Project = {
  number: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  visualType?: "hpc-benchmark";
  featured: boolean;
  flagship?: boolean;
  hasCaseStudy?: boolean;
  caseStudy?: CaseStudy;
};

export const featuredProjects: Project[] = [
  {
    number: "01",
    slug: "ai-interview-platform",
    title: "AI Interview Platform",
    category: "Full-Stack · AI Systems",
    summary:
      "End-to-end mock interview platform combining resume parsing, multi-provider LLM orchestration, structured answer evaluation, and client-side MediaPipe proctoring.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini",
      "OpenRouter",
      "Ollama",
      "MediaPipe",
    ],
    metrics: [
      { label: "AI Providers", value: "3-Tier Fallback" },
      { label: "Proctoring", value: "Face + Tab Guard" },
      { label: "Interview Flow", value: "Resume-Aware" },
    ],
    highlights: [
      "Multi-provider AI fallback across Gemini, OpenRouter, and local Ollama models for resilient question generation and answer evaluation.",
      "Resume parsing to tailor technical questions, dynamic follow-ups, structured scoring criteria, and personalized improvement plans.",
      "Browser-based proctoring with MediaPipe face and multiple-face detection alongside tab-switch monitoring and coding interview support.",
    ],
    image: "/images/ai-interview-platform-preview.png",
    githubUrl: "https://github.com/Akrodriguez/AI-Interview-Platform",
    demoUrl: "#",
    featured: true,
    flagship: true,
    hasCaseStudy: false,
    caseStudy: {
      problem:
        "Candidates preparing for technical interviews lack realistic practice environments that adapt questions to their actual resume, evaluate answers against structured rubrics, and simulate proctored assessment conditions.",
      architecture: [
        "Frontend (React + Vite): Interactive interview runner, coding workspace, real-time MediaPipe face-detection loop, and tab-visibility event listeners.",
        "Backend API (Node.js + Express.js): Session lifecycle management, resume text extraction and parsing, structured prompt orchestration, and rubric-based evaluation endpoints.",
        "AI Orchestration Layer: Priority-ordered provider router (Gemini -> OpenRouter -> local Ollama) that normalizes JSON outputs for questions, follow-ups, and improvement plans.",
        "Persistence (MongoDB): Stores parsed resume profiles, interview transcripts, per-question evaluation criteria scores, proctoring events, and improvement roadmaps.",
      ],
      techDecisions: [
        {
          choice: "Multi-Provider AI Fallback (Gemini + OpenRouter + Ollama)",
          rationale:
            "Single-provider APIs hit rate limits or transient outages during multi-turn interviews. A cascading fallback router keeps sessions uninterrupted and supports local Ollama execution.",
        },
        {
          choice: "Client-Side MediaPipe Face Detection",
          rationale:
            "Running face and multi-face detection directly in the browser avoids streaming raw video to the backend, preserving low latency and user privacy.",
        },
        {
          choice: "MongoDB Document Schema",
          rationale:
            "Interview sessions vary in question count, follow-up depth, coding responses, and rubric breakdowns, making flexible nested documents a natural fit.",
        },
      ],
      challenges: [
        {
          challenge:
            "Unstructured LLM responses breaking downstream rubric scoring and follow-up generation.",
          solution:
            "Enforced strict schema-oriented prompting with validation and fallback parsing across all three AI providers before persisting evaluation scores.",
        },
        {
          challenge:
            "Maintaining responsive UI performance while running continuous MediaPipe inference and tab-switch tracking.",
          solution:
            "Throttled frame analysis intervals and decoupled proctoring state updates from the main interview and coding editor components.",
        },
      ],
      results: [
        "Delivered resume-driven interview creation with tailored technical questions and context-aware follow-up prompts.",
        "Implemented structured answer evaluation against explicit criteria alongside personalized post-interview improvement plans.",
        "Integrated real-time single/multiple-face detection, tab-switch logging, and coding interview support in one unified flow.",
      ],
    },
  },
  {
    number: "02",
    slug: "smartgym-ai",
    title: "SmartGym AI",
    category: "Full-Stack · Computer Vision",
    summary:
      "Production-scale AI fitness platform for real-time exercise posture correction, workout analytics, and personalized diet planning backed by a typed relational architecture.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "TypeORM",
      "PostgreSQL",
      "MediaPipe",
      "WebSockets",
    ],
    metrics: [
      { label: "Backend APIs", value: "139 Endpoints" },
      { label: "Data Model", value: "33 PG Entities" },
      { label: "Pose Accuracy", value: "Up to 99.58%" },
    ],
    highlights: [
      "Engineered a modular backend with 139 REST APIs, 33 TypeORM/PostgreSQL entities, JWT authentication, and role-based access control.",
      "Built 92 TypeScript React components and 9 MediaPipe exercise analyzers trained/validated across 110K+ pose samples.",
      "Streamed real-time posture feedback over WebSockets with a Python pose-processing pipeline for live form correction.",
    ],
    githubUrl: "https://github.com/Akrodriguez/SmartGym-AI",
    demoUrl: "https://smart-gym-ai.vercel.app",
    image: "/images/smartgym-ai-1.svg",
    featured: true,
    flagship: true,
    hasCaseStudy: false,
    caseStudy: {
      problem:
        "Generic fitness trackers log reps without verifying exercise form, while standalone pose-estimation demos lack persistent user accounts, relational workout history, and nutrition planning.",
      architecture: [
        "Frontend (React + TypeScript): 92 modular UI components covering workout sessions, live posture overlays, analytics dashboards, and diet planning.",
        "Core API Server (Node.js + Express.js + TypeORM): 139 RESTful endpoints managing authentication (JWT + RBAC), workout plans, nutrition logs, and analytics.",
        "Real-Time Pose Pipeline (WebSockets + Python + MediaPipe): 9 dedicated exercise analyzers processing landmark geometry across 110K+ pose samples.",
        "Relational Storage (PostgreSQL): 33 normalized TypeORM entities modeling users, roles, exercises, sets, form feedback events, and diet plans.",
      ],
      techDecisions: [
        {
          choice: "TypeORM + PostgreSQL (33 Entities)",
          rationale:
            "Strict relational integrity was essential for linking users, workout routines, per-rep biomechanics metrics, and nutrition schedules without schema drift.",
        },
        {
          choice: "WebSockets for Live Pose Analysis",
          rationale:
            "Continuous frame-by-frame posture feedback requires persistent bidirectional low-latency transport rather than repeated HTTP polling.",
        },
        {
          choice: "End-to-End TypeScript",
          rationale:
            "Sharing strict types across 92 React components and 139 API contracts reduced integration bugs as the codebase scaled.",
        },
      ],
      challenges: [
        {
          challenge:
            "Varying camera angles and body proportions causing false-positive form errors across different exercises.",
          solution:
            "Built 9 exercise-specific MediaPipe angle and symmetry analyzers calibrated on 110K+ pose samples, achieving up to 99.58% classification accuracy.",
        },
        {
          challenge:
            "Managing complexity across 139 APIs and 33 database entities without tight coupling.",
          solution:
            "Separated domain modules with TypeORM repositories, role-based middleware guards, and clean service boundaries.",
        },
      ],
      results: [
        "Scaled to 139 REST APIs, 33 PostgreSQL entities, and 92 React components in a cohesive full-stack codebase.",
        "Delivered 9 MediaPipe exercise analyzers across 110K+ pose samples with up to 99.58% accuracy.",
        "Deployed live web client with JWT authentication, role-based access control, and real-time WebSocket feedback.",
      ],
    },
  },
  {
    number: "03",
    slug: "hpc-medvision",
    title: "HPC-MedVision",
    category: "High Performance Computing · Deep Learning",
    summary:
      "GPU-accelerated brain tumor segmentation pipeline combining OpenMP multi-threaded preprocessing, custom CUDA image kernels, and PyTorch U-Net on a supercomputer cluster.",
    technologies: ["CUDA", "OpenMP", "PyTorch", "U-Net", "C++", "Linux"],
    metrics: [
      { label: "OpenMP Speedup", value: "6× (32 Threads)" },
      { label: "Dice Score", value: "0.698" },
      { label: "IoU Score", value: "0.536" },
    ],
    highlights: [
      "Parallelized MRI loading, resizing, normalization, and histogram computation with OpenMP, achieving a 6× speedup at 32 threads.",
      "Implemented custom CUDA kernels for Gaussian Blur, Histogram Equalization, and Sobel Edge Detection.",
      "Trained and evaluated a PyTorch U-Net on the LGG MRI dataset (110 patients, 3,929 slice–mask pairs) on the Ramanujan Universe Supercomputer.",
    ],
    visualType: "hpc-benchmark",
    githubUrl: "https://github.com/Akrodriguez/HPC-Medvision",
    featured: true,
  },
  {
    number: "04",
    slug: "fraudlens",
    title: "FraudLens",
    category: "Machine Learning · Data Engineering",
    summary:
      "Credit card fraud detection system engineered for severe class imbalance, comparing multiple classifiers and serving real-time and batch predictions via Streamlit.",
    technologies: [
      "Python",
      "Scikit-Learn",
      "Random Forest",
      "XGBoost",
      "Pandas",
      "Streamlit",
    ],
    metrics: [
      { label: "Dataset Scale", value: "1.29M+ Txns" },
      { label: "ROC-AUC", value: "99.43%" },
      { label: "Recall", value: "99%" },
    ],
    highlights: [
      "Engineered 18 domain features across 1.29M+ transactions and addressed severe class imbalance using SMOTE.",
      "Benchmarked Logistic Regression, Decision Tree, Random Forest, and XGBoost models, reaching 99.43% ROC-AUC and 99% recall.",
      "Built an interactive Streamlit application supporting real-time single-transaction scoring, batch analysis, and role-based access control.",
    ],
    githubUrl:
      "https://github.com/Akrodriguez/FraudLens--Credit-Card-Fraud-Detection-",
    demoUrl: "https://fraudlens-project01.streamlit.app/",
    image: "/images/fraudlens.svg",
    featured: true,
  },
];

export const additionalProjects: Project[] = [
  {
    number: "05",
    slug: "insight-air",
    title: "InsightAir",
    category: "Data Analysis",
    summary:
      "Air quality trend analysis system exploring historical pollutant patterns through data cleaning, time-series visualization, and forecasting exploration.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib"],
    metrics: [],
    highlights: [
      "Historical air quality trend cleaning and exploratory analysis",
      "Time-series visualizations communicating regional changes",
    ],
    githubUrl:
      "https://github.com/Akrodriguez/InsightAir--Air-Quality-Trend-Analysis-System",
    demoUrl: "https://insight-air-air-quality-trend-analy-rho.vercel.app/",
    image: "/images/insight-air.svg",
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return [...featuredProjects, ...additionalProjects].find(
    (p) => p.slug === slug
  );
}
