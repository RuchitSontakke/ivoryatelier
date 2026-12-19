import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/cafe",
  "Plume Café at Ivory Atelier, Juhu | Coffee & Menu",
  "Plume Café is the café inside Ivory Atelier in Juhu, serving single-origin filter coffee, cortado, rose cardamom latte, iced matcha and more between salon rituals.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
