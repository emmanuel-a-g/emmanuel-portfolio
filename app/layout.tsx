import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/json-ld";
import { jsonLd, personSchema, websiteSchema } from "@/lib/seo";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emmanuelgarcia.dev"),
  title: "Emmanuel Garcia - Full Stack Developer in El Paso, TX",
  description:
    "Emmanuel Garcia is a full-stack software and app developer in El Paso, TX. He builds websites and mobile apps with React, Vue, Next.js, and Node.js, and is open to new opportunities.",
  keywords: [
    "Emmanuel Garcia",
    "El Paso, TX",
    "Full Stack Developer",
    "Software Engineer",
    "App Developer",
    "React",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Emmanuel Garcia" }],
  creator: "Emmanuel Garcia",
  icons: {
    icon: "/favicon.ico", // place favicon.ico in public/
    shortcut: "/favicon.png", // optional alternative
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://emmanuelgarcia.dev",
    title: "Emmanuel Garcia - Full Stack Developer in El Paso, TX",
    description:
      "Emmanuel Garcia is a full-stack software and app developer in El Paso, TX. He builds websites and mobile apps with React, Vue, Next.js, and Node.js, and is open to new opportunities.",
    siteName: "Emmanuel Garcia Portfolio",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 1200,
        alt: "Emmanuel Garcia — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emmanuel Garcia - Full Stack Developer in El Paso, TX",
    description:
      "Emmanuel Garcia is a full-stack software and app developer in El Paso, TX. He builds websites and mobile apps with React, Vue, Next.js, and Node.js, and is open to new opportunities.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <JsonLd data={jsonLd([personSchema(), websiteSchema()])} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          storageKey="palette"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
