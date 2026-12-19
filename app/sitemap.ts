import type { MetadataRoute } from "next";
import { guides, origin } from "./services/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/services",
    "/contact",
    "/cafe",
    "/journey",
    "/story",
    "/privacy",
    ...guides.map((g) => "/services/" + g.slug),
  ].map((path) => ({ url: origin + path }));
}
