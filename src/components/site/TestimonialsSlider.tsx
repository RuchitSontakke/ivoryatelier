"use client";

import { useRef, useState, useEffect } from "react";
import { User, Star } from "lucide-react";

type Testimonial = {
  name: string;
  text: string;
};

// Real 5-star reviews from Ivory Atelier's Google Business Profile, quoted as written.
// Names shortened to first name + initial. Update from Google Maps when refreshing.
const TESTIMONIALS: Testimonial[] = [
  {
    name: "Palak S.",
    text: "Had a wonderful experience, I went with my mom and we both had a lovely time experiencing their hair spa, pedicure and ohhh teas and snacks as well, we spent half the day there and didn’t even realise it, the staff was also very warm, overall 10/10 experience!! Must visit!! ❤️",
  },
  {
    name: "Shilpi B.",
    text: "I had a great experience at the Ivory Atelier Salon in Juhu. Got hair colour done and I’m more than satisfied and happy with the results. Shivam is the best and explains about the process and the after care too. The staff is very helpful and polite. Overall I loved the experience and ambiance of the salon.",
  },
  {
    name: "Kirti",
    text: "My scalp was over acting because of the Mumbai weather and Ivory atelier came to my rescue. Amazing ambience and exceptional service by Asif! It was personalised and every inch of the service was wonderful and super rejuvenating. Thanks a lot!",
  },
  {
    name: "Raveena B.",
    text: "I did the face sculpting with hydrofacial, Korean scalp treatment and mani/pedi. Everything was fantastic but the face sculpting and facial was my favourite. Great service and options",
  },
  {
    name: "Agnieszka B.",
    text: "Such a relaxing experience! Loved my pedicure and Korean head spa. The staff was so lovely and welcoming. Definitely worth a visit! ✨",
  },
  {
    name: "Manvi A.",
    text: "I got the japanese hair spa, which included body massage + face massage, it was overall a very amazing experience! i feel very relaxed, my services were provided by priya! x",
  },
];

export function TestimonialsSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const firstCard = scrollRef.current.querySelector("article");
      const scrollAmount = firstCard ? firstCard.clientWidth + 24 : window.innerWidth * 0.85;
      
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full max-w-[1600px] mx-auto group/carousel">
      {/* Left Navigation Arrow */}
      <button
        onClick={() => scroll("left")}
        disabled={!canScrollLeft}
        className="hidden md:flex absolute left-4 lg:left-12 top-1/2 z-10 h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 backdrop-blur-sm border border-espresso/10 text-espresso shadow-lg transition-all hover:bg-ivory disabled:opacity-0"
        aria-label="Previous"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Right Navigation Arrow */}
      <button
        onClick={() => scroll("right")}
        disabled={!canScrollRight}
        className="hidden md:flex absolute right-4 lg:right-12 top-1/2 z-10 h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 backdrop-blur-sm border border-espresso/10 text-espresso shadow-lg transition-all hover:bg-ivory disabled:opacity-0"
        aria-label="Next"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Carousel Container */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-5 md:scroll-px-[15vw] py-10 px-5 md:px-[15vw] scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {TESTIMONIALS.map((t, idx) => (
          <article
            key={idx}
            className="shrink-0 snap-start w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] max-w-lg bg-ivory rounded-[2rem] p-8 md:p-10 lg:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] flex flex-col"
          >
            <div className="flex items-center gap-5 mb-6">
              <div className="h-14 w-14 md:h-16 md:w-16 rounded-full bg-sand/40 overflow-hidden flex items-center justify-center shrink-0 ring-1 ring-espresso/10">
                <User className="h-6 w-6 md:h-8 md:w-8 text-espresso/50" />
              </div>
              <h3 className="font-display text-espresso text-sm md:text-base uppercase tracking-widest leading-snug">
                {t.name}
              </h3>
            </div>
            
            <div className="flex gap-1.5 mb-6">
              <span className="sr-only">5 out of 5 stars</span>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-5 w-5 fill-espresso text-espresso" />
              ))}
            </div>

            <blockquote className="text-espresso/80 text-sm md:text-[1.05rem] leading-[1.7] whitespace-pre-line font-light">
              {t.text}
            </blockquote>

            <p className="mt-auto pt-6 label text-[0.6rem] tracking-[0.25em] text-espresso/70">Google review</p>
          </article>
        ))}
      </div>
    </div>
  );
}
