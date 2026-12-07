// PROTOTYPE — throwaway. Round 2 content, shared by every variant.
// Positioning: backend + agentic AI engineer. Phoebus AI's client is PRIVATE — never name it.
// ⚠ = needs the user's confirmation before shipping.
import profilePhoto from "@/media/avatar.jpg"; // GitHub / X avatar
import portfolioDark from "@/media/portfolio-dark.png";
import portfolioLight from "@/media/portfolio-light.png";
import opengate from "@/media/opengate.png";
import leetDark from "@/media/prototype-leet-dark.png";
import leetLight from "@/media/prototype-leet-light.png";
import type { StaticImageData } from "next/image";

export const me = {
  name: "Sharath Chandra",
  firstName: "Sharath",
  role: "Backend & Agentic AI Engineer",
  location: "Hyderabad, India",
  timeZone: "Asia/Kolkata",
  pitch: "I build backend systems and AI agents that do real work",
  bio: "Engineer at Phoebus AI, building LLM agents that handle real customer traffic, in Python on AWS. Before that, two years of Java and Spring Boot microservices at Capgemini. I care about guardrails, evals, and systems that fail loudly instead of quietly.",
  photo: profilePhoto,
  email: "pendyalasharath321@gmail.com",
  resume: "/resume.pdf",
  github: "https://github.com/sharxtx",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/sharxtx", handle: "sharxtx" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/psharathchandra/", handle: "psharathchandra" },
  { label: "X", href: "https://x.com/sharxtx", handle: "@sharxtx" },
];

export type Job = {
  company: string;
  role: string;
  start: string;
  end: string;
  years: string;
  location: string;
  url?: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "Phoebus AI",
    role: "Senior Software Engineer",
    start: "Oct 2025",
    end: "Present",
    years: "2025 —",
    location: "Remote",
        url: "https://www.pheobusai.com/",
    summary: "Building an agentic operations assistant for a private enterprise client.",
    points: [
      "Built an LLM agent that works customer email tickets end to end: understands the request, searches and prices options, books, issues, and replies in-thread.",
      "Designed the guardrails — the model proposes, code commits: evidence-bound approvals, an idempotent action journal, and hand-off to a human whenever the agent is unsure.",
      "Built the eval harness: 287 regression cases and 362 reviewed real-world goldens, with retry-gated regressions because LLMs aren't deterministic even at temperature 0.",
      "Shipped a WhatsApp channel (Meta Cloud API, Lambda, SQS FIFO, DynamoDB) and scripted web check-in with boarding-pass delivery.",
    ],
    stack: ["Python", "LLM agents", "AWS Bedrock", "Postgres", "DynamoDB", "SQS", "Lambda", "ECS", "Docker"],
  },
  {
    company: "Capgemini",
    role: "Software Engineer",
    start: "Oct 2023",
    end: "Oct 2025",
    years: "2023 — 2025",
    location: "Bengaluru",
    url: "https://www.capgemini.com/",
    summary: "Spring Boot microservices for a multitenant enterprise platform.",
    points: [
      "Maintained a multitenant Spring Boot platform serving multiple clients with isolated data and configuration.",
      "Helped migrate a legacy monolith to microservices, improving maintainability and performance.",
      "Proposed and built a browser extension that lifted user engagement by 55%.",
      "Automated SharePoint and Confluence document processing with background jobs.",
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "Kafka", "Postgres", "REST"],
  },
  {
    company: "One Casa",
    role: "Full-stack Developer · Freelance",
    start: "Aug 2024",
    end: "Jan 2025",
    years: "2024 — 2025",
    location: "Remote",
    url: "https://www.onecasa.in",
    summary: "Real-estate platform with listings, auth, and maps.",
    points: [
      "Shipped a responsive Next.js app with multi-provider auth (Auth.js).",
      "Built a property-listing module with Google Maps location picking, plus cart and wishlist.",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "Strapi", "Postgres"],
  },
  {
    company: "MazikTech Solutions",
    role: "Associate Technical Consultant",
    start: "Jul 2023",
    end: "Sep 2023",
    years: "2023",
    location: "Hyderabad",
    url: "https://maziktech.com/",
    summary: ".NET forms and interactive maps.",
    points: ["Integrated Syncfusion maps for hospital locations and built validated .NET forms."],
    stack: [".NET", "C#", "JavaScript"],
  },
];

export type Project = {
  slug: string;
  title: string;
  year: string;
  kind: string;
  description: string;
  stack: string[];
  code?: string;
  live?: string;
  featured?: boolean;
  image?: { dark: StaticImageData; light: StaticImageData };
};

// Planner is deliberately left out: it isn't finished (user, 2026-12-07). Add it back only once it ships.
export const projects: Project[] = [
  {
    slug: "outbox-pattern",
    title: "Outbox Pattern",
    year: "2026",
    kind: "Distributed systems",
    description: "Order and shipping microservices that never lose an event — transactional outbox over Kafka and Postgres.",
    stack: ["Java", "Spring Boot", "Kafka", "Postgres", "Eureka"],
    code: "https://github.com/sharxtx/Outbox-Pattern",
    featured: true,
  },
  {
    slug: "leet-tracker",
    title: "Leet Tracker",
    year: "2026",
    kind: "Web app",
    description: "Ranks ~3,400 LeetCode questions by how many of your target companies ask them, across 470+ companies.",
    stack: ["TypeScript", "React", "Node.js"],
    code: "https://github.com/sharxtx/leet-tracker",
    featured: true,
    image: { dark: leetDark, light: leetLight },
  },
  {
    slug: "opengate",
    title: "OpenGate",
    year: "2025",
    kind: "Chrome extension",
    featured: true,
    description: "Opens paywalled Medium articles through Freedium in one click.",
    stack: ["JavaScript", "Chrome APIs"],
    code: "https://github.com/sharxtx/opengate",
    image: { dark: opengate, light: opengate },
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    year: "2025",
    kind: "Website",
    description: "This site. Next.js, Tailwind, and a lot of motion tuning.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    code: "https://github.com/sharxtx/portfolio",
    live: "https://portfolio-azure-eta-87.vercel.app/",
    image: { dark: portfolioDark, light: portfolioLight },
  },
  {
    slug: "multiplex",
    title: "Multiplex Booking System",
    year: "2023",
    kind: "Backend",
    description: "Seat booking for a multi-screen cinema.",
    stack: ["Java"],
    code: "https://github.com/sharxtx/Multiplex-Booking-System",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    year: "2023",
    kind: "Web app",
    description: "Property listings app on the MERN stack.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    code: "https://github.com/sharxtx/Real-estate",
  },
  {
    slug: "weathercast",
    title: "WeatherCast",
    year: "2023",
    kind: "Web app",
    description: "Weather lookups against the OpenWeatherMap API.",
    stack: ["JavaScript"],
    code: "https://github.com/sharxtx/WeatherCast",
  },
];

export const stack = [
  { group: "Backend", items: ["Java", "Spring Boot", "Python", "Kafka", "Postgres", "REST"] },
  { group: "Agents", items: ["Tool calling", "Evals", "Guardrails", "AWS Bedrock", "Structured extraction"] },
  { group: "Cloud", items: ["AWS Lambda", "ECS", "SQS", "DynamoDB", "RDS", "Docker"] },
  { group: "Frontend", items: ["TypeScript", "Next.js", "React", "Tailwind"] },
];
