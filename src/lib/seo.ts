import type { Metadata } from "next";
import { origin } from "../../app/services/guides";

const OG_IMAGE = "/images/homepage-2.jpeg";

// Per-page title, description, canonical and social tags.
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = origin + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "Ivory Atelier", images: [{ url: OG_IMAGE }] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
