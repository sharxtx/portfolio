// PROTOTYPE — writing index for each round-4 variant.
import Revamp from "../_variants/Revamp";

export default async function RevampWriting({ searchParams }: { searchParams: Promise<{ variant?: string }> }) {
  const { variant = "A" } = await searchParams;
  return <Revamp variant={variant.toUpperCase()} page={{ kind: "writing" }} />;
}
