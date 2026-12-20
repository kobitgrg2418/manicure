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
      name: "Nails",
      description: "A fresh look for your hands, from simple to expressive.",
    },
    {
      name: "Lashes",
      description: "A little definition for everyday plans or a special moment.",
    },
    {
      name: "Makeup",
      description: "Makeup for the plans, moments, and looks you have in mind.",
    },
    {
      name: "Manicure",
      description: "A dedicated reset for your hands and nails.",
    },
    {
      name: "Pedicure",
      description: "A little care for your feet, finished just how you like.",
    },
  ],
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${businessDetails.address.street}, ${businessDetails.address.locality}, ${businessDetails.address.country}`,
)}`;

export const placeholderLinks = {
  whatsapp: `https://wa.me/${businessDetails.phone}`,
  googleReviews: "ADD_GOOGLE_REVIEWS_URL",
  instagram: "ADD_INSTAGRAM_URL",
  facebook: "ADD_FACEBOOK_URL",
  tiktok: "ADD_TIKTOK_URL",
} as const;

export const placeholders = {
  openingHours: "ADD OPENING HOURS",
  prices: "ADD PRICES",
  policyAnswer: "ADD ANSWER",
} as const;
