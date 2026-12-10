// Single source of truth for Mr Mrs Panipuriwala & Chathouse
// NOTE: Verify all TODO placeholders with the business owner before final launch.

export const siteConfig = {
  name: "Mr Mrs Panipuriwala & Chathouse",
  shortName: "Mr Mrs Panipuriwala",
  tagline: "Authentic Street Food • Chaat • Café",
  city: "Chittorgarh, Rajasthan",
  badgeText: "Fresh Daily · 100% Veg",
  servedFreshAt: "Fawwara Chowk Counter, Chittorgarh (TODO: Confirm counter/prep note)",

  // TODO: Confirm final WhatsApp ordering number & phone numbers
  whatsappNumber: "919119169333", // TODO: Verify digits-only WhatsApp number
  primaryPhone: "+91 91191 69333", // TODO: Verify primary phone
  secondaryPhone: "+91 95878 98150", // TODO: Verify secondary phone

  // TODO: Confirm exact storefront address, landmark & Google Maps link
  address: "TODO: Confirm exact street address — Fawwara Chowk, Pratap Nagar, 7B, Chittorgarh, Rajasthan 312001",
  landmark: "Near Diet Rd & Domino's Pizza Nagar (TODO: Verify landmark)",
  googleMapsUrl: "https://maps.google.com/?q=Fawwara+Chowk+Pratap+Nagar+Chittorgarh+Rajasthan", // TODO: Replace with exact Google Maps Pin URL

  // TODO: Confirm final opening hours
  hours: {
    morning: "TODO: 6:00 AM – 12:00 PM (Verify morning hours)",
    evening: "TODO: 4:00 PM – 11:00 PM (Verify evening hours)",
    days: "Open All 7 Days (TODO: Verify weekly off)",
  },

  // TODO: Confirm social handles
  instagramHandle: "@mr.andmrs._panipuriwala_chathouse",
  instagramUrl: "https://instagram.com/mr.andmrs._panipuriwala_chathouse",

  // TODO: Replace placeholder stats with verified numbers
  cateringStats: [
    { label: "Events Catered", value: 150, suffix: "+", isTodo: true },
    { label: "Happy Guests Served", value: 25, suffix: "K+", isTodo: true },
    { label: "Signature Chaat Waters", value: 5, suffix: "", isTodo: false },
    { label: "Pure Veg & RO Water", value: 100, suffix: "%", isTodo: false },
  ],

  // TODO: Replace with authentic founder story copy
  story: {
    eyebrow: "Our Story • Chittorgarh",
    heading: "Born from a love for crisp puris, honest spices & warm café evenings.",
    paragraphs: [
      "TODO: Replace with founder story — How Mr Mrs Panipuriwala & Chathouse started at Fawwara Chowk with a simple promise: street food crafted with 100% RO mineral water, hand-roasted masalas, and zero shortcuts.",
      "TODO: Add second paragraph — From early morning Jodhpur-style Pyaaz Kachoris to late-evening Lotus Biscoff lattes and Royal Tokri Chaats, our kitchen brings families, students, and travellers together over flavours that feel both nostalgic and fresh.",
      "TODO: Add third paragraph — Our outdoor catering & live chaat counters bring the same warmth and hygiene to weddings, birthdays, and celebrations across Chittorgarh.",
    ],
    founderQuote: "TODO: Add a short 1-line quote from the founder about purity and taste.",
    founderName: "Rajendra Tripathi", // TODO: Verify founder credit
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
