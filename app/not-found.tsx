import Link from "next/link";
import type { Metadata } from "next";
import { Plume } from "@/components/site/Plume";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Page not found | Ivory Atelier, Juhu",
  robots: { index: false },
};

const BOOKING_URL = "https://dingg.app/booking/ivory-atelier-juhu/services";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-6 pb-24 pt-32 text-center text-espresso">
      <Plume className="h-12 w-12 text-brass" />
      <p className="label mt-8 tracking-[0.3em] text-espresso/60">404 · Page not found</p>
      <h1 className="mt-4 font-display text-5xl leading-tight tracking-tight sm:text-6xl">
        This page has wandered off.
      </h1>
      <p className="mt-6 max-w-xl leading-relaxed text-espresso/75 sm:text-lg">
        The link may be old or mistyped. Here’s where most guests are headed.
      </p>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm bg-espresso px-8 py-4 font-display text-lg italic text-alabaster transition-colors hover:bg-espresso/90"
        >
          Book an appointment
        </a>
        <Link
          href="/services"
          className="rounded-sm border border-espresso/30 px-8 py-4 font-display text-lg italic transition-colors hover:border-brass hover:text-brass"
        >
          Explore our services
        </Link>
      </div>

      <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-espresso/70">
        <li><Link href="/" className="underline underline-offset-4 hover:text-brass">Home</Link></li>
        <li><Link href="/contact" className="underline underline-offset-4 hover:text-brass">Contact &amp; directions</Link></li>
        <li>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-brass">
            WhatsApp us
          </a>
        </li>
        <li><a href={PHONE_TEL} className="underline underline-offset-4 hover:text-brass">Call {PHONE_DISPLAY}</a></li>
      </ul>
    </section>
  );
}
