// Building blocks shared by every page: one centred column, a header, and label/content rows.
// Load animation is CSS (.rise in globals.css) so pages stay server-rendered; --i sets the stagger.
import Image from "next/image";
import Link from "next/link";
import { me } from "@/lib/site";
import LocalTime from "./LocalTime";
import ThemeToggle from "./ThemeToggle";

export const serif = "font-[family-name:var(--font-instrument)]";
export const muted = "text-muted-foreground";
export const accentText = "transition-colors hover:text-orange-600 dark:hover:text-orange-400";
export const accentLink =
  "underline decoration-orange-500/40 underline-offset-4 transition-colors hover:text-orange-600 hover:decoration-orange-500 dark:decoration-orange-400/40 dark:hover:text-orange-400";

/** Style for the nth item in the load-in stagger. */
export const rise = (i: number) => ({ className: "rise", style: { "--i": i } as React.CSSProperties });

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-[100svh] text-[15px] leading-7">
      <div className="mx-auto max-w-[640px] px-6 pb-32 pt-16 md:pt-24">{children}</div>
    </main>
  );
}

export function SiteHeader() {
  return (
    <header {...rise(0)}>
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-4">
          <Image src={me.photo} alt="" width={44} height={44} priority className="h-11 w-11 rounded-full object-cover" />
          <span>
            <span className={`${serif} block text-2xl leading-none`}>{me.name}</span>
            <span className={`block text-sm ${muted}`}>{me.role}</span>
          </span>
        </Link>
        <span className={`flex items-center gap-4 text-sm tabular-nums ${muted}`}>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden />
            {me.city}
            <LocalTime timeZone={me.timeZone} />
          </span>
          <ThemeToggle />
        </span>
      </div>
    </header>
  );
}

/** A labelled section: serif italic label in a left gutter on md+, stacked above on mobile. */
export function Row({ label, i, gap = "space-y-5", children }: { label: string; i: number; gap?: string; children: React.ReactNode }) {
  return (
    <section {...rise(i)}>
      <div className="mt-14 grid gap-y-3 md:grid-cols-[7rem_1fr]">
        <h2 className={`${serif} text-xl italic leading-7 ${muted}`}>{label}</h2>
        <div className={gap}>{children}</div>
      </div>
    </section>
  );
}
