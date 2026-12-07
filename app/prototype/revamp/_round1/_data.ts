// PROTOTYPE — throwaway. Real portfolio content, copied out of components/sections/home/*
// ROUND 1 (set aside 2026-12-07) — not wired into the switcher; kept for reference.
// so every variant renders the same data. Not the source of truth.
import profilePhoto from "@/media/profile.jpg";
import capgemini from "@/media/capgemini.png";
import dreamcasa from "@/media/dreamcasa.png";
import mazik from "@/media/maziktech.png";
import portfolioDark from "@/media/portfolio-dark.png";
import portfolioLight from "@/media/portfolio-light.png";
import opengate from "@/media/opengate.png";

export const me = {
  name: "Sharath Chandra",
  firstName: "Sharath",
  lastName: "Chandra",
  role: "Software Developer",
  location: "Hyderabad, India",
  timeZone: "Asia/Kolkata",
  tagline: "Building clean frontends and powerful, scalable backends — web experiences that work.",
  photo: profilePhoto,
  email: "pendyalasharath321@gmail.com",
  resume: "/resume.pdf",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/sharxtx" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/psharath2205/" },
  { label: "X", href: "https://x.com/sharxtx" },
];

export const about = [
  "I'm a curious and creative developer with 2+ years of experience in software development. I like working across the stack — front-end, back-end, and the systems in between.",
  "I hold a degree in Information Technology, which laid the groundwork for my love of problem-solving and systems thinking. The tech world never stops evolving, and neither do I — I'm always experimenting with modern frameworks and tools.",
  "When I'm not building things, I'm probably binge-watching anime, discovering new music, or unwinding with video games.",
];

export const experience = [
  {
    company: "Capgemini",
    role: "Software Engineer",
    period: "Oct 2023 — Present",
    location: "Bengaluru, India",
    url: "https://www.capgemini.com/",
    logo: capgemini,
    points: [
      "Built scalable, maintainable backend services in Spring Boot with cross-functional teams.",
      "Maintained a multitenant Spring Boot application serving multiple clients with isolated data and configuration.",
      "Helped migrate a legacy monolith to microservices, improving maintainability and performance.",
      "Proposed and built a browser extension that lifted user engagement by 55%.",
      "Automated document processing from SharePoint and Confluence with background jobs.",
    ],
    stack: ["Java", "Spring Boot", "Microservices", "Spring Security", "Kafka", "Postgres"],
  },
  {
    company: "Dream Casa",
    role: "Full-stack Developer (Freelance)",
    period: "Aug 2024 — Jan 2025",
    location: "Remote",
    url: "http://www.dreamcasarealestate.in",
    logo: dreamcasa,
    points: [
      "Shipped a responsive Next.js + Tailwind web app tuned for performance across devices.",
      "Integrated multi-provider authentication with Auth.js.",
      "Built cart and wishlist systems with persistent state.",
      "Engineered a property listing module with Google Maps location picking.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Zustand", "Strapi", "NestJS", "Postgres"],
  },
  {
    company: "MazikTech Solutions",
    role: "Associate Technical Consultant",
    period: "Jul 2023 — Sep 2023",
    location: "Hyderabad, India",
    url: "https://maziktech.com/",
    logo: mazik,
    points: [
      "Integrated interactive Syncfusion maps to display hospital locations.",
      "Built validated user forms in .NET for an error-free experience.",
      "Delivered multiple proofs of concept for new solutions.",
    ],
    stack: [".NET", "C#", "JavaScript", "Syncfusion", "Postgres"],
  },
];

export const projects = [
  {
    title: "Portfolio",
    kind: "Website",
    description: "Personal portfolio showcasing my projects and skills.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    code: "https://github.com/sharxtx/portfolio",
    live: "https://portfolio-azure-eta-87.vercel.app/" as string | undefined,
    image: portfolioDark,
    imageLight: portfolioLight,
  },
  {
    title: "OpenGate",
    kind: "Chrome extension",
    description: "Read paid Medium articles through Freedium, one click from the page you're on.",
    stack: ["HTML", "CSS", "JavaScript"],
    code: "https://github.com/sharxtx/opengate",
    live: undefined as string | undefined, // not on the web store — see README
    image: opengate,
    imageLight: opengate,
  },
];

export const skills = [
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML/CSS", "JavaScript"] },
  { group: "Backend", items: ["Spring", "Spring Boot", "REST APIs", "NestJS", "Node.js", "Express"] },
  { group: "Languages & Tools", items: ["Java", "C++", "Git", "Zustand", "shadcn/ui", "Framer Motion"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "TypeORM", "Convex"] },
];
