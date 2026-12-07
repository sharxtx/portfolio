"use client";
// ROUND 4 (set aside 2026-12-07; user picked A "Columns") — not wired into the switcher; kept for reference.
// PROTOTYPE — Round 4, Variant C "Pages": a site with a top nav (work · projects · writing).
// Fullest of the three: all four jobs with stack, project cards (text only), recent writing.
// Built for a growing blog: the writing index filters by tag; posts get a contents list.
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { experience, me, projects, socials } from "../_data";
import { allTags, fmtDate, neighbours, posts, readingTime, type Post as PostT } from "../_posts";
import { ease, PostBody, slugify, ThemeDot, useHref } from "../_shared";

export const name = "Pages";

const fade = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };
const stagger = { show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const muted = "text-muted-foreground";
const hoverLink = "transition-colors hover:text-foreground";
const mono = "font-mono text-xs";
const range = (s: string, e: string) => `${s.slice(-4)}–${e === "Present" ? "now" : e.slice(-2)}`;

function Nav() {
  const href = useHref();
  return (
    <header className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur">
      <nav className={`mx-auto flex max-w-[760px] items-center justify-between px-6 py-4 ${mono}`}>
        <Link href={href()} className="text-foreground">sharath chandra</Link>
        <div className={`flex items-center gap-5 ${muted}`}>
          <Link href={href("", "#work")} className={hoverLink}>work</Link>
          <Link href={href("", "#projects")} className={hoverLink}>projects</Link>
          <Link href={href("/writing")} className={hoverLink}>writing</Link>
          <ThemeDot />
        </div>
      </nav>
    </header>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100svh] bg-background font-sans text-[15px] leading-7 text-foreground antialiased">
      <Nav />
      <motion.main className={"mx-auto max-w-[760px] px-6 pb-24 pt-14 md:pt-20"} initial="hidden" animate="show" variants={stagger}>
        {children}
      </motion.main>
      <footer className={`mx-auto flex max-w-[760px] justify-between border-t border-border/60 px-6 py-6 ${mono} ${muted}`}>
        <span>© 2026 {me.name}</span>
        <span className="flex gap-4">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={hoverLink}>{s.label.toLowerCase()}</a>
          ))}
        </span>
      </footer>
    </div>
  );
}

function SectionHead({ id, title, aside }: { id?: string; title: string; aside?: React.ReactNode }) {
  return (
    <div id={id} className="mb-5 flex scroll-mt-24 items-baseline justify-between">
      <h2 className={`${mono} uppercase tracking-wider ${muted}`}>{title}</h2>
      {aside && <span className={`${mono} ${muted}`}>{aside}</span>}
    </div>
  );
}

function PostLine({ p }: { p: PostT }) {
  const href = useHref();
  return (
    <Link href={href(`/writing/${p.slug}`)} className="group grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 py-2">
      <span className={`${mono} tabular-nums ${muted}`}>{fmtDate(p.date)}</span>
      <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] group-hover:decoration-foreground/40">{p.title}</span>
    </Link>
  );
}

