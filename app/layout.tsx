import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Fraunces, Space_Mono } from "next/font/google";
import { site } from "@/config/site.config";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
};

export const viewport: Viewport = {
  themeColor: site.theme.paper,
};

// Theme tokens from config become CSS variables on <html>.
const themeVars = {
  "--paper": site.theme.paper,
  "--paper-dark": site.theme.paperDark,
  "--ink": site.theme.ink,
  "--orange": site.theme.orange,
  "--orange-light": site.theme.orangeLight,
  "--green": site.theme.green,
  "--photo-gray": site.theme.photoPlaceholder,
  "--menu-rule": site.theme.menuRule,
  "--shadow-offset": site.theme.shadowOffset,
} as CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${spaceMono.variable}`} style={themeVars}>
      <body>{children}</body>
    </html>
  );
}
