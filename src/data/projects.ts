export type Project = {
  id: string;
  title: string;
  client: string;
  period: string;
  summary: string;
  impact: string[];
  stack: string[];
  category: "AI" | "Full Stack" | "Enterprise";
};

export const projects: Project[] = [
  {
    id: "philips-ai-platform",
    title: "Philips Enterprise AI & Product Platform",
    client: "Fractal Analytics × Philips",
    period: "2026 — Present",
    category: "AI",
    summary:
      "Senior engineering ownership on Philips product surfaces—combining full-stack delivery with Generative AI and RAG to improve knowledge access and clinician/enterprise productivity.",
    impact: [
      "Shipped production features across React/TypeScript UIs and Node/Python services.",
      "Introduced RAG-backed retrieval flows that reduce time-to-insight for domain experts.",
      "Strengthened release confidence with Dockerized environments and CI/CD pipelines.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Python", "FastAPI", "RAG", "Azure", "Docker"],
  },
  {
    id: "brokers-portal",
    title: "Brokers Portal Application",
    client: "TCS Digital × AIG",
    period: "2024 — 2026",
    category: "Enterprise",
    summary:
      "Insurance brokers platform with dynamic dashboards, secure authentication, and microservices-backed workflows for global operations teams.",
    impact: [
      "Delivered Angular/React dashboards with role-based access and real-time operational views.",
      "Implemented JWT/OAuth-secured REST and GraphQL APIs on Spring Boot.",
      "Improved maintainability through microservice integration and Dockerized deployments.",
    ],
    stack: ["Angular", "React", "TypeScript", "Java", "Spring Boot", "GraphQL", "Docker", "AWS"],
  },
  {
    id: "amex-digital",
    title: "American Express Digital Experience Suite",
    client: "TCS Digital × American Express",
    period: "2022 — 2025",
    category: "Full Stack",
    summary:
      "Full-stack contributions to BFSI digital products—secure customer journeys, performant APIs, and resilient UI systems used by global teams.",
    impact: [
      "Built responsive React/Angular modules aligned to enterprise design systems.",
      "Optimized API contracts and caching patterns for high-throughput financial flows.",
      "Partnered with cross-geo Agile teams on architecture, testing, and production rollout.",
    ],
    stack: ["React", "Angular", "JavaScript", "Java", "Spring Boot", "REST APIs", "AWS"],
  },
  {
    id: "startup-fintech",
    title: "Financial Services Startup Platform",
    client: "Morgan Stanley Startup Engagement",
    period: "2021 — 2022",
    category: "Full Stack",
    summary:
      "Early-stage platform engineering spanning Spring Boot services and modern frontend clients—establishing foundations for scalable product delivery.",
    impact: [
      "Designed clean service boundaries and REST APIs for core operational flows.",
      "Shipped Angular/React interfaces tightly integrated with Java backends.",
      "Embedded engineering practices around testing, Git hygiene, and iterative releases.",
    ],
    stack: ["Java", "Spring Boot", "Angular", "React", "REST APIs"],
  },
];
