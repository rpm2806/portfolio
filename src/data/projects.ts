export type ProjectCategory = "Software Engineering" | "AI & Machine Learning" | "Data Analytics";
export type ProjectStatus = "live" | "repo-only" | "notebook";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  liveUrl?: string;
  githubUrl: string;
  tech: string[];
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "vsf",
    title: "Vriksh Students Federation Portal",
    tagline: "Full‑stack portal for student federation management",
    description:
      "A Next.js application with TypeScript, Prisma ORM, PostgreSQL, and Cloudinary. Manages student records, contributions, receipts, and expenses with an approval workflow.",
    categories: ["Software Engineering"],
    status: "live",
    liveUrl: "https://vriksh-sf.vercel.app",
    githubUrl: "https://github.com/rpm2806/VSF",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Cloudinary", "Tailwind CSS"],
    highlights: [
      "Protected document access through an authenticated image proxy",
      "Role‑based access control",
      "Responsive UI with dark mode",
      "CI/CD via Vercel",
    ],
  },
  {
    id: "routewise",
    title: "RouteWise",
    tagline: "Interactive pathfinding visualizer with a C++17 engine",
    description:
      "Graph algorithm workbench where BFS, Dijkstra, and Bellman-Ford run in C++17 compiled to WebAssembly, with a React and TypeScript interface for building graphs and stepping through each run.",
    categories: ["Software Engineering"],
    status: "repo-only",
    githubUrl: "https://github.com/rpm2806/routewise-dsa-visualizer",
    tech: ["C++17", "WebAssembly", "React", "TypeScript", "Vite", "Tailwind CSS"],
    highlights: [
      "Step-by-step execution trace emitted by the C++ engine",
      "Interactive graph editor with presets and JSON import/export",
      "Side-by-side algorithm comparison on the same graph",
    ],
  },
  {
    id: "gita-guide",
    title: "GitaGuideAI",
    tagline: "AI‑powered personal teacher inspired by Bhagavad Gita",
    description:
      "Next.js front‑end with a FastAPI backend, Groq LLM API, and a custom Retrieval‑Augmented Generation (RAG) pipeline. Provides interactive Q&A on Gita verses.",
    categories: ["AI & Machine Learning"],
    status: "live",
    liveUrl: "https://gita-guide-ai.vercel.app",
    githubUrl: "https://github.com/rpm2806/GitaGuideAI",
    tech: ["Next.js", "FastAPI", "Python", "NumPy", "Groq", "Tailwind CSS"],
    highlights: [
      "Semantic search over curated Gita knowledge base",
      "TF‑IDF fallback when the embedding API is unavailable",
      "Rate limiting, input safety checks, and automatic LLM model failover",
    ],
  },
  {
    id: "sentiment140",
    title: "Sentiment140 ML System",
    tagline: "Linear SVM + TF‑IDF sentiment classifier",
    description:
      "A Streamlit web app that classifies tweets as positive or negative using Scikit‑learn.",
    categories: ["Data Analytics", "AI & Machine Learning"],
    status: "repo-only",
    githubUrl: "https://github.com/rpm2806/Sentiment140-ML-System",
    tech: ["Python", "Scikit‑learn", "Streamlit", "SVM", "TF‑IDF"],
    highlights: [
      "End‑to‑end pipeline: data loading → preprocessing → model training → UI",
      "Custom text input with a separate retraining script",
      "Keyword rules layered on top of the SVM score",
    ],
  },
  {
    id: "crop-recommend",
    title: "Crop Recommendation ML",
    tagline: "Random Forest classifier for agricultural recommendations",
    description:
      "Jupyter notebooks that compare seven classifiers for recommending a crop from soil and climate data, with Random Forest selected as the final model.",
    categories: ["Data Analytics"],
    status: "repo-only",
    githubUrl: "https://github.com/rpm2806/crop-recommendation-ml",
    tech: ["Python", "Scikit‑learn", "Pandas", "Random Forest"],
    highlights: [
      "Seven models compared with 5‑fold cross‑validation",
      "22 crop classes from 7 soil and climate features",
    ],
  },
];
