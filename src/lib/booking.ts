import { businessDetails } from "@/config/site";

export type BookingDetails = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  note: string;
};

export function createWhatsAppBookingUrl(booking: BookingDetails) {
  const message = [
    `Hello ${businessDetails.name}, I would like to request an appointment.`,
    "",
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Service: ${booking.service}`,
    `Preferred date: ${booking.date}`,
    `Preferred time: ${booking.time}`,
    ...(booking.note ? [`Note: ${booking.note}`] : []),
  ].join("\n");

  return `https://wa.me/${businessDetails.phone}?text=${encodeURIComponent(message)}`;
}
