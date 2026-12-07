"use client";
// PROTOTYPE — Round 5, A3 "Gutter": A, with the left column doing more work.
//   · Section labels stick in the gutter while you scroll through their section.
//   · Writing moves up to sit right under the intro, with summaries.
//   · Post page: the gutter holds date, reading time, tags and a contents list that
//     highlights the section you're reading. On mobile the gutter stacks above the post.
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { experience, me, projects } from "../_data";
import { fmtDate, fmtDayMonth, neighbours, posts, readingTime, year, type Post as PostT } from "../_posts";
import { PostBody, slugify, useHref } from "../_shared";
import { fade, hoverLink, Links, muted, postCls, range, Shell, Top, underline } from "./VariantA";

export const name = "Gutter";

const small = `text-sm ${muted}`;

function Row({ label, children, gap = "space-y-5" }: { label: React.ReactNode; children: React.ReactNode; gap?: string }) {
  return (
    <motion.section variants={fade} className="mt-14 grid gap-y-3 md:grid-cols-[7rem_1fr]">
      <h2 className={`text-sm leading-7 ${muted} md:sticky md:top-8 md:self-start`}>{label}</h2>
      <div className={gap}>{children}</div>
    </motion.section>
  );
}

function PostEntry({ p, date }: { p: PostT; date: (d: string) => string }) {
  const href = useHref();
  return (
    <Link href={href(`/writing/${p.slug}`)} className="group block">
      <p className="flex justify-between gap-4">
        <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] group-hover:decoration-foreground/40">{p.title}</span>
        <span className={`shrink-0 tabular-nums ${muted}`}>{date(p.date)}</span>
      </p>
      <p className={small}>{p.summary}</p>
    </Link>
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

      {posts.length > 0 && (
        <Row label="Writing" gap="space-y-4">
          {posts.slice(0, 3).map((p) => <PostEntry key={p.slug} p={p} date={fmtDayMonth} />)}
          <Link href={href("/writing")} className={`block ${small} ${hoverLink}`}>All writing →</Link>
        </Row>
      )}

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
        <p className={small}>Earlier: {experience.slice(2).map((j) => j.company).join(", ")}.</p>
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
        <a href={me.github} target="_blank" rel="noreferrer" className={`block ${small} ${hoverLink}`}>More on GitHub ↗</a>
      </Row>

      <Row label="Elsewhere">
        <Links />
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
        <Row key={y} label={y} gap="space-y-5">
          {posts.filter((p) => year(p.date) === y).map((p) => <PostEntry key={p.slug} p={p} date={fmtDayMonth} />)}
        </Row>
      ))}
    </Shell>
  );
}

/** Id of the h2 nearest the top of the viewport. */
function useActiveHeading(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export function Post({ post }: { post: PostT }) {
  const href = useHref();
  const { newer, older } = neighbours(post.slug);
  const next = older ?? newer;
  const [toc] = useState(() => post.blocks.flatMap((b) => (b.t === "h2" ? [{ id: slugify(b.text), text: b.text }] : [])));
  const [ids] = useState(() => toc.map((t) => t.id));
  const active = useActiveHeading(ids);

  return (
    <Shell>
      <Top />
      {/* lg: the grid reaches 6rem left of the column so the contents list has room, while the
          post text still starts at the same 7rem line as the home page's labels (-6 + 11 + 2 = 7). */}
      <motion.div variants={fade} className="mt-14 grid gap-y-6 md:grid-cols-[7rem_1fr] lg:-ml-24 lg:grid-cols-[11rem_1fr] lg:gap-x-8">
        <aside className={`text-sm leading-6 ${muted} md:sticky md:top-8 md:self-start lg:text-right`}>
          <p className="tabular-nums">{fmtDate(post.date)}</p>
          <p>{readingTime(post)}</p>
          <p className="mt-3 flex flex-wrap gap-x-2 md:block">
            {post.tags.map((t) => <span key={t} className="md:block">#{t}</span>)}
          </p>
          {toc.length > 1 && (
            <ul className="mt-8 hidden space-y-1.5 border-r border-border text-right lg:block">
              {toc.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className={`-mr-px block border-r pr-3 text-[13px] leading-5 transition-colors ${active === t.id ? "border-foreground text-foreground" : "border-transparent hover:text-foreground"}`}
                  >
                    {t.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </aside>
        <article className="min-w-0">
          <h1 className="text-xl font-medium leading-snug">{post.title}</h1>
          <p className={`mt-1 ${muted}`}>{post.summary}</p>
          <div className="mt-6 [&_h2]:scroll-mt-8">
            <PostBody blocks={post.blocks} cls={postCls} />
          </div>
          <nav className={`mt-16 flex justify-between gap-6 border-t pt-6 text-sm ${muted}`}>
            <Link href={href("/writing")} className={hoverLink}>← All writing</Link>
            {next && <Link href={href(`/writing/${next.slug}`)} className={`text-right ${hoverLink}`}>{next.title} →</Link>}
          </nav>
        </article>
      </motion.div>
    </Shell>
  );
}
