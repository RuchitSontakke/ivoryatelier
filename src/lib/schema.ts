import { origin } from "../../app/services/guides";
import { EMAIL, GEO, INSTAGRAM_URL, MAPS_URL, OPENING_HOURS_SPEC, PHONE_E164, POSTAL_ADDRESS } from "./business";

// Site-wide BeautySalon schema. The @id matches the provider used on service pages.
export const salonSchema = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": origin + "/#salon",
  name: "Ivory Atelier",
  description:
    "Unisex hair, nail and beauty salon with Plume Café in JVPD Scheme, Juhu, Mumbai.",
  url: origin,
  logo: origin + "/images/logo-ivory.png",
  image: [origin + "/images/homepage-2.jpeg", origin + "/images/facade.webp"],
  telephone: PHONE_E164,
  email: EMAIL,
  address: POSTAL_ADDRESS,
  geo: { "@type": "GeoCoordinates", ...GEO },
  hasMap: MAPS_URL,
  openingHoursSpecification: [OPENING_HOURS_SPEC],
  areaServed: ["Juhu", "Vile Parle West", "Andheri West", "Mumbai"],
  currenciesAccepted: "INR",
  priceRange: "₹₹₹",
  sameAs: [INSTAGRAM_URL, MAPS_URL],
};
