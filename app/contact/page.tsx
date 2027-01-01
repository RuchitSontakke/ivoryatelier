import Link from "next/link";
import { Plume } from "@/components/site/Plume";
import {
  ADDRESS_LINES,
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  HOURS_LONG,
  MAPS_EMBED_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
} from "@/lib/business";

export default function Contact() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-16 pt-28 sm:px-10 sm:pt-36 sm:pb-24">
      <div className="grid gap-14 md:grid-cols-[1fr_1fr]">
        <div>
          {/* <p className="label text-brass">Contact</p> */}
          <h1 className="mt-6 font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] text-espresso">
            Visit us.
          </h1>
          <a
            href="https://dingg.app/booking/ivory-atelier-juhu/services"
            className="group mt-10 inline-flex items-center gap-4 rounded-none bg-espresso px-8 py-4 text-ivory transition-all duration-500 hover:bg-ink hover:text-brass shadow-lg hover:shadow-[0_10px_30px_-10px_rgba(168,138,86,0.2)] border border-transparent hover:border-brass/30"
          >
            <span className="font-display text-lg italic tracking-wide">Book an appointment</span>
            <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-2 text-brass">→</span>
          </a>


        </div>

        <div className="min-w-0 rounded-sm border border-espresso/15 bg-alabaster p-6 sm:p-12">

          <dl className="mt-8 space-y-8">
            {[
              {
                k: "Address",
                v: ADDRESS_LINES.map((text) => ({ text })),
                href: MAPS_URL,
              },
              {
                k: "Hours",
                v: [{ text: HOURS_LONG }],
              },
              {
                k: "Call",
                v: [{ text: PHONE_DISPLAY, href: PHONE_TEL }],
              },
              {
                k: "WhatsApp",
                v: [{ text: "Message us on WhatsApp", href: WHATSAPP_URL }],
              },
              {
                k: "Email",
                v: [{ text: EMAIL, href: `mailto:${EMAIL}` }],
              },
              {
                k: "Instagram",
                v: [{ text: `@${INSTAGRAM_HANDLE}`, href: INSTAGRAM_URL }],
              },
            ].map((row) => (
              <div key={row.k} className="grid grid-cols-[84px_minmax(0,1fr)] sm:grid-cols-[100px_minmax(0,1fr)] items-baseline gap-4 sm:gap-6 border-t border-espresso/10 pt-6">
                <dt className="label text-brass">{row.k}</dt>
                <dd className="min-w-0 space-y-1 break-words font-display text-lg text-espresso">
                  {row.href ? (
                    <a href={row.href} target="_blank" rel="noopener noreferrer" className="block hover:text-brass transition-colors">
                      {row.v.map((line, i) => <p key={i}>{line.text}</p>)}
                    </a>
                  ) : (
                    row.v.map((line, i) =>
                      "href" in line ? (
                        <a
                          key={i}
                          href={line.href}
                          {...(line.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="block break-words hover:text-brass transition-colors"
                        >
                          {line.text}
                        </a>
                      ) : (
                        <p key={i}>{line.text}</p>
                      )
                    )
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-14 overflow-hidden rounded-sm border border-espresso/15">
        <iframe
          title="Map showing Ivory Atelier in JVPD Scheme, Juhu, Mumbai"
          src={MAPS_EMBED_URL}
          className="block h-[360px] w-full sm:h-[440px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}