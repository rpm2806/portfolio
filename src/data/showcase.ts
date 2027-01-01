export interface ShowcaseProject {
  id: string;
  title: string;
  kind: string;
  text: string;
  facts: string[];
  tech: string[];
  code?: string;
  live?: string;
}

export const showcase: ShowcaseProject[] = [
  {
    id: "gita",
    title: "GitaGuideAI",
    kind: "Retrieval-augmented AI",
    text: "Ask a question about life in English or Hindi. The app finds the closest verses of the Bhagavad Gita and an LLM answers from them, showing the verses it used.",
    facts: [
      "701 verses indexed",
      "TF-IDF takes over if embeddings fail",
      "Automatic failover between LLM models",
    ],
    tech: ["Next.js", "FastAPI", "Python", "NumPy", "Groq"],
    code: "https://github.com/rpm2806/GitaGuideAI",
    live: "https://gita-guide-ai.vercel.app",
  },
  {
    id: "sentiment",
    title: "Sentiment140 ML System",
    kind: "Natural language processing",
    text: "Reads a sentence and decides whether it is positive or negative. I tried logistic regression, SVM, LSTM and DistilBERT, and kept the linear SVM because it was accurate and ran on any laptop.",
    facts: ["About 89% test accuracy", "Linear SVM on TF-IDF features", "Retrains in seconds"],
    tech: ["Python", "Scikit-learn", "NLTK", "Streamlit"],
    code: "https://github.com/rpm2806/Sentiment140-ML-System",
  },
  {
    id: "docs",
    title: "LLM Document Processing System",
    kind: "Local LLM",
    text: "Upload a PDF and question it. Text is split, embedded and searched on your own machine, and a local model writes the answer, so the document never leaves the computer.",
    facts: ["Runs locally through Ollama", "Chroma vector store", "1,000-character chunks with 200 overlap"],
    tech: ["LangChain", "Ollama", "Sentence Transformers", "Chroma", "Streamlit"],
    code: "https://github.com/rpm2806/local-LLM",
  },
  {
    id: "crop",
    title: "Crop Recommendation ML",
    kind: "Classification",
    text: "Suggests which crop suits a field from its soil and climate. I compared seven classifiers and chose Random Forest.",
    facts: ["2,200 samples", "22 crops, 7 features", "0.998 accuracy on held-out data"],
    tech: ["Python", "Scikit-learn", "Pandas", "Jupyter"],
    code: "https://github.com/rpm2806/crop-recommendation-ml",
  },
  {
    id: "production",
    title: "Production Dashboard",
    kind: "Industrial analytics",
    text: "An Excel dashboard that turns a raw production log into four linked charts. Every slicer updates all of them together.",
    facts: [
      "120 production tasks",
      "Cleaned for missing and conflicting values",
      "Four charts, four slicers",
    ],
    tech: ["Excel", "Pivot tables", "VLOOKUP", "Slicers"],
    code: "https://github.com/rpm2806/ProductionDashboard",
  },
  {
    id: "walmart",
    title: "Walmart Sales Dashboard",
    kind: "Business intelligence",
    text: "A sales analytics dashboard for comparing performance and spotting where revenue moves.",
    facts: [],
    tech: ["Business intelligence", "Sales analytics"],
  },
  {
    id: "routewise",
    title: "RouteWise",
    kind: "Algorithms and systems",
    text: "A pathfinding workbench. BFS, Dijkstra and Bellman-Ford run in a C++17 engine compiled to WebAssembly, and the interface replays each step.",
    facts: [
      "52 engine test assertions",
      "Negative-cycle detection",
      "Graph editor with JSON import and export",
    ],
    tech: ["C++17", "WebAssembly", "React", "TypeScript"],
    code: "https://github.com/rpm2806/routewise-dsa-visualizer",
  },
  {
    id: "vriksh",
    title: "Vriksh Students Federation Portal",
    kind: "Full-stack product",
    text: "The live portal a student federation uses for its records, contributions, receipts and expenses, with approvals built in.",
    facts: ["Role-based access control", "Private files behind an authenticated proxy", "Audit logging"],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Cloudinary"],
    live: "https://vriksh-sf.vercel.app",
  },
];
