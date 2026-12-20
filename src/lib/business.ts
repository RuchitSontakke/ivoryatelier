// Single source of truth for Ivory Atelier's business details (NAP + hours).
// Keep this identical to the Google Business Profile.

export const PHONE_DISPLAY = "+91 99206 31414";
export const PHONE_TEL = "tel:+919920631414";
export const PHONE_E164 = "+919920631414";
export const EMAIL = "juhumanagement@ivoryatelierbeauty.com";
export const INSTAGRAM_HANDLE = "ivoryatelierjuhu";
export const INSTAGRAM_URL = "https://www.instagram.com/ivoryatelierjuhu/";
export const WHATSAPP_URL =
  "https://wa.me/919920631414?text=" +
  encodeURIComponent("Hello Ivory Atelier, I'd like to book an appointment.");

// Address lines, in display order.
export const ADDRESS_LINES = [
  "Ground Floor, Plot Number 35",
  "Rameshwar, 10th Rd",
  "Nutan Laxmi Society, JVPD Scheme Juhu",
  "Vile Parle West",
  "Mumbai, Maharashtra 400049",
];

export const ADDRESS_FULL =
  "Ground Floor, Plot Number 35, Rameshwar, 10th Rd, Nutan Laxmi Society, JVPD Scheme Juhu, Vile Parle West, Mumbai, Maharashtra 400049";

export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress:
    "Ground Floor, Plot Number 35, Rameshwar, 10th Rd, Nutan Laxmi Society, JVPD Scheme Juhu, Vile Parle West",
  addressLocality: "Mumbai",
  addressRegion: "Maharashtra",
  postalCode: "400049",
  addressCountry: "IN",
} as const;

export const GEO = { latitude: 19.1077575, longitude: 72.830163 };

// Google Maps listing for Ivory Atelier.
export const MAPS_URL =
  "https://www.google.com/maps/place/Ivory+Atelier/@19.1077575,72.8275881,938m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3be7c9b9acf4b747:0x6796209d19d4904c!8m2!3d19.1077575!4d72.830163!16s%2Fg%2F11zgm1q79v";
export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent("Ivory Atelier, " + ADDRESS_FULL) +
  "&z=16&output=embed";

// Opening hours.
export const HOURS_SHORT = "10 AM – 9 PM";
export const HOURS_LONG = "Open daily, 10 AM – 9 PM";
export const OPENING_HOURS_SPEC = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "10:00",
  closes: "21:00",
} as const;