export function Home() {
  const href = useHref();
  return (
    <Shell>
      <motion.section variants={fade}>
        <h1 className="max-w-[34ch] text-2xl font-medium leading-snug md:text-[28px]">{me.pitch}</h1>
        <p className={`mt-5 max-w-[60ch] ${muted}`}>{me.bio}</p>
        <div className={`mt-6 flex flex-wrap gap-2 ${mono}`}>
          {[...socials.map((s) => ({ label: s.label, href: s.href })), { label: "Email", href: `mailto:${me.email}` }, { label: "Résumé", href: me.resume }].map((l) => (
            <a key={l.label} href={l.href} target={l.href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" className="rounded-full border px-3 py-1 transition-colors hover:bg-muted">
              {l.label}
            </a>
          ))}
        </div>
      </motion.section>

      {posts.length > 0 && (
        <motion.section variants={fade} className="mt-20">
          <SectionHead title="Recent writing" aside={<Link href={href("/writing")} className={hoverLink}>all {posts.length} →</Link>} />
          {posts.slice(0, 3).map((p) => <PostLine key={p.slug} p={p} />)}
        </motion.section>
      )}

      <motion.section variants={fade} className="mt-20">
        <SectionHead id="work" title="Experience" />
        <div className="space-y-7">
          {experience.map((j) => (
            <div key={j.company} className="grid gap-x-4 md:grid-cols-[6.5rem_1fr]">
              <span className={`${mono} pt-1.5 tabular-nums ${muted}`}>{range(j.start, j.end)}</span>
              <div>
                <p>{j.company} <span className={muted}>· {j.role}</span></p>
                <p className={muted}>{j.summary}</p>
                <p className={`mt-1 ${mono} ${muted} opacity-70`}>{j.stack.slice(0, 5).join(" · ").toLowerCase()}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fade} className="mt-20">
        <SectionHead id="projects" title="Projects" aside={<a href={me.github} target="_blank" rel="noreferrer" className={hoverLink}>github ↗</a>} />
        <div className="grid gap-3 sm:grid-cols-2">
          {projects.filter((p) => p.featured).concat(projects.find((p) => p.slug === "opengate")!).map((p) => (
            <a key={p.slug} href={p.live ?? p.code} target="_blank" rel="noreferrer" className="group rounded-lg border p-4 transition-colors hover:bg-muted/50">
              <p className="flex justify-between gap-4">
                <span className="font-medium">{p.title}</span>
                <span className={`${muted} transition-colors group-hover:text-foreground`}>↗</span>
              </p>
              <p className={`${mono} ${muted}`}>{p.kind.toLowerCase()} · {p.year}</p>
              <p className={`mt-2 text-sm leading-6 ${muted}`}>{p.description}</p>
            </a>
          ))}
        </div>
      </motion.section>
    </Shell>
  );
}

export function Writing() {
  const [tag, setTag] = useState<string | null>(null);
  const list = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;
  const chip = (on: boolean) =>
    `rounded-full border px-3 py-1 transition-colors ${on ? "border-foreground bg-foreground text-background" : `${muted} hover:text-foreground`}`;
  return (
    <Shell>
      <motion.h1 variants={fade} className="text-2xl font-medium md:text-[28px]">Writing</motion.h1>
      <motion.p variants={fade} className={`mt-3 ${muted}`}>Notes on backend systems and AI agents, mostly from things I&apos;ve built.</motion.p>
      <motion.div variants={fade} className={`mt-8 flex flex-wrap gap-2 ${mono}`}>
        <button onClick={() => setTag(null)} className={chip(tag === null)}>all</button>
        {allTags.map((t) => (
          <button key={t} onClick={() => setTag(t === tag ? null : t)} className={chip(t === tag)}>{t}</button>
        ))}
      </motion.div>
      <motion.div variants={fade} className="mt-8 border-t border-border/60 pt-4">
        {list.map((p) => (
          <div key={p.slug} className="grid gap-x-4 md:grid-cols-[1fr_auto] md:items-baseline">
            <PostLine p={p} />
            <span className={`hidden md:block ${mono} ${muted}`}>{p.tags.join(" · ")}</span>
          </div>
        ))}
      </motion.div>
    </Shell>
  );
}

export function Post({ post }: { post: PostT }) {
  const href = useHref();
  const { newer, older } = neighbours(post.slug);
  const toc = post.blocks.flatMap((b) => (b.t === "h2" ? [b.text] : []));
  return (
    <Shell>
      {/* Article stays aligned with the nav; the contents list hangs in the right margin on wide screens. */}
      <div className="relative">
        <div className="min-w-0">
          <motion.header variants={fade}>
            <p className={`${mono} ${muted}`}>{fmtDate(post.date)} · {readingTime(post)} · {post.tags.join(", ")}</p>
            <h1 className="mt-3 text-3xl font-medium leading-tight md:text-4xl">{post.title}</h1>
            <p className={`mt-3 text-lg ${muted}`}>{post.summary}</p>
          </motion.header>
          <motion.article variants={fade} className="mt-10 text-base leading-[1.8]">
            <PostBody
              blocks={post.blocks}
              cls={{
                p: "mt-5",
                h2: "mt-12 scroll-mt-24 text-lg font-medium",
                pre: "mt-5 overflow-x-auto rounded-lg border bg-muted/50 px-4 py-3 font-mono text-[13px] leading-6",
                ul: "mt-5 list-disc space-y-1.5 pl-5 marker:text-muted-foreground",
                quote: `mt-8 border-l-2 border-foreground pl-4 ${muted}`,
                code: "rounded border bg-muted/60 px-1 py-px font-mono text-[0.85em]",
              }}
            />
          </motion.article>
          <motion.nav variants={fade} className="mt-16 grid gap-3 sm:grid-cols-2">
            {[{ p: newer, dir: "← newer" }, { p: older, dir: "older →" }].map(({ p, dir }) =>
              p ? (
                <Link key={dir} href={href(`/writing/${p.slug}`)} className={`rounded-lg border p-4 transition-colors hover:bg-muted/50 ${dir.startsWith("older") ? "sm:text-right" : ""}`}>
                  <p className={`${mono} ${muted}`}>{dir}</p>
                  <p className="mt-1">{p.title}</p>
                </Link>
              ) : (
                <span key={dir} className="hidden sm:block" />
              ),
            )}
          </motion.nav>
        </div>
        {toc.length > 1 && (
          <motion.aside variants={fade} className="absolute inset-y-0 left-full ml-12 hidden w-48 xl:block">
            <div className="sticky top-24">
              <p className={`${mono} uppercase tracking-wider ${muted}`}>On this page</p>
              <ul className="mt-3 space-y-2 text-sm">
                {toc.map((t) => (
                  <li key={t}><a href={`#${slugify(t)}`} className={`${muted} ${hoverLink}`}>{t}</a></li>
                ))}
              </ul>
            </div>
          </motion.aside>
        )}
      </div>
    </Shell>
  );
}
