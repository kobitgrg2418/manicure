export const businessDetails = {
  name: "Nimol Nails and Beauty Studio",
  phone: "9846774463",
  telephone: "+9779846774463",
  address: {
    street: "Sundar Marg, Mandi Gali",
    locality: "Pokhara",
    country: "Nepal",
  },
  services: [
    {
      slug: "nails",
      name: "Nails",
      description: "A fresh look for your hands, from simple to expressive.",
    },
    {
      slug: "lashes",
      name: "Lashes",
      description: "A little definition for everyday plans or a special moment.",
    },
    {
      slug: "makeup",
      name: "Makeup",
      description: "Makeup for the plans, moments, and looks you have in mind.",
    },
    {
      slug: "manicure",
      name: "Manicure",
      description: "A dedicated reset for your hands and nails.",
    },
    {
      slug: "pedicure",
      name: "Pedicure",
      description: "A little care for your feet, finished just how you like.",
    },
  ],
} as const;

const mapQuery = encodeURIComponent(
  `${businessDetails.address.street}, ${businessDetails.address.locality}, ${businessDetails.address.country}`,
);

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
export const whatsappUrl = `https://wa.me/${businessDetails.phone}`;

export const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/nimolnails_beautystudio/",
    ariaLabel: "Nimol on Instagram",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@nimolnailsandbeauty?lang=en",
    ariaLabel: "Nimol on TikTok",
  },
] as const;
