// Swap in your real content here. Nothing else needs to change.
export interface Project {
  id: string;
  title: string;
  role: string;
  stack: string[];
  hue: number;
  summary: string;
  problem: string;
  solution: string;
  metrics: { label: string; value: string }[];
  links: { live?: string; repo?: string };
  orbit: { radius: number; speed: number; phase: number };
}
export const profile = {
  name: "Kumar Yash",
  title: "Jack of All Trades",
  linkedin: "https://www.linkedin.com/in/kumaryash18",
  about:
    "I'm a versatile software developer with experience across backend engineering, AI/ML, and web development. I enjoy working across the stack, from building scalable backend systems and APIs to developing AI-powered applications and user-facing products. I'm a curious, hands-on engineer who loves exploring new technologies, tackling different challenges, and turning ideas into working solutions.",
};
export const projects: Project[] = [
  {
    id: "razorpay",
    title: "Razorpay Clone",
    role: "Backend Engineer",
    stack: [
      "Java",
      "Spring Boot",
      "Kafka",
      "Redis",
      "PostgreSQL",
      "Kubernetes",
    ],
    hue: 195,
    summary:
      "Distributed payment gateway supporting multiple payment methods and reliable transaction processing.",
    problem:
      "Payment systems need to handle high transaction volumes while maintaining security, consistency, and reliability.",
    solution:
      "Built a distributed payment gateway using Strategy Pattern adapters for Card, UPI, Net Banking, and Wallet payments. Implemented SAGA, Transactional Outbox, idempotency, encrypted card vaulting, and resilient webhook processing.",
    metrics: [
      { label: "Throughput", value: "10K TPS" },
      { label: "Encryption", value: "AES-256" },
    ],
    links: { repo: "https://github.com/kumaryash18/razorpay-clone" },
    orbit: { radius: 1.5, speed: 0.55, phase: 0.4 },
  },
  {
    id: "rufus",
    title: "Rufus AI Clone",
    role: "AI Engineer",
    stack: ["Python", "LangChain", "Groq", "LLMs", "Streamlit", "SQLite"],
    hue: 28,
    summary:
      "LLM-powered shopping assistant with conversational product discovery and visual search.",
    problem:
      "Traditional product search relies on rigid filters and makes discovering visually similar products difficult.",
    solution:
      "Built an AI shopping assistant using LangChain agents and Groq LLMs, supporting natural-language product filtering, image-based attribute extraction, visual product matching, and conversational ordering.",
    metrics: [
      { label: "Search", value: "AI-powered" },
      { label: "Input", value: "Text + Image" },
    ],
    links: { repo: "https://github.com/kumaryash18/rufus-ai-clone" },
    orbit: { radius: 2.1, speed: 0.42, phase: 2.2 },
  },
  {
    id: "telecom",
    title: "Telecom Support Chatbot",
    role: "AI Developer",
    stack: ["Python", "LangChain", "RAG", "LLMs", "Vector DB"],
    hue: 160,
    summary:
      "AI-powered telecom support chatbot designed to answer customer queries using contextual knowledge retrieval.",
    problem:
      "Telecom customers often struggle to find accurate answers across scattered support documentation and FAQs.",
    solution:
      "Developed a conversational support assistant leveraging Retrieval-Augmented Generation to retrieve relevant information and generate context-aware responses.",
    metrics: [
      { label: "Architecture", value: "RAG" },
      { label: "Interface", value: "Conversational" },
    ],
    links: { repo: "https://github.com/kumaryash18/telecom_support_chatbot" },
    orbit: { radius: 2.7, speed: 0.33, phase: 4.0 },
  },
  {
    id: "portfolio",
    title: "This",
    role: "Creative Developer",
    stack: ["React", "JavaScript", "TypeScript"],
    hue: 265,
    summary:
      "An interactive portfolio showcasing my work, technical versatility, and experiments across software engineering and AI.",
    problem:
      "Traditional developer portfolios often feel static and fail to capture the creativity and technical range behind the work.",
    solution:
      "Designed and developed an immersive, interactive portfolio with custom animations, dynamic project showcases, and a distinctive visual experience.",
    metrics: [
      { label: "Design", value: "Interactive" },
      { label: "Purpose", value: "Personal" },
    ],
    links: { live: "#" },
    orbit: { radius: 3.3, speed: 0.26, phase: 5.3 },
  },
  {
    id: "stealth",
    title: "Stealth",
    role: "Founder & Engineer",
    stack: ["Go", "AI Agents", "Chaos Engineering"],
    hue: 145,
    summary:
      "Building something at the intersection of AI agents, reliability, and security.",
    problem:
      "As AI agents gain access to real-world tools and sensitive systems, testing their resilience becomes increasingly important.",
    solution:
      "Exploring chaos engineering techniques to evaluate how autonomous agents behave under unexpected failures and adversarial conditions.",
    metrics: [
      { label: "Stage", value: "Stealth" },
      { label: "Focus", value: "Agent Safety" },
    ],
    links: {},
    orbit: { radius: 3.9, speed: 0.2, phase: 1.3 },
  },
];
export const skills: Record<string, string[]> = {
  Frontend: ["React", "JavaScript", "TypeScript", "Streamlit"],
  Backend: [
    "Java",
    "Spring Boot",
    "Python",
    "Go",
    "REST APIs",
    "Microservices",
  ],
  "AI & Machine Learning": ["LangChain", "RAG", "AI Agents"],
  "Databases & Infrastructure": [
    "PostgreSQL",
    "Oracle",
    "Redis",
    "Kafka",
    "Docker",
    "Kubernetes",
  ],
};
export const experience = [
  {
    role: "Systems Engineer",
    org: "Tata Consultancy Services",
    years: "Dec 2024 – Present",
  },
  {
    role: "Software Engineer Intern",
    org: "FarEye",
    years: "Jun 2023 – Jul 2023",
  },
];
