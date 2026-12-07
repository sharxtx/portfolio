"use client";
// PROTOTYPE — Variant B "Split": sticky identity column with scrollspy nav on the left,
// scrolling content on the right. Hovering a list item dims its siblings.
// Loading: thin top bar fills, then columns settle in; the bar becomes a scroll-progress bar.
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { about, experience, me, projects, skills, socials } from "./_data";
import { ease, useThemeToggle } from "../_shared";

export const name = "Split";

const nav = [
  { id: "b-about", label: "About" },
  { id: "b-experience", label: "Experience" },
  { id: "b-projects", label: "Projects" },
  { id: "b-stack", label: "Stack" },
  { id: "b-contact", label: "Contact" },
];

const LOAD = 0.9; // seconds the loading bar takes before content enters

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="sticky top-0 z-10 -mx-6 mb-6 bg-background/80 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      {children}
    </h2>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">{s}</li>
      ))}
    </ul>
  );
}

export default function VariantB() {
  const { isDark, toggle, mounted } = useThemeToggle();
  const active = useActiveSection(nav.map((n) => n.id));
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      {/* load bar → fades; scroll bar underneath takes over */}
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-primary"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ scaleX: { duration: LOAD, ease }, opacity: { delay: LOAD + 0.2, duration: 0.4 } }}
      />
      <motion.div className="fixed inset-x-0 top-0 z-40 h-[2px] origin-left bg-primary/70" style={{ scaleX: progress }} />

      <div className="mx-auto max-w-6xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-16">
        {/* Left — identity */}
        <motion.header
          className="pt-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: LOAD } } }}
        >
          <div>
            <motion.div variants={item} className="mb-6 h-14 w-14 overflow-hidden rounded-full ring-1 ring-border">
              <Image src={me.photo} alt={me.name} width={56} height={56} placeholder="blur" className="h-full w-full object-cover" />
            </motion.div>
            <motion.h1 variants={item} className="text-4xl font-semibold tracking-tight sm:text-5xl">{me.name}</motion.h1>
            <motion.p variants={item} className="mt-3 text-lg font-medium">{me.role}</motion.p>
            <motion.p variants={item} className="mt-4 max-w-xs leading-relaxed text-muted-foreground">{me.tagline}</motion.p>

            <motion.nav variants={item} className="mt-16 hidden lg:block" aria-label="Sections">
              <ul className="space-y-3">
                {nav.map((n, i) => {
                  const on = active === n.id;
                  return (
                    <li key={n.id}>
                      <button onClick={() => go(n.id)} className="group flex items-center gap-4 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                        <span className={`tabular-nums transition-colors ${on ? "text-foreground" : "text-muted-foreground/60"}`}>0{i + 1}</span>
                        <span
                          className={`h-px transition-all duration-500 ease-out ${on ? "w-16 bg-foreground" : "w-8 bg-muted-foreground/50 group-hover:w-12 group-hover:bg-foreground"}`}
                        />
                        <span className={`transition-colors ${on ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>{n.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">{s.label}</a>
            ))}
            <a href={me.resume} download="Sharath-Resume.pdf" className="transition-colors hover:text-foreground">Résumé</a>
            <span className="h-4 w-px bg-border" />
            <button onClick={toggle} className="transition-colors hover:text-foreground">
              {mounted ? (isDark ? "☀ Light" : "☾ Dark") : "Theme"}
            </button>
          </motion.div>
        </motion.header>

        {/* Right — content */}
        <motion.main
          className="pt-20 lg:w-[52%] lg:py-24"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: LOAD + 0.3 }}
        >
          <section id="b-about" className="mb-28 scroll-mt-16">
            <Heading>About</Heading>
            <div className="space-y-4 leading-relaxed text-muted-foreground">
              {about.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>

          <section id="b-experience" className="mb-28 scroll-mt-16">
            <Heading>Experience</Heading>
            <ol className="group/list space-y-3">
              {experience.map((job) => (
                <li key={job.company} className="transition-opacity duration-300 lg:group-hover/list:opacity-45 lg:hover:!opacity-100">
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid gap-2 rounded-lg p-0 transition-colors sm:grid-cols-[8rem_1fr] sm:gap-6 lg:-mx-4 lg:p-4 lg:hover:bg-muted/60"
                  >
                    <span className="pt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{job.period}</span>
                    <span>
                      <span className="font-medium">
                        {job.role} · {job.company}{" "}
                        <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                      </span>
                      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                        {job.points.slice(0, 3).map((p) => <li key={p}>{p}</li>)}
                      </ul>
                      <Chips items={job.stack} />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <a href={me.resume} download="Sharath-Resume.pdf" className="group mt-8 inline-flex items-center gap-2 font-medium">
              Full résumé
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </section>

          <section id="b-projects" className="mb-28 scroll-mt-16">
            <Heading>Projects</Heading>
            <ol className="group/list space-y-3">
              {projects.map((p) => (
                <li key={p.title} className="transition-opacity duration-300 lg:group-hover/list:opacity-45 lg:hover:!opacity-100">
                  <a
                    href={p.live ?? p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid gap-4 rounded-lg transition-colors sm:grid-cols-[8rem_1fr] sm:gap-6 lg:-mx-4 lg:p-4 lg:hover:bg-muted/60"
                  >
                    <span className="relative order-2 aspect-video w-40 overflow-hidden rounded border border-border sm:order-1 sm:w-auto">
                      <Image
                        src={isDark ? p.image : p.imageLight}
                        alt={p.title}
                        fill
                        sizes="160px"
                        placeholder="blur"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </span>
                    <span className="order-1 sm:order-2">
                      <span className="font-medium">
                        {p.title}{" "}
                        <span className="inline-block transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{p.description}</span>
                      <Chips items={p.stack} />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </section>

          <section id="b-stack" className="mb-28 scroll-mt-16">
            <Heading>Stack</Heading>
            <div className="grid gap-8 sm:grid-cols-2">
              {skills.map((g) => (
                <div key={g.group}>
                  <h3 className="mb-3 text-sm font-medium">{g.group}</h3>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {g.items.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="b-contact" className="mb-24 scroll-mt-16">
            <Heading>Contact</Heading>
            <p className="max-w-md leading-relaxed text-muted-foreground">
              I&apos;m open to new opportunities and interesting side projects. My inbox is always open — I&apos;ll get back to you.
            </p>
            <a
              href={`mailto:${me.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-foreground px-5 py-2.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
            >
              Say hello
            </a>
          </section>

          <footer className="pb-16 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {me.name}. Built with Next.js & Tailwind.
          </footer>
        </motion.main>
      </div>
    </div>
  );
}
