# Nimol Nails and Beauty Studio

A booking-first salon website built with Next.js App Router, Tailwind CSS, and
GSAP.

## Pages

- `/` — Home and short previews
- `/services` — Service menu and booking links
- `/studio` — Studio story and photo gallery
- `/find-us` — Address and contact details
- `/book` — WhatsApp appointment request form

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by the development server.

Use `npm run lint` and `npm run build` to check the app.

## Images and booking

The home hero uses full-duration responsive encodes made from
`public/images/hero-source.mp4`. Keep that original source locally; it is
gitignored and must not be committed.

- `hero-1080.mp4` for desktop (1920 × 960)
- `hero-720.mp4` for viewports up to 768 px (1280 × 640)

The hero retries playback after browser autoplay restrictions and resumes when
the page or hero becomes visible. The current service and gallery photos are
reference images; replace them with studio photos and update their paths and alt
text in `src/config/images.ts`.

Booking requests open WhatsApp. `src/lib/booking.ts` contains the message
handoff. Replace the sample reviews in `src/config/reviews.ts` with approved
client reviews. The Instagram and TikTok links are in `src/config/site.ts`;
verify the Google Maps address and directions links there as well.
