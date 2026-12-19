import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/journey",
  "The Unhurried Hour: Your Visit | Ivory Atelier, Juhu",
  "What a visit to Ivory Atelier in Juhu looks like, from the first consultation to the final finish, at an unhurried pace.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
