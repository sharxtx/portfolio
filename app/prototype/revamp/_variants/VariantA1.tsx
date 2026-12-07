"use client";
// PROTOTYPE — Round 5, A1 "Detail": A, with more substance for recruiters, still quiet by default.
//   · Work rows expand on click to show highlights and stack (one open at a time).
//   · Projects show stack and separate code / live links.
//   · Writing rows show each post's summary.
//   · A small "Toolbox" row with the stack in four groups.
// Writing index and post page are unchanged from A.
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience, me, projects, stack } from "../_data";
import { fmtMonthYear, posts } from "../_posts";
import { ease, useHref } from "../_shared";
import { fade, hoverLink, Links, muted, range, Row, Shell, Top, underline } from "./VariantA";

export { Writing, Post } from "./VariantA";
export const name = "Detail";

const small = `text-sm ${muted}`;

export function Home() {
  const href = useHref();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Shell>
      <Top />

      <motion.div variants={fade} className="mt-10 space-y-4">
        <p>{me.pitch}</p>
        <p className={muted}>{me.bio}</p>
      </motion.div>

      <Row label="Work" gap="space-y-4">
        {experience.map((j, i) => {
          const isOpen = open === j.company;
          return (
            <div key={j.company} className={i >= 2 ? "text-[14px]" : undefined}>
              <button
                onClick={() => setOpen(isOpen ? null : j.company)}
                aria-expanded={isOpen}
                className="group w-full text-left"
              >
                <p className="flex justify-between gap-4">
                  <span>
                    {j.company} <span className={muted}>· {j.role}</span>
                    <span className={`ml-2 inline-block text-xs ${muted} transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </span>
                  <span className={`shrink-0 tabular-nums ${muted}`}>{range(j.start, j.end)}</span>
                </p>
                <p className={`${muted} transition-colors group-hover:text-foreground/80`}>{j.summary}</p>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-6 marker:text-muted-foreground">
                      {j.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                    <p className={`mt-3 font-mono text-xs ${muted}`}>{j.stack.join(" · ")}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </Row>

      <Row label="Projects">
        {projects.filter((p) => p.featured).map((p) => (
          <div key={p.slug}>
            <p className="flex justify-between gap-4">
              <span>{p.title}</span>
              <span className={`flex shrink-0 gap-3 ${small}`}>
                {p.code && <a href={p.code} target="_blank" rel="noreferrer" className={hoverLink}>code ↗</a>}
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className={hoverLink}>live ↗</a>}
              </span>
            </p>
            <p className={muted}>{p.description}</p>
            <p className={`mt-1 font-mono text-xs ${muted} opacity-80`}>{p.stack.join(" · ")}</p>
          </div>
        ))}
        <a href={me.github} target="_blank" rel="noreferrer" className={`block ${small} ${hoverLink}`}>More on GitHub ↗</a>
      </Row>

      {posts.length > 0 && (
        <Row label="Writing" gap="space-y-4">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} href={href(`/writing/${p.slug}`)} className="group block">
              <p className="flex justify-between gap-4">
                <span className={underline}>{p.title}</span>
                <span className={`shrink-0 tabular-nums ${muted}`}>{fmtMonthYear(p.date)}</span>
              </p>
              <p className={small}>{p.summary}</p>
            </Link>
          ))}
          <Link href={href("/writing")} className={`block pt-1 ${small} ${hoverLink}`}>All writing →</Link>
        </Row>
      )}

      <Row label="Toolbox" gap="space-y-1">
        {stack.map((g) => (
          <p key={g.group} className="grid grid-cols-[5.5rem_1fr] gap-x-3 text-sm">
            <span>{g.group}</span>
            <span className={muted}>{g.items.join(", ")}</span>
          </p>
        ))}
      </Row>

      <Row label="Elsewhere">
        <Links />
      </Row>
    </Shell>
  );
}
