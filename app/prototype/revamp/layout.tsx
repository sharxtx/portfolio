// PROTOTYPE — wraps every /prototype/revamp route (home, writing index, post). Dev only.
import { notFound } from "next/navigation";
import { Instrument_Serif } from "next/font/google";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });

export default function RevampLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return <div className={instrument.variable}>{children}</div>;
}
