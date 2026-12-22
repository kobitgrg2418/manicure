"use client";

import { useState, type FormEvent } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { businessDetails } from "@/config/site";
import {
  createWhatsAppBookingUrl,
  type BookingDetails,
} from "@/lib/booking";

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

export function BookingForm({ initialService }: { initialService: string }) {
  const [booking, setBooking] = useState({
    ...initialBooking,
    service: initialService,
  });
  const [error, setError] = useState("");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  function updateField(field: keyof BookingDetails, value: string) {
    setBooking((current) => ({ ...current, [field]: value }));
    setError("");
    setWhatsAppUrl("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phoneDigits = booking.phone.replace(/\D/g, "");
    const validPhone = /^\+?[\d\s()-]+$/.test(booking.phone.trim());

    if (booking.name.trim().length < 2) {
      setError("Please enter your name so the studio knows who is enquiring.");
      return;
    }
    if (!validPhone || phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError("Please enter a valid phone number so we can reply.");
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

  return (
    <div className="booking-card">
      <div className="booking-card-heading">
        <h2>Request an appointment</h2>
        <p>We will confirm your request with you on WhatsApp.</p>
      </div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="booking-name">Your name</label>
          <input
            autoComplete="name"
            id="booking-name"
            minLength={2}
            name="name"
            onChange={(event) => updateField("name", event.target.value)}
            required
            value={booking.name}
          />
        </div>
        <div className="form-field">
          <label htmlFor="booking-phone">Phone number</label>
          <input
            autoComplete="tel"
            id="booking-phone"
            inputMode="tel"
            name="phone"
            onChange={(event) => updateField("phone", event.target.value)}
            required
            type="tel"
            value={booking.phone}
          />
        </div>
        <div className="form-field">
          <label htmlFor="booking-service">Service</label>
          <select
            id="booking-service"
            name="service"
            onChange={(event) => updateField("service", event.target.value)}
            required
            value={booking.service}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {businessDetails.services.map((service) => (
              <option key={service.slug} value={service.name}>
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
            onChange={(event) => updateField("date", event.target.value)}
            required
            type="date"
            value={booking.date}
          />
        </div>
        <div className="form-field">
          <label htmlFor="booking-time">Preferred time</label>
          <input
            id="booking-time"
            name="time"
            onChange={(event) => updateField("time", event.target.value)}
            required
            type="time"
            value={booking.time}
          />
        </div>
        <div className="form-field form-field-wide">
          <label htmlFor="booking-note">Note (optional)</label>
          <textarea
            id="booking-note"
            maxLength={500}
            name="note"
            onChange={(event) => updateField("note", event.target.value)}
            value={booking.note}
          />
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {whatsAppUrl && (
          <p className="booking-status" role="status">
            Your WhatsApp request is ready. The appointment is confirmed when
            the studio replies.{" "}
            <a href={whatsAppUrl} rel="noreferrer" target="_blank">
              Open WhatsApp
            </a>
          </p>
        )}
        <div className="booking-form-actions">
          <button className="button" type="submit">
            Send request on WhatsApp <ArrowIcon />
          </button>
          <a className="call-link" href={`tel:${businessDetails.telephone}`}>
            Or call {businessDetails.phone}
          </a>
        </div>
      </form>
    </div>
  );
}
