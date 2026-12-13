import type { Metadata, Viewport } from "next";
import { Inter_Tight, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import KonamiChaos from "./components/easter/KonamiChaos";
import ConsoleGreeting from "./components/easter/ConsoleGreeting";
import { GoogleAnalytics } from "@next/third-parties/google";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

const siteDescription =
  "I build terminal tools, mobile apps, web experiments, and the infrastructure behind them. Most of it is open source.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ishaanjindal.tech"),
  title: {
    default: "Ishaan Jindal — Software Developer",
    template: "%s — Ishaan Jindal",
  },
  description: siteDescription,
  authors: [{ name: "Ishaan Jindal", url: "https://ishaanjindal.tech" }],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Ishaan Jindal — Software Developer",
    description: siteDescription,
    url: "https://ishaanjindal.tech",
    siteName: "Ishaan Jindal",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Ishaan Jindal — Software Developer",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ishaan Jindal — Software Developer",
    description: siteDescription,
    images: ["/og.jpg"],
    creator: "@Ishaan1899",
  },
};

const personSchema = {
  "@type": "Person",
  "@id": "https://ishaanjindal.tech/#person",
  name: "Ishaan Jindal",
  url: "https://ishaanjindal.tech",
  image: "https://ishaanjindal.tech/og.jpg",
  jobTitle: "Software Developer",
  description: siteDescription,
  email: "mailto:ishaanjindal2006@gmail.com",
  knowsAbout: [
    "Software development",
    "Systems programming",
    "Go",
    "TypeScript",
    "Docker",
    "Kubernetes",
    "Terraform",
    "Linux",
  ],
  sameAs: [
    "https://github.com/ishaan-jindal",
    "https://linkedin.com/in/jindal-ishaan",
    "https://x.com/Ishaan1899",
  ],
};

const websiteSchema = {
  "@type": "WebSite",
  "@id": "https://ishaanjindal.tech/#website",
  url: "https://ishaanjindal.tech",
  name: "Ishaan Jindal",
  inLanguage: "en",
  author: { "@id": "https://ishaanjindal.tech/#person" },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    websiteSchema,
    {
      "@type": "ProfilePage",
      "@id": "https://ishaanjindal.tech/#profile",
      url: "https://ishaanjindal.tech",
      mainEntity: { "@id": "https://ishaanjindal.tech/#person" },
      isPartOf: { "@id": "https://ishaanjindal.tech/#website" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${interTight.variable} ${geistMono.variable} antialiased relative min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
        />

        <Header />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <main id="main-content" className="flex-1 flex flex-col">
          {children}
        </main>
        <KonamiChaos />
        <ConsoleGreeting />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
