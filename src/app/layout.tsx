import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Nguyen Tuan Thanh — Fullstack Developer & AI Automation Engineer",
  description:
    "Personal portfolio of Nguyen Tuan Thanh (Thanh410). Backend-focused Fullstack Developer & AI Automation Engineer specializing in NestJS, Next.js, n8n workflows, LLM Agents, RAG, and DevOps.",
  keywords: [
    "Nguyen Tuan Thanh",
    "Thanh410",
    "Fullstack Developer",
    "AI Automation Engineer",
    "n8n Workflow Developer",
    "NestJS",
    "Next.js",
    "Node.js",
    "RAG",
    "Technical SEO",
  ],
  openGraph: {
    title: "Nguyen Tuan Thanh — Fullstack Developer & AI Automation Engineer",
    description:
      "Engineering scalable NestJS & Next.js platforms and production-ready n8n & AI Agent automation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F9FC] text-[#0F172A] selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}
