import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

const _inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const _jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title:
    "RFR Objektservice | Professionelle Reinigung & Entrümpelung",
  description:
    "RFR Objektservice - Ihr Partner für professionelle Gebäudereinigung, Entrümpelung und Haushaltsauflösung. Zuverlässig, gründlich und nach DIN-Normen. Jetzt kostenlos anfragen!",
  keywords:
    "Gebäudereinigung, Entrümpelung, Haushaltsauflösung, Reinigung, Objektservice, professionell, DIN-Normen",
};

export const viewport: Viewport = {
  themeColor: "#1a7a9b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
