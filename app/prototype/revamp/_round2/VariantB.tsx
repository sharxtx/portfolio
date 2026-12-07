"use client";
// PROTOTYPE — Variant B "README": the whole page is a monospace README printed in a terminal.
// Load: a command types itself, then lines print top-down. Projects are an `ls`-style
// listing you can drive with j / k and Enter. Experience is a table with expandable rows.
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { experience, me, projects, socials, stack } from "../_data";
import { ease, useThemeToggle } from "../_shared";

export const name = "README";

const CMD = "cat README.md";

function usePrefersReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => setR(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return r;
}

const line = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.25 } } };

function H2({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2 variants={line} className="mb-3 mt-12 font-semibold">
      <span className="text-muted-foreground">## </span>{children}
    </motion.h2>
  );
}

function Prompt({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex gap-2">
      <span className="text-emerald-600 dark:text-emerald-400">sharath@blr</span>
      <span className="text-muted-foreground">~ %</span>
      <span>{children}</span>
    </div>
  );
}

export default function VariantB() {
  const reduced = usePrefersReducedMotion();
  const { isDark, toggle, mounted } = useThemeToggle();
  const [typed, setTyped] = useState(0);
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState<string | null>(experience[0].company);
  const done = reduced || typed >= CMD.length;

  useEffect(() => {
    if (reduced) return;
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => setTyped((t) => Math.min(CMD.length, t + 1)), 45);
    }, 350);
    return () => { clearTimeout(start); clearInterval(id); };
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,[contenteditable]")) return;
      if (e.key === "j") setSel((s) => Math.min(projects.length - 1, s + 1));
      if (e.key === "k") setSel((s) => Math.max(0, s - 1));
      if (e.key === "Enter" && document.activeElement === document.body) {
        const p = projects[sel];
        window.open(p.live ?? p.code, "_blank", "noreferrer");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sel]);

  return (
    <div className="min-h-screen bg-background font-mono text-[13px] leading-6 text-foreground antialiased md:text-sm">
      <div className="mx-auto max-w-3xl px-5 pb-32 pt-12 md:pt-20">
        <div className="mb-8 flex items-center justify-between text-xs text-muted-foreground">
          <span>~/sharath — zsh</span>
          <button onClick={toggle} className="hover:text-foreground">[{mounted ? (isDark ? "dark" : "light") : "…"}]</button>
        </div>

        <Prompt>
          {CMD.slice(0, reduced ? CMD.length : typed)}
          {!done && <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-foreground" />}
        </Prompt>

        {done && (
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.15 } } }}>
            <motion.h1 variants={line} className="mt-8 text-2xl font-semibold md:text-3xl">
              <span className="text-muted-foreground"># </span>{me.name}
            </motion.h1>
            <motion.p variants={line} className="mt-2 text-muted-foreground">&gt; {me.role} · {me.location}</motion.p>
            <motion.p variants={line} className="mt-6 max-w-2xl">{me.pitch}</motion.p>
            <motion.p variants={line} className="mt-3 max-w-2xl text-muted-foreground">{me.bio}</motion.p>
            <motion.div variants={line} className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-4 hover:text-emerald-600 dark:hover:text-emerald-400">
                  {s.label.toLowerCase()}
                </a>
              ))}
              <a href={`mailto:${me.email}`} className="underline decoration-dotted underline-offset-4 hover:text-emerald-600 dark:hover:text-emerald-400">email</a>
              <a href={me.resume} download="Sharath-Chandra-Resume.pdf" className="underline decoration-dotted underline-offset-4 hover:text-emerald-600 dark:hover:text-emerald-400">resume.pdf</a>
            </motion.div>

            <H2>experience</H2>
            <motion.div variants={line} className="hidden grid-cols-[7.5rem_10rem_1fr] gap-4 border-b border-dashed border-border pb-1 text-xs text-muted-foreground sm:grid">
              <span>when</span><span>where</span><span>what</span>
            </motion.div>
            {experience.map((job) => {
              const isOpen = open === job.company;
              return (
                <motion.div variants={line} key={job.company} className="border-b border-dashed border-border">
                  <button
                    onClick={() => setOpen(isOpen ? null : job.company)}
                    className="grid w-full gap-x-4 py-2 text-left transition-colors hover:bg-muted/60 sm:grid-cols-[7.5rem_10rem_1fr]"
                    aria-expanded={isOpen}
                  >
                    <span className="text-muted-foreground">{job.start.slice(-4) === job.end.slice(-4) ? job.start.slice(-4) : `${job.start.slice(-4)}–${job.end === "Present" ? "now" : job.end.slice(-4)}`}</span>
                    <span className="font-medium">{job.company}</span>
                    <span className="flex justify-between gap-2">
                      <span>{job.role}</span>
                      <span className="text-muted-foreground">{isOpen ? "[-]" : "[+]"}</span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="overflow-hidden sm:pl-[calc(17.5rem+2rem)]"
                      >
                        <ul className="pb-3 text-muted-foreground">
                          {job.points.map((p) => <li key={p} className="pl-4 -indent-4">- {p}</li>)}
                        </ul>
                        <p className="pb-3 text-xs text-muted-foreground/80">stack: {job.stack.join(", ")}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}

            <H2>projects</H2>
            <motion.p variants={line} className="mb-2 text-xs text-muted-foreground">
              total {projects.length} · <kbd className="rounded border border-border px-1">j</kbd>/<kbd className="rounded border border-border px-1">k</kbd> to move, <kbd className="rounded border border-border px-1">↵</kbd> to open
            </motion.p>
            <ul>
              {projects.map((p, i) => {
                const on = sel === i;
                return (
                  <motion.li variants={line} key={p.slug} onMouseEnter={() => setSel(i)}>
                    <a
                      href={p.live ?? p.code}
                      target="_blank"
                      rel="noreferrer"
                      className={`grid grid-cols-[1.25rem_3rem_1fr] gap-x-3 py-1 transition-colors sm:grid-cols-[1.25rem_3rem_13rem_1fr] ${on ? "bg-foreground text-background" : ""}`}
                    >
                      <span className="pl-1">{on ? "›" : " "}</span>
                      <span className={on ? "" : "text-muted-foreground"}>{p.year}</span>
                      <span className="font-medium">
                        {p.slug}/{p.live && <span className={on ? "" : "text-emerald-600 dark:text-emerald-400"}> *live</span>}
                      </span>
                      <span className={`col-start-3 truncate sm:col-start-auto ${on ? "" : "text-muted-foreground"}`}>{p.description}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <H2>stack</H2>
            {stack.map((g) => (
              <motion.p variants={line} key={g.group}>
                <span className="inline-block w-24 text-muted-foreground">{g.group.toLowerCase()}:</span>
                {g.items.join(", ")}
              </motion.p>
            ))}

            <motion.div variants={line} className="mt-14">
              <Prompt>
                <span className="inline-block h-4 w-2 translate-y-0.5 animate-[pulse_1s_steps(2)_infinite] bg-foreground" />
              </Prompt>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
