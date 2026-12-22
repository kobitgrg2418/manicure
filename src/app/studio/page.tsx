import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowIcon } from "@/components/arrow-icon";
import { StudioGallery } from "@/components/studio-gallery";
import { businessDetails } from "@/config/site";
import { images } from "@/config/images";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Learn about Nimol Nails and Beauty Studio and browse the photo gallery in Pokhara.",
};

export default function StudioPage() {
  return (
    <>
      <section aria-labelledby="page-title" className="page-hero">
        <div className="page-shell">
          <p className="eyebrow">A little space for you</p>
          <h1 id="page-title">The studio.</h1>
          <p>Nimol Nails and Beauty Studio in Pokhara.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="page-shell studio-story">
          <div className="studio-story-image">
            <Image
              alt="Photo placeholder showing nail care"
              fill
              sizes="(max-width: 680px) 100vw, 50vw"
              src={images.servicePhotos.nails.src}
            />
            <span className="photo-placeholder-tag">Photo placeholder</span>
          </div>
          <div>
            <p className="eyebrow">Nimol Nails and Beauty Studio</p>
            <h2>A place for nails and beauty care.</h2>
            <p>
              We are at {businessDetails.address.street},{" "}
              {businessDetails.address.locality}. Choose a service and send us
              your preferred time; we will confirm with you directly.
            </p>
            <Link className="text-link" href="/services">
              Explore the services <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="gallery-title"
        className="gallery-section section-pad"
      >
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Studio moments</p>
              <h2 id="gallery-title">A closer look.</h2>
            </div>
            <p>Tap a photo to view it larger.</p>
          </div>
          <StudioGallery />
        </div>
      </section>
      <section className="page-cta">
        <div className="page-shell page-cta-inner">
          <p>Ready to visit?</p>
          <Link className="button button-cream" href="/book">
            Book appointment <ArrowIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
