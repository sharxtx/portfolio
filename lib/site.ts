// Site content. Positioning: backend + agentic AI engineer.
// Phoebus AI's client is PRIVATE — describe the work, never name the client or its vendors.
import profilePhoto from "@/media/avatar.jpg"; // GitHub / X avatar

export const site = {
  url: "https://portfolio-azure-eta-87.vercel.app",
  title: "Sharath Chandra",
  description: "Backend and agentic AI engineer. I build backend systems and AI agents that do real work.",
};

export const me = {
  name: "Sharath Chandra",
  role: "Backend & agentic AI engineer",
  city: "Hyderabad",
  timeZone: "Asia/Kolkata",
  pitch: "I build backend systems and AI agents that do real work",
  bio: "Engineer at Phoebus AI, building LLM agents that handle real customer traffic, in Python on AWS. Before that, two years of Java and Spring Boot microservices at Capgemini. I care about guardrails, evals, and systems that fail loudly instead of quietly.",
  photo: profilePhoto,
  email: "pendyalasharath321@gmail.com",
  resume: "/resume.pdf",
  github: "https://github.com/sharxtx",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/sharxtx" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/psharathchandra/" },
  { label: "X", href: "https://x.com/sharxtx" },
];

export type Job = {
  company: string;
  role: string;
  start: string; // "Oct 2025"
  end: string; // "Sep 2025" or "Present"
  summary: string;
};

/** Newest first. The first two are shown in full; the rest are listed under "Earlier". */
export const experience: Job[] = [
  {
    company: "Phoebus AI",
    role: "Senior Software Engineer",
    start: "Oct 2025",
    end: "Present",
    summary: "Building an agentic operations assistant for a private enterprise client.",
  },
  {
    company: "Capgemini",
    role: "Software Engineer",
    start: "Oct 2023",
    end: "Oct 2025",
    summary: "Spring Boot microservices for a multitenant enterprise platform.",
  },
  {
    company: "One Casa",
    role: "Full-stack Developer · Freelance",
    start: "Aug 2024",
    end: "Jan 2025",
    summary: "Real-estate platform with listings, auth, and maps.",
  },
  {
    company: "MazikTech Solutions",
    role: "Associate Technical Consultant",
    start: "Jul 2023",
    end: "Sep 2023",
    summary: ".NET forms and interactive maps.",
  },
];

export type Project = {
  title: string;
  year: string;
  description: string;
  href: string;
};

// Planner is left out on purpose: it isn't finished. Add it once it ships.
export const projects: Project[] = [
  {
    title: "Outbox Pattern",
    year: "2026",
    description: "Order and shipping microservices that never lose an event — transactional outbox over Kafka and Postgres.",
    href: "https://github.com/sharxtx/Outbox-Pattern",
  },
  {
    title: "Leet Tracker",
    year: "2026",
    description: "Ranks ~3,400 LeetCode questions by how many of your target companies ask them, across 470+ companies.",
    href: "https://github.com/sharxtx/leet-tracker",
  },
  {
    title: "OpenGate",
    year: "2025",
    description: "Opens paywalled Medium articles through Freedium in one click.",
    href: "https://github.com/sharxtx/opengate",
  },
];

/** "2025 – now", or "2023" when a job starts and ends in the same year. */
export function yearRange(start: string, end: string) {
  const [from, to] = [start.slice(-4), end === "Present" ? "now" : end.slice(-4)];
  return from === to ? from : `${from} – ${to}`;
}
