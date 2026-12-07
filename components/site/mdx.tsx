// How MDX elements render inside a post. Plain server components, no client JS.
import type { MDXComponents } from "mdx/types";

const serif = "font-[family-name:var(--font-instrument)]";

export const mdxComponents: MDXComponents = {
  p: (props) => <p className="mt-5" {...props} />,
  h2: (props) => <h2 className={`mt-10 text-2xl ${serif}`} {...props} />,
  h3: (props) => <h3 className="mt-8 font-medium" {...props} />,
  a: ({ href = "", ...props }) => (
    <a
      href={href}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
      className="underline decoration-orange-500/40 underline-offset-4 transition-colors hover:text-orange-600 hover:decoration-orange-500 dark:decoration-orange-400/40 dark:hover:text-orange-400"
      {...props}
    />
  ),
  ul: (props) => <ul className="mt-5 list-disc space-y-1 pl-5 marker:text-muted-foreground" {...props} />,
  ol: (props) => <ol className="mt-5 list-decimal space-y-1 pl-5 marker:text-muted-foreground" {...props} />,
  blockquote: (props) => (
    <blockquote className={`mt-8 border-l-2 border-orange-500/60 pl-4 text-xl italic text-muted-foreground ${serif} [&>p]:mt-0`} {...props} />
  ),
  // Inline code gets a chip; code inside <pre> is reset by the pre styles below.
  code: (props) => <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]" {...props} />,
  pre: (props) => (
    <pre
      className="mt-5 overflow-x-auto rounded-md bg-muted px-4 py-3 font-mono text-[13px] leading-6 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[13px]"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-border" />,
  img: ({ alt = "", ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element -- post images are arbitrary; next/image needs sizes
    <img alt={alt} className="mt-6 rounded-md" {...props} />
  ),
};
