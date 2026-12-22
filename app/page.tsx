import Link from "next/link";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Ivory Atelier | Luxury Hair, Nails & Beauty Salon in Juhu, Mumbai",
  "Unisex hair, nail and beauty salon in JVPD Scheme, Juhu. Haircuts, balayage, Japanese head spa, HydraFacial and bridal makeup. Open daily, 10 AM – 9 PM.",
);
import heroInterior from "@/assets/hero-interior.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import serviceNails from "@/assets/service-nails.jpg";
import serviceBeauty from "@/assets/service-beauty.jpg";
import serviceBridal from "@/assets/service-bridal.jpg";
import spaceImg from "@/assets/space.jpg";
import cafeImg from "@/assets/cafe.jpg";
import { Plume } from "@/components/site/Plume";
import { HOURS_LONG, HOURS_SHORT, MAPS_URL } from "@/lib/business";
import { ServicesCarousel } from "@/components/site/ServicesCarousel";
import { TestimonialsSlider } from "@/components/site/TestimonialsSlider";
import { SignatureSlider } from "@/components/site/SignatureSlider";
import { HeroCarousel } from "@/components/site/HeroCarousel";
const services = [
  {
    tag: "01",
    title: "Hair",
    href: "/services/hair-salon-juhu",
    alt: "Long, glossy brown waves after a cut and blow-dry",
    price: "Cuts from ₹1,500",
    body: "Cut, colour and care in generous time - a considered consultation, a proper wash, and hands that know their work. Editorial finishes, natural weight, dimension that reads like light.",
    bullets: ["Signature Cut & Styling", "Global Colour & Highlights", "Balayage", "Bridal Hair Do", "The Ritual Blow-dry"],
    img: serviceHair,
    cta: "Book an appointment",
    ctaLink: "https://dingg.app/booking/ivory-atelier-juhu"
  },
  {
    tag: "02",
    title: "Nails",
    href: "/services/luxury-nail-salon-juhu",
    alt: "A dark, almond-shaped gel manicure",
    price: "Manicures from ₹1,200",
    body: "The classical manicure - soaked, shaped, buffed, and finished in colours drawn from the palette. Nothing bright, nothing hurried. Everything considered.",
    bullets: ["Atelier Manicure", "Atelier Pedicure", "Gel Finish", "Nail Art, Restrained"],
    img: serviceNails,
    cta: "Book an appointment",
    ctaLink: "https://dingg.app/booking/ivory-atelier-juhu"
  },
  {
    tag: "03",
    title: "Beauty",
    href: "/services/luxury-facials-juhu",
    alt: "Glowing, dewy skin after a facial",
    price: "Facials from ₹4,000",
    body: "AI-guided facials, brows and finishing - quiet science, warm hands, and time enough to be still. Honest products made to last.",
    bullets: ["Ivory Signature Facial", "AI-Enhanced HydraFacial", "Red Light Therapy", "Face Gym", "Brow Architecture", "Occasion Make-up"],
    img: serviceBeauty,
    cta: "Book an appointment",
    ctaLink: "https://dingg.app/booking/ivory-atelier-juhu"
  },
  {
    tag: "04",
    title: "Bridal",
    href: "/services/bridal-makeup-juhu",
    alt: "A bride in a veil with soft, natural bridal make-up",
    price: "Bridal hair & make-up from ₹25,000",
    body: "For the day itself. Bridal hair and make-up, at the salon or at your venue, alongside a Pre-Bridal Package built around the two months before.",
    bullets: [],
    img: serviceBridal,
    cta: "Enquire about bridal",
    ctaLink: "/contact"
  },
];

