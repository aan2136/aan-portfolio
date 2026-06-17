export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  abstract: string;
  pdfUrl?: string;
  githubUrl?: string;
}

export const research: Publication[] = [
  {
    title: "Hybrid Dense-Sparse Vector Retrievers for Domain-Specific Question Answering",
    authors: "Aan Rajput, Sarah Chen, Marcus Thorne",
    venue: "Annual Meeting of the Association for Computational Linguistics (ACL)",
    year: 2025,
    abstract: "In this paper, we propose a novel approach to combining BM25 keyword matching with dense passage embeddings using dynamic weight scaling. We demonstrate that our hybrid model significantly improves retrieval performance on sparse, technical documentation where vocabulary mismatch is prevalent. Our retriever achieves state-of-the-art results on several domain-specific QA benchmarks.",
    pdfUrl: "#",
    githubUrl: "https://github.com/aanrajput/hybrid-retriever-acl",
  },
  {
    title: "Evaluating Hallucination Benchmarks in Long-Context Large Language Models",
    authors: "Marcus Thorne, Aan Rajput",
    venue: "International Conference on Learning Representations (ICLR)",
    year: 2025,
    abstract: "As context windows for Large Language Models expand, current metrics fail to measure dynamic hallucination rates deep inside context blocks. We introduce ContextStress, a new benchmark dataset containing synthetic distraction layers designed to probe reasoning retrieval. We analyze leading open and proprietary models and highlight architectural limitations that lead to logic degeneration under high density conditions.",
    pdfUrl: "#",
  },
];
