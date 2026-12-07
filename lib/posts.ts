// Blog posts live in content/posts/<slug>.mdx with frontmatter:
//   title, date (YYYY-MM-DD), summary, tags (optional list), draft (optional, true = dev only)
// Server-only: reads the filesystem at build time.
import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/site/mdx";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  readingTime: string;
};

type Frontmatter = { title?: string; date?: string | Date; summary?: string; tags?: string[]; draft?: boolean };

const DIR = path.join(process.cwd(), "content", "posts");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const showDrafts = process.env.NODE_ENV !== "production";

const load = cache(async (slug: string) => {
  const source = await fs.readFile(path.join(DIR, `${slug}.mdx`), "utf8");
  const { content, frontmatter: fm } = await compileMDX<Frontmatter>({
    source,
    components: mdxComponents,
    options: { parseFrontmatter: true },
  });
  if (!fm.title || !fm.date || !fm.summary) {
    throw new Error(`content/posts/${slug}.mdx: frontmatter needs title, date and summary`);
  }
  // YAML turns an unquoted 2026-11-24 into a Date; keep it as a plain string.
  const date = fm.date instanceof Date ? fm.date.toISOString().slice(0, 10) : String(fm.date);
  const body = source.replace(/^---[\s\S]*?---/, "");
  const words = body.split(/\s+/).filter(Boolean).length;
  const meta: PostMeta = {
    slug,
    title: fm.title,
    date,
    summary: fm.summary,
    tags: fm.tags ?? [],
    draft: fm.draft === true,
    readingTime: `${Math.max(1, Math.round(words / 220))} min read`,
  };
  return { meta, content };
});

/** All visible posts, newest first. Drafts are included only in development. */
export const getPosts = cache(async (): Promise<PostMeta[]> => {
  const files = await fs.readdir(DIR).catch(() => [] as string[]);
  const slugs = files.filter((f) => f.endsWith(".mdx")).map((f) => f.slice(0, -4)).filter((s) => SLUG.test(s));
  const posts = await Promise.all(slugs.map(async (s) => (await load(s)).meta));
  return posts.filter((p) => showDrafts || !p.draft).sort((a, b) => b.date.localeCompare(a.date));
});

export async function getPost(slug: string) {
  if (!SLUG.test(slug)) return null;
  try {
    const post = await load(slug);
    return post.meta.draft && !showDrafts ? null : post;
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw e;
  }
}

/** Newer and older neighbours of a post, for "next" links. */
export async function getNeighbours(slug: string) {
  const posts = await getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  return { newer: posts[i - 1], older: posts[i + 1] };
}

// Dates are formatted in UTC so every render produces the same string.
const fmt = (opts: Intl.DateTimeFormatOptions) => (d: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts })
    .format(new Date(`${d}T00:00:00Z`))
    .replace("Sept", "Sep");
export const fmtDate = fmt({ day: "numeric", month: "short", year: "numeric" }); // 24 Nov 2026
export const fmtDayMonth = fmt({ day: "numeric", month: "short" }); // 24 Nov
export const fmtMonthYear = fmt({ month: "short", year: "numeric" }); // Nov 2026
