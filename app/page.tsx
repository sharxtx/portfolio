import Link from "next/link";
import { accentLink, accentText, muted, Page, rise, Row, SiteHeader } from "@/components/site/ui";
import PostList from "@/components/site/PostList";
import { fmtMonthYear, getPosts } from "@/lib/posts";
import { experience, me, projects, socials, yearRange } from "@/lib/site";

export default async function Home() {
  const posts = await getPosts();
  const [current, earlier] = [experience.slice(0, 2), experience.slice(2)];
  let i = 1;

  return (
    <Page>
      <SiteHeader />

      <div {...rise(i++)}>
        <div className="mt-10 space-y-4">
          <p>{me.pitch}</p>
          <p className={muted}>{me.bio}</p>
        </div>
      </div>

      <Row label="Work" i={i++}>
        {current.map((j) => (
          <div key={j.company}>
            <p className="flex justify-between gap-4">
              <span>{j.company} <span className={muted}>· {j.role}</span></span>
              <span className={`shrink-0 tabular-nums ${muted}`}>{yearRange(j.start, j.end)}</span>
            </p>
            <p className={muted}>{j.summary}</p>
          </div>
        ))}
        {earlier.length > 0 && (
          <p className={`text-sm ${muted}`}>Earlier: {earlier.map((j) => j.company).join(", ")}.</p>
        )}
      </Row>

      <Row label="Projects" i={i++}>
        {projects.map((p) => (
          <div key={p.title}>
            <p className="flex justify-between gap-4">
              <a href={p.href} target="_blank" rel="noreferrer" className={accentLink}>{p.title}</a>
              <span className={`tabular-nums ${muted}`}>{p.year}</span>
            </p>
            <p className={muted}>{p.description}</p>
          </div>
        ))}
        <a href={me.github} target="_blank" rel="noreferrer" className={`block text-sm ${muted} ${accentText}`}>More on GitHub ↗</a>
      </Row>

      {posts.length > 0 && (
        <Row label="Writing" i={i++} gap="space-y-2">
          <PostList posts={posts.slice(0, 3)} date={fmtMonthYear} />
          <Link href="/writing" className={`block pt-3 text-sm ${muted} ${accentText}`}>All writing →</Link>
        </Row>
      )}

      <Row label="Elsewhere" i={i++}>
        <p className={`flex flex-wrap gap-x-5 ${muted}`}>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={accentText}>{s.label}</a>
          ))}
          <a href={`mailto:${me.email}`} className={accentText}>Email</a>
          <a href={me.resume} target="_blank" rel="noreferrer" className={accentText}>Résumé</a>
        </p>
      </Row>
    </Page>
  );
}
