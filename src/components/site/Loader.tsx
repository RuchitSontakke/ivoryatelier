"use client";

import { useEffect, useState } from "react";

/**
 * Brief brand splash on the first page load only.
 * Fades out quickly and never delays navigation between pages.
 */
export function Loader() {
  const [fading, setFading] = useState(false);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const fade = setTimeout(() => setFading(true), 250);
    const hide = setTimeout(() => setShow(false), 650); // 250ms hold + 400ms fade
    return () => {
      clearTimeout(fade);
      clearTimeout(hide);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-ivory transition-opacity duration-400 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <img
        src="/images/logo-loader.png"
        alt=""
        className="h-48 sm:h-56 w-auto object-contain"
      />
    </div>
  );
}
