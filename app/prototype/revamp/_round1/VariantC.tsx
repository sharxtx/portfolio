"use client";
// PROTOTYPE — Variant C "Index": Swiss/mono grid, full-bleed oversized type, hairline rules.
// Loading: 000→100 counter, curtain lifts, name rises. Scroll drives the rest:
// hero parallax, word-by-word About reveal, clip-path project reveals, skills marquee.
import Image from "next/image";
import {
  AnimatePresence, animate, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { about, experience, me, projects, skills, socials } from "./_data";
import { ease, useLocalTime, useThemeToggle } from "../_shared";

export const name = "Index";

function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    document.body.style.overflow = "hidden";
    let t: ReturnType<typeof setTimeout>;
    const c = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => { t = setTimeout(() => done.current(), 150); },
    });
    return () => { c.stop(); clearTimeout(t); document.body.style.overflow = ""; };
  }, []);
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-between bg-foreground p-6 font-mono text-xs uppercase text-background"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <span>{me.name} — Portfolio</span>
      <span className="text-6xl tabular-nums md:text-8xl">{String(n).padStart(3, "0")}</span>
    </motion.div>
  );
}

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between border-t border-foreground py-3 font-mono text-[11px] uppercase tracking-wider">
      <span>[{n}] {children}</span>
      <span className="text-muted-foreground">{me.name}</span>
    </div>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-3xl font-medium leading-[1.15] tracking-tight md:text-5xl">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  );
}

