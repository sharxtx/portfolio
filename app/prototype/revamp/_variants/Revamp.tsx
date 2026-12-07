"use client";
import { MotionConfig } from "framer-motion";
import PrototypeSwitcher from "@/components/prototype/PrototypeSwitcher";
import { posts } from "../_posts";
import { VariantProvider } from "../_shared";
import * as A from "./VariantA";
import * as A1 from "./VariantA1";
import * as A2 from "./VariantA2";
import * as A3 from "./VariantA3";

export type Page = { kind: "home" } | { kind: "writing" } | { kind: "post"; slug: string };

const variants = [
  { key: "A", ...A },
  { key: "A1", ...A1 },
  { key: "A2", ...A2 },
  { key: "A3", ...A3 },
];

export default function Revamp({ variant, page }: { variant: string; page: Page }) {
  const v = variants.find((x) => x.key === variant) ?? variants[0];
  const post = page.kind === "post" ? posts.find((p) => p.slug === page.slug) : undefined;
  return (
    // reducedMotion="user": honour the OS "reduce motion" setting across every variant
    <MotionConfig reducedMotion="user">
      <VariantProvider value={v.key}>
        {page.kind === "home" && <v.Home key={v.key} />}
        {page.kind === "writing" && <v.Writing key={v.key} />}
        {post && <v.Post key={`${v.key}-${post.slug}`} post={post} />}
      </VariantProvider>
      <PrototypeSwitcher variants={variants.map(({ key, name }) => ({ key, name }))} current={v.key} />
    </MotionConfig>
  );
}
