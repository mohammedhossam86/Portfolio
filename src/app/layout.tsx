import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { siteMetadata } from "@/data";
import MotionProvider from "@/components/providers/MotionProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');}else{document.documentElement.classList.add('dark');}}catch(_){}})();`;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://portfolio-ten-rust-lla33lzdp5.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: siteMetadata.title,
      description: siteMetadata.description,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: siteMetadata.author,
      url: SITE_URL,
      image: `${SITE_URL}/images/profile.jpg`,
      jobTitle: "Backend & AI Software Engineer",
      description: siteMetadata.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Port Said",
        addressCountry: "EG",
      },
      sameAs: [
        "https://github.com/mohammedhossam86",
        "https://gitlab.com/mohammedhossam86",
        "https://www.linkedin.com/in/mohammed-hossam-6705a1302/",
        "https://leetcode.com/u/mohammedhossam86/",
      ],
      knowsAbout: [
        "Backend Engineering",
        "TypeScript",
        "JavaScript",
        "Python",
        "C++",
        "SQL",
        "Node.js",
        "Express",
        "FastAPI",
        "MongoDB",
        "PostgreSQL",
        "Socket.IO",
        "Docker",
        "System Design",
        "REST APIs",
        "LLM Code Evaluation",
      ],
    },
  ],
};

// ─── SEO Metadata ────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteMetadata.title,
  description: siteMetadata.description,
  authors: [{ name: siteMetadata.author }],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: SITE_URL,
    siteName: siteMetadata.title,
    images: [`${SITE_URL}${siteMetadata.ogImage}`],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [`${SITE_URL}${siteMetadata.ogImage}`],
  },
};

// ─── Root Layout ─────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--color-accent-solid)] focus:text-white focus:font-mono focus:text-xs focus:font-semibold focus:shadow-lg"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