const principles = [
  { n: "01", h: "Craft over speed", p: "Nothing rushed. Everything considered." },
  { n: "02", h: "Warmth over formality", p: "A host, never a front desk." },
  { n: "03", h: "Restraint over excess", p: "We remove until only the beautiful remains." },
  { n: "04", h: "Detail as devotion", p: "The unseen is finished like the seen." },
  { n: "05", h: "Discretion as respect", p: "A calm, private space. What happens here is yours." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex flex-col justify-center overflow-hidden min-h-[100dvh] pt-28 sm:pt-32 pb-10">
        <div className="mx-auto w-full max-w-[1400px] flex flex-col lg:grid gap-12 px-5 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:items-center">
          <div className="flex flex-col justify-center items-center text-center lg:items-start lg:text-left order-1 lg:order-1">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-espresso">
              IVORY ATELIER <br className="hidden lg:block" />
              <span className="italic text-brass">Where Juhu comes to be beautiful.</span>
            </h1>
            <p className="mt-6 md:mt-8 max-w-xl text-base leading-relaxed text-espresso/75 sm:text-xl">
              Your unisex hair and beauty salon in JVPD Scheme, Juhu. Discover haircuts for women and men, hair colour and balayage, nails, facials and head spa rituals, all with the unhurried care of Ivory Atelier.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start w-full sm:w-auto gap-6 lg:gap-6">
              <a
                href="https://dingg.app/booking/ivory-atelier-juhu"
                className="group/btn relative inline-flex w-full sm:w-auto justify-center items-center gap-4 md:gap-6 rounded-none bg-espresso px-8 py-5 text-ivory transition-all duration-500 hover:bg-ink hover:text-brass shadow-lg hover:shadow-[0_10px_30px_-10px_rgba(168,138,86,0.2)] border border-transparent hover:border-brass/30"
              >
                <span className="font-display text-xl italic tracking-wide">Book an appointment</span>
                <span className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-2 text-brass">
                  →
                </span>
              </a>
              <Link
                href="/services"
                className="label border-b border-espresso/30 pb-1.5 text-espresso/70 transition-colors hover:border-brass hover:text-brass tracking-[0.25em]"
              >
                Explore salon services
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-espresso/80">
              <a href="tel:+919920631414" className="underline underline-offset-4 hover:text-brass">Call +91 99206 31414</a>
              <Link href="/contact" className="underline underline-offset-4 hover:text-brass">Find us in JVPD, Juhu</Link>
              <span className="lg:hidden">{HOURS_LONG}</span>
            </div>

            <dl className="mt-10 md:mt-16 hidden lg:grid max-w-md grid-cols-3 gap-4 md:gap-6 border-t border-espresso/15 pt-6 md:pt-8">
              <div>
                <dt className="label text-espresso/50">Hours</dt>
                <dd className="mt-1 md:mt-2 font-display text-lg md:text-xl text-espresso">{HOURS_SHORT}</dd>
              </div>
              <div>
                <dt className="label text-espresso/50">Address</dt>
                <dd className="mt-1 md:mt-2 font-display text-lg md:text-xl text-espresso">
                  <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brass transition-colors">
                    Juhu
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-espresso/50">Est.</dt>
                <dd className="mt-1 md:mt-2 font-display text-lg md:text-xl text-espresso">MMXXVI</dd>
              </div>
            </dl>
          </div>

          <HeroCarousel />
        </div>
      </section>

      {/* MEN'S GROOMING */}
      <section id="mens-grooming" aria-labelledby="mens-grooming-title" className="border-y border-espresso/15 bg-ivory px-5 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="label text-espresso/70">Men’s grooming · Juhu</p>
            <h2 id="mens-grooming-title" className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl">Your cut. Your barber.<br /><span className="italic text-brass">Your time.</span></h2>
            <p className="mt-6 max-w-xl leading-relaxed text-espresso/80">Meet Asif and Hanumesh, our barbers at Ivory Atelier in JVPD Scheme, Juhu. Visit for a men’s haircut, beard trim, beard shaping or shave, with time to discuss the finish you want.</p>
            <p className="mt-4 text-sm leading-relaxed text-espresso/75">Choose Hair - Hair Cut or Hair - Mens Grooming in our online menu. After selecting your service, choose Asif or Hanumesh under Select Operator &amp; Time, subject to availability.</p>
          </div>
          <div className="border border-espresso/20 p-6 sm:p-8">
            <h3 className="font-display text-2xl text-espresso">Men’s services</h3>
            <dl className="mt-6 space-y-4 text-espresso/85">
              <div className="flex justify-between gap-4 border-b border-espresso/10 pb-4"><dt>Men’s haircut</dt><dd className="whitespace-nowrap">From ₹1,500</dd></div>
              <div className="flex justify-between gap-4 border-b border-espresso/10 pb-4"><dt>Beard trim · 15 minutes</dt><dd className="whitespace-nowrap">₹1,000</dd></div>
              <div className="flex justify-between gap-4"><dt>Beard shaping &amp; shaving</dt><dd>Enquire for pricing</dd></div>
            </dl>
            <p className="mt-5 text-sm text-espresso/70">Haircut prices vary by stylist level. Confirm the final service price when booking.</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href="https://dingg.app/booking/ivory-atelier-juhu/services" className="inline-flex items-center justify-center bg-espresso px-6 py-3 text-ivory transition-colors hover:bg-ink">Book men’s grooming →</a>
              <a href="https://wa.me/919920631414?text=Hello%20Ivory%20Atelier%2C%20I%27d%20like%20to%20book%20men%27s%20grooming%20with%20Asif%20or%20Hanumesh." className="inline-flex items-center border-b border-espresso/40 py-3 text-espresso hover:text-brass">Ask for your barber on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* FILM */}
      <section className="relative isolate flex h-[100dvh] flex-col items-center justify-center overflow-hidden gradient-espresso px-5 py-8 text-ivory sm:px-10 sm:py-10">
        {/* brass hairlines top & bottom */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent" />
        {/* soft brass glow + vignette */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass/10 blur-[120px]" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.45)_100%)]" />

        <header className="text-center animate-fade-up">
          <img
            src="/images/logo-icon.png"
            alt=""
            aria-hidden="true"
            className="mx-auto mb-4 h-8 w-auto object-contain opacity-70"
          />
          <p className="label text-brass tracking-[0.3em] uppercase">The Film</p>
          <h2 className="mt-3 font-display text-3xl leading-tight sm:text-5xl tracking-tight">
            Step inside the house.{" "}
            <span className="italic text-brass">A few quiet minutes.</span>
          </h2>
        </header>

        <figure className="mt-6 w-full max-w-[min(1200px,calc((100dvh-15rem)*16/9))] sm:mt-8 animate-fade-up [animation-delay:200ms]">
          <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-ink ring-1 ring-ivory/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8),0_0_0_1px_rgba(168,138,86,0.15)]">
            {/* brass corner accents */}
            <span className="pointer-events-none absolute left-3 top-3 z-10 h-6 w-6 border-l border-t border-brass/70" />
            <span className="pointer-events-none absolute right-3 top-3 z-10 h-6 w-6 border-r border-t border-brass/70" />
            <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-6 w-6 border-b border-l border-brass/70" />
            <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-6 w-6 border-b border-r border-brass/70" />
            <iframe
              src="https://www.youtube-nocookie.com/embed/ZW_s3BHfisg?rel=0&modestbranding=1&color=white"
              title="Ivory Atelier - The Film"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4">
            <span className="flex items-center gap-3">
              <span className="h-px w-10 bg-brass/40" />
              <span className="label text-ivory/50 tracking-[0.25em]">Ivory Atelier · Juhu</span>
            </span>
            <a
              href="https://youtu.be/ZW_s3BHfisg"
              target="_blank"
              rel="noopener noreferrer"
              className="label border-b border-ivory/30 pb-1 text-ivory/60 transition-colors hover:border-brass hover:text-brass"
            >
              Watch on YouTube →
            </a>
          </figcaption>
        </figure>
      </section>

      {/* SERVICES */}
      <section className="mx-auto flex max-w-[1400px] flex-col justify-center px-5 py-10 sm:px-10 sm:py-14">
        <header className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="label text-brass tracking-[0.3em] uppercase">01 · Services</p>
            <h2 className="mt-4 font-display text-5xl leading-tight text-espresso sm:text-6xl tracking-tight">
              Hair, nails, beauty &amp; bridal.
              <br />
              <span className="italic text-espresso/60">Four crafts, one unhurried house.</span>
            </h2>
            <p className="mt-6 text-lg sm:text-xl text-espresso/70 max-w-xl leading-relaxed font-light">
              Hair, nails, beauty, and the signature rituals Ivory Atelier is known for - each done in
              generous time, with AI-guided precision where it matters.
            </p>
          </div>
          <Link
            href="/services"
            className="label self-end border-b border-espresso/40 pb-1 text-espresso/70 hover:border-brass hover:text-brass"
          >
            All Services →
          </Link>
        </header>

        <ServicesCarousel services={services} />
      </section>

      {/* PRINCIPLES / SPACE SPLIT */}
      <section className="flex flex-col justify-center gradient-espresso text-ivory">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-12 sm:px-10 sm:py-16 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <div className="relative">
            <Image
              src={spaceImg}
              alt="The Ivory Atelier lounge with a curved tan sofa, arched windows and styling stations"
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={72}
              className="h-full min-h-[420px] w-full rounded-sm object-cover contrast-[1.05] sepia-[0.1] brightness-[0.95] hover:sepia-0 hover:brightness-100 transition-all duration-[1200ms] ease-out"
            />
          </div>
          <div>
            <p className="label text-brass">What we hold to</p>
            <h2 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">
              Five quiet <span className="italic text-brass">laws</span>.
            </h2>
            <ol className="mt-12 space-y-6">
              {principles.map((p) => (
                <li
                  key={p.n}
                  className="grid grid-cols-[auto_1fr] gap-6 border-t border-ivory/10 pt-6"
                >
                  <span className="label pt-1 text-brass">{p.n}</span>
                  <div>
                    <h3 className="font-display text-2xl text-ivory">{p.h}</h3>
                    <p className="mt-1 text-ivory/70">{p.p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FEATURED RITUALS */}
      <section className="bg-alabaster text-espresso">
        <div className="mx-auto grid max-w-[1400px] gap-0 px-5 sm:px-10 md:grid-cols-[1fr_1.4fr]">

          {/* Left panel */}
          <div className="flex flex-col justify-center py-16 sm:py-20 md:pr-16 md:py-24">
            <p className="label text-brass">Featured Ritual</p>
            <h2 className="mt-4 font-display text-5xl leading-tight text-espresso sm:text-6xl">
              The house signatures.
              <br />
              <span className="italic text-espresso/60">Four rituals guests return for.</span>
            </h2>
            <div className="mt-12 h-px w-12 bg-brass/40" />
            <p className="mt-8 text-espresso/70 leading-relaxed max-w-xs">
              Signature rituals built on AI precision and Korean craft - each one a reason guests return.
            </p>
            <Link
              href="/services"
              className="label mt-10 inline-block border-b border-espresso/30 pb-1.5 text-espresso/70 hover:border-brass hover:text-brass transition-colors tracking-[0.25em]"
            >
              Discover the rituals →
            </Link>
          </div>

          {/* Right panel — vertical card stack */}
          <div className="flex flex-col divide-y divide-espresso/10 border-l border-espresso/10 md:py-16">
            {[
              {
                title: "Korean Glass Hair Treatment",
                href: "/services/korean-hair-spa-mumbai",
                body: "The ultra-sleek, mirror-like finish inspired by Korean beauty - cuticles sealed, shine amplified, frizz gone.",
              },
              {
                title: "AI-Powered Japanese Head Spa",
                href: "/services/japanese-head-spa-mumbai",
                body: "A scalp-wellness ritual guided by AI analysis - deep cleansing, therapeutic massage, steam, and a hydrating face mask.",
              },
              {
                title: "AI-Powered Korean Scalp Treatments",
                href: "/services/korean-hair-spa-mumbai",
                body: "Personalised scalp therapy - for dryness, oiliness, dandruff or hair fall - built from your own scalp analysis.",
              },
              {
                title: "Peptide Hair Repair Treatment",
                href: "/services",
                body: "An intensive peptide-infused ritual that rebuilds weakened strands from within.",
              },
            ].map((r) => (
              <Link
                key={r.title}
                href={r.href}
                className="group flex flex-col gap-3 px-8 py-8 md:px-12 md:py-10 hover:bg-sand/30 transition-colors duration-500"
              >
                <h3 className="font-display text-2xl leading-snug tracking-tight text-espresso group-hover:text-brass transition-colors duration-500 sm:text-3xl">
                  {r.title}
                </h3>
                <p className="text-espresso/70 leading-relaxed text-sm sm:text-base">
                  {r.body}
                </p>
                <span className="label text-espresso/70 group-hover:text-brass transition-colors">Learn more →</span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* SIGNATURE SLIDER */}
      <SignatureSlider />

      {/* CAFÉ TEASER */}
      <section className="mx-auto flex max-w-[1400px] flex-col justify-center px-5 py-12 sm:px-10 sm:py-16">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div className="order-2 md:order-1">
            {/* Plume Café branded lockup */}
            <div className="mb-4">
              <img
                src="/images/logo-plume-transparent.png"
                alt="Plume Café logo"
                className="h-24 sm:h-32 w-auto object-contain -ml-4"
              />
            </div>
            <h2 className="mt-4 font-display text-5xl leading-tight text-espresso sm:text-6xl">
              A pause worth
              <br />
              <span className="italic">staying for.</span>
            </h2>
            <p className="mt-6 max-w-md text-espresso/75">
              Named for the single feather at the centre of our mark - the plume, held back, never the full
              fan. Plume Café is the social centre of Ivory Atelier, where guests linger between rituals, not
              just wait for them.
            </p>
            <p className="mt-4 max-w-md text-espresso/75">
              Single-origin filter. Cortado. Rose cardamom latte. Iced matcha. A proper mojito, if the
              afternoon calls for one.
            </p>
            <Link
              href="/cafe"
              className="label mt-8 inline-block border-b border-espresso/40 pb-1 text-espresso/70 hover:border-brass hover:text-brass"
            >
              View full café menu →
            </Link>
          </div>
          <figure className="order-1 md:order-2">
            <Image
              src="/images/pause.jpeg"
              alt="A cup of coffee in afternoon light at Plume Café"
              width={1400}
              height={1200}
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={72}
              className="w-full aspect-[7/6] rounded-sm object-cover contrast-[1.05] sepia-[0.05] brightness-[0.98] hover:sepia-0 hover:brightness-100 transition-all duration-[1200ms] ease-out"
            />
          </figure>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden py-20 sm:py-28 min-h-[500px] w-full">
        {/* Background Image with Blur */}
        <div className="absolute inset-0 z-0">
          {/* Heavily blurred backdrop: a small, low-quality copy looks the same. */}
          <Image
            src={serviceHair}
            alt=""
            fill
            sizes="640px"
            quality={40}
            className="object-cover brightness-[0.5] sepia-[0.2] blur-md scale-110"
          />
          <div className="absolute inset-0 bg-espresso/60 mix-blend-multiply" />
        </div>

        <div className="relative z-10 w-full flex flex-col items-center">
          <TestimonialsSlider />

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ground="dark"
            className="mt-10 md:mt-14 flex flex-col items-center gap-2 text-center text-ivory/90 hover:text-ivory transition-colors"
          >
            <span className="font-display italic text-3xl md:text-4xl tracking-wide drop-shadow-md">
              Rated 4.9 <span aria-hidden="true" className="text-brass">★</span> on Google
            </span>
            <span className="label tracking-[0.25em] text-ivory/70 underline underline-offset-4">
              Read all 360+ reviews
            </span>
          </a>
        </div>
      </section>

      {/* PROMISE + CLOSING — merged */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden gradient-ivory px-5 py-16 text-center sm:px-10 sm:py-20">
        <img
          src="/images/logo-icon.png"
          alt=""
          className="mx-auto h-24 w-auto object-contain animate-float"
        />

        <blockquote className="relative mt-12 max-w-4xl font-display text-4xl leading-[1.15] text-espresso sm:text-6xl tracking-tight">
          <span className="italic text-brass font-light">"</span>
          <span className="italic font-light">You will leave a little more yourself than when you arrived.</span>
          <span className="italic text-brass font-light">"</span>
          <cite className="label mt-8 block not-italic text-espresso/40 tracking-[0.3em]">
            - The Brand Promise
          </cite>
        </blockquote>

        <div className="my-20 h-px w-24 bg-espresso/15" />

        <p className="label text-espresso/50 tracking-[0.25em]">The invitation</p>
        <h2 className="mt-6 font-display text-6xl leading-tight text-espresso sm:text-7xl tracking-tight">
          Take the afternoon.
          <br />
          <span className="italic text-brass">We'll take care of the rest.</span>
        </h2>
        <a target="_blank"
          href="https://dingg.app/booking/ivory-atelier-juhu"
          className="group/btn relative mt-14 inline-flex items-center gap-6 rounded-none bg-espresso px-10 py-5 text-ivory transition-all duration-500 hover:bg-ink hover:text-brass shadow-xl hover:shadow-[0_15px_40px_-10px_rgba(168,138,86,0.25)] border border-transparent hover:border-brass/30"
        >
          <span className="font-display text-xl italic tracking-wide">Book an appointment</span>
          <span className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-2 text-brass">→</span>
        </a>
      </section>
    </>
  );
}
