export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "rag-engine",
    title: "RetrievaLink: High-Performance RAG Engine",
    description: "A production-grade RAG pipeline using hybrid dense-sparse vector search, semantic chunking, and cross-encoder re-ranking for enterprise datasets.",
    longDescription: "RetrievaLink solves the chunk boundary and relevance problem in traditional RAG pipelines. By utilizing layout-aware document loaders, semantic text splitters, and custom cross-encoder models, it indexes complex PDFs with high precision. It features hybrid search (BM25 + Cohere/OpenAI embeddings) and custom query rewriting, resulting in a 40% improvement in contextual accuracy for domain-specific QA systems.",
    tags: ["RAG", "Vector DBs", "Search"],
    tech: ["Qdrant", "LangChain", "FastAPI", "Python", "LlamaIndex"],
    githubUrl: "https://github.com/aanrajput/retrievalink-rag",
    liveUrl: "https://retrievalink.demo",
    featured: true,
  },
  {
    id: "agent-matrix",
    title: "AgentMatrix: Multi-Agent Coding Framework",
    description: "An autonomous developer multi-agent orchestrator that decomposes coding requests, plans changes, executes, and self-debugs via a code execution sandbox.",
    longDescription: "AgentMatrix is a local-first multi-agent orchestration framework designed for code modification. It utilizes specialized agent nodes (Planner, Architect, Coder, Tester, and Reviewer) communicating asynchronously over a stateful message graph. Utilizing structural diff analysis, it reduces the hallucination rate of code modifications by 55% compared to single-agent prompts.",
    tags: ["Agents", "LLMs", "Autonomy"],
    tech: ["LangGraph", "Ollama", "Docker", "Node.js", "TypeScript"],
    githubUrl: "https://github.com/aanrajput/agent-matrix",
    featured: true,
  },
  {
    id: "finetune-lab",
    title: "FineTuneLab: LLM Distillation Suite",
    description: "A streamline framework for parameter-efficient fine-tuning (PEFT) and Direct Preference Optimization (DPO) of open-weight LLMs on custom domains.",
    longDescription: "FineTuneLab allows developers to quickly distill large 70B parameter models into compact, task-specific 8B parameter variants. It incorporates FlashAttention-2, Unsloth, and QLoRA techniques to train models locally in minutes. The suite automates data synthesis, formatting check, and preference alignment training (DPO/KTO) for highly specialized assistant behaviors.",
    tags: ["Fine-tuning", "PEFT", "Optimization"],
    tech: ["PyTorch", "Hugging Face", "TRL", "DeepSpeed", "CUDA"],
    githubUrl: "https://github.com/aanrajput/finetunelab",
    featured: false,
  },
];
