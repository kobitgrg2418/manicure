import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import SalonHome from "@/components/salon-home";
import { images } from "@/config/images";
import { businessDetails } from "@/config/site";

const publicDirectory = join(process.cwd(), "public");
const heroVideoPath = join(publicDirectory, images.heroVideo);
const heroPosterPath = join(
  publicDirectory,
  images.heroPoster.src.replace(/^\/+/, ""),
);
const heroVideoSize = existsSync(heroVideoPath)
  ? statSync(heroVideoPath).size
  : 0;
const maximumHeroVideoSize = 12 * 1024 * 1024;
const heroMedia = {
  videoAvailable: heroVideoSize > 0 && heroVideoSize <= maximumHeroVideoSize,
  videoTooLarge: heroVideoSize > maximumHeroVideoSize,
  posterAvailable: existsSync(heroPosterPath),
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: businessDetails.name,
  telephone: businessDetails.telephone,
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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SalonHome heroMedia={heroMedia} />
    </>
  );
}
