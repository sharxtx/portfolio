"use client";
// PROTOTYPE — Round 4 winner, Variant A "Columns" (round 5 builds on it; A1–A3 import its pieces): one page, one column of content with small labels
// in a left gutter (stacked on mobile). One or two lines per item, nothing expands.
// Writing has its own index (grouped by year) and a plain reading page in the same column.
import Link from "next/link";
import { motion } from "framer-motion";
import { experience, me, projects, socials } from "../_data";
import { fmtDate, fmtDayMonth, fmtMonthYear, neighbours, posts, readingTime, year, type Post as PostT } from "../_posts";
import { ease, PostBody, ThemeDot, useHref, type BodyCls } from "../_shared";

export const name = "Columns";

export const fade = { hidden: { opacity: 0, y: 6 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };
export const stagger = { show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } };
export const muted = "text-muted-foreground";
export const hoverLink = "transition-colors hover:text-foreground";
export const underline = "underline decoration-foreground/20 underline-offset-4 transition-[text-decoration-color] hover:decoration-foreground";
export const range = (s: string, e: string) => {
  const [from, to] = [s.slice(-4), e === "Present" ? "now" : e.slice(-4)];
  return from === to ? from : `${from} – ${to}`;
};

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-[100svh] bg-background font-sans text-[15px] leading-7 text-foreground antialiased">
      <motion.div className="mx-auto max-w-[640px] px-6 pb-32 pt-16 md:pt-24" initial="hidden" animate="show" variants={stagger}>
        {children}
      </motion.div>
    </main>
  );
}

export function Top() {
  const href = useHref();
  return (
    <motion.header variants={fade} className="flex items-start justify-between">
      <div>
        <Link href={href()} className="font-medium">{me.name}</Link>
        <p className={muted}>Backend & agentic AI engineer</p>
      </div>
      <span className="mt-2"><ThemeDot /></span>
    </motion.header>
  );
}

export function Row({ label, children, gap = "space-y-5" }: { label: string; children: React.ReactNode; gap?: string }) {
  return (
    <motion.section variants={fade} className="mt-14 grid gap-y-3 md:grid-cols-[7rem_1fr]">
      <h2 className={`text-sm leading-7 ${muted}`}>{label}</h2>
      <div className={gap}>{children}</div>
    </motion.section>
  );
}

export function Links() {
  return (
    <p className={`flex flex-wrap gap-x-5 ${muted}`}>
      {socials.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={hoverLink}>{s.label}</a>
      ))}
      <a href={`mailto:${me.email}`} className={hoverLink}>Email</a>
      <a href={me.resume} target="_blank" rel="noreferrer" className={hoverLink}>Résumé</a>
    </p>
  );
}

export const postCls: BodyCls = {
  p: "mt-5",
  h2: "mt-10 font-medium",
  pre: "mt-5 overflow-x-auto rounded-md bg-muted px-4 py-3 font-mono text-[13px] leading-6",
  ul: "mt-5 list-disc space-y-1 pl-5 marker:text-muted-foreground",
  quote: `mt-8 border-l-2 border-foreground/20 pl-4 ${muted}`,
  code: "rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]",
};

export function Home() {
  const href = useHref();
  return (
    <Shell>
      <Top />

      <motion.div variants={fade} className="mt-10 space-y-4">
        <p>{me.pitch}</p>
        <p className={muted}>{me.bio}</p>
      </motion.div>

      <Row label="Work">
        {experience.slice(0, 2).map((j) => (
          <div key={j.company}>
            <p className="flex justify-between gap-4">
              <span>{j.company} <span className={muted}>· {j.role}</span></span>
              <span className={`shrink-0 tabular-nums ${muted}`}>{range(j.start, j.end)}</span>
            </p>
            <p className={muted}>{j.summary}</p>
          </div>
        ))}
        <p className={`text-sm ${muted}`}>
          Earlier: {experience.slice(2).map((j) => j.company).join(", ")}.
        </p>
      </Row>

      <Row label="Projects">
        {projects.filter((p) => p.featured).map((p) => (
          <div key={p.slug}>
            <p className="flex justify-between gap-4">
              <a href={p.live ?? p.code} target="_blank" rel="noreferrer" className={underline}>{p.title}</a>
              <span className={`tabular-nums ${muted}`}>{p.year}</span>
            </p>
            <p className={muted}>{p.description}</p>
          </div>
        ))}
        <a href={me.github} target="_blank" rel="noreferrer" className={`block text-sm ${muted} ${hoverLink}`}>More on GitHub ↗</a>
      </Row>

      {posts.length > 0 && (
        <Row label="Writing" gap="space-y-2">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} href={href(`/writing/${p.slug}`)} className="group flex justify-between gap-4">
              <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] group-hover:decoration-foreground/40">{p.title}</span>
              <span className={`shrink-0 tabular-nums ${muted}`}>{fmtMonthYear(p.date)}</span>
            </Link>
          ))}
          <Link href={href("/writing")} className={`block pt-3 text-sm ${muted} ${hoverLink}`}>All writing →</Link>
        </Row>
      )}

      <Row label="Elsewhere">
        <Links />
      </Row>
    </Shell>
  );
}

export function Writing() {
  const href = useHref();
  const years = Array.from(new Set(posts.map((p) => year(p.date))));
  return (
    <Shell>
      <Top />
      <motion.p variants={fade} className={`mt-10 ${muted}`}>
        Notes on backend systems and AI agents, mostly from things I&apos;ve built.
      </motion.p>
      {years.map((y) => (
        <Row key={y} label={y} gap="space-y-2">
          {posts.filter((p) => year(p.date) === y).map((p) => (
            <Link key={p.slug} href={href(`/writing/${p.slug}`)} className="group flex justify-between gap-4">
              <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] group-hover:decoration-foreground/40">{p.title}</span>
              <span className={`shrink-0 tabular-nums ${muted}`}>{fmtDayMonth(p.date)}</span>
            </Link>
          ))}
        </Row>
      ))}
    </Shell>
  );
}

export function Post({ post }: { post: PostT }) {
  const href = useHref();
  const { newer, older } = neighbours(post.slug);
  return (
    <Shell>
      <Top />
      <motion.article variants={fade} className="mt-14">
        <h1 className="text-xl font-medium">{post.title}</h1>
        <p className={`text-sm ${muted}`}>{fmtDate(post.date)} · {readingTime(post)}</p>
        <div className="mt-8">
          <PostBody blocks={post.blocks} cls={postCls} />
        </div>
      </motion.article>
      <motion.nav variants={fade} className={`mt-16 flex justify-between gap-6 border-t pt-6 text-sm ${muted}`}>
        <Link href={href("/writing")} className={hoverLink}>← All writing</Link>
        {(older ?? newer) && (
          <Link href={href(`/writing/${(older ?? newer)!.slug}`)} className={`text-right ${hoverLink}`}>
            {(older ?? newer)!.title} →
          </Link>
        )}
      </motion.nav>
    </Shell>
  );
}
