"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, Terminal, ArrowRight } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
}

const CHAT_RESPONSES: Record<string, string> = {
  rag: "On the RAG front, my project RetrievaLink utilizes hybrid dense-sparse vector indexing, layout-aware PDF loaders, and cross-encoder re-ranking. This structure reduces search noise and yields a 40% improvement in domain-specific QA retrieval.",
  agent: "AgentMatrix is a multi-agent graphs framework built with LangGraph. It coordinates specialized agents (Planner, Coder, Reviewer) inside secure containerized sandboxes, achieving a 55% reduction in logic bugs.",
  skills: "I specialize in Machine Learning & NLP (RAG pipelines, LoRA/QLoRA fine-tuning, PyTorch, Transformers) and full-stack software development (Python, FastAPI, TypeScript, React, Next.js, and Vector Databases like Qdrant).",
  research: "I have published research on 'Hybrid Dense-Sparse Vector Retrievers' at ACL 2025, and 'Hallucination Benchmarks in Long-Context LLMs' at ICLR 2025. You can read the abstracts in the Research section!",
  contact: "Feel free to reach out using the contact form at the bottom of the page, or email me directly at aan.rajput.dev@gmail.com. Let's build something cool!",
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Greetings. I am Aan's neural clone. Ask me anything about my research in RAG, Agentic setups, or core engineering skills.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = { sender: "user", text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate model inference delay
    setTimeout(() => {
      let replyText =
        "I am fine-tuned specifically to answer queries about Aan's projects (RAG, Agents), skills, publications, and contact info. Try choosing a quick-prompt below!";
      
      const query = textToSend.toLowerCase();
      if (query.includes("rag") || query.includes("retrieval")) {
        replyText = CHAT_RESPONSES.rag;
      } else if (query.includes("agent") || query.includes("matrix")) {
        replyText = CHAT_RESPONSES.agent;
      } else if (query.includes("skill") || query.includes("python") || query.includes("techn")) {
        replyText = CHAT_RESPONSES.skills;
      } else if (query.includes("paper") || query.includes("research") || query.includes("publish")) {
        replyText = CHAT_RESPONSES.research;
      } else if (query.includes("contact") || query.includes("email") || query.includes("hire")) {
        replyText = CHAT_RESPONSES.contact;
      }

      setMessages((prev) => [...prev, { sender: "bot", text: replyText }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        id="chatbot-toggle-button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-accent-cyan text-bg-dark shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
        aria-label="Open virtual chatbot assistant"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Slide-out Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 50 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="fixed bottom-24 right-6 w-[360px] md:w-[400px] h-[550px] max-h-[80vh] rounded-3xl glass border border-accent-cyan/25 flex flex-col overflow-hidden shadow-2xl z-50 select-none font-sans"
          >
            {/* Header */}
            <div className="p-4 border-b border-accent-cyan/15 bg-bg-dark/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-brand-ice font-bold">
                    AAN_REPLICA_NODE
                  </h3>
                  <span className="text-[10px] text-accent-emerald font-mono uppercase tracking-wider block">
                    ONLINE // RETRIEVAL MODE
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg border border-white/5 bg-white/2 hover:text-accent-cyan transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conversation Log */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none">
              {messages.map((msg, index) => {
                const isBot = msg.sender === "bot";
                return (
                  <div
                    key={index}
                    className={`flex items-start gap-3 ${
                      isBot ? "" : "flex-row-reverse"
                    }`}
                  >
                    {/* Icon bubble */}
                    <div
                      className={`p-1.5 rounded-lg border ${
                        isBot
                          ? "bg-accent-violet/10 border-accent-violet/20 text-accent-violet"
                          : "bg-accent-cyan/10 border-accent-cyan/20 text-accent-cyan"
                      }`}
                    >
                      {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    {/* Speech card */}
                    <div
                      className={`max-w-[75%] p-3.5 rounded-2xl text-xs md:text-sm leading-relaxed border ${
                        isBot
                          ? "bg-white/2 border-white/5 text-brand-ice/90"
                          : "bg-accent-cyan/5 border-accent-cyan/10 text-accent-cyan"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* Bot thinking bubble */}
              {isTyping && (
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded-lg border bg-accent-violet/10 border-accent-violet/20 text-accent-violet">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="glass px-4 py-2.5 rounded-full flex gap-1 items-center border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-violet animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-violet animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-violet animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick replies list */}
            <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-white/5 bg-white/[0.01]">
              {[
                { label: "RAG Engine?", query: "Tell me about RetrievaLink RAG" },
                { label: "Agentic Stack?", query: "How does AgentMatrix work?" },
                { label: "Core Skills?", query: "What are your core ML skills?" },
                { label: "Reach Out?", query: "How can I contact you?" },
              ].map((pill) => (
                <button
                  key={pill.label}
                  onClick={() => handleSend(pill.query)}
                  className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-brand-ice/60 hover:text-accent-cyan hover:border-accent-cyan/35 transition-all cursor-pointer"
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* TextInput Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-accent-cyan/15 bg-bg-dark/80 flex items-center gap-2"
            >
              <div className="flex-1 relative flex items-center">
                <Terminal className="absolute left-3 w-3.5 h-3.5 text-brand-light/50" />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Query Aan replica..."
                  className="w-full text-xs font-mono bg-white/2 border border-white/5 hover:border-brand-light/35 focus:border-accent-cyan/40 focus:outline-none rounded-xl pl-9 pr-4 py-3 text-brand-ice"
                />
              </div>
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-3 rounded-xl bg-accent-cyan text-bg-dark disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-[0_0_12px_rgba(6,182,212,0.35)] transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
