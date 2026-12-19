import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/story",
  "Our Story | Ivory Atelier, Juhu, Mumbai",
  "The story behind Ivory Atelier, Juhu's unhurried house for hair, nails and beauty, and the meaning of the plume in our mark.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
