import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { muted } from "./ui";

/** One line per post: title on the left, date on the right. */
export default function PostList({ posts, date }: { posts: PostMeta[]; date: (d: string) => string }) {
  return (
    <>
      {posts.map((p) => (
        <Link key={p.slug} href={`/writing/${p.slug}`} className="group flex justify-between gap-4">
          <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:text-orange-600 group-hover:decoration-orange-500/60 dark:group-hover:text-orange-400">
            {p.title}
            {p.draft && <span className={`ml-2 text-xs ${muted}`}>draft</span>}
          </span>
          <span className={`shrink-0 tabular-nums ${muted}`}>{date(p.date)}</span>
        </Link>
      ))}
    </>
  );
}
