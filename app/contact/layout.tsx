import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Contact & Directions | Ivory Atelier, JVPD Juhu, Mumbai",
  "Visit Ivory Atelier at Ground Floor, Plot 35, Rameshwar, 10th Rd, JVPD Scheme Juhu, Mumbai 400049. Open daily 10 AM – 9 PM. Call or WhatsApp +91 99206 31414.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
