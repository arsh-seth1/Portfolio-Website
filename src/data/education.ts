export type EducationItem = {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  note?: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
};

export const education: EducationItem[] = [
  {
    id: "mba",
    degree: "MBA",
    field: "Business Analytics",
    institution: "Amity University, Noida",
    period: "2025 — 2027",
    location: "Noida, India",
    note: "Focusing on data-driven decision systems, analytics strategy, and product thinking for enterprise AI.",
  },
  {
    id: "btech",
    degree: "B.Tech",
    field: "Computer Science",
    institution: "Guru Nanak Dev University, Amritsar",
    period: "Completed",
    location: "Amritsar, India",
    note: "Core foundations in algorithms, software engineering, and distributed systems.",
  },
];

export const certifications: Certification[] = [
  {
    id: "js-google",
    title: "JavaScript Specialist Certification",
    issuer: "Google",
  },
  {
    id: "ocp-java",
    title: "Oracle Certified Professional, Java Programmer",
    issuer: "Oracle",
  },
];

export const aboutPoints = [
  "4+ years shipping full-stack systems across healthcare and BFSI for Fortune-scale clients.",
  "Comfortable across the stack—React/Angular UIs, Java/Node/Python services, and cloud delivery.",
  "Actively applying Generative AI and RAG to real product surfaces, not demos.",
  "Recruiter-ready communicator: clear ownership, measurable impact, and collaborative delivery.",
] as const;
