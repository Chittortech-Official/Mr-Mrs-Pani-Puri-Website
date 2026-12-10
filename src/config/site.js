// Single source of truth for Mr Mrs Panipuriwala & Chathouse

export const siteConfig = {
  name: "Mr Mrs Panipuriwala & Chathouse",
  shortName: "Mr Mrs Panipuriwala",
  tagline: "Authentic Street Food • Chaat • Café",
  city: "Chittorgarh, Rajasthan",
  badgeText: "Fresh Daily · 100% Veg",
  // TODO: Replace hero image with a real, well-lit photo of chaat being assembled (1600px wide, WebP).
  heroImage: "/food/panipuri.jpg",
  servedFreshAt: "Fawwara Chowk Counter, Chittorgarh",

  whatsappNumber: "919119169333",
  primaryPhone: "+91 91191 69333",
  secondaryPhone: "+91 95878 98150",

  address: "Fawwara Chowk, Pratap Nagar, 7B, Chittorgarh, Rajasthan 312001",
  landmark: "Near Diet Rd & Domino's Pizza Nagar",
  googleMapsUrl: "https://maps.google.com/?q=Fawwara+Chowk+Pratap+Nagar+Chittorgarh+Rajasthan",

  hours: {
    morning: "6:00 AM – 12:00 PM",
    evening: "4:00 PM – 11:00 PM",
    days: "Open All 7 Days",
  },

  instagramHandle: "@mr.andmrs._panipuriwala_chathouse",
  instagramUrl: "https://instagram.com/mr.andmrs._panipuriwala_chathouse",

  cateringStats: [
    { label: "Events Catered", value: 150, suffix: "+" },
    { label: "Happy Guests Served", value: 25, suffix: "K+" },
    { label: "Signature Chaat Waters", value: 5, suffix: "" },
    { label: "Pure Veg & RO Water", value: 100, suffix: "%" },
  ],

  story: {
    eyebrow: "Our Story • Chittorgarh",
    heading: "Born from a love for crisp puris, honest spices & warm café evenings.",
    paragraphs: [
      "Mr Mrs Panipuriwala & Chathouse started at Fawwara Chowk with a simple promise: authentic street food crafted with 100% RO mineral water, hand-roasted masalas, and zero shortcuts.",
      "From early morning Jodhpur-style Pyaaz Kachoris to late-evening Lotus Biscoff lattes and Royal Tokri Chaats, our kitchen brings families, students, and travellers together over flavours that feel both nostalgic and fresh.",
      "Our outdoor catering & live chaat counters bring the same warmth and hygiene to weddings, birthdays, and celebrations across Chittorgarh.",
    ],
    founderQuote: "Taste of tradition, prepared with purity — every single puri, every single day.",
    founderName: "Rajendra Tripathi",
    image: "/food/catering.jpg",
  },
};

export function getWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function getItemWhatsAppUrl(itemName, price, qty = 1) {
  const priceText = price ? ` (₹${price})` : "";
  const qtyText = qty > 1 ? ` x${qty}` : "";
  return getWhatsAppUrl(
    `Hi Mr Mrs Panipuriwala & Chathouse! I'd like to order: *${itemName}*${qtyText}${priceText}.`
  );
}
