"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/** A small dot: filled in light mode, hollow in dark. */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`h-3.5 w-3.5 shrink-0 rounded-full border border-foreground/70 transition-colors duration-300 ${isDark ? "bg-transparent hover:bg-foreground" : "bg-foreground hover:bg-transparent"}`}
    />
  );
}
