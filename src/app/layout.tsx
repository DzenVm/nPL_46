import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Fraunces, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header/site-header";
import { SiteFooter } from "@/components/site-footer/site-footer";
import { CookieConsent } from "@/components/cookie-consent/cookie-consent";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const dynamic = "force-dynamic";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.titleDefault,
    template: `%s — ${siteConfig.domain}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
    languages: { "pl-PL": "/" },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.titleDefault,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f12",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Game",
    name: "Przeglądarkowa strategia turowa dla jednego gracza",
    description: siteConfig.description,
    genre: "Strategia turowa",
    numberOfPlayers: "1",
    playMode: "SinglePlayer",
    applicationCategory: "Game",
    operatingSystem: "Dowolna przeglądarka internetowa",
    inLanguage: "pl-PL",
    url: siteConfig.url,
  };

  return (
    <html
      lang="pl"
      className={`${fraunces.variable} ${workSans.variable} ${plexMono.variable}`}
    >
      <body>
        <a href="#glowna-tresc" className="skip-link">
          Przejdź do treści
        </a>
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        <main id="glowna-tresc">{children}</main>
        <SiteFooter />
        <CookieConsent nonce={nonce} />
      </body>
    </html>
  );
}
