import type { ReactNode } from "react";
import { DM_Sans, Instrument_Sans, Newsreader } from "next/font/google";
import "./tool-styles.css";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", preload: false, display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", preload: false, display: "swap" });
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans", preload: false, display: "swap" });

/** Base styles for the internal tools (admin, review and county workspaces). Public pages use app/_site instead. */
export function ToolStyles({ children }: { children: ReactNode }) {
  return <div className={`tool-base ${dmSans.variable} ${newsreader.variable} ${instrumentSans.variable}`}>{children}</div>;
}
