import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdSenseLoader from './components/AdSenseLoader';
import CookieConsentBanner from './components/CookieConsentBanner';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Monster Shooter – Free Online Browser Game",
    template: "%s | Monster Shooter",
  },
  description:
    "Play Monster Shooter online free — Play Monster Shooter free online — no download, no account needed. No download, no account needed.",
  keywords: [
    "Monster Shooter",
    "Monster Shooter online",
    "Monster Shooter free",
    "free online game",
    "browser game",
    "casual game",
  ],
  authors: [{ name: "Monster Shooter Team" }],
  creator: "Monster Shooter",
  publisher: "Monster Shooter",
  metadataBase: new URL("https://monstershooter.net"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Monster Shooter",
    title: "Monster Shooter – Free Online Browser Game",
    description:
      "Play Monster Shooter free in your browser — Play Monster Shooter free online — no download, no account needed.",
    url: "https://monstershooter.net",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monster Shooter – Free Online Browser Game",
    description:
      "Play Monster Shooter free online — no download, no account needed. Play free online!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function getPublisherId() {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
  if (!raw) return '';
  return raw.startsWith('ca-pub-') ? raw : `ca-pub-${raw}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = getPublisherId();

  return (
    <html lang="en">
        <head>
        <AdSenseLoader publisherId={publisherId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Monster Shooter",
              url: "https://monstershooter.net",
              description:
                "Play Monster Shooter free online — no download, no account needed.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://monstershooter.net/blog?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Monster Shooter",
              url: "https://monstershooter.net",
              logo: {
                "@type": "ImageObject",
                url: "https://monstershooter.net/og-image.png",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://monstershooter.net/contact",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
