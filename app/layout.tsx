import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
});

export const metadata = {
  title: "Aan Rajput | AI Research & NLP Engineer Portfolio",
  description: "Technical portfolio of Aan Rajput, showcasing advanced RAG systems, LLM fine-tuning pipelines, NLP research papers, and interactive AI chatbot simulations.",
  keywords: ["AI Research", "NLP Engineer", "RAG Systems", "LLMs", "Vector Databases", "Deep Learning", "Aan Rajput"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${cormorant.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}