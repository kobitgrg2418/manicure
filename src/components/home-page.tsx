import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { FaqAccordion } from "@/components/faq-accordion";
import { HeroVideo } from "@/components/hero-video";
import { ReviewCards } from "@/components/review-cards";
import { businessDetails, mapsUrl } from "@/config/site";
import { images } from "@/config/images";

function BookingStepIcon({ step }: { step: number }) {
  if (step === 1) {
    return (
      <svg aria-hidden="true" fill="none" viewBox="0 0 32 32">
        <path d="M9 7h14v18H9zM13 12h6M13 17h6" />
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg aria-hidden="true" fill="none" viewBox="0 0 32 32">
        <path d="M7 8h18v13H15l-6 4v-4H7zM12 13h8" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 32 32">
      <path d="m8 17 5 5L24 10" />
      <circle cx="16" cy="16" r="12" />
    </svg>
  );
}

export default function HomePage() {
  const servicePreview = businessDetails.services.slice(0, 3);

  return (
    <>
      <section aria-labelledby="home-title" className="hero" id="home-hero">
        <div aria-hidden="true" className="hero-media">
          <HeroVideo />
          <div className="hero-shade" />
        </div>

        <div className="hero-content page-shell">
          <div className="hero-copy">
            <p className="eyebrow">Nails and beauty · Pokhara</p>
            <p className="hero-description">A little space for you.</p>
            <div className="hero-actions">
              <Link className="button button-cream" href="/book">
                Book appointment <ArrowIcon />
              </Link>
              <Link className="hero-secondary-link" href="/services">
                Explore services <ArrowIcon />
              </Link>
            </div>
            <p className="hero-location">
              {businessDetails.address.street}, {businessDetails.address.locality}
            </p>
          </div>
          <h1 className="hero-wordmark" id="home-title">
            NIMOL
          </h1>
        </div>
      </section>

      <section aria-labelledby="services-preview-title" className="section-pad">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The service menu</p>
              <h2 id="services-preview-title">A detail for your day.</h2>
            </div>
            <Link className="text-link" href="/services">
              View all services <ArrowIcon />
            </Link>
          </div>
          <div className="service-preview-grid">
            {servicePreview.map((service, index) => {
              const photo = images.servicePhotos[service.slug];
              return (
                <Link
                  className="service-preview-card"
                  href={`/services#${service.slug}`}
                  key={service.slug}
                >
                  <div className="service-preview-image">
                    <Image
                      alt={photo.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 680px) 86vw, 30vw"
                      src={photo.src}
                    />
                  </div>
                  <div className="service-preview-copy">
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <span className="text-link">
                      Explore <ArrowIcon />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="booking-steps-title"
        className="booking-steps section-pad"
      >
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Simple from the start</p>
              <h2 id="booking-steps-title">How booking works.</h2>
            </div>
            <p>Three clear steps, with confirmation directly from the studio.</p>
          </div>
          <ol className="booking-steps-grid">
            <li>
              <span className="step-number">1</span>
              <span className="step-icon">
                <BookingStepIcon step={1} />
              </span>
              <h3>Choose a service</h3>
              <p>Pick from nails, lashes, makeup, manicure, or pedicure.</p>
            </li>
            <li>
              <span className="step-number">2</span>
              <span className="step-icon">
                <BookingStepIcon step={2} />
              </span>
              <h3>Send your request</h3>
              <p>Share your preferred date and time through WhatsApp.</p>
            </li>
            <li>
              <span className="step-number">3</span>
              <span className="step-icon">
                <BookingStepIcon step={3} />
              </span>
              <h3>We confirm with you</h3>
              <p>The studio will reply directly to confirm your request.</p>
            </li>
          </ol>
        </div>
      </section>

      <section aria-labelledby="studio-preview-title" className="section-pad">
        <div className="page-shell studio-preview">
          <div className="studio-preview-image">
            <Image
              alt="Manicure treatment in progress"
              fill
              sizes="(max-width: 680px) 100vw, 50vw"
              src={images.servicePhotos.manicure.src}
            />
          </div>
          <div className="studio-preview-copy">
            <p className="eyebrow">The studio</p>
            <h2 id="studio-preview-title">A little care, close to home.</h2>
            <p>
              Nimol Nails and Beauty Studio is in Pokhara. Explore the photo
              gallery and find out more about the studio.
            </p>
            <Link className="text-link" href="/studio">
              Visit the studio page <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="faq-title"
        className="faq-section section-pad"
        id="faq"
      >
        <div className="page-shell faq-grid">
          <div className="faq-intro">
            <p className="eyebrow">Good to know</p>
            <h2 id="faq-title">A few helpful answers.</h2>
            <p>
              Need something else? Send us a message and we will help.
            </p>
            <Link className="text-link" href="/find-us">
              Contact the studio <ArrowIcon />
            </Link>
          </div>
          <FaqAccordion />
        </div>
      </section>

      <section
        aria-labelledby="reviews-title"
        className="review-section section-pad"
      >
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Client voices</p>
              <h2 id="reviews-title">What our clients say.</h2>
            </div>
            <p>Sample copy for review layout preview.</p>
          </div>
          <ReviewCards />
        </div>
      </section>

      <section aria-labelledby="find-us-preview-title" className="section-pad">
        <div className="page-shell find-us-preview">
          <div>
            <p className="eyebrow">Find us in Pokhara</p>
            <h2 id="find-us-preview-title">Come see us.</h2>
            <address>
              {businessDetails.address.street}
              <br />
              {businessDetails.address.locality}, {businessDetails.address.country}
            </address>
          </div>
          <div className="find-us-preview-actions">
            <a className="text-link" href={mapsUrl}>
              Find the address on Google Maps <ArrowIcon />
            </a>
            <Link className="text-link" href="/find-us">
              View all contact details <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-book-title" className="home-book-cta">
        <div className="page-shell home-book-cta-inner">
          <p className="eyebrow">Your next visit</p>
          <h2 id="home-book-title">Ready when you are.</h2>
          <p>Send an appointment request and we will confirm with you.</p>
          <Link className="button button-cream" href="/book">
            Book appointment <ArrowIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
