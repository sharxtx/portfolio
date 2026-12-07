"use client";
// PROTOTYPE — tiny hooks shared by the variants. Deliberately no shared layout.
import { useTheme } from "next-themes";
import { createContext, useContext, useEffect, useState } from "react";
import type { Block } from "./_posts";

export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

export function useThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";
  return { mounted, isDark, toggle: () => setTheme(isDark ? "light" : "dark") };
}

/** "14:05" in the given time zone, ticking; empty string until mounted (avoids hydration mismatch). */
export function useLocalTime(timeZone: string) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

// ── Round 4 ──────────────────────────────────────────────────────────────────────────────

/** Internal links keep the current ?variant so the switcher state survives navigation. */
const VariantCtx = createContext("A");
export const VariantProvider = VariantCtx.Provider;
export function useHref() {
  const v = useContext(VariantCtx);
  return (path = "", hash = "") => `/prototype/revamp${path}?variant=${v}${hash}`;
}

export function ThemeDot() {
  const { isDark, toggle, mounted } = useThemeToggle();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`h-3.5 w-3.5 shrink-0 rounded-full border border-foreground/70 transition-colors duration-300 ${mounted && isDark ? "bg-transparent hover:bg-foreground" : "bg-foreground hover:bg-transparent"}`}
    />
  );
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** `backticks` → inline code. Stand-in for MDX in the real build. */
function Inline({ text, code }: { text: string; code?: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((s, i) =>
        s.startsWith("`") ? <code key={i} className={code}>{s.slice(1, -1)}</code> : s,
      )}
    </>
  );
}

export type BodyCls = Partial<Record<"p" | "h2" | "pre" | "ul" | "quote" | "code", string>>;

/** Renders a post's blocks; each variant passes its own typography. h2s get ids for a TOC. */
export function PostBody({ blocks, cls }: { blocks: Block[]; cls: BodyCls }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i} className={cls.p}><Inline text={b.text} code={cls.code} /></p>;
          case "h2":
            return <h2 key={i} id={slugify(b.text)} className={cls.h2}>{b.text}</h2>;
          case "code":
            return <pre key={i} className={cls.pre}><code>{b.text}</code></pre>;
          case "ul":
            return (
              <ul key={i} className={cls.ul}>
                {b.items.map((it) => <li key={it}><Inline text={it} code={cls.code} /></li>)}
              </ul>
            );
          case "quote":
            return <blockquote key={i} className={cls.quote}><Inline text={b.text} code={cls.code} /></blockquote>;
        }
      })}
    </>
  );
}
