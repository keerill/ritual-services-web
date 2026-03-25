import type { Metadata } from "next";
import { Manrope, PT_Serif } from "next/font/google";
import { JsonLd } from "@/components/json-ld/JsonLd";
import {
  getOrganizationJsonLd,
  getWebSiteJsonLd,
} from "@/components/json-ld/organizationSchema";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteConfig } from "@/lib/site";
import "./globals.scss";

const fontHeading = PT_Serif({
  weight: ["400", "700"],
  subsets: ["latin", "cyrillic"],
  variable: "--font-heading",
  display: "swap",
});

const fontBody = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ритуальные услуги в ${siteConfig.city}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${fontHeading.variable} ${fontBody.variable}`}>
      <body>
        <JsonLd data={getOrganizationJsonLd()} />
        <JsonLd data={getWebSiteJsonLd()} />
        <a className="skipLink" href="#main-content">
          К основному содержанию
        </a>
        <SiteHeader />
        <main id="main-content" className="mainShell" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <MobileStickyBar />
      </body>
    </html>
  );
}
