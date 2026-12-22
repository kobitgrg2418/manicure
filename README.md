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

The current `public/images/hero.mp4` and `hero-poster.jpg` are 544 × 850.
Replace them with the original phone footage and a sharp poster before making
desktop encodes; do not upscale the current source. The home page will use
responsive versions when these files are present:

- `public/images/hero-desktop.mp4` and `hero-desktop.webm`
- `public/images/hero-mobile.mp4` and `hero-mobile.webm`

Until those files are added, the hero poster is shown. Reduced-motion visitors
always see the poster. The existing service and gallery photos are marked as
placeholders; replace them with studio photos and update their paths and alt
text in `src/config/images.ts`.

Booking requests open WhatsApp. `src/lib/booking.ts` contains the message
handoff. Replace the sample reviews in `src/config/reviews.ts` with approved
client reviews, add the social URLs in the footer/contact UI, and verify the
Google Maps address and directions links in `src/config/site.ts`.
