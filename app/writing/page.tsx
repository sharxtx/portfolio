import type { Metadata } from "next";
import { muted, Page, rise, Row, SiteHeader } from "@/components/site/ui";
import PostList from "@/components/site/PostList";
import { fmtDayMonth, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on backend systems and AI agents, mostly from things I've built.",
};

export default async function Writing() {
  const posts = await getPosts();
  const years = Array.from(new Set(posts.map((p) => p.date.slice(0, 4))));
  return (
    <Page>
      <SiteHeader />
      <p {...rise(1)}>
        <span className={`mt-10 block ${muted}`}>
          Notes on backend systems and AI agents, mostly from things I&apos;ve built.
          {posts.length === 0 && " The first one is on its way."}
        </span>
      </p>
      {years.map((y, n) => (
        <Row key={y} label={y} i={n + 2} gap="space-y-2">
          <PostList posts={posts.filter((p) => p.date.startsWith(y))} date={fmtDayMonth} />
        </Row>
      ))}
    </Page>
  );
}
