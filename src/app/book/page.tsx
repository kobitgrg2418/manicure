import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { BookingForm } from "@/components/booking-form";
import { businessDetails } from "@/config/site";

export const metadata: Metadata = {
  title: "Book an appointment",
  description:
    "Send an appointment request to Nimol Nails and Beauty Studio in Pokhara.",
};

async function BookingContent({
  searchParams,
}: {
  searchParams: PageProps<"/book">["searchParams"];
}) {
  const params = await searchParams;
  const requestedService = params.service;
  const service = businessDetails.services.find(
    (item) =>
      typeof requestedService === "string" &&
      item.slug === requestedService,
  );

  return <BookingForm initialService={service?.name ?? ""} />;
}

export default function BookPage(props: PageProps<"/book">) {
  return (
    <>
      <section aria-labelledby="page-title" className="page-hero">
        <div className="page-shell">
          <p className="eyebrow">Your appointment</p>
          <h1 id="page-title">Let’s find a time for you.</h1>
          <p>
            Share your preferred service, date, and time. We will confirm with
            you on WhatsApp.
          </p>
        </div>
      </section>
      <section className="section-pad booking-page">
        <div className="page-shell booking-page-grid">
          <div className="booking-page-intro">
            <p className="eyebrow">Nimol Nails and Beauty Studio</p>
            <h2>Send a request.</h2>
            <p>
              This is a request, not a confirmed appointment. The studio will
              reply to confirm with you.
            </p>
            <a href={`tel:${businessDetails.telephone}`}>
              Prefer to call? {businessDetails.phone} <ArrowIcon />
            </a>
          </div>
          <Suspense
            fallback={
              <div aria-busy="true" className="booking-card">
                <p>Loading booking form…</p>
              </div>
            }
          >
            <BookingContent searchParams={props.searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
