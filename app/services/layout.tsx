import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services",
  "Salon Services & Prices in Juhu, Mumbai | Ivory Atelier",
  "Haircuts, colour and balayage, manicures and gel nails, facials, Japanese head spa, Korean scalp treatments, barber services and bridal makeup at Ivory Atelier, Juhu.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
