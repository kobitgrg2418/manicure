"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { images } from "@/config/images";

export function StudioGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const index = visible?.target.getAttribute("data-gallery-index");
        if (index !== null && index !== undefined) {
          setActiveIndex(Number(index));
        }
      },
      { root: track, threshold: [0.3, 0.6, 0.9] },
    );

    track
      .querySelectorAll<HTMLElement>("[data-gallery-index]")
      .forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxIndex !== null && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (lightboxIndex === null && dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
    }

    return () => {
      if (dialog.open) dialog.close();
    };
  }, [lightboxIndex]);

  function goTo(index: number) {
    const normalized =
      (index + images.gallery.length) % images.gallery.length;
    setActiveIndex(normalized);
    trackRef.current
      ?.querySelector<HTMLElement>(`[data-gallery-index="${normalized}"]`)
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "nearest",
        inline: "center",
      });
  }

  function moveLightbox(direction: number) {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex + direction + images.gallery.length) %
        images.gallery.length,
    );
  }

  return (
    <>
      <div
        aria-label="Studio photo gallery"
        className="gallery-track"
        ref={trackRef}
        role="region"
      >
        {images.gallery.map((image, index) => (
          <button
            aria-label={`View ${image.label} photo`}
            className="gallery-card"
            data-gallery-index={index}
            key={image.src}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setLightboxIndex(index);
            }}
            type="button"
          >
            <Image
              alt={image.alt}
              fill
              sizes="(max-width: 680px) 82vw, (max-width: 1000px) 44vw, 32vw"
              src={image.src}
            />
            {image.isPlaceholder && (
              <span className="photo-placeholder-tag">Photo placeholder</span>
            )}
            <span className="gallery-card-label">{image.label}</span>
          </button>
        ))}
      </div>

      <div aria-label="Gallery controls" className="slider-controls">
        <button
          aria-label="Previous gallery photo"
          className="icon-button slider-arrow"
          onClick={() => goTo(activeIndex - 1)}
          type="button"
        >
          <ArrowIcon direction="left" />
        </button>
        <div className="slider-dots">
          {images.gallery.map((image, index) => (
            <button
              aria-current={activeIndex === index ? "true" : undefined}
              aria-label={`Show photo ${index + 1}: ${image.label}`}
              className="slider-dot"
              key={image.src}
              onClick={() => goTo(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next gallery photo"
          className="icon-button slider-arrow"
          onClick={() => goTo(activeIndex + 1)}
          type="button"
        >
          <ArrowIcon />
        </button>
      </div>

      <dialog
        aria-label="Studio photo"
        className="gallery-dialog"
        onCancel={() => setLightboxIndex(null)}
        onClose={() => setLightboxIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") moveLightbox(-1);
          if (event.key === "ArrowRight") moveLightbox(1);
        }}
        ref={dialogRef}
      >
        {lightboxIndex !== null && (
          <div className="gallery-dialog-content">
            <button
              aria-label="Close photo"
              className="icon-button gallery-dialog-close"
              onClick={() => setLightboxIndex(null)}
              ref={closeRef}
              type="button"
            >
              <span aria-hidden="true">×</span>
            </button>
            <div className="gallery-dialog-image">
              <Image
                alt={images.gallery[lightboxIndex].alt}
                fill
                sizes="(max-width: 680px) 92vw, 80vw"
                src={images.gallery[lightboxIndex].src}
              />
              <span className="photo-placeholder-tag">Photo placeholder</span>
            </div>
            <div className="gallery-dialog-controls">
              <button
                aria-label="Previous photo"
                className="icon-button slider-arrow"
                onClick={() => moveLightbox(-1)}
                type="button"
              >
                <ArrowIcon direction="left" />
              </button>
              <p aria-live="polite">
                {lightboxIndex + 1} / {images.gallery.length}
              </p>
              <button
                aria-label="Next photo"
                className="icon-button slider-arrow"
                onClick={() => moveLightbox(1)}
                type="button"
              >
                <ArrowIcon />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
