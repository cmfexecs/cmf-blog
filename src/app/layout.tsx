import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://blog.chicanomusicfestival.com";

const siteDescription =
  "Updates, dispatches, and behind-the-scenes news from the Chicano Music Festival — celebrating and elevating Chicano culture through music, art, and community.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chicano Music Festival | Updates",
    template: "%s | Chicano Music Festival",
  },
  description: siteDescription,
  keywords: [
    "Chicano Music Festival",
    "CMF",
    "Chicano culture",
    "lowriders",
    "Aztec dancers",
    "mariachi",
    "San Diego",
    "Chicano hip hop",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "Chicano Music Festival — Updates",
    type: "website",
    images: [{ url: "/cmf-logo.jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/cmf-logo.jpeg"],
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Chicano Music Festival — Updates",
  url: siteUrl,
  description: siteDescription,
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "Chicano Music Festival",
    url: "https://chicanomusicfestival.com",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
