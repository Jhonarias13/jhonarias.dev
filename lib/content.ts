export const site = {
  name: "Jhon Freiman Arias",
  url: "https://jhonarias.dev",
  title: "Jhon Freiman Arias — CTO & Full-Stack Engineer",
  description:
    "CTO & Full-Stack Engineer building scalable software, intelligent workflows, and digital products with real business impact. Based in Sabaneta, Antioquia, Colombia.",
  role: "CTO & Full-Stack Engineer",
  tagline: "AI Automation & Product Thinking",
  valueProp:
    "Building scalable software, intelligent workflows, and digital products with real business impact.",
  location: "Sabaneta, Antioquia, Colombia",
  availability: "Open to selective AI & product collaborations",
  email: "jhonarias1322@gmail.com",
  phoneDisplay: "+57 300 241 9602",
  phoneE164: "573002419602",
  whatsappMessage:
    "Hello, I saw your portfolio and I'm interested in working with you",
} as const;

export const socials = [
  {
    name: "GitHub",
    handle: "@Jhonarias13",
    url: "https://github.com/Jhonarias13",
  },
  {
    name: "LinkedIn",
    handle: "Jhon Freiman Arias",
    url: "https://www.linkedin.com/in/jhon-freiman-arias-b87021125/",
  },
  {
    name: "X",
    handle: "@SoyJhonF",
    url: "https://x.com/SoyJhonF",
  },
  {
    name: "Instagram",
    handle: "@jhonarias_13",
    url: "https://www.instagram.com/jhonarias_13/",
  },
] as const;

export const focusAreas = [
  "AI Agents & MCP",
  "Full-Stack Platforms",
  "Workflow Automation",
  "Product Thinking",
] as const;

export const experience = [
  {
    period: "2021 — Present",
    role: "CTO (previously Software Engineer)",
    company: "Pharmarket AI S.A.S.",
    companyUrl: "https://pharmarket.co",
    description:
      "Grew from full-stack Software Engineer into CTO, leading B2B & B2C pharmaceutical web and API platforms, AWS cloud infrastructure, security, databases, ERP & operational workflow integration, and AI-driven customer support & internal tools — including conversational bots and MCP tooling.",
    tech: ["React", "Next.js", "Node.js", "MongoDB", "AWS", "AI Agents", "MCP"],
  },
  {
    period: "2025 — 2026",
    role: "AI Engineering, Agents & MCP",
    company: "Freelance / Independent",
    companyUrl: null,
    description:
      "Production RAG systems, multimodal agentic applications, voice and call agents with ElevenLabs, Model Context Protocol (MCP) integrations, and social-media data processing & sentiment analytics platforms.",
    tech: ["RAG", "AI Agents", "MCP", "ElevenLabs", "Python", "TypeScript"],
  },
  {
    period: "2024",
    role: "Automation & Backend Engineer",
    company: "Freelance",
    companyUrl: null,
    description:
      "Workflow automations with n8n and Python FastAPI / PostgreSQL backends streamlining data and service orchestration.",
    tech: ["n8n", "Python", "FastAPI", "PostgreSQL"],
  },
  {
    period: "2023",
    role: "Web & Bot Developer",
    company: "Freelance",
    companyUrl: null,
    description:
      "Web applications and conversational bots using Next.js, TypeScript, and Node.js.",
    tech: ["Next.js", "TypeScript", "Node.js"],
  },
] as const;

export const projects = [
  {
    name: "discord-ai-note-taker",
    description:
      "Discord bot that records voice meetings, transcribes them, and posts structured AI summaries — participants, topics, and action items.",
    url: "https://github.com/Jhonarias13/discord-ai-note-taker",
    stack: ["OpenAI", "Discord", "Node.js"],
  },
  {
    name: "WhatsLinks",
    description:
      "Lightweight Swift iOS app to start WhatsApp conversations without saving contacts.",
    url: "https://github.com/Jhonarias13/WhatsLinks",
    stack: ["Swift", "iOS"],
  },
  {
    name: "NotifyMEN",
    description:
      "Telegram notification automation built in JavaScript.",
    url: "https://github.com/Jhonarias13/NotifyMEN",
    stack: ["JavaScript", "Telegram"],
  },
  {
    name: "SCADA_Project_UTS",
    description:
      "Industrial SCADA thesis project combining C# with Arduino/C++.",
    url: "https://github.com/Jhonarias13/SCADA_Project_UTS",
    stack: ["C#", "Arduino", "C++"],
  },
] as const;

export const impactAreas = [
  "Healthcare & pharmaceutical technology",
  "AI-powered customer support & lead capture",
  "Social media data processing & sentiment analysis",
  "Internal operational tools & workflow automation",
  "Web platforms focused on performance & user experience",
] as const;

export const stack = {
  Languages: ["TypeScript", "JavaScript", "Python"],
  Frontend: ["React", "Next.js", "Angular", "Tailwind CSS"],
  "Backend & AI": [
    "Node.js",
    "Express.js",
    "FastAPI",
    "REST APIs",
    "RAG",
    "AI Agents",
    "MCP",
    "ElevenLabs",
    "n8n",
  ],
  "Data & Cloud": ["MongoDB", "PostgreSQL", "AWS", "GCP", "Docker"],
  "Craft & Workflow": ["Git", "GitHub", "Jira", "Product Ownership", "Neovim"],
} as const;

export const navSections = [
  { id: "intro", label: "Intro" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "craft", label: "Craft" },
  { id: "connect", label: "Connect" },
] as const;
