import { preload } from "react-dom";
import { origin } from "./services/guides";
import type { Metadata } from "next";
import "../src/styles.css";
import { Nav } from "../src/components/site/Nav";
import { Footer } from "../src/components/site/Footer";
import { BookButton } from "../src/components/site/BookButton";
import { WhatsAppButton } from "../src/components/site/WhatsAppButton";
import { Suspense } from "react";
import { Loader } from "../src/components/site/Loader";
import { AdsTracking } from "../src/components/site/AdsTracking";
import { salonSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  verification: { google: "B3idoi1_aFD4nwsV3J2tSElRopW0yd_gIF0Of2T_qhU" },
  title: "Ivory Atelier | Hair, Nails & Beauty Salon in Juhu, Mumbai",
  description: "Ivory Atelier is Juhu's unhurried house for hair, nails and beauty, with Plume Café.",
  openGraph: { siteName: "Ivory Atelier", type: "website", images: [{ url: "/images/homepage-2.jpeg" }] },
  twitter: { card: "summary_large_image", images: ["/images/homepage-2.jpeg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Self-hosted fonts (see src/styles.css): preload the three files the first screen uses.
  for (const f of ["jost-latin-300-normal", "cormorant-garamond-latin-300-normal", "cormorant-garamond-latin-300-italic"]) {
    preload(`/fonts/${f}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(salonSchema).replace(/</g, "\\u003c") }}
        />
        <Suspense fallback={null}>
          <Loader />
        </Suspense>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <Nav />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <BookButton />
          <WhatsAppButton />
        </div>
        <AdsTracking />
      </body>
    </html>
  );
}
