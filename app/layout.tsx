import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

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

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emmanuelgarcia.dev"),
  title: "Emmanuel Garcia - Full Stack Developer",
  description:
    "Professional portfolio of Emmanuel Garcia, a full-stack web developer from El Paso, TX, specializing in modern web technologies like React, Vue, Next.js, and Node.js. Open to new opportunities",
  keywords: [
    "Emmanuel Garcia",
    "El Paso, TX",
    "Full Stack Developer",
    "Software Engineer",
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
    title: "Emmanuel Garcia - Full Stack Developer",
    description:
      "Professional portfolio of Emmanuel Garcia, a full stack software developer from El Paso, TX.",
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
    title: "Emmanuel Garcia - Full Stack Developer",
    description:
      "Professional portfolio of Emmanuel Garcia, a full stack software developer from El Paso, TX.",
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
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} dark`}
      suppressHydrationWarning
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
