"use client";
// ROUND 2 (set aside 2026-12-07, "too much") — not wired into the switcher; kept for reference.
// PROTOTYPE — Variant A "Index": classic dev-site single column. Everything is a list:
// name + pitch, experience rows (click to expand), projects rows with year, stack, links.
// Load: blocks stagger in (fade + small rise + blur). No hero, no images until hover.
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience, me, projects, socials, stack } from "../_data";
import { ease, useLocalTime, useThemeToggle } from "../_shared";

export const name = "Index";

const block = {
  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
};

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-sm text-muted-foreground">{children}</h2>;
}

const ul = "underline decoration-muted-foreground/40 underline-offset-[3px] transition-colors hover:decoration-foreground";

export default function VariantA() {
  const { isDark, toggle, mounted } = useThemeToggle();
  const time = useLocalTime(me.timeZone);
  const [open, setOpen] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? projects : projects.filter((p) => p.featured);

  return (
    <div className="min-h-screen bg-background font-sans text-[15px] text-foreground antialiased">
      <motion.main
        className="mx-auto max-w-[620px] px-6 pb-32 pt-20 md:pt-28"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
      >
        <motion.header variants={block} className="mb-12 flex items-start justify-between">
          <div>
            <h1 className="font-medium">{me.name}</h1>
            <p className="text-muted-foreground">{me.role}</p>
          </div>
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className={`mt-1 h-4 w-4 rounded-full border border-foreground/70 transition-colors duration-300 ${mounted && isDark ? "bg-transparent hover:bg-foreground" : "bg-foreground hover:bg-transparent"}`}
          />
        </motion.header>

        <motion.section variants={block} className="mb-16 space-y-4 leading-relaxed">
          <p>{me.pitch}</p>
          <p className="text-muted-foreground">{me.bio}</p>
          <p className="text-muted-foreground">
            Find me on{" "}
            {socials.map((s, i) => (
              <span key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={`text-foreground ${ul}`}>{s.label}</a>
                {i < socials.length - 2 ? ", " : i === socials.length - 2 ? " and " : ""}
              </span>
            ))}
            , or <a href={`mailto:${me.email}`} className={`text-foreground ${ul}`}>email me</a>.{" "}
            <a href={me.resume} download="Sharath-Chandra-Resume.pdf" className={`text-foreground ${ul}`}>Résumé (PDF)</a>.
          </p>
        </motion.section>

        <motion.section variants={block} className="mb-16">
          <H>Experience</H>
          <ul>
            {experience.map((job) => {
              const isOpen = open === job.company;
              return (
                <li key={job.company}>
                  <button
                    onClick={() => setOpen(isOpen ? null : job.company)}
                    className="-mx-3 flex w-[calc(100%+1.5rem)] items-baseline gap-3 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-muted/70"
                    aria-expanded={isOpen}
                  >
                    <span className="shrink-0 font-medium">{job.company}</span>
                    <span className="truncate text-muted-foreground">{job.role}</span>
                    <span className="mx-1 hidden flex-1 border-b border-dashed border-border sm:block" />
                    <span className="ml-auto shrink-0 font-mono text-xs tabular-nums text-muted-foreground">{job.years}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 pt-1 text-sm leading-relaxed text-muted-foreground">
                          <p className="mb-2 text-foreground">{job.summary}</p>
                          <ul className="space-y-1.5">
                            {job.points.map((p) => <li key={p} className="pl-4 -indent-4">— {p}</li>)}
                          </ul>
                          <p className="mt-3 font-mono text-xs">{job.stack.join(" · ")}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </motion.section>

        <motion.section variants={block} className="mb-16">
          <H>Projects</H>
          <motion.ul layout>
            <AnimatePresence initial={false}>
              {list.map((p) => (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease }}
                >
                  <a
                    href={p.live ?? p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="group -mx-3 block rounded-md px-3 py-3 transition-colors hover:bg-muted/70"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-medium">{p.title}</span>
                      {p.live && <span className="rounded-full bg-emerald-500/10 px-1.5 py-px text-[10px] font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">Live</span>}
                      <span className="ml-auto font-mono text-xs tabular-nums text-muted-foreground">{p.year}</span>
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{p.description}</span>
                    <span className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-muted-foreground/80">
                      <span>{p.stack.join(" · ")}</span>
                      <span className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">↗</span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          <button onClick={() => setShowAll((s) => !s)} className="mt-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
            {showAll ? "Show fewer" : `Show all ${projects.length} projects`} {showAll ? "↑" : "↓"}
          </button>
        </motion.section>

        <motion.section variants={block} className="mb-16">
          <H>Stack</H>
          <dl className="space-y-2 text-sm">
            {stack.map((g) => (
              <div key={g.group} className="flex gap-4">
                <dt className="w-20 shrink-0 text-muted-foreground">{g.group}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </motion.section>

        <motion.footer variants={block} className="flex flex-wrap justify-between gap-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
          <span>{me.location}{time && ` · ${time} IST`}</span>
          <span className="flex gap-4">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">{s.handle}</a>
            ))}
          </span>
        </motion.footer>
      </motion.main>
    </div>
  );
}
