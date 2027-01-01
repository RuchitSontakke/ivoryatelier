import Link from "next/link";
import { Plume } from "./Plume";
import { ADDRESS_LINES, EMAIL, HOURS_LONG, INSTAGRAM_HANDLE, INSTAGRAM_URL, MAPS_URL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/business";

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 pb-10 sm:px-10 sm:pt-28">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3 text-alabaster">
              <img
                src="/images/logo-icon.png"
                alt="Ivory Atelier"
                className="h-12 w-auto object-contain brightness-0 invert opacity-90 -ml-1"
              />
              <span className="font-display text-xl tracking-[0.32em] uppercase">
                Ivory Atelier
              </span>
            </div>
            <p className="mt-6 max-w-sm font-display text-3xl leading-tight text-ivory/85">
              A quieter kind of&nbsp;beautiful.
            </p>
            <p className="label mt-4 text-ivory/60">
              आयवरी एटेलियर · हेयर | नेल्स | ब्यूटी
            </p>
          </div>

          {/* The House + Craft: side by side on mobile */}
          <div className="grid grid-cols-2 gap-8 md:contents">
            <div>
              <h2 className="label text-brass">The House</h2>
              <ul className="mt-5 space-y-3 text-ivory/75">
                <li><Link href="/" className="hover:text-brass">Home</Link></li>
                <li><Link href="/story" className="hover:text-brass">The Story</Link></li>
                <li><Link href="/journey" className="hover:text-brass">The Unhurried Hour</Link></li>
                <li><Link href="/cafe" className="hover:text-brass">The Café</Link></li>
                <li><Link href="/contact" className="hover:text-brass">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="label text-brass">Craft</h2>
              <ul className="mt-5 space-y-3 text-ivory/75">
                {[
                  ["/services/hair-salon-juhu", "Hair salon"],
                  ["/services/balayage-juhu", "Balayage & colour"],
                  ["/services/japanese-head-spa-mumbai", "Japanese head spa"],
                  ["/services/korean-hair-spa-mumbai", "Korean hair spa"],
                  ["/services/kerastase-salon-juhu", "Kérastase rituals"],
                  ["/services/luxury-nail-salon-juhu", "Nails"],
                  ["/services/luxury-facials-juhu", "Facials"],
                  ["/services/bridal-makeup-juhu", "Bridal make-up"],
                ].map(([href, label]) => (
                  <li key={href}><Link href={href} className="hover:text-brass">{label}</Link></li>
                ))}
                <li><a href="https://dingg.app/booking/ivory-atelier-juhu/services" target="_blank" rel="noopener noreferrer" className="hover:text-brass">Book an appointment</a></li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="label text-brass">Address</h2>
            <address className="mt-5 space-y-1 not-italic text-ivory/75">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-brass transition-colors">
                {ADDRESS_LINES.map((line) => <p key={line}>{line}</p>)}
              </a>
              <p className="pt-3">{HOURS_LONG}</p>
              <a href={`mailto:${EMAIL}`} className="block pt-3 hover:text-brass transition-colors">{EMAIL}</a>
              <a href={PHONE_TEL} className="block hover:text-brass transition-colors">{PHONE_DISPLAY}</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-brass transition-colors">WhatsApp us</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="block hover:text-brass transition-colors">Instagram @{INSTAGRAM_HANDLE}</a>
            </address>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 pb-20 sm:flex-row sm:items-center sm:pb-24">
          <p className="label text-ivory/60">
            © 2026 Ivory Atelier · <Link href="/privacy" className="hover:text-brass transition-colors">Privacy policy</Link>
          </p>
          <p className="label text-ivory/60">
            Held to calm, craft &amp; warmth.
          </p>
        </div>
      </div>
    </footer>
  );
}