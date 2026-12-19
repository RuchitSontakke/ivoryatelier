import { WHATSAPP_URL } from "@/lib/business";

/**
 * Floating WhatsApp button — bottom-left on every page,
 * opposite the booking button on the right.
 */
export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Ivory Atelier on WhatsApp"
      className="group fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-espresso p-3 text-alabaster ring-1 ring-brass/40 shadow-[0_18px_40px_-18px_rgba(51,38,29,0.55)] transition-all duration-500 hover:shadow-[0_22px_60px_-18px_rgba(51,38,29,0.7)] sm:bottom-8 sm:left-8 sm:pr-5"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 fill-[#25D366]">
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.41 9.42-9.41 2.51 0 4.88.98 6.65 2.76a9.35 9.35 0 0 1 2.75 6.66c0 5.19-4.23 9.41-9.41 9.41M20.06 3.98A11.27 11.27 0 0 0 12.05.67C5.8.67.71 5.75.71 12c0 2 .52 3.95 1.52 5.66L.62 23.33l5.8-1.52a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.33-5.08 11.34-11.33a11.27 11.27 0 0 0-3.13-7.88" />
      </svg>
      <span className="hidden font-display italic text-base sm:inline">WhatsApp us</span>
    </a>
  );
}
