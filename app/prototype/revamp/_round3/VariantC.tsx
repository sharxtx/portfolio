"use client";
// ROUND 3 (set aside 2026-12-07, "too minimal") — not wired into the switcher; kept for reference.
// PROTOTYPE — Variant C "Card": a small monospace business card in the middle of the screen.
// Label / value rows only. Rows reveal left-to-right with a clip; hover brightens a row.
import { motion } from "framer-motion";
import { experience, me, projects, socials } from "../_data";
import { ease } from "../_shared";

export const name = "Card";

const row = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  show: { opacity: 1, clipPath: "inset(0 0% 0 0)", transition: { duration: 0.7, ease } },
};

const a = "transition-colors hover:text-foreground";

export default function VariantC() {
  const built = projects.filter((p) => p.featured);
  const rows: [string, React.ReactNode][] = [
    ["now", experience[0].company.toLowerCase()],
    ["before", experience.slice(1, 3).map((j) => j.company.toLowerCase()).join(", ")],
    [
      "built",
      <span key="b" className="flex flex-wrap gap-x-3">
        {built.map((p) => (
          <a key={p.slug} href={p.live ?? p.code} target="_blank" rel="noreferrer" className={a}>{p.slug}</a>
        ))}
      </span>,
    ],
    [
      "elsewhere",
      <span key="e" className="flex flex-wrap gap-x-3">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={a}>{s.label.toLowerCase()}</a>
        ))}
      </span>,
    ],
    ["contact", <a key="c" href={`mailto:${me.email}`} className={a}>email</a>],
  ];

  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-background px-6 font-mono text-[13px] leading-7 text-foreground antialiased">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
      >
        <motion.p variants={row}>sharath chandra</motion.p>
        <motion.p variants={row} className="mb-8 text-muted-foreground">backend & agentic ai engineer, hyderabad</motion.p>
        {rows.map(([k, v]) => (
          <motion.div variants={row} key={k} className="group grid grid-cols-[6.5rem_1fr] text-muted-foreground">
            <span className="transition-colors group-hover:text-foreground">{k}</span>
            <span className="text-foreground/80">{v}</span>
          </motion.div>
        ))}
      </motion.div>
    </main>
  );
}
