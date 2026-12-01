import type { Metadata, Viewport } from "next";
import { archivo, plexMono } from "@/fonts";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { brand, contact } from "@/data/site";
import { siteUrl } from "@/lib/siteUrl";
import "./globals.css";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live domain when deploying (used for social preview image URLs).
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "NEFRANDO — Digital Product Builder & Creative Entrepreneur",
  description:
    "Nefrando is a digital product builder, developer, and creative entrepreneur who turns ideas into useful products, systems, and stories.",
  icons: { icon: "/images/branding/nefrando-mark.png" },
  openGraph: {
    title: "NEFRANDO — Digital Product Builder & Creative Entrepreneur",
    description:
      "Digital products, applications, creative projects and business systems built by Nefrando.",
    type: "website",
    images: [{ url: "/images/og/home.png", width: 1200, height: 630, alt: "NEFRANDO — Building digital products & creative solutions" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og/home.png"] },
};

export const viewport: Viewport = {
  themeColor: "#20201F",
};

// Structured data for search engines, built only from facts in site.ts.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nefrando",
  url: siteUrl,
  jobTitle: brand.positioning,
  ...(contact.email && { email: `mailto:${contact.email}` }),
  sameAs: [contact.githubUrl, contact.linkedinUrl, contact.instagramUrl].filter(Boolean),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="bg-charcoal text-cream antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <MotionProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
