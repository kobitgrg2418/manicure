import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { images } from "@/config/images";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nimol Nails and Beauty Studio | Pokhara",
  description:
    "Explore nails, lashes, makeup, manicure, and pedicure at Nimol Nails and Beauty Studio in Pokhara. Request an appointment over WhatsApp.",
  openGraph: {
    title: "Nimol Nails and Beauty Studio | Pokhara",
    description:
      "Nails, lashes, makeup, manicure, and pedicure at Sundar Marg, Mandi Gali, Pokhara.",
    siteName: "Nimol Nails and Beauty Studio",
    locale: "en_NP",
    type: "website",
    images: [
      {
        url: images.socialPreview.source,
        alt: images.socialPreview.alt,
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
