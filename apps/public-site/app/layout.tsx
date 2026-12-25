import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://health.sozorockfoundation.org"),
  title: { default: "SozoRock® Health", template: "%s | SozoRock® Health" },
  description:
    "SozoRock® Health brings licensed care, screenings and health education to rural and underserved communities across New York State.",
  applicationName: "SozoRock Health",
  authors: [{ name: "The SozoRock Foundation, Inc.", url: "https://www.sozorockfoundation.org" }],
  creator: "SozoRock Health",
  publisher: "The SozoRock Foundation, Inc.",
  category: "nonprofit health access",
  icons: {
    icon: [
      { url: "/health-icon.svg", sizes: "any", type: "image/svg+xml" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/health-icon.svg",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  formatDetection: { telephone: false, address: false, email: false },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071D3B",
  colorScheme: "light",
};

// Public pages bring their styles from app/_site; internal tools bring theirs from components/ToolStyles.
export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const language = (await headers()).get("x-sozorock-language") === "es" ? "es" : "en";
  return (
    <html lang={language}>
      <body>{children}</body>
    </html>
  );
}
