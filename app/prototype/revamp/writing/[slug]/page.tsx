// PROTOTYPE — single post for each round-4 variant.
import { notFound } from "next/navigation";
import Revamp from "../../_variants/Revamp";
import { posts } from "../../_posts";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ variant?: string }> };

export default async function RevampPost({ params, searchParams }: Props) {
  const [{ slug }, { variant = "A" }] = await Promise.all([params, searchParams]);
  if (!posts.some((p) => p.slug === slug)) notFound();
  return <Revamp variant={variant.toUpperCase()} page={{ kind: "post", slug }} />;
}
