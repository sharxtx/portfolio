// PROTOTYPE — throwaway. Full-page redesigns of the portfolio on real content, switchable via
// ?variant=A|A1|A2|A3 (or ← / → keys). The real Header/Footer hide themselves on /prototype/*.
// Round 5 — builds on round 4's winner, A "Columns". Each iteration changes one thing, so they can be mixed.
// Each has three pages: home (here), /writing and /writing/[slug].
//   A   Columns   — round 4 baseline, for comparison
//   A1  Detail    — work rows expand (highlights + stack), project stack and links, post summaries, toolbox
//   A2  Character — photo, serif name, local time, one accent colour, serif italic labels
//   A3  Gutter    — sticky section labels, writing first; posts put meta + live contents list in the gutter
// Earlier rounds are parked in ./_round1 … ./_round4.
import Revamp from "./_variants/Revamp";

export default async function RevampHome({ searchParams }: { searchParams: Promise<{ variant?: string }> }) {
  const { variant = "A" } = await searchParams;
  return <Revamp variant={variant.toUpperCase()} page={{ kind: "home" }} />;
}
