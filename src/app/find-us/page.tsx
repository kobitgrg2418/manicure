import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import {
  businessDetails,
  directionsUrl,
  mapsUrl,
  socialLinks,
  whatsappUrl,
} from "@/config/site";

export const metadata: Metadata = {
  title: "Find us",
  description:
    "Find Nimol Nails and Beauty Studio at Sundar Marg, Mandi Gali, Pokhara.",
};

export default function FindUsPage() {
  return (
    <>
      <section aria-labelledby="page-title" className="page-hero">
        <div className="page-shell">
          <p className="eyebrow">Visit or get in touch</p>
          <h1 id="page-title">Find your way to Nimol.</h1>
          <p>
            We are at {businessDetails.address.street},{" "}
            {businessDetails.address.locality}.
          </p>
        </div>
      </section>
      <section className="section-pad find-us-section">
        <div className="page-shell find-us-grid">
          <div className="find-us-card find-us-address">
            <p className="eyebrow">Address</p>
            <address>
              {businessDetails.address.street}
              <br />
              {businessDetails.address.locality},{" "}
              {businessDetails.address.country}
            </address>
            <div className="find-us-map-actions">
              <a
                className="button"
                href={mapsUrl}
                rel="noreferrer"
                target="_blank"
              >
                Open Google Maps <ArrowIcon />
              </a>
              <a
                className="text-link"
                href={directionsUrl}
                rel="noreferrer"
                target="_blank"
              >
                Directions <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="find-us-card">
            <p className="eyebrow">Get in touch</p>
            <a
              className="find-us-phone"
              href={`tel:${businessDetails.telephone}`}
            >
              {businessDetails.phone}
            </a>
            <div className="find-us-contact-actions">
              <a
                className="button"
                href={whatsappUrl}
                rel="noreferrer"
                target="_blank"
              >
                WhatsApp <ArrowIcon />
              </a>
              <a
                className="text-link"
                href={`tel:${businessDetails.telephone}`}
              >
                Call the studio <ArrowIcon />
              </a>
            </div>
            <div className="social-links">
              <span className="eyebrow">Social links</span>
              {socialLinks.map((social) => (
                <a
                  aria-label={social.ariaLabel}
                  href={social.href}
                  key={social.label}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="page-cta">
        <div className="page-shell page-cta-inner">
          <p>We will confirm your appointment request with you.</p>
          <Link className="button button-cream" href="/book">
            Book appointment <ArrowIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
