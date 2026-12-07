"use client";
// PROTOTYPE — Variant C "Bento": one screen of tiles that answers a recruiter's questions at a
// glance (who, what now, what built, what stack, where), then a dense list below.
// Load: tiles settle in on a stagger; the featured tile's screenshot fades from blur.
import Image from "next/image";
import { motion } from "framer-motion";
import { experience, me, projects, socials, stack } from "../_data";
import { ease, useLocalTime, useThemeToggle } from "../_shared";

export const name = "Bento";

const tile = {
  hidden: { opacity: 0, y: 12, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
};

function Tile({ className = "", children, href }: { className?: string; children: React.ReactNode; href?: string }) {
  const cls = `group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-[border-color,transform,box-shadow] duration-300 ${href ? "hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/5" : ""} ${className}`;
  return (
    <motion.div variants={tile} className={cls}>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="absolute inset-0 z-10" aria-label="Open" />
      ) : null}
      {children}
    </motion.div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 pr-6 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{children}</p>;
}

function Arrow() {
  return (
    <span className="absolute right-5 top-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground">↗</span>
  );
}

export default function VariantC() {
  const { isDark, toggle, mounted } = useThemeToggle();
  const time = useLocalTime(me.timeZone);
  const now = experience[0];
  const [f1, f2, f3] = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <motion.main
        className="mx-auto max-w-5xl px-4 pb-32 pt-10 md:px-6 md:pt-16"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
      >
        <motion.nav variants={tile} className="mb-6 flex items-center justify-between text-sm">
          <span className="font-medium">{me.name}</span>
          <span className="flex items-center gap-5 text-muted-foreground">
            <a href="#c-work" className="hidden hover:text-foreground sm:inline">Work</a>
            <a href="#c-projects" className="hidden hover:text-foreground sm:inline">Projects</a>
            <a href={me.resume} download="Sharath-Chandra-Resume.pdf" className="hover:text-foreground">Résumé</a>
            <button onClick={toggle} className="rounded-full border border-border px-2.5 py-1 text-xs hover:text-foreground">
              {mounted ? (isDark ? "Dark" : "Light") : "—"}
            </button>
          </span>
        </motion.nav>

        <div id="c-projects" className="grid scroll-mt-10 auto-rows-[minmax(150px,auto)] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* Intro */}
          <Tile className="flex flex-col justify-between sm:col-span-2 lg:row-span-2">
            <div>
              <div className="mb-5 h-14 w-14 overflow-hidden rounded-full ring-1 ring-border">
                <Image src={me.photo} alt={me.name} width={56} height={56} placeholder="blur" className="h-full w-full object-cover" />
              </div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{me.name}</h1>
              <p className="mt-1 text-muted-foreground">{me.role}</p>
              <p className="mt-5 max-w-md leading-relaxed">{me.pitch}</p>
            </div>
            <div className="relative z-20 mt-6 flex flex-wrap gap-2 text-sm">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-border px-3 py-1 transition-colors hover:bg-foreground hover:text-background">
                  {s.label}
                </a>
              ))}
              <a href={`mailto:${me.email}`} className="rounded-full bg-foreground px-3 py-1 text-background transition-opacity hover:opacity-85">Email me</a>
            </div>
          </Tile>

          {/* Now */}
          <Tile className="sm:col-span-2">
            <Label>Now</Label>
            <p className="text-lg font-medium">{now.role} · {now.company}</p>
            <p className="mt-1 text-sm text-muted-foreground">{now.summary}</p>
            <p className="mt-3 text-sm text-muted-foreground">{now.points[1]}</p>
          </Tile>

          {/* Local time */}
          <Tile>
            <Label>Based in</Label>
            <p className="font-medium">{me.location}</p>
            <p className="mt-4 font-mono text-3xl tabular-nums tracking-tight">{time || "--:--"}</p>
            <p className="text-xs text-muted-foreground">IST · UTC+5:30</p>
          </Tile>

          {/* Stack */}
          <Tile>
            <Label>Stack</Label>
            <div className="flex flex-wrap gap-1.5">
              {[...stack[0].items.slice(0, 4), ...stack[1].items.slice(0, 2), ...stack[2].items.slice(0, 2)].map((s) => (
                <span key={s} className="rounded-md bg-muted px-2 py-0.5 text-xs">{s}</span>
              ))}
            </div>
          </Tile>

          {/* Featured 1 — wide with screenshot */}
          {f3.image && (
            <Tile href={f3.code} className="flex flex-col p-0 sm:col-span-2 lg:row-span-2">
              <div className="p-5 pb-4">
                <Arrow />
                <Label>{f3.kind} · {f3.year}</Label>
                <p className="text-lg font-medium">{f3.title}</p>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">{f3.description}</p>
              </div>
              <div className="relative ml-5 mt-auto aspect-[16/9] overflow-hidden rounded-tl-xl border-l border-t border-border">
                <Image
                  src={mounted && !isDark ? f3.image.light : f3.image.dark}
                  alt={f3.title}
                  fill
                  sizes="(min-width:1024px) 480px, 100vw"
                  placeholder="blur"
                  className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Tile>
          )}

          {[f1, f2].map((p) => (
            <Tile key={p.slug} href={p.live ?? p.code} className="flex flex-col justify-between">
              <Arrow />
              <div>
                <Label>{p.kind} · {p.year}</Label>
                <p className="text-lg font-medium">{p.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
              </div>
              <p className="mt-4 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                {p.live && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" />}
                {p.live ? "Live" : p.stack.slice(0, 3).join(" · ")}
              </p>
            </Tile>
          ))}

          {/* GitHub */}
          <Tile href={me.github} className="sm:col-span-2 lg:col-span-2">
            <Arrow />
            <Label>Open source</Label>
            <p className="text-lg font-medium">github.com/sharxtx</p>
            <p className="mt-1 text-sm text-muted-foreground">Everything else I&apos;ve built, from distributed-systems experiments to small tools.</p>
          </Tile>
        </div>

        {/* Experience */}
        <motion.section variants={tile} id="c-work" className="mt-20 scroll-mt-10">
          <h2 className="mb-6 text-sm font-medium text-muted-foreground">Experience</h2>
          <ol className="relative space-y-8 border-l border-border pl-6">
            {experience.map((job, i) => (
              <li key={job.company} className="relative">
                <span className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background ${i === 0 ? "bg-emerald-500" : "bg-muted-foreground/50"}`} />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-medium">{job.role} <span className="text-muted-foreground">at</span> {job.company}</p>
                  <p className="font-mono text-xs text-muted-foreground">{job.start} — {job.end} · {job.location}</p>
                </div>
                <ul className="mt-2 max-w-3xl space-y-1 text-sm leading-relaxed text-muted-foreground">
                  {job.points.slice(0, i === 0 ? 4 : 2).map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </motion.section>

        {/* More projects */}
        <motion.section variants={tile} className="mt-20">
          <h2 className="mb-4 text-sm font-medium text-muted-foreground">More projects</h2>
          <ul className="divide-y divide-border border-y border-border">
            {rest.map((p) => (
              <li key={p.slug}>
                <a href={p.live ?? p.code} target="_blank" rel="noreferrer" className="group flex items-baseline gap-4 py-3 text-sm">
                  <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground">{p.year}</span>
                  <span className="font-medium">{p.title}</span>
                  <span className="hidden truncate text-muted-foreground sm:inline">{p.description}</span>
                  <span className="ml-auto text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.footer variants={tile} className="mt-20 flex justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} {me.name}</span>
          <a href={`mailto:${me.email}`} className="hover:text-foreground">{me.email}</a>
        </motion.footer>
      </motion.main>
    </div>
  );
}
