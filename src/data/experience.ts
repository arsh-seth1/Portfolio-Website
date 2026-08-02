export type ExperienceItem = {
  id: string;
  company: string;
  client?: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  domain: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "fractal",
    company: "Fractal Analytics",
    client: "Philips",
    role: "Senior Software Engineer",
    location: "Gurugram, India",
    period: "Feb 2026 — Present",
    current: true,
    domain: "Healthcare & Life Sciences",
    summary:
      "Leading full-stack and AI engineering for Philips engagement—delivering reliable product experiences across clinical and analytics workflows.",
    highlights: [
      "Architecting and shipping production features for Philips platforms with React, TypeScript, and Node.js services.",
      "Integrating Generative AI and RAG patterns to accelerate knowledge retrieval and decision support for enterprise users.",
      "Partnering with cross-functional product, design, and data teams to convert ambiguous requirements into measurable releases.",
      "Raising engineering quality through code reviews, CI/CD hardening, and cloud-ready deployment practices on Azure/AWS.",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "RAG",
      "Azure",
      "Docker",
    ],
  },
  {
    id: "tcs-fullstack",
    company: "TCS Digital",
    client: "American Express & AIG",
    role: "Full-stack Developer",
    location: "Gurugram, India",
    period: "Jul 2024 — Jan 2026",
    domain: "BFSI",
    summary:
      "Owned end-to-end delivery across insurance and financial platforms—UI systems, secure APIs, and microservices integration for global stakeholders.",
    highlights: [
      "Built responsive Angular and React interfaces with TypeScript for high-traffic insurance and payments workflows.",
      "Designed and maintained REST and GraphQL APIs in Java Spring Boot with JWT/OAuth authentication.",
      "Delivered Brokers Portal capabilities: dynamic dashboards, role-based access, and performant data visualizations.",
      "Collaborated in Agile squads across geographies—architecture discussions, sprint planning, and Dockerized releases.",
    ],
    stack: [
      "Angular",
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "GraphQL",
      "REST",
      "Docker",
      "AWS",
    ],
  },
  {
    id: "tcs-dev",
    company: "TCS Digital",
    client: "Enterprise BFSI clients",
    role: "Software Developer",
    location: "Pune, India",
    period: "Jul 2022 — Jun 2024",
    domain: "BFSI",
    summary:
      "Developed and optimized full-stack modules for enterprise insurance systems, focusing on reliability, maintainability, and delivery velocity.",
    highlights: [
      "Implemented reusable UI components and state patterns that reduced feature turnaround across squads.",
      "Hardened backend services for scale—caching strategies, API contracts, and regression-safe releases.",
      "Mentored junior developers on coding standards, testing discipline, and production readiness.",
    ],
    stack: ["Angular", "React", "Java", "Spring Boot", "JavaScript", "MongoDB"],
  },
  {
    id: "morgan-stanley",
    company: "Morgan Stanley (Startup Engagement)",
    role: "Java Spring Boot Developer",
    location: "India",
    period: "Mar 2021 — Mar 2022",
    domain: "Financial Services",
    summary:
      "Contributed to early-stage product engineering in a financial services startup context, shipping backend services and frontend integrations.",
    highlights: [
      "Built Spring Boot microservices with clean API boundaries and resilient error handling.",
      "Delivered Angular/React frontends wired to Java backends for operational workflows.",
      "Established foundations for testing, version control hygiene, and iterative delivery.",
    ],
    stack: ["Java", "Spring Boot", "Angular", "React", "REST APIs"],
  },
];
