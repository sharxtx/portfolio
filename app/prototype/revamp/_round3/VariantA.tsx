"use client";
// ROUND 3 (set aside 2026-12-07, "too minimal") — not wired into the switcher; kept for reference.
// PROTOTYPE — Variant A "One screen": everything fits in the viewport, no scroll.
// Name, one line, two jobs, three projects, links. Lines fade in once; hover only brightens.
import { motion } from "framer-motion";
import { experience, me, projects, socials } from "../_data";
import { ease } from "../_shared";

export const name = "One screen";

const fade = {
  hidden: { opacity: 0, y: 4 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const jobs = experience.slice(0, 2);
const built = projects.filter((p) => p.featured);
const range = (s: string, e: string) => `${s.slice(-4)}–${e === "Present" ? "now" : e.slice(-2)}`;

export default function VariantA() {
  return (
    <main className="flex min-h-[100svh] items-center bg-background font-sans text-[15px] leading-7 text-foreground antialiased">
      <motion.div
        className="mx-auto w-full max-w-sm px-6 py-16"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
      >
        <motion.p variants={fade} className="font-medium">{me.name}</motion.p>
        <motion.p variants={fade} className="text-muted-foreground">Backend & agentic AI engineer</motion.p>

        <motion.p variants={fade} className="mt-10 text-sm text-muted-foreground">Work</motion.p>
        {jobs.map((j) => (
          <motion.p variants={fade} key={j.company} className="flex justify-between">
            <span>{j.company}</span>
            <span className="tabular-nums text-muted-foreground">{range(j.start, j.end)}</span>
          </motion.p>
        ))}

        <motion.p variants={fade} className="mt-8 text-sm text-muted-foreground">Built</motion.p>
        {built.map((p) => (
          <motion.p variants={fade} key={p.slug}>
            <a href={p.live ?? p.code} target="_blank" rel="noreferrer" className="group flex justify-between">
              <span>{p.title}</span>
              <span className="text-muted-foreground transition-colors group-hover:text-foreground">↗</span>
            </a>
          </motion.p>
        ))}

        <motion.p variants={fade} className="mt-10 flex gap-5 text-sm text-muted-foreground">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">{s.label}</a>
          ))}
          <a href={`mailto:${me.email}`} className="transition-colors hover:text-foreground">Email</a>
        </motion.p>
      </motion.div>
    </main>
  );
}
