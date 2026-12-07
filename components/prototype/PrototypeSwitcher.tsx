"use client";
// PROTOTYPE tooling — floating variant switcher. Never renders in production builds.
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";

type Props = { variants: { key: string; name: string }[]; current: string };

export default function PrototypeSwitcher({ variants, current }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const idx = Math.max(0, variants.findIndex((v) => v.key === current));

  const go = useCallback(
    (delta: number) => {
      const next = variants[(idx + delta + variants.length) % variants.length];
      router.replace(`${pathname}?variant=${next.key}`, { scroll: false });
      window.scrollTo({ top: 0 });
    },
    [idx, variants, pathname, router],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  if (process.env.NODE_ENV === "production") return null;

  const v = variants[idx];
  return (
    <div className="fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1 rounded-full border-2 border-yellow-300 bg-neutral-950 p-1 font-mono text-xs text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
      <button onClick={() => go(-1)} className="rounded-full px-3 py-1.5 hover:bg-white/15" aria-label="Previous variant">←</button>
      <span className="min-w-36 px-2 text-center">
        <span className="text-yellow-300">{v.key}</span> ({v.name}) · {idx + 1}/{variants.length}
      </span>
      <button onClick={() => go(1)} className="rounded-full px-3 py-1.5 hover:bg-white/15" aria-label="Next variant">→</button>
    </div>
  );
}
