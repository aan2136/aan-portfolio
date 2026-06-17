export interface Skill {
  name: string;
  level: number; // 0-100 percentage
  description: string;
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

export const skills: SkillCategory[] = [
  {
    category: "Machine Learning & NLP",
    items: [
      { name: "Retrieval-Augmented Gen (RAG)", level: 95, description: "Advanced semantic splitters, hybrid retrieval, dense vectors, cross-encoder re-ranking" },
      { name: "LLM Fine-Tuning & PEFT", level: 90, description: "LoRA, QLoRA, DPO, SFT, dataset curation, Hugging Face, DeepSpeed" },
      { name: "NLP Deep Learning", level: 88, description: "Attention mechanisms, Transformer architectures, sequence modeling, tokenization" },
      { name: "PyTorch & ML Frameworks", level: 85, description: "Custom layer development, dataset pipelines, training loops, model optimization" },
    ],
  },
  {
    category: "Software Engineering",
    items: [
      { name: "Python", level: 95, description: "Object-oriented scripting, asynchronous code, profiling, microservices development" },
      { name: "TypeScript / JavaScript", level: 85, description: "Full-stack React (Next.js), asynchronous APIs, component design" },
      { name: "FastAPI / Node.js", level: 88, description: "High-throughput asynchronous APIs, rate-limiting, vector search backend endpoints" },
      { name: "SQL & Vector Databases", level: 90, description: "Qdrant, Pinecone, pgvector, PostgreSQL query optimization, semantic indexing" },
    ],
  },
  {
    category: "Infrastructure & Tools",
    items: [
      { name: "Docker & Sandboxing", level: 82, description: "Containerized environments, isolated runtime agents, docker-compose orchestration" },
      { name: "Git & CI/CD Pipelines", level: 85, description: "Version control workflows, automated linting/testing, GitHub Actions" },
      { name: "Hugging Face & Weights & Biases", level: 90, description: "Model hosting, evaluation hubs, tracking experiments, hyperparameter search logging" },
    ],
  },
];
