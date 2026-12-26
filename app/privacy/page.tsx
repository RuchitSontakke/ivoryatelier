import { pageMeta } from "@/lib/seo";
import { ADDRESS_FULL, EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/business";

export const metadata = pageMeta(
  "/privacy",
  "Privacy Policy | Ivory Atelier, Juhu",
  "How Ivory Atelier handles your information when you visit our website, book an appointment or contact us.",
);

const UPDATED = "27 December 2026";

const sections: { h: string; body: React.ReactNode }[] = [
  {
    h: "Who we are",
    body: (
      <p>
        Ivory Atelier is a hair, nail and beauty salon with Plume Café at {ADDRESS_FULL}. This policy
        explains what information we handle when you use ivoryatelierbeauty.com, book an appointment
        or get in touch with us.
      </p>
    ),
  },
  {
    h: "What this website collects",
    body: (
      <>
        <p>
          This website has no sign-up or contact form, and we do not ask for personal details on the
          site itself.
        </p>
        <p>
          On our service pages, we count how often the call, WhatsApp and booking buttons are tapped,
          and whether the visit came from a Google ad. These counts are stored as daily totals. They
          do not include your name, phone number, IP address or any other detail that identifies you.
        </p>
        <p>
          We use Google Ads measurement to see whether our ads lead people to book, call or message
          us. If you arrive from one of our Google ads, Google may set a cookie and record that the
          ad was followed by a tap on one of these buttons. Google also receives technical details
          such as your IP address and browser type. We have turned off the use of this information
          for personalised advertising. You can block or delete cookies in your browser settings.
        </p>
        <p>
          Our hosting provider, Netlify, keeps standard technical logs (such as IP address, browser
          type and pages requested) to run and protect the website.
        </p>
      </>
    ),
  },
  {
    h: "Booking an appointment",
    body: (
      <p>
        Online bookings are handled by Dingg (dingg.app), our booking provider. When you book, you
        give your details to Dingg, and they share them with us so we can manage your appointment.
        Dingg’s own privacy policy explains how they handle your information.
      </p>
    ),
  },
  {
    h: "When you contact us",
    body: (
      <p>
        If you call, email or message us on WhatsApp, we receive your phone number or email address
        and whatever you choose to tell us. We use this only to reply to you and to arrange your
        visit. WhatsApp messages are also subject to WhatsApp’s privacy policy.
      </p>
    ),
  },
  {
    h: "Embedded content from other websites",
    body: (
      <p>
        Some pages show a Google Map or a YouTube video. These are loaded from Google, which may set
        cookies or collect information about your visit under Google’s own privacy policy. Our
        YouTube video uses YouTube’s privacy-enhanced mode.
      </p>
    ),
  },
  {
    h: "Skin and scalp analysis in the salon",
    body: (
      <p>
        Some of our treatments begin with an AI-assisted skin or scalp analysis. This takes place in
        the salon, not on this website. Please ask our team how your analysis results are stored and
        used. You can choose not to have an analysis.
      </p>
    ),
  },
  {
    h: "Your choices and rights",
    body: (
      <p>
        You can ask us what information we hold about you, ask us to correct it, or ask us to delete
        it, in line with India’s Digital Personal Data Protection Act, 2023. Contact us using the
        details below and we will respond as soon as we can.
      </p>
    ),
  },
  {
    h: "Contact us",
    body: (
      <p>
        Email <a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a> or call{" "}
        <a className="underline underline-offset-4" href={PHONE_TEL}>{PHONE_DISPLAY}</a>.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <article className="mx-auto max-w-3xl px-6 pb-28 pt-28 text-espresso sm:px-10 sm:pt-36">
      <h1 className="font-display text-5xl leading-none tracking-tight sm:text-6xl">Privacy policy</h1>
      <p className="mt-5 text-espresso/75">Last updated {UPDATED}</p>
      <div className="mt-12 space-y-10">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-display text-3xl">{s.h}</h2>
            <div className="mt-4 space-y-4 leading-7 text-espresso/80">{s.body}</div>
          </section>
        ))}
      </div>
    </article>
  );
}
