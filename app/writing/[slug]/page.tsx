import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { accentText, muted, Page, rise, serif, SiteHeader } from "@/components/site/ui";
import { fmtDate, getNeighbours, getPost, getPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const { title, summary, date, tags } = post.meta;
  return {
    title,
    description: summary,
    openGraph: { type: "article", title, description: summary, publishedTime: date, tags },
    twitter: { card: "summary", title, description: summary },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { newer, older } = await getNeighbours(slug);
  const next = older ?? newer;
  const { meta } = post;

  return (
    <Page>
      <SiteHeader />
      <article {...rise(1)}>
        <div className="mt-16">
          <h1 className={`${serif} text-4xl leading-tight`}>{meta.title}</h1>
          <p className={`mt-2 text-sm ${muted}`}>
            <time dateTime={meta.date}>{fmtDate(meta.date)}</time> · {meta.readingTime}
            {meta.draft && " · draft (hidden in production)"}
          </p>
          <div className="mt-8">{post.content}</div>
        </div>
      </article>
      <nav {...rise(2)}>
        <div className={`mt-16 flex justify-between gap-6 border-t pt-6 text-sm ${muted}`}>
          <Link href="/writing" className={accentText}>← All writing</Link>
          {next && <Link href={`/writing/${next.slug}`} className={`text-right ${accentText}`}>{next.title} →</Link>}
        </div>
      </nav>
    </Page>
  );
}
