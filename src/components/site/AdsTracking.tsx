"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

// Google Ads conversion tracking for the Book, WhatsApp and Call buttons on every page.
const ADS_ID = "AW-18400683734";
const LABELS = {
  booking: "pEqqCKy3ytUdENbNkMZE",
  whatsapp: "hVnbCK-3ytUdENbNkMZE",
  call: "DrGRCLK3ytUdENbNkMZE",
} as const;
const LIVE_HOSTS = ["ivoryatelierbeauty.com", "www.ivoryatelierbeauty.com"];

type AdsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

function leadType(link: HTMLAnchorElement): keyof typeof LABELS | null {
  if (link.protocol === "tel:") return "call";
  if (link.hostname === "wa.me") return "whatsapp";
  if (link.hostname === "dingg.app") return "booking";
  return null;
}

export function AdsTracking() {
  const [live, setLive] = useState(false);

  useEffect(() => {
    // Only the live site reports to Google Ads, not previews or local copies.
    if (!LIVE_HOSTS.includes(window.location.hostname)) return;
    const w = window as AdsWindow;
    w.dataLayer = w.dataLayer ?? [];
    // Google's tag reads the arguments object itself, so this can't be a rest-args array.
    w.gtag ??= function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    // Measure ad results only; don't use visits for personalised ads.
    w.gtag("set", "allow_ad_personalization_signals", false);
    w.gtag("config", ADS_ID);
    setLive(true);

    function onClick(event: MouseEvent) {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      const type = link && leadType(link);
      if (!type) return;
      w.gtag?.("event", "conversion", {
        send_to: `${ADS_ID}/${LABELS[type]}`,
        value: 1.0,
        currency: "INR",
        transport_type: "beacon",
      });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return live ? (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`}
      strategy="afterInteractive"
    />
  ) : null;
}
