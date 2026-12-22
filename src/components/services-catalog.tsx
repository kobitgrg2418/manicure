"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { businessDetails } from "@/config/site";
import { images } from "@/config/images";

type Service = (typeof businessDetails.services)[number];

export function ServicesCatalog() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const index = visible?.target.getAttribute("data-service-index");
        if (index !== null && index !== undefined) {
          setActiveIndex(Number(index));
        }
      },
      { root: track, threshold: [0.35, 0.65, 0.9] },
    );

    track
      .querySelectorAll<HTMLElement>("[data-service-index]")
      .forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedService && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!selectedService && dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
    }

    return () => {
      if (dialog.open) dialog.close();
    };
  }, [selectedService]);

  function goTo(index: number) {
    const normalized =
      (index + businessDetails.services.length) %
      businessDetails.services.length;
    setActiveIndex(normalized);
    trackRef.current
      ?.querySelector<HTMLElement>(`[data-service-index="${normalized}"]`)
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "nearest",
        inline: "center",
      });
  }

  return (
    <>
      <div
        aria-label="Nimol services"
        className="services-grid"
        ref={trackRef}
        role="region"
        tabIndex={0}
      >
        {businessDetails.services.map((service, index) => {
          const photo = images.servicePhotos[service.slug];
          return (
            <button
              aria-haspopup="dialog"
              className="service-card"
              data-service-index={index}
              id={service.slug}
              key={service.slug}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setSelectedService(service);
              }}
              type="button"
            >
              <Image
                alt={photo.alt}
                className="service-card-image"
                fill
                sizes="(max-width: 680px) 86vw, (max-width: 1000px) 45vw, 30vw"
                src={photo.src}
              />
              {photo.isPlaceholder && (
                <span className="photo-placeholder-tag">Photo placeholder</span>
              )}
              <span className="service-card-shade" />
              <span className="service-card-copy">
                <span className="service-card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="service-card-name">{service.name}</span>
                <span className="service-card-action">
                  View details <ArrowIcon />
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div aria-label="Service controls" className="slider-controls">
        <button
          aria-label="Previous service"
          className="icon-button slider-arrow"
          onClick={() => goTo(activeIndex - 1)}
          type="button"
        >
          <ArrowIcon direction="left" />
        </button>
        <div className="slider-dots">
          {businessDetails.services.map((service, index) => (
            <button
              aria-current={activeIndex === index ? "true" : undefined}
              aria-label={`Show ${service.name}`}
              className="slider-dot"
              key={service.slug}
              onClick={() => goTo(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next service"
          className="icon-button slider-arrow"
          onClick={() => goTo(activeIndex + 1)}
          type="button"
        >
          <ArrowIcon />
        </button>
      </div>

      <dialog
        aria-labelledby="service-dialog-title"
        className="service-dialog"
        onCancel={() => setSelectedService(null)}
        onClose={() => setSelectedService(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedService(null);
          }
        }}
        ref={dialogRef}
      >
        {selectedService && (
          <div className="service-dialog-content">
            <div className="service-dialog-image">
              <Image
                alt={images.servicePhotos[selectedService.slug].alt}
                fill
                sizes="(max-width: 680px) 100vw, 45vw"
                src={images.servicePhotos[selectedService.slug].src}
              />
              <span className="photo-placeholder-tag">Photo placeholder</span>
            </div>
            <div className="service-dialog-copy">
              <button
                aria-label="Close service details"
                className="icon-button dialog-close"
                onClick={() => setSelectedService(null)}
                ref={closeButtonRef}
                type="button"
              >
                <span aria-hidden="true">×</span>
              </button>
              <p className="eyebrow">Service details</p>
              <h2 id="service-dialog-title">{selectedService.name}</h2>
              <p>{selectedService.description}</p>
              <Link
                className="button"
                href={`/book?service=${selectedService.slug}`}
              >
                Book this <ArrowIcon />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
