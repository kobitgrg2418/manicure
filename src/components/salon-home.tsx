"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type MouseEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { images } from "@/config/images";
import {
  businessDetails,
  mapsUrl,
  placeholderLinks,
  placeholders,
} from "@/config/site";
import {
  createWhatsAppBookingUrl,
  type BookingDetails,
} from "@/lib/booking";

type HeroMediaState = {
  videoAvailable: boolean;
  videoTooLarge: boolean;
  posterAvailable: boolean;
};

type SalonService = (typeof businessDetails.services)[number];
type ServiceName = SalonService["name"];

const initialBooking: BookingDetails = {
  name: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  note: "",
};

function getLocalDate() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerMotionPreference() {
  return true;
}

export default function SalonHome({
  heroMedia,
}: {
  heroMedia: HeroMediaState;
}) {
  const pageRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const serviceTriggerRef = useRef<HTMLButtonElement | null>(null);
  const galleryDialogRef = useRef<HTMLDialogElement>(null);
  const galleryCloseRef = useRef<HTMLButtonElement>(null);
  const galleryStartXRef = useRef<number | null>(null);
  const phonePoppedServiceRef = useRef<ServiceName | null>(null);
  const [activeService, setActiveService] = useState<ServiceName | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [mobileBarVisible, setMobileBarVisible] = useState(true);
  const [booking, setBooking] = useState(initialBooking);
  const [error, setError] = useState("");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const [selectedService, setSelectedService] = useState<SalonService | null>(
    null,
  );
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );

  useEffect(() => {
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ autoRaf: false, anchors: true });
    lenisRef.current = lenis;
    const updateScroll = () => ScrollTrigger.update();
    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", updateScroll);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      const sections = pageRef.current?.querySelectorAll<HTMLElement>(
        ".statement-inner, .section-heading, .service-card, .booking-card, .gallery-tile, .about-grid, .contact-grid",
      );
      if (!sections) return;

      gsap.set(sections, { autoAlpha: 0, y: 24 });
      sections.forEach((section) => {
        gsap.to(section, {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      });

      pageRef.current?.querySelectorAll<HTMLElement>(".about-visual img").forEach(
        (image) => {
          gsap.to(image, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: image.closest(".about-visual"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        },
      );
    }, pageRef);

    return () => {
      lenis.off("scroll", updateScroll);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      context.revert();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video || reducedMotion || !heroMedia.videoAvailable) return;

    const keepPlaying = () => {
      if (document.visibilityState === "visible" && video.paused) {
        void video.play().catch(() => undefined);
      }
    };

    video.currentTime = 0;
    void video.play().catch(() => undefined);
    document.addEventListener("visibilitychange", keepPlaying);
    video.addEventListener("canplay", keepPlaying);

    return () => {
      document.removeEventListener("visibilitychange", keepPlaying);
      video.removeEventListener("canplay", keepPlaying);
    };
  }, [heroMedia.videoAvailable, reducedMotion]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedService && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
      dialogCloseRef.current?.focus();
    } else if (!selectedService && dialog.open) {
      dialog.close();
      document.body.style.overflow = "";
      serviceTriggerRef.current?.focus();
    }

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  useEffect(() => {
    const bookingSection = document.getElementById("booking");
    if (!bookingSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => setMobileBarVisible(!entry.isIntersecting),
      { rootMargin: "-20% 0px -55% 0px", threshold: 0 },
    );
    observer.observe(bookingSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = galleryDialogRef.current;
    if (!dialog) return;

    if (galleryIndex !== null && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
      galleryCloseRef.current?.focus();
    } else if (galleryIndex === null && dialog.open) {
      dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    };
  }, [galleryIndex]);

  function updateField(field: keyof BookingDetails, value: string) {
    setBooking((current) => ({ ...current, [field]: value }));
    setError("");
    setWhatsAppUrl("");
  }

  function openService(
    service: SalonService,
    event: MouseEvent<HTMLButtonElement>,
  ) {
    serviceTriggerRef.current = event.currentTarget;
    setSelectedService(service);
  }

  function closeServiceFromBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) setSelectedService(null);
  }

  function popServiceCard(card: HTMLButtonElement, serviceName: ServiceName) {
    if (reducedMotion) {
      setActiveService(serviceName);
      return;
    }

    setActiveService(serviceName);
    gsap.killTweensOf(card);
    gsap.to(card, {
      y: -8,
      scale: 1.055,
      rotate: 0.6,
      boxShadow: "0 24px 55px rgba(46, 36, 34, 0.24)",
      duration: 0.48,
      ease: "back.out(1.7)",
    });

    card.parentElement?.querySelectorAll<HTMLButtonElement>(".service-card").forEach(
      (otherCard) => {
        if (otherCard === card) return;
        gsap.killTweensOf(otherCard);
        gsap.to(otherCard, {
          scale: 0.97,
          opacity: 0.72,
          duration: 0.32,
          ease: "power2.out",
        });
      },
    );
  }

  function resetServiceCard(card: HTMLButtonElement) {
    setActiveService(null);
    if (reducedMotion) return;

    gsap.killTweensOf(card);
    gsap.to(card, {
      y: 0,
      scale: 1,
      rotate: 0,
      boxShadow: "0 0 0 rgba(46, 36, 34, 0)",
      duration: 0.36,
      ease: "power2.out",
    });

    card.parentElement?.querySelectorAll<HTMLButtonElement>(".service-card").forEach(
      (otherCard) => {
        gsap.killTweensOf(otherCard);
        gsap.to(otherCard, {
          scale: 1,
          opacity: 1,
          duration: 0.32,
          ease: "power2.out",
        });
      },
    );
  }

  function handleServiceCardClick(
    service: SalonService,
    event: MouseEvent<HTMLButtonElement>,
  ) {
    const card = event.currentTarget;
    const isPhone = window.matchMedia("(max-width: 680px)").matches;

    popServiceCard(card, service.name);
    if (!isPhone || event.detail === 0) {
      openService(service, event);
      phonePoppedServiceRef.current = null;
    } else if (phonePoppedServiceRef.current === service.name) {
      openService(service, event);
      phonePoppedServiceRef.current = null;
    } else {
      phonePoppedServiceRef.current = service.name;
    }
  }

  function moveGallery(direction: number) {
    if (galleryIndex === null) return;
    setGalleryIndex(
      (galleryIndex + direction + images.gallery.length) %
        images.gallery.length,
    );
  }

  function bookThisService(serviceName: ServiceName) {
    setBooking((current) => ({ ...current, service: serviceName }));
    setError("");
    setWhatsAppUrl("");
    serviceTriggerRef.current = null;
    setSelectedService(null);

    window.setTimeout(() => {
      const bookingSection = document.getElementById("booking");
      if (!bookingSection) return;

      if (!reducedMotion && lenisRef.current) {
        lenisRef.current.scrollTo(bookingSection);
      } else {
        bookingSection.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
      document.getElementById("booking-service")?.focus({ preventScroll: true });
    }, 0);
  }

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phoneDigits = booking.phone.replace(/\D/g, "");
    const phoneHasValidCharacters = /^\+?[\d\s()-]+$/.test(
      booking.phone.trim(),
    );

    if (booking.name.trim().length < 2) {
      setError("Please enter your name so the studio knows who is enquiring.");
      return;
    }

    if (
      !phoneHasValidCharacters ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      setError("Please enter a valid phone number so we can reply to you.");
      return;
    }

    if (
      !businessDetails.services.some(
        (service) => service.name === booking.service,
      )
    ) {
      setError("Please choose one of the listed services.");
      return;
    }

    if (booking.date < getLocalDate()) {
      setError("Please choose today or a future date for your request.");
      return;
    }

    const url = createWhatsAppBookingUrl({
      ...booking,
      name: booking.name.trim(),
      phone: booking.phone.trim(),
      note: booking.note.trim(),
    });
    setWhatsAppUrl(url);
    setError("");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const phoneLink = `tel:${businessDetails.telephone}`;
  const selectedPhoto = selectedService
    ? images.servicePhotos[selectedService.name]
    : null;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="floating-nav" aria-label="Quick navigation">
        <a className="floating-brand" href="#top">
          Nimol
        </a>
        <div className="floating-nav-links">
          <a href="#services">Services</a>
          <a href="#about">Studio</a>
          <a href="#contact">Find us</a>
        </div>
        <a className="floating-book" href="#booking">
          Book appointment <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <main id="main-content" ref={pageRef} tabIndex={-1}>
        <section
          className="hero"
          id="top"
          ref={heroRef}
          aria-labelledby="hero-title"
        >
          <div className="hero-media" aria-hidden={heroMedia.posterAvailable}>
            {heroMedia.posterAvailable &&
            (reducedMotion || !heroMedia.videoAvailable) ? (
              <Image
                className="hero-poster"
                src={images.heroPoster.src}
                alt=""
                fill
                priority
                sizes="100vw"
              />
            ) : !heroMedia.posterAvailable && !heroMedia.videoAvailable ? (
              <div className="hero-placeholder" role="img" aria-label="Hero media placeholder">
                <span className="hero-placeholder-label">Hero media placeholder</span>
                <span className="hero-placeholder-copy">
                  Add your studio video and photo to
                  <br />
                  <code>/public/images/hero.mp4</code> and{" "}
                  <code>/public/images/hero-poster.jpg</code>
                </span>
              </div>
            ) : null}
            {heroMedia.videoAvailable && !reducedMotion && (
              <video
                ref={heroVideoRef}
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                disablePictureInPicture
                controlsList="nodownload noplaybackrate"
                poster={images.heroPoster.src}
                aria-hidden="true"
                tabIndex={-1}
              >
                <source src={`/${images.heroVideo}`} type="video/mp4" />
              </video>
            )}
            <div className="hero-shade" />
          </div>

          {heroMedia.videoTooLarge && (
            <p className="hero-media-warning" role="status">
              Replace the hero video with a compressed file under 12 MB.
            </p>
          )}

          <div className="hero-content page-shell">
            <p className="hero-kicker">Beauty studio · Pokhara</p>
            <h1 className="hero-marquee" id="hero-title" aria-label="Nimol">
              <span className="hero-marquee-track" aria-hidden="true">
                <span>NIMOL </span>
                <span>NIMOL </span>
              </span>
            </h1>
            <div className="hero-footer">
              <p>
                Nails, lashes and beauty care, made for the moment.
              </p>
              <div className="hero-footer-links">
                <a href="#services">Explore services</a>
                <a href={phoneLink}>Call the studio</a>
                <a href="#booking">Book now ↗</a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="statement-section section-pad"
          aria-labelledby="statement-title"
        >
          <div className="page-shell statement-inner">
            <p className="eyebrow">A moment that’s yours</p>
            <h2 id="statement-title">Beauty, at your pace.</h2>
            <a className="text-link" href="#services">
              Find your service <span aria-hidden="true">↓</span>
            </a>
            <div className="statement-photo statement-photo-left" aria-hidden="true">
              <Image src={images.gallery[0].src} alt="" fill sizes="180px" />
            </div>
            <div className="statement-photo statement-photo-right" aria-hidden="true">
              <Image src={images.gallery[2].src} alt="" fill sizes="180px" />
            </div>
          </div>
        </section>

        <section className="photo-strip" aria-label="Studio moments">
          <p className="eyebrow">Little details</p>
          <div className="photo-strip-viewport">
            <div className="photo-strip-track">
              {[...images.gallery, ...images.gallery].map((image, index) => (
                <figure className={`photo-strip-tile photo-strip-tile-${(index % 3) + 1}`} key={`${image.src}-${index}`}>
                  <Image src={image.src} alt="" fill sizes="(max-width: 680px) 48vw, 24vw" loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          className="services-section section-pad"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">The service menu</p>
                <h2 id="services-title">Choose your detail.</h2>
              </div>
              <p>
                Explore a service to see the details, then book a time that
                works for you.
              </p>
            </div>
            <div className="services-grid">
              {businessDetails.services.map((service, index) => {
                const photo = images.servicePhotos[service.name];
                return (
                  <button
                    className="service-card"
                    key={service.name}
                    type="button"
                    data-active={activeService === service.name ? "true" : undefined}
                    aria-haspopup="dialog"
                    aria-label={`Pop ${service.name} card and view details`}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") {
                        popServiceCard(event.currentTarget, service.name);
                      }
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "mouse") {
                        resetServiceCard(event.currentTarget);
                      }
                    }}
                    onFocus={(event) => popServiceCard(event.currentTarget, service.name)}
                    onBlur={(event) => resetServiceCard(event.currentTarget)}
                    onClick={(event) => handleServiceCardClick(service, event)}
                  >
                    <Image
                      className="service-card-image"
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      priority={
                        service.name === "Nails" || service.name === "Pedicure"
                      }
                      sizes="(max-width: 680px) 45vw, (max-width: 1000px) 30vw, 20vw"
                    />
                    <span className="service-card-shade" />
                    <span className="service-card-copy">
                      <span className="service-card-index">
                        0{index + 1}
                      </span>
                      <span className="service-card-name">{service.name}</span>
                      <span className="service-card-action">
                        View details <span aria-hidden="true">↗</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <a className="section-book-link" href="#booking">
              Book an appointment <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <div className="service-marquee" role="region" aria-label="Services">
          <div className="service-marquee-track" aria-hidden="true">
            {[...businessDetails.services, ...businessDetails.services].map(
              (service, index) => (
                <span key={`${service.name}-${index}`}>
                  {service.name}
                  <i>✦</i>
                </span>
              ),
            )}
          </div>
        </div>

        <section
          className="booking-steps section-pad"
          aria-labelledby="booking-steps-title"
        >
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Simple from the start</p>
                <h2 id="booking-steps-title">How booking works.</h2>
              </div>
            </div>
            <ol className="booking-steps-grid">
              <li>
                <span className="step-number">1</span>
                <p className="step-title">Choose a service</p>
                <p>Explore the menu and select what suits your moment.</p>
              </li>
              <li>
                <span className="step-number">2</span>
                <p className="step-title">Send your request</p>
                <p>Share your preferred date and time on WhatsApp.</p>
              </li>
              <li>
                <span className="step-number">3</span>
                <p className="step-title">Wait for confirmation</p>
                <p>The studio will reply directly to confirm the appointment.</p>
              </li>
            </ol>
          </div>
        </section>

        <section
          className="booking-section section-pad"
          id="booking"
          aria-labelledby="booking-title"
        >
          <div className="page-shell booking-grid">
            <div className="booking-intro">
              <p className="eyebrow">Your appointment</p>
              <h2 id="booking-title">Let’s find a time for you.</h2>
              <p>
                Share your preferred service, date and time. Your request opens
                in WhatsApp, where the studio can confirm the details with you.
              </p>
              <div className="booking-contact">
                <span>Prefer to call?</span>
                <a href={phoneLink}>{businessDetails.phone}</a>
              </div>
            </div>

            <div className="booking-card">
              <div className="booking-card-heading">
                <h3>Request a booking</h3>
                <span>We’ll follow up on WhatsApp</span>
              </div>
              <form className="booking-form" onSubmit={handleBookingSubmit}>
                <div className="form-field">
                  <label htmlFor="booking-name">Your name</label>
                  <input
                    id="booking-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Name"
                    minLength={2}
                    required
                    value={booking.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="booking-phone">Phone number</label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="Your number"
                    required
                    value={booking.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                  />
                </div>
                <div className="form-field form-field-wide">
                  <label htmlFor="booking-service">Service</label>
                  <select
                    id="booking-service"
                    name="service"
                    required
                    value={booking.service}
                    onChange={(event) =>
                      updateField("service", event.target.value)
                    }
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {businessDetails.services.map((service) => (
                      <option key={service.name} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="booking-date">Preferred date</label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    required
                    value={booking.date}
                    onChange={(event) =>
                      updateField("date", event.target.value)
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="booking-time">Preferred time</label>
                  <input
                    id="booking-time"
                    name="time"
                    type="time"
                    required
                    value={booking.time}
                    onChange={(event) =>
                      updateField("time", event.target.value)
                    }
                  />
                </div>
                <div className="form-field form-field-wide">
                  <label htmlFor="booking-note">Anything else? (optional)</label>
                  <textarea
                    id="booking-note"
                    name="note"
                    maxLength={500}
                    placeholder="Add a note for the studio"
                    value={booking.note}
                    onChange={(event) =>
                      updateField("note", event.target.value)
                    }
                  />
                </div>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                {whatsAppUrl && (
                  <p className="booking-status" role="status">
                    Your WhatsApp message is ready. Send it to request your
                    appointment; it’s confirmed when the studio replies.{" "}
                    <a href={whatsAppUrl} target="_blank" rel="noreferrer">
                      Open WhatsApp
                    </a>
                  </p>
                )}
                <div className="booking-form-actions">
                  <button className="button" type="submit">
                    Send request on WhatsApp{" "}
                    <span aria-hidden="true">→</span>
                  </button>
                  <a className="call-link" href={phoneLink}>
                    Or call {businessDetails.phone}
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>

        <section
          className="gallery-section section-pad"
          id="gallery"
          aria-labelledby="gallery-title"
        >
          <div className="page-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Our work</p>
                <h2 id="gallery-title">Little details, lovely moments.</h2>
              </div>
              <a className="text-link" href="#booking">
                Book appointment <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="gallery-grid">
              {images.gallery.map((image, index) => (
                <button
                  className={`gallery-tile gallery-tile-${index + 1}`}
                  key={image.src}
                  type="button"
                  aria-label={`View ${
                    index === 0
                      ? "Makeup"
                      : index === 1
                        ? "Manicure"
                        : index === 2
                          ? "Pedicure"
                          : "Lashes"
                  } in large size`}
                  onClick={() => setGalleryIndex(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 680px) 90vw, (max-width: 900px) 45vw, 36vw"
                  />
                  <span className="gallery-label">
                    {index === 0
                      ? "Makeup"
                      : index === 1
                        ? "Manicure"
                        : index === 2
                          ? "Pedicure"
                          : "Lashes"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section
          className="about-section section-pad"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="page-shell about-grid">
            <div className="about-visual">
              <Image
                src="/images/makeup.jpg"
                alt="A makeup look created at the studio"
                fill
                loading="lazy"
                sizes="(max-width: 680px) 90vw, 46vw"
              />
            </div>
            <div className="about-copy">
              <p className="eyebrow">The studio</p>
              <h2 id="about-title">A little space for you.</h2>
              <p>
                Nimol Nails and Beauty Studio is on Sundar Marg, Mandi Gali, in
                Pokhara. Choose the service you’re after and send us a
                preferred time—we’ll confirm with you directly.
              </p>
              <a className="button" href="#booking">
                Book an appointment <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="studio-info section-pad" aria-labelledby="studio-info-title">
          <div className="page-shell studio-info-grid">
            <div>
              <p className="eyebrow">Plan your visit</p>
              <h2 id="studio-info-title">Hours &amp; prices.</h2>
            </div>
            <div className="info-card">
              <h3>Opening hours</h3>
              <p className="placeholder-text">{placeholders.openingHours}</p>
            </div>
            <div className="info-card">
              <h3>Prices</h3>
              <p className="placeholder-text">{placeholders.prices}</p>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" aria-labelledby="faq-title">
          <div className="page-shell faq-grid">
            <div>
              <p className="eyebrow">Good to know</p>
              <h2 id="faq-title">Frequently asked.</h2>
            </div>
            <div className="faq-list">
              <details open>
                <summary>How do I book?</summary>
                <p>Choose a service, then send your preferred date and time through the WhatsApp booking form. The studio confirms directly.</p>
              </details>
              <details>
                <summary>How do I change or cancel a time?</summary>
                <p>{placeholders.policyAnswer} — contact the studio directly through WhatsApp or call 9846774463.</p>
              </details>
              <details>
                <summary>What should I bring?</summary>
                <p>{placeholders.policyAnswer} — for exact preparation advice, send a message before your appointment.</p>
              </details>
              <details>
                <summary>Where are you located?</summary>
                <p>Sundar Marg, Mandi Gali, Pokhara, Nepal. Use the Google Maps link in the contact section.</p>
              </details>
              <details>
                <summary>How much do services cost?</summary>
                <p>{placeholders.prices}. Contact the studio for current pricing.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="review-section section-pad" aria-labelledby="review-title">
          <div className="page-shell review-grid">
            <div>
              <p className="eyebrow">Client voices</p>
              <h2 id="review-title">What our clients say.</h2>
            </div>
            <div className="review-placeholder" role="note">
              <p>Real client reviews will appear here.</p>
              <span>Placeholder — waiting for approved reviews.</span>
              {placeholderLinks.googleReviews.startsWith("http") ? (
                <a className="text-link" href={placeholderLinks.googleReviews} target="_blank" rel="noreferrer">
                  View Google reviews <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <button className="text-link placeholder-link" type="button" disabled>
                  Google reviews: ADD GOOGLE REVIEWS URL
                </button>
              )}
            </div>
          </div>
        </section>

        <section
          className="contact-section section-pad"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="page-shell contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">Visit or get in touch</p>
              <h2 id="contact-title">Find your way to Nimol.</h2>
              <p>
                Send an appointment request or find us in Pokhara. Contact the
                studio directly with your preferred date and time.
              </p>
            </div>
            <div className="contact-details">
              <div className="contact-detail">
                <span>Call</span>
                <a href={phoneLink}>{businessDetails.phone}</a>
              </div>
              <div className="contact-detail">
                <span>Find us</span>
                <a href={mapsUrl} target="_blank" rel="noreferrer">
                  Open Google Maps ↗
                </a>
              </div>
              <div className="contact-detail contact-address">
                <span>Address</span>
                <address>
                  {businessDetails.address.street}
                  <br />
                  {businessDetails.address.locality},{" "}
                  {businessDetails.address.country}
                </address>
              </div>
              <div className="contact-detail social-links">
                <span>Social</span>
                <div>
                  {placeholderLinks.instagram.startsWith("http") ? (
                    <a href={placeholderLinks.instagram} target="_blank" rel="noreferrer">Instagram</a>
                  ) : (
                    <span>Instagram: ADD URL</span>
                  )}
                  {placeholderLinks.facebook.startsWith("http") ? (
                    <a href={placeholderLinks.facebook} target="_blank" rel="noreferrer">Facebook</a>
                  ) : (
                    <span>Facebook: ADD URL</span>
                  )}
                  {placeholderLinks.tiktok.startsWith("http") ? (
                    <a href={placeholderLinks.tiktok} target="_blank" rel="noreferrer">TikTok</a>
                  ) : (
                    <span>TikTok: ADD URL</span>
                  )}
                </div>
              </div>
              <div className="contact-cta">
                <p>Have a date in mind?</p>
                <a className="button" href="#booking">
                  Book appointment <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <div className="page-shell footer-inner">
            <p>{businessDetails.name}</p>
            <nav className="footer-links" aria-label="Footer navigation">
              <a href="#services">Services</a>
              <a href="#booking">Book appointment</a>
              <a href={phoneLink}>Call {businessDetails.phone}</a>
              {placeholderLinks.instagram.startsWith("http") && (
                <a href={placeholderLinks.instagram} target="_blank" rel="noreferrer">Instagram</a>
              )}
              {placeholderLinks.facebook.startsWith("http") && (
                <a href={placeholderLinks.facebook} target="_blank" rel="noreferrer">Facebook</a>
              )}
              {placeholderLinks.tiktok.startsWith("http") && (
                <a href={placeholderLinks.tiktok} target="_blank" rel="noreferrer">TikTok</a>
              )}
            </nav>
            <p>Pokhara, Nepal</p>
          </div>
        </footer>

        <div className={`mobile-actions${mobileBarVisible ? "" : " is-hidden"}`} aria-label="Quick actions">
          <a href={phoneLink}>
            <span>Call</span>
          </a>
          <a href={placeholderLinks.whatsapp} target="_blank" rel="noreferrer">
            <span>WhatsApp</span>
          </a>
          <a className="mobile-actions-book" href="#booking">
            <span>Book</span>
          </a>
        </div>

        <dialog
          className="gallery-dialog"
          ref={galleryDialogRef}
          aria-label="Image gallery"
          aria-modal="true"
          onKeyDown={(event) => {
            if (event.key === "Escape") setGalleryIndex(null);
            if (event.key === "ArrowLeft") moveGallery(-1);
            if (event.key === "ArrowRight") moveGallery(1);
          }}
          onCancel={() => setGalleryIndex(null)}
          onClose={() => setGalleryIndex(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setGalleryIndex(null);
          }}
          onPointerDown={(event) => {
            galleryStartXRef.current = event.clientX;
          }}
          onPointerUp={(event) => {
            if (galleryStartXRef.current === null) return;
            const distance = event.clientX - galleryStartXRef.current;
            galleryStartXRef.current = null;
            if (Math.abs(distance) > 50) moveGallery(distance > 0 ? -1 : 1);
          }}
        >
          {galleryIndex !== null && (
            <div className="gallery-dialog-content">
              <button
                className="gallery-dialog-close"
                type="button"
                ref={galleryCloseRef}
                aria-label="Close image"
                onClick={() => setGalleryIndex(null)}
              >
                ×
              </button>
              <button
                className="gallery-arrow gallery-arrow-prev"
                type="button"
                aria-label="Previous image"
                onClick={() => moveGallery(-1)}
              >
                ←
              </button>
              <div className="gallery-dialog-image">
                <Image
                  src={images.gallery[galleryIndex].src}
                  alt={images.gallery[galleryIndex].alt}
                  fill
                  sizes="(max-width: 680px) 94vw, 82vw"
                />
              </div>
              <button
                className="gallery-arrow gallery-arrow-next"
                type="button"
                aria-label="Next image"
                onClick={() => moveGallery(1)}
              >
                →
              </button>
              <p className="gallery-dialog-count" aria-live="polite">
                {galleryIndex + 1} / {images.gallery.length}
              </p>
            </div>
          )}
        </dialog>

        <dialog
          className="service-dialog"
          ref={dialogRef}
          aria-labelledby="service-dialog-title"
          aria-modal="true"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              setSelectedService(null);
            }
          }}
          onCancel={() => setSelectedService(null)}
          onClose={() => setSelectedService(null)}
          onClick={closeServiceFromBackdrop}
        >
          {selectedService && selectedPhoto && (
            <div className="service-dialog-content">
              <div className="service-dialog-image">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  fill
                  sizes="(max-width: 680px) 90vw, 45vw"
                />
              </div>
              <div className="service-dialog-copy">
                <button
                  className="dialog-close"
                  type="button"
                  ref={dialogCloseRef}
                  aria-label="Close service details"
                  onClick={() => setSelectedService(null)}
                >
                  <span aria-hidden="true">×</span>
                </button>
                <p className="eyebrow">Service details</p>
                <h2 id="service-dialog-title">{selectedService.name}</h2>
                <p>{selectedService.description}</p>
                <button
                  className="button dialog-book"
                  type="button"
                  onClick={() => bookThisService(selectedService.name)}
                >
                  Book this <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          )}
        </dialog>
      </main>
    </>
  );
}
