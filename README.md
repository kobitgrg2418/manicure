# Nimol Nails and Beauty Studio

A booking-first salon website built with Next.js App Router, Tailwind CSS,
GSAP, and Lenis.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Use `npm run lint` and `npm run build` to check the app.

## Images and booking

The original hero video is preserved as `public/images/hero.mp4`. The site uses
the silent, compressed `hero-web.webm` and `hero-web.mp4` versions, with
`public/images/hero-poster.jpg` shown while loading and for reduced-motion
visitors. Update the paths in `src/config/images.ts` to use other studio media.

Replace the stock photos in `public/images/` with studio images and update
their paths and alt text in `src/config/images.ts`. Booking requests currently
open WhatsApp; `src/lib/booking.ts` isolates the handoff for a future API.
