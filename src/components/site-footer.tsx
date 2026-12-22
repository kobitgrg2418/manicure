import Link from "next/link";
import { Suspense } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { CurrentYear } from "@/components/current-year";
import {
  businessDetails,
  mapsUrl,
  socialLinks,
  whatsappUrl,
} from "@/config/site";

const pageLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  { href: "/find-us", label: "Find us" },
  { href: "/book", label: "Book" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-grid">
        <div className="footer-brand">
          <Link href="/" className="footer-wordmark">
            Nimol
          </Link>
          <p>
            Nails and beauty services in Pokhara, with booking by WhatsApp.
          </p>
          <Link className="button button-cream" href="/book">
            Book appointment <ArrowIcon />
          </Link>
        </div>

        <nav aria-label="Footer pages" className="footer-column">
          <h2>Explore</h2>
          {pageLinks.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Footer services" className="footer-column">
          <h2>Services</h2>
          {businessDetails.services.map((service) => (
            <Link
              href={`/services#${service.slug}`}
              key={service.slug}
            >
              {service.name}
            </Link>
          ))}
        </nav>

        <div className="footer-column footer-contact">
          <h2>Find us</h2>
          <a href={mapsUrl} rel="noreferrer" target="_blank">
            {businessDetails.address.street}, {businessDetails.address.locality}
          </a>
          <a href={`tel:${businessDetails.telephone}`}>
            {businessDetails.phone}
          </a>
          <a href={whatsappUrl} rel="noreferrer" target="_blank">
            WhatsApp
          </a>
          <div className="footer-socials">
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
      <div className="page-shell footer-bottom">
        <span>{businessDetails.name}</span>
        <span>
          © <Suspense fallback={null}><CurrentYear /></Suspense>
        </span>
      </div>
    </footer>
  );
}

export function MobileActionBar() {
  return (
    <nav aria-label="Quick contact actions" className="mobile-action-bar">
      <a href={`tel:${businessDetails.telephone}`}>Call</a>
      <a href={whatsappUrl} rel="noreferrer" target="_blank">
        WhatsApp
      </a>
      <Link href="/book">Book</Link>
    </nav>
  );
}
