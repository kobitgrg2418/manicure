import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { ServicesCatalog } from "@/components/services-catalog";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore nails, lashes, makeup, manicure, and pedicure at Nimol Nails and Beauty Studio in Pokhara.",
};

export default function ServicesPage() {
  return (
    <>
      <section aria-labelledby="page-title" className="page-hero">
        <div className="page-shell">
          <p className="eyebrow">The service menu</p>
          <h1 id="page-title">Choose your detail.</h1>
          <p>
            Browse the services, then send a request for the one that feels
            right for you.
          </p>
        </div>
      </section>
      <section aria-label="All services" className="section-pad services-page">
        <div className="page-shell">
          <ServicesCatalog />
          <div className="page-end-link">
            <Link className="button" href="/book">
              Request an appointment <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
