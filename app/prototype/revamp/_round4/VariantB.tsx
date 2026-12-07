"use client";
// ROUND 4 (set aside 2026-12-07; user picked A "Columns") — not wired into the switcher; kept for reference.
// PROTOTYPE — Round 4, Variant B "Journal": writing comes first. Serif name and post titles,
// each post shows its one-line summary. Work and projects are compact lists under it.
// Post page: large serif title and summary, 17px body, author box at the end (for readers arriving from X).
import Link from "next/link";
import { motion } from "framer-motion";
import { experience, me, projects, socials } from "../_data";
import { fmtDate, neighbours, posts, readingTime, type Post as PostT } from "../_posts";
import { ease, PostBody, ThemeDot, useHref } from "../_shared";

export const name = "Journal";

const serif = { fontFamily: "var(--font-instrument), Georgia, serif" };
const fade = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8, ease } } };
const stagger = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };
const muted = "text-muted-foreground";
const hoverLink = "transition-colors hover:text-foreground";
const label = `mb-2 text-xs uppercase tracking-[0.14em] ${muted}`;

function Shell({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <main className="min-h-[100svh] bg-background font-sans text-[15px] leading-7 text-foreground antialiased">
      <motion.div
        className={`mx-auto px-6 pb-32 pt-16 md:pt-24 ${wide ? "max-w-[680px]" : "max-w-[600px]"}`}
        initial="hidden"
        animate="show"
        variants={stagger}
      >
        {children}
      </motion.div>
    </main>
  );
}

function Back() {
  const href = useHref();
  return (
    <motion.div variants={fade} className={`flex items-center justify-between text-sm ${muted}`}>
      <Link href={href()} className={hoverLink}>← {me.name}</Link>
      <ThemeDot />
    </motion.div>
  );
}

function PostRow({ p }: { p: PostT }) {
  const href = useHref();
  return (
    <Link href={href(`/writing/${p.slug}`)} className="group block border-t border-border/70 py-5">
      <p className={`text-xs tabular-nums ${muted}`}>{fmtDate(p.date)}</p>
      <p style={serif} className="mt-1 text-2xl leading-tight transition-opacity group-hover:opacity-70">{p.title}</p>
      <p className={`mt-1 ${muted}`}>{p.summary}</p>
    </Link>
  );
}

export function Home() {
  const href = useHref();
  return (
    <Shell>
      <motion.header variants={fade} className="flex items-start justify-between gap-6">
        <h1 style={serif} className="text-5xl leading-none">{me.name}</h1>
        <span className="mt-3"><ThemeDot /></span>
      </motion.header>
      <motion.p variants={fade} className={`mt-6 text-[17px] leading-8 ${muted}`}>
        Backend and agentic AI engineer in Hyderabad. I build AI agents that do real work at Phoebus AI, and
        before that spent two years on Java microservices at Capgemini. I write here about what I learn doing it.
      </motion.p>
      <motion.p variants={fade} className={`mt-4 flex flex-wrap gap-x-4 text-sm ${muted}`}>
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={hoverLink}>{s.label}</a>
        ))}
        <a href={`mailto:${me.email}`} className={hoverLink}>Email</a>
        <a href={me.resume} target="_blank" rel="noreferrer" className={hoverLink}>Résumé</a>
      </motion.p>

      {posts.length > 0 && (
        <motion.section variants={fade} className="mt-16">
          <h2 className={label}>Writing</h2>
          {posts.slice(0, 4).map((p) => <PostRow key={p.slug} p={p} />)}
          <Link href={href("/writing")} className={`block border-t border-border/70 pt-4 text-sm ${muted} ${hoverLink}`}>All writing →</Link>
        </motion.section>
      )}

      <motion.section variants={fade} className="mt-16">
        <h2 className={label}>Work</h2>
        {experience.slice(0, 2).map((j) => (
          <div key={j.company} className="border-t border-border/70 py-4">
            <p className="flex justify-between gap-4">
              <span>{j.company}</span>
              <span className={`tabular-nums ${muted}`}>{j.years}</span>
            </p>
            <p className={muted}>{j.summary}</p>
          </div>
        ))}
      </motion.section>

      <motion.section variants={fade} className="mt-12">
        <h2 className={label}>Projects</h2>
        {projects.filter((p) => p.featured).map((p) => (
          <a key={p.slug} href={p.live ?? p.code} target="_blank" rel="noreferrer" className="group block border-t border-border/70 py-4">
            <p className="flex justify-between gap-4">
              <span>{p.title}</span>
              <span className={`${muted} transition-colors group-hover:text-foreground`}>↗</span>
            </p>
            <p className={muted}>{p.description}</p>
          </a>
        ))}
      </motion.section>
    </Shell>
  );
}

export function Writing() {
  return (
    <Shell>
      <Back />
      <motion.h1 variants={fade} style={serif} className="mt-16 text-5xl leading-none">Writing</motion.h1>
      <motion.p variants={fade} className={`mb-10 mt-4 text-[17px] ${muted}`}>
        Notes on backend systems and AI agents, mostly from things I&apos;ve built.
      </motion.p>
      <motion.div variants={fade}>
        {posts.map((p) => <PostRow key={p.slug} p={p} />)}
      </motion.div>
    </Shell>
  );
}

export function Post({ post }: { post: PostT }) {
  const href = useHref();
  const { newer, older } = neighbours(post.slug);
  const next = older ?? newer;
  return (
    <Shell wide>
      <Back />
      <motion.header variants={fade} className="mt-16">
        <p className={`text-xs uppercase tracking-[0.14em] ${muted}`}>{fmtDate(post.date)} · {readingTime(post)}</p>
        <h1 style={serif} className="mt-3 text-4xl leading-[1.1] md:text-5xl">{post.title}</h1>
        <p className={`mt-4 text-xl leading-8 ${muted}`}>{post.summary}</p>
      </motion.header>
      <motion.article variants={fade} className="mt-10 border-t border-border/70 pt-4 text-[17px] leading-8">
        <PostBody
          blocks={post.blocks}
          cls={{
            p: "mt-6",
            h2: "mt-12 text-[28px] leading-tight [font-family:var(--font-instrument),Georgia,serif]",
            pre: "mt-6 overflow-x-auto rounded-lg border bg-muted/50 px-5 py-4 font-mono text-[13px] leading-6",
            ul: "mt-6 list-disc space-y-2 pl-6 marker:text-muted-foreground",
            quote: "mt-10 text-2xl leading-snug italic text-muted-foreground [font-family:var(--font-instrument),Georgia,serif]",
            code: "rounded bg-muted px-1.5 py-0.5 font-mono text-[0.82em]",
          }}
        />
      </motion.article>
      <motion.aside variants={fade} className="mt-16 rounded-lg border p-5">
        <p style={serif} className="text-xl">{me.name}</p>
        <p className={`mt-1 ${muted}`}>Backend and agentic AI engineer. I build AI agents that take real work off people&apos;s plates.</p>
        <p className={`mt-3 flex gap-4 text-sm ${muted}`}>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={hoverLink}>{s.label}</a>
          ))}
        </p>
      </motion.aside>
      {next && (
        <motion.div variants={fade} className="mt-10">
          <p className={label}>Read next</p>
          <PostRow p={next} />
        </motion.div>
      )}
      <motion.p variants={fade} className={`mt-6 text-sm ${muted}`}>
        <Link href={href("/writing")} className={hoverLink}>All writing →</Link>
      </motion.p>
    </Shell>
  );
}
