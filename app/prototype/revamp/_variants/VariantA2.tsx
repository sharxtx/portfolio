"use client";
// PROTOTYPE — Round 5, A2 "Character": A's layout and content, with more personality.
//   · Small photo, serif name, "Hyderabad · 14:05" local time in the header.
//   · One accent colour (orange), used only on link underlines, hovers and the live-time dot.
//   · Section labels set in serif italic; post titles in serif.
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { experience, me, projects, socials } from "../_data";
import { fmtDate, fmtDayMonth, fmtMonthYear, neighbours, posts, readingTime, year, type Post as PostT } from "../_posts";
import { PostBody, ThemeDot, useHref, useLocalTime } from "../_shared";
import { fade, muted, postCls, range, Shell } from "./VariantA";

export const name = "Character";

const serif = { fontFamily: "var(--font-instrument), Georgia, serif" };
const accentLink =
  "underline decoration-orange-500/40 underline-offset-4 transition-colors hover:text-orange-600 hover:decoration-orange-500 dark:decoration-orange-400/40 dark:hover:text-orange-400";
const accentHover = "transition-colors hover:text-orange-600 dark:hover:text-orange-400";

function Top() {
  const href = useHref();
  const time = useLocalTime(me.timeZone);
  return (
    <motion.header variants={fade} className="flex items-center justify-between gap-4">
      <Link href={href()} className="flex items-center gap-4">
        <Image src={me.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" priority />
        <span>
          <span style={serif} className="block text-2xl leading-none">{me.name}</span>
          <span className={`block text-sm ${muted}`}>Backend & agentic AI engineer</span>
        </span>
      </Link>
      <span className={`flex items-center gap-4 text-sm tabular-nums ${muted}`}>
        <span className="hidden items-center gap-2 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
          Hyderabad{time && ` · ${time}`}
        </span>
        <ThemeDot />
      </span>
    </motion.header>
  );
}

function Row({ label, children, gap = "space-y-5" }: { label: string; children: React.ReactNode; gap?: string }) {
  return (
    <motion.section variants={fade} className="mt-14 grid gap-y-3 md:grid-cols-[7rem_1fr]">
      <h2 style={serif} className={`text-xl italic leading-7 ${muted}`}>{label}</h2>
      <div className={gap}>{children}</div>
    </motion.section>
  );
}

function PostRows({ list, date }: { list: PostT[]; date: (d: string) => string }) {
  const href = useHref();
  return (
    <>
      {list.map((p) => (
        <Link key={p.slug} href={href(`/writing/${p.slug}`)} className="group flex justify-between gap-4">
          <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:text-orange-600 group-hover:decoration-orange-500/60 dark:group-hover:text-orange-400">{p.title}</span>
          <span className={`shrink-0 tabular-nums ${muted}`}>{date(p.date)}</span>
        </Link>
      ))}
    </>
  );
}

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
        <p className={`text-sm ${muted}`}>Earlier: {experience.slice(2).map((j) => j.company).join(", ")}.</p>
      </Row>

      <Row label="Projects">
        {projects.filter((p) => p.featured).map((p) => (
          <div key={p.slug}>
            <p className="flex justify-between gap-4">
              <a href={p.live ?? p.code} target="_blank" rel="noreferrer" className={accentLink}>{p.title}</a>
              <span className={`tabular-nums ${muted}`}>{p.year}</span>
            </p>
            <p className={muted}>{p.description}</p>
          </div>
        ))}
        <a href={me.github} target="_blank" rel="noreferrer" className={`block text-sm ${muted} ${accentHover}`}>More on GitHub ↗</a>
      </Row>

      {posts.length > 0 && (
        <Row label="Writing" gap="space-y-2">
          <PostRows list={posts.slice(0, 3)} date={fmtMonthYear} />
          <Link href={href("/writing")} className={`block pt-3 text-sm ${muted} ${accentHover}`}>All writing →</Link>
        </Row>
      )}

      <Row label="Elsewhere">
        <p className={`flex flex-wrap gap-x-5 ${muted}`}>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={accentHover}>{s.label}</a>
          ))}
          <a href={`mailto:${me.email}`} className={accentHover}>Email</a>
          <a href={me.resume} target="_blank" rel="noreferrer" className={accentHover}>Résumé</a>
        </p>
      </Row>
    </Shell>
  );
}

export function Writing() {
  const years = Array.from(new Set(posts.map((p) => year(p.date))));
  return (
    <Shell>
      <Top />
      <motion.p variants={fade} className={`mt-10 ${muted}`}>
        Notes on backend systems and AI agents, mostly from things I&apos;ve built.
      </motion.p>
      {years.map((y) => (
        <Row key={y} label={y} gap="space-y-2">
          <PostRows list={posts.filter((p) => year(p.date) === y)} date={fmtDayMonth} />
        </Row>
      ))}
    </Shell>
  );
}

export function Post({ post }: { post: PostT }) {
  const href = useHref();
  const { newer, older } = neighbours(post.slug);
  const next = older ?? newer;
  return (
    <Shell>
      <Top />
      <motion.article variants={fade} className="mt-16">
        <h1 style={serif} className="text-4xl leading-tight">{post.title}</h1>
        <p className={`mt-2 text-sm ${muted}`}>{fmtDate(post.date)} · {readingTime(post)}</p>
        <div className="mt-8">
          <PostBody
            blocks={post.blocks}
            cls={{
              ...postCls,
              h2: "mt-10 text-2xl [font-family:var(--font-instrument),Georgia,serif]",
              quote: "mt-8 border-l-2 border-orange-500/60 pl-4 text-xl italic text-muted-foreground [font-family:var(--font-instrument),Georgia,serif]",
            }}
          />
        </div>
      </motion.article>
      <motion.nav variants={fade} className={`mt-16 flex justify-between gap-6 border-t pt-6 text-sm ${muted}`}>
        <Link href={href("/writing")} className={accentHover}>← All writing</Link>
        {next && <Link href={href(`/writing/${next.slug}`)} className={`text-right ${accentHover}`}>{next.title} →</Link>}
      </motion.nav>
    </Shell>
  );
}