function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-b border-foreground py-4">
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap text-4xl font-medium tracking-tight md:text-6xl"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-10">
            {s}<span className="text-muted-foreground">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function VariantC() {
  const [ready, setReady] = useState(false);
  const { isDark, toggle, mounted } = useThemeToggle();
  const time = useLocalTime(me.timeZone);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.1]);
  const [pastHero, setPastHero] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setPastHero(v > 0.9));

  const allSkills = skills.flatMap((g) => g.items);
  const half = Math.ceil(allSkills.length / 2);

  const meta = [
    { k: "Name", v: me.name },
    { k: "Role", v: me.role },
    { k: "Based", v: `${me.location}` },
    { k: "Local", v: time ? `${time} IST` : "—" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <AnimatePresence>{!ready && <Preloader onDone={() => setReady(true)} />}</AnimatePresence>

      {/* Mini nav appears once hero is gone */}
      <motion.div
        className="fixed inset-x-0 top-0 z-40 flex justify-between border-b border-foreground bg-background px-4 py-2 font-mono text-[11px] uppercase md:px-6"
        initial={false}
        animate={{ y: pastHero ? 0 : "-100%" }}
        transition={{ duration: 0.5, ease }}
      >
        <span>{me.name}</span>
        <span className="flex gap-5">
          <a href="#c-work" className="hover:underline">Work</a>
          <a href="#c-projects" className="hover:underline">Projects</a>
          <a href="#c-contact" className="hover:underline">Contact</a>
        </span>
      </motion.div>

      <div className="px-4 md:px-6">
        {/* Hero */}
        <section ref={hero} className="flex min-h-[100svh] flex-col justify-between pt-4">
          <motion.div
            className="grid grid-cols-2 gap-y-3 border-b border-foreground pb-4 font-mono text-[11px] uppercase md:grid-cols-6"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {meta.map((m) => (
              <div key={m.k}>
                <div className="text-muted-foreground">{m.k}</div>
                <div>{m.v}</div>
              </div>
            ))}
            <div>
              <div className="text-muted-foreground">Résumé</div>
              <a href={me.resume} download="Sharath-Resume.pdf" className="hover:underline">Download ↓</a>
            </div>
            <div className="md:text-right">
              <div className="text-muted-foreground">Theme</div>
              <button onClick={toggle} className="uppercase hover:underline">{mounted ? (isDark ? "Dark ●" : "Light ○") : "—"}</button>
            </div>
          </motion.div>

          <motion.p
            className="ml-auto max-w-sm py-10 text-lg leading-snug md:text-xl"
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
          >
            {me.tagline}
          </motion.p>

          <motion.h1
            style={{ y: nameY, opacity: nameOpacity }}
            className="-mb-[0.06em] select-none whitespace-nowrap text-[21vw] font-semibold uppercase leading-[0.8] tracking-[-0.06em]"
            aria-label={me.firstName}
          >
            {me.firstName.split("").map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden>
                <motion.span
                  className="inline-block"
                  initial={{ y: "100%" }}
                  animate={ready ? { y: 0 } : {}}
                  transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </motion.h1>
        </section>

        {/* About */}
        <section className="pb-32 pt-24">
          <Label n="01">About</Label>
          <div className="grid gap-10 pt-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <div className="relative aspect-[3/4] w-40 overflow-hidden grayscale md:w-full">
                <Image src={me.photo} alt={me.name} fill sizes="(min-width:768px) 25vw, 160px" placeholder="blur" className="object-cover" />
              </div>
            </div>
            <div className="space-y-10 md:col-span-8 md:col-start-5">
              <ScrollText text={about[0]} />
              <p className="max-w-xl text-muted-foreground">{about[1]} {about[2]}</p>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="c-work" className="scroll-mt-10 pb-32">
          <Label n="02">Experience</Label>
          <div className="mt-6 hidden grid-cols-12 border-b border-foreground pb-2 font-mono text-[11px] uppercase text-muted-foreground md:grid">
            <span className="col-span-3">Period</span><span className="col-span-3">Company</span>
            <span className="col-span-4">Role</span><span className="col-span-2 text-right">Location</span>
          </div>
          {experience.map((job, i) => (
            <motion.a
              key={job.company}
              href={job.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
              className="group relative grid grid-cols-1 gap-1 overflow-hidden border-b border-foreground py-5 md:grid-cols-12 md:items-baseline md:gap-0"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
              <span className="relative font-mono text-xs uppercase transition-colors duration-300 group-hover:text-background md:col-span-3">{job.period}</span>
              <span className="relative text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-background md:col-span-3">{job.company}</span>
              <span className="relative transition-colors duration-300 group-hover:text-background md:col-span-4">{job.role}</span>
              <span className="relative font-mono text-xs uppercase text-muted-foreground transition-colors duration-300 group-hover:text-background md:col-span-2 md:text-right">{job.location}</span>
            </motion.a>
          ))}
        </section>

        {/* Projects */}
        <section id="c-projects" className="scroll-mt-10 pb-32">
          <Label n="03">Selected projects</Label>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <a key={p.title} href={p.live ?? p.code} target="_blank" rel="noreferrer" className="group block">
                <motion.div
                  className="relative aspect-[4/3] overflow-hidden bg-muted"
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  whileInView={{ clipPath: "inset(0% 0 0 0)" }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: i * 0.1 }}
                >
                  <Image
                    src={isDark ? p.image : p.imageLight}
                    alt={p.title}
                    fill
                    sizes="(min-width:768px) 50vw, 100vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </motion.div>
                <div className="flex items-baseline justify-between border-b border-foreground py-3">
                  <span className="text-2xl font-medium tracking-tight">{p.title}</span>
                  <span className="font-mono text-[11px] uppercase">
                    {p.kind} <span className="inline-block transition-transform duration-300 group-hover:rotate-45">↗</span>
                  </span>
                </div>
                <p className="pt-3 text-sm text-muted-foreground">{p.description} — {p.stack.join(", ")}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Skills */}
        <Label n="04">Capabilities</Label>
      </div>
      <div className="mb-32 border-t border-foreground">
        <Marquee items={allSkills.slice(0, half)} />
        <Marquee items={allSkills.slice(half)} reverse />
      </div>

      {/* Contact */}
      <section id="c-contact" className="scroll-mt-10 px-4 pb-6 md:px-6">
        <Label n="05">Contact</Label>
        <a href={`mailto:${me.email}`} className="group block py-10">
          <span className="relative block overflow-hidden text-[15vw] font-semibold uppercase leading-[0.85] tracking-[-0.05em]">
            <span className="block transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">Let&apos;s talk</span>
            <span className="absolute inset-0 block translate-y-full italic transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">Say hello ↗</span>
          </span>
        </a>
        <div className="grid grid-cols-2 gap-y-3 border-t border-foreground pt-3 font-mono text-[11px] uppercase md:grid-cols-6">
          <a href={`mailto:${me.email}`} className="col-span-2 hover:underline">{me.email}</a>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:underline">{s.label} ↗</a>
          ))}
          <span className="md:text-right">© {new Date().getFullYear()}</span>
        </div>
      </section>
    </div>
  );
}
