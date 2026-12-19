"use client";

import { useEffect } from "react";

export default function ServiceTracking({ slug }: { slug: string }) {
  useEffect(() => {
    function track(event: MouseEvent) {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;
      const action =
        link.protocol === "tel:"
          ? "call_click"
          : link.hostname === "wa.me"
            ? "whatsapp_click"
            : link.hostname === "dingg.app"
              ? "booking_click"
              : null;
      if (!action) return;
      const query = new URLSearchParams(window.location.search);
      const source =
        ["gclid", "wbraid", "gbraid"].some((key) => query.has(key)) ||
        (query.get("utm_source") === "google" && query.get("utm_medium") === "cpc")
          ? "google_ads"
          : "other_or_unknown";
      void fetch("/.netlify/functions/service-click", {
        method: "POST",
        body: JSON.stringify({ slug, action, source }),
        keepalive: true,
        credentials: "omit",
        referrerPolicy: "origin",
      }).catch(() => {});
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, [slug]);
  return null;
}
