"use client";
// PROTOTYPE — Variant A "Editorial": one narrow column, serif display type, CV-style
// label/content rows, expandable work rows, project list with a cursor-following preview.
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";
import { about, experience, me, projects, skills, socials } from "./_data";
import { ease, useLocalTime, useThemeToggle } from "../_shared";

export const name = "Editorial";

const serif = { fontFamily: "var(--font-instrument), Georgia, serif" };
const link =
  "bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-left-bottom bg-[length:0%_1px] hover:bg-[length:100%_1px] transition-[background-size] duration-500 ease-out";

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 py-14 md:grid-cols-[8.5rem_1fr] md:gap-8">
      <h2 className="text-xs uppercase tracking-[0.18em] text-muted-foreground md:pt-1">{label}</h2>
      <div>{children}</div>
    </Reveal>
  );
}

export default function VariantA() {
  const { isDark, toggle, mounted } = useThemeToggle();
  const time = useLocalTime(me.timeZone);
  const [open, setOpen] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 300, damping: 30, mass: 0.6 });

  const letters = me.name.split("");
  const words = me.tagline.split(" ");
  const nameDone = 0.15 + letters.length * 0.035 + 0.4;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-foreground selection:text-background">
      <motion.header
        className="mx-auto flex max-w-2xl items-center justify-between px-6 pt-8 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: nameDone + 0.4 }}
      >
        <span className="text-muted-foreground">{me.location}{time && ` · ${time}`}</span>
        <button onClick={toggle} className={`text-muted-foreground hover:text-foreground ${link}`}>
          {mounted ? (isDark ? "Light" : "Dark") : "Theme"}
        </button>
      </motion.header>

      <main className="mx-auto max-w-2xl px-6">
        {/* Intro */}
        <section className="pb-10 pt-28 md:pt-40">
          <h1 className="text-[3.25rem] leading-[1] tracking-tight md:text-7xl" style={serif} aria-label={me.name}>
            {letters.map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden>
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.035 }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            <motion.span
              className="text-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: nameDone - 0.2 }}
            >
              {me.role}.{" "}
            </motion.span>
            {words.map((w, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, filter: "blur(8px)", y: 4 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.6, ease, delay: nameDone + i * 0.035 }}
              >
                {w}&nbsp;
              </motion.span>
            ))}
          </p>
          <motion.div
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: nameDone + words.length * 0.035 + 0.1 }}
          >
            <a href={me.resume} download="Sharath-Resume.pdf" className={link}>Résumé ↓</a>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={link}>{s.label} ↗</a>
            ))}
            <a href={`mailto:${me.email}`} className={link}>Email</a>
          </motion.div>
        </section>

        <div className="divide-y divide-border">
          <Section label="About">
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              {about.map((p) => <p key={p}>{p}</p>)}
            </div>
          </Section>

          <Section label="Work">
            <ul className="-mt-3">
              {experience.map((job, i) => {
                const isOpen = open === i;
                return (
                  <li key={job.company} className="border-b border-border/60 last:border-0">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                    >
                      <span>
                        <span className="block">{job.role}</span>
                        <span className="text-sm text-muted-foreground">{job.company} · {job.period}</span>
                      </span>
                      <motion.span
                        className="text-muted-foreground group-hover:text-foreground"
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.4, ease }}
                      >
                        +
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease }}
                          className="overflow-hidden"
                        >
                          <ul className="space-y-2 pb-5 text-sm leading-relaxed text-muted-foreground">
                            {job.points.map((p) => <li key={p}>— {p}</li>)}
                          </ul>
                          <p className="pb-5 text-xs text-muted-foreground/80">{job.stack.join(" · ")}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section label="Projects">
            <ul
              className="-mt-3"
              onMouseMove={(e) => { x.set(e.clientX); y.set(e.clientY); }}
              onMouseLeave={() => setHovered(null)}
            >
              {projects.map((p, i) => (
                <li key={p.title} onMouseEnter={() => setHovered(i)} className="border-b border-border/60 last:border-0">
                  <a
                    href={p.live ?? p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block text-2xl" style={serif}>{p.title}</span>
                      <span className="text-sm text-muted-foreground">{p.description}</span>
                    </span>
                    <span className="shrink-0 text-sm text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground">
                      {p.kind} ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Section>

          <Section label="Stack">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              {skills.map((g) => (
                <div key={g.group}>
                  <dt className="mb-1">{g.group}</dt>
                  <dd className="leading-relaxed text-muted-foreground">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section label="Writing">
            <p className="text-muted-foreground">Nothing published yet — notes on code and systems coming soon.</p>
          </Section>

          <Section label="Contact">
            <p className="text-4xl leading-tight md:text-5xl" style={serif}>
              Have something in mind?{" "}
              <a href={`mailto:${me.email}`} className={`italic ${link}`}>Say hello.</a>
            </p>
          </Section>
        </div>
      </main>

      <footer className="mx-auto flex max-w-2xl justify-between px-6 pb-24 pt-10 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} {me.name}</span>
        <span>Made in {me.location.split(",")[0]}</span>
      </footer>

      {/* Cursor-following project preview (pointer devices only) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        style={{ x: sx, y: sy }}
      >
        <AnimatePresence>
          {hovered !== null && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.35, ease }}
              className="relative ml-6 mt-6 aspect-[16/10] w-72 overflow-hidden rounded-md shadow-2xl ring-1 ring-border"
            >
              {projects.map((p, i) => (
                <Image
                  key={p.title}
                  src={isDark ? p.image : p.imageLight}
                  alt=""
                  fill
                  sizes="288px"
                  placeholder="blur"
                  className="object-cover transition-opacity duration-300"
                  style={{ opacity: hovered === i ? 1 : 0 }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
