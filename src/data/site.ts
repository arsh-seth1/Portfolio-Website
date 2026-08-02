import type { Metadata } from "next";

export const siteConfig = {
  name: "Arsh Seth",
  username: "as",
  host: "arsh-dev",
  prompt: "as@arsh-dev:~$",
  title: "Arsh Seth | Senior Software Engineer & AI Engineer",
  description:
    "Senior Software Engineer with 4+ years building scalable full-stack and AI systems. Currently at Fractal Analytics (Philips). Ex-TCS Digital (American Express, AIG).",
  url: "https://arshseth.dev",
  locale: "en_US",
  location: "Gurugram, India",
  timezone: "IST",
  role: "Senior Software Engineer | Full Stack Engineer | AI Engineer",
  shortRole: "Senior Software Engineer",
  tagline:
    "Building production-grade full-stack and AI systems for global enterprises.",
  headline:
    "Building production-grade full-stack and AI systems for global enterprises.",
  summary:
    "Full-stack and AI engineer with 4+ years shipping scalable products across healthcare, BFSI, and analytics. Currently engineering for Philips through Fractal Analytics, with prior impact at American Express and AIG via TCS Digital.",
  yearsExperience: "4+",
  availability: "Open to senior engineering opportunities",
  social: {
    linkedin: "https://www.linkedin.com/in/arshseth45",
    leetcode: "https://leetcode.com/u/arshseth/",
  },
  system: {
    os: "ArshOS",
    kernel: "4.0.0-fullstack",
    uptime: "4y+",
    shell: "zsh",
    user: "arshseth",
  },
  keywords: [
    "Arsh Seth",
    "Senior Software Engineer",
    "Full Stack Engineer",
    "AI Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Spring Boot",
    "Generative AI",
    "RAG",
    "Fractal Analytics",
    "Philips",
  ],
} as const;

export const navItems = [
  {
    href: "/",
    path: "/home",
    label: "whoami",
    icon: "home" as const,
  },
  {
    href: "/projects",
    path: "/projects",
    label: "things I've built",
    icon: "projects" as const,
  },
  {
    href: "/experience",
    path: "/experience",
    label: "my journey",
    icon: "experience" as const,
  },
  {
    href: "/skills",
    path: "/skills",
    label: "ls tech-stack",
    icon: "skills" as const,
  },
  {
    href: "/contact",
    path: "/contact",
    label: "mail --init",
    icon: "contact" as const,
  },
] as const;

export const aboutBits = [
  { icon: "⚡", text: "4+ years shipping enterprise full-stack systems." },
  { icon: "🏥", text: "Currently building for Philips via Fractal Analytics." },
  { icon: "🏦", text: "Ex-TCS Digital — American Express & AIG platforms." },
  { icon: "🤖", text: "Applying Generative AI + RAG in production, not demos." },
  { icon: "🎓", text: "B.Tech CS · MBA (Business Analytics)." },
] as const;

export const metadataBase: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};
