import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Link from "next/link";
import { MobileActionBar, SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { businessDetails, socialLinks } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Nimol Nails and Beauty Studio | Pokhara",
    template: "%s | Nimol Nails and Beauty Studio",
  },
  description:
    "Nails, lashes, makeup, manicure, and pedicure at Nimol Nails and Beauty Studio in Pokhara.",
  openGraph: {
    title: "Nimol Nails and Beauty Studio | Pokhara",
    description:
      "Nails, lashes, makeup, manicure, and pedicure at Sundar Marg, Mandi Gali, Pokhara.",
    siteName: "Nimol Nails and Beauty Studio",
    locale: "en_NP",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: businessDetails.name,
  telephone: businessDetails.telephone,
  sameAs: socialLinks.map((social) => social.href),
  address: {
    "@type": "PostalAddress",
    streetAddress: businessDetails.address.street,
    addressLocality: businessDetails.address.locality,
    addressCountry: businessDetails.address.country,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Beauty services",
    itemListElement: businessDetails.services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
      },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <Link className="skip-link" href="#main-content">
          Skip to content
        </Link>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          type="application/ld+json"
        />
      </body>
    </html>
  );
}
