import { getStore } from "@netlify/blobs";
import { guides, origin } from "../../app/services/guides";

export default async function record(request: Request) {
  if (request.method !== "POST" || request.headers.get("origin") !== origin)
    return new Response(null, { status: 403 });
  if (Number(request.headers.get("content-length")) > 256)
    return new Response(null, { status: 413 });
  const { slug, action, source } = (await request.json().catch(() => null)) ?? {};
  if (
    !guides.some((g) => g.slug === slug) ||
    !["call_click", "whatsapp_click", "booking_click"].includes(action) ||
    !["google_ads", "other_or_unknown"].includes(source)
  )
    return new Response(null, { status: 400 });

  const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());
  const store = getStore({ name: "service-clicks", consistency: "strong" });
  const key = day + ".json";
  const field = [slug, action, source].join("/");
  for (let i = 0; i < 5; i++) {
    const prev = await store.getWithMetadata(key, { type: "json" });
    const counts: Record<string, number> = prev?.data ?? {};
    counts[field] = (counts[field] ?? 0) + 1;
    const result = await store.setJSON(
      key,
      counts,
      prev ? { onlyIfMatch: prev.etag } : { onlyIfNew: true },
    );
    if (result.modified) return new Response(null, { status: 204 });
  }
  return new Response(null, { status: 503 });
}

export const config = { rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip"] } };
