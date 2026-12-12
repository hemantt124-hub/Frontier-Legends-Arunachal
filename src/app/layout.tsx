import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/500.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { hero } from "@/content/approved";

export const metadata: Metadata = {
  title: hero.headline,
  description: hero.subheadline,
  openGraph: { title: hero.headline, description: hero.subheadline, type: "website" },
};

export const viewport: Viewport = { themeColor: "#171916" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
