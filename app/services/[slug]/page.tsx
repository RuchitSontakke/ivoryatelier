import ServiceTracking from "../ServiceTracking";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { guides, origin } from "../guides";
import { ADDRESS_FULL, GEO, HOURS_LONG, MAPS_URL, OPENING_HOURS_SPEC, POSTAL_ADDRESS, PHONE_E164 } from "@/lib/business";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

async function guide({ params }: Props) {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const g = await guide(props);
  const title = g.title + " | Ivory Atelier";
  const url = origin + "/services/" + g.slug;
  const description = g.intro;
  const images = [origin + g.image];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ServiceGuide(props: Props) {
  const g = await guide(props);
  const isLocalAdPage = g.slug === "hair-salon-juhu" || g.slug === "luxury-nail-salon-juhu";
  const chat =
    "https://wa.me/919920631414?text=" +
    encodeURIComponent(
      "Hello Ivory Atelier, could you confirm pricing and availability for " + g.title + "?",
    );
  const provider = {
    "@type": "BeautySalon",
    "@id": origin + "/#salon",
    name: "Ivory Atelier",
    url: origin,
    telephone: PHONE_E164,
    address: POSTAL_ADDRESS,
    geo: { "@type": "GeoCoordinates", ...GEO },
    hasMap: MAPS_URL,
    openingHoursSpecification: [OPENING_HOURS_SPEC],
  };
  // Prices from the page's price list, so Google can show them. "From ₹X" is a starting price.
  const offers = g.options.flatMap(([name, price]) => {
    const m = String(price).match(/^(From\s+)?₹\s?([\d,]+)$/);
    if (!m) return [];
    const amount = Number(m[2].replace(/,/g, ""));
    return [{
      "@type": "Offer",
      name,
      priceCurrency: "INR",
      ...(m[1] ? {} : { price: amount }),
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "INR",
        ...(m[1] ? { minPrice: amount } : { price: amount }),
      },
      availability: "https://schema.org/InStock",
      url: origin + "/services/" + g.slug,
    }];
  });
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: g.title,
    serviceType: g.title,
    description: g.intro,
    url: origin + "/services/" + g.slug,
    image: origin + g.image,
    areaServed: "Juhu, Mumbai",
    provider,
    ...(offers.length ? { offers } : {}),
  };
  const faqSchema = g.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: g.faqs.map(([q, ans]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: ans },
        })),
      }
    : null;
  return (
    <article className="mx-auto max-w-6xl px-6 pb-28 pt-28 sm:px-10 sm:pt-36 text-espresso">
      <ServiceTracking slug={g.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />
      )}
      <div className={`grid items-center md:grid-cols-2 md:gap-16 ${isLocalAdPage ? "gap-6" : "gap-9"}`}>
        <div>
          <a className="label underline underline-offset-4" href="/services">
            All services
          </a>
          <h1 className={isLocalAdPage ? "mt-4 text-4xl leading-tight tracking-tight sm:text-5xl lg:text-7xl" : "mt-7 text-5xl leading-none tracking-tight lg:text-7xl"}>{g.title}</h1>
          <p className={isLocalAdPage ? "mt-4 max-w-lg text-base leading-relaxed text-espresso/85 sm:text-lg" : "mt-6 max-w-lg text-lg leading-relaxed"}>{g.intro}</p>
          {isLocalAdPage && (
            <>
              <p className="mt-3 text-sm font-medium text-espresso/80">JVPD Scheme, Juhu · {HOURS_LONG}</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {g.options.slice(0, 2).map(([label, price]) => (
                  <a key={label} href="#service-prices" className="min-h-16 border border-espresso/15 p-3 hover:border-brass">
                    <span className="block text-sm text-espresso/80">{label}</span>
                    <span className="block font-display text-lg">{price}</span>
                  </a>
                ))}
              </div>
              <a href="#service-prices" className="mt-2 inline-flex min-h-10 items-center text-sm underline underline-offset-4">View all services and prices</a>
            </>
          )}
          <div className={isLocalAdPage ? "mt-3 grid gap-3 sm:grid-cols-2" : "mt-7 flex flex-wrap items-center gap-5"}>
            <a
              className={isLocalAdPage ? "inline-flex min-h-12 items-center justify-center rounded-full bg-espresso px-6 py-3 text-white" : "rounded-full bg-espresso px-6 py-3 text-white"}
              href={g.options.length ? "https://dingg.app/booking/ivory-atelier-juhu/services" : chat}
              target="_blank"
              rel="noopener noreferrer"
            >
              {g.options.length ? "Book an appointment" : "Ask about Kérastase"}
            </a>
            {g.options.length > 0 && (
              <a
                className={isLocalAdPage ? "inline-flex min-h-12 items-center justify-center underline underline-offset-4" : "underline underline-offset-4"}
                href={chat}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp
              </a>
            )}
          </div>
          {isLocalAdPage && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href="tel:+919920631414" className="min-h-12 flex items-center justify-center border border-espresso/30 px-3 text-sm hover:bg-sand/30">Call salon</a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="min-h-12 flex items-center justify-center border border-espresso/30 px-3 text-sm hover:bg-sand/30">Get directions</a>
            </div>
          )}
        </div>
        <div className="relative aspect-[5/3] overflow-hidden rounded-t-full md:aspect-[5/6]">
          <Image
            src={g.image}
            alt={g.title + " at Ivory Atelier"}
            fill
            priority
            sizes="(min-width: 768px) 500px, 94vw"
            className="object-cover"
          />
        </div>
      </div>
      <div id="service-prices" className="mt-12 scroll-mt-28 grid gap-10 border-y border-espresso/20 py-12 md:grid-cols-2 md:gap-16">
        <section>
          <h2 className="mb-5 text-4xl">
            {g.options.length ? "Services and prices" : "Planning your ritual"}
          </h2>
          {g.options.length ? (
            <dl className="divide-y divide-espresso/15">
              {g.options.map(([label, price]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt>{label}</dt>
                  <dd className="whitespace-nowrap font-medium">{price}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="leading-7">
              Ask the salon to confirm the current Kérastase rituals, duration and price before you
              reserve a time. Let us know if you would like to include styling afterwards.
            </p>
          )}
        </section>
        <section>
          <h2 className="mb-5 text-4xl">{g.question}</h2>
          <p className="leading-7">{g.advice}</p>
        </section>
      </div>
      {g.included.length > 0 && (
        <section className="mt-12">
          <h2 className="text-4xl">What’s included</h2>
          <ul className="mt-6 grid gap-x-12 gap-y-3 md:grid-cols-2">
            {g.included.map((item) => (
              <li key={item} className="flex gap-3 leading-7">
                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {g.faqs.length > 0 && (
        <section className="mt-12 border-t border-espresso/20 pt-12">
          <h2 className="text-4xl">Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-espresso/15 border-y border-espresso/15">
            {g.faqs.map(([q, ans]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg [&::-webkit-details-marker]:hidden">
                  <h3 className="font-normal">{q}</h3>
                  <span aria-hidden="true" className="text-2xl leading-none text-brass transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl leading-7 text-espresso/80">{ans}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      <section className="mt-12">
        <h2 className="text-4xl">Visit Ivory Atelier</h2>
        <p className="mt-4">{ADDRESS_FULL}</p>
        <p className="mt-2">{HOURS_LONG}</p>
        <div className="mt-4 flex flex-wrap gap-6 underline underline-offset-4">
          <a href="tel:+919920631414">Call +91 99206 31414</a>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Map and directions</a>
        </div>
      </section>
      <nav aria-label="Related services" className="mt-12 flex flex-wrap gap-6">
        {guides
          .filter((x) => g.related.includes(x.slug))
          .map((x) => (
            <a
              key={x.slug}
              href={"/services/" + x.slug}
              className="border-b border-espresso/40 pb-1"
            >
              {x.title} →
            </a>
          ))}
      </nav>
    </article>
  );
}
