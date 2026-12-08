import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import { INTRO_SESSION_KEY, SITE_URL } from "@/lib/site";
import { structuredData } from "@/lib/structuredData";
import CommandPalette from "@/components/CommandPalette";
import RevealObserver from "@/components/RevealObserver";

const serif = Bodoni_Moda({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Mohammad Alhawamdeh is a software engineer in Toronto building backend systems, REST APIs, cloud infrastructure on AWS, and full-stack products with Node.js, Next.js and Spring Boot. Claude Certified Architect (Anthropic).";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Mohammad Alhawamdeh | Software Engineer in Toronto",
  description: DESCRIPTION,
  applicationName: "Mohammad Alhawamdeh",
  authors: [{ name: "Mohammad Alhawamdeh", url: SITE_URL }],
  creator: "Mohammad Alhawamdeh",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Mohammad Alhawamdeh | Software Engineer",
    description:
      "Portfolio of Mohammad Alhawamdeh: backend systems, cloud infrastructure and full-stack products, with selected work and résumé.",
    url: "/",
    siteName: "Mohammad Alhawamdeh",
    locale: "en_CA",
    type: "profile",
    firstName: "Mohammad",
    lastName: "Alhawamdeh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Alhawamdeh | Software Engineer",
    description:
      "Backend systems, cloud infrastructure and full-stack products. Toronto, Canada.",
  },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  keywords: [
    "Mohammad Alhawamdeh",
    "Alhawamdeh",
    "Mohammad Alhawamdeh software engineer",
    "Software Engineer Toronto",
    "Backend Engineer",
    "Full-Stack Developer",
    "Node.js",
    "Next.js",
    "AWS",
    "McMaster University",
    "Claude Certified Architect",
    "Anthropic certification",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Hide the intro before first paint for returning visitors. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");try{if(sessionStorage.getItem("${INTRO_SESSION_KEY}")==="seen"||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="off"}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <Intro />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <CommandPalette />
        <RevealObserver />
      </body>
    </html>
  );
}
