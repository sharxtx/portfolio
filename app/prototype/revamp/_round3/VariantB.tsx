"use client";
// ROUND 3 (set aside 2026-12-07, "too minimal") — not wired into the switcher; kept for reference.
// PROTOTYPE — Variant B "Note": no sections, no lists. Four short paragraphs of prose with
// inline links, larger type. The page reads like a note. Paragraphs fade in one by one.
import { motion } from "framer-motion";
import { me, projects, socials } from "../_data";
import { ease } from "../_shared";

export const name = "Note";

const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease } },
};

const link =
  "text-foreground underline decoration-foreground/25 underline-offset-[5px] transition-[text-decoration-color] duration-300 hover:decoration-foreground";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer" className={link}>{children}</a>;
}

export default function VariantB() {
  const [planner, outbox, leet] = projects.filter((p) => p.featured);
  const [gh, li, x] = socials;
  return (
    <main className="min-h-[100svh] bg-background font-sans text-foreground antialiased">
      <motion.div
        className="mx-auto max-w-xl space-y-6 px-6 pb-24 pt-[18vh] text-lg leading-relaxed text-muted-foreground md:text-xl"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } }}
      >
        <motion.h1 variants={fade} className="text-foreground">{me.name}</motion.h1>
        <motion.p variants={fade}>
          I build backend systems and AI agents. Right now that&apos;s agents at Phoebus AI that take real work off
          people&apos;s plates. Before that, two years of Java and Spring Boot at Capgemini.
        </motion.p>
        <motion.p variants={fade}>
          Lately I&apos;ve built <Ext href={planner.live ?? planner.code!}>{planner.title}</Ext>,{" "}
          <Ext href={outbox.code!}>{outbox.title}</Ext> and <Ext href={leet.code!}>{leet.title}</Ext>.
        </motion.p>
        <motion.p variants={fade}>
          <Ext href={gh.href}>GitHub</Ext>, <Ext href={x.href}>X</Ext>, <Ext href={li.href}>LinkedIn</Ext>,{" "}
          <a href={`mailto:${me.email}`} className={link}>email</a>.
        </motion.p>
      </motion.div>
    </main>
  );
}
