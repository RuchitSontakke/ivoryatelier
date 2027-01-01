"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { guides } from "./guides";
import { ADDRESS_FULL, HOURS_LONG, MAPS_URL } from "@/lib/business";
import Image from "next/image";
import serviceHair from "@/assets/service-hair.jpg";
import serviceNails from "@/assets/service-nails.jpg";
import serviceBeauty from "@/assets/service-beauty.jpg";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceBarber from "@/assets/service-barber.jpg";
import { Plume } from "@/components/site/Plume";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Service {
  name: string;
  desc?: string;
  category: string;       // "Hair" | "Skin Care" | "Nails"
  subcategory: string;    // e.g. "Cuts & Styling", "Colour", "Facials"…
  img?: string;           // Optional thumbnail image
  price?: string;         // Starting price shown on the card (from the menu)
}

// ─── All Services (no prices) ─────────────────────────────────────────────────

const ALL_SERVICES: Service[] = [
  // ── New Services from Board ──
  { name: "Hair Cutting & Styling", price: "From ₹1,500", category: "Hair", subcategory: "Cuts & Styling", img: "/Services/hair cutting and styling.jpeg" },
  { name: "Hair Color", price: "From ₹2,000", category: "Hair", subcategory: "Colour", img: "/Services/hair color.jpeg" },
  { name: "Korean Hair Treatment", price: "From ₹3,000", category: "Hair", subcategory: "Treatments", img: "/Services/korean hair treatment.jpeg" },
  { name: "Japanese Head Spa", category: "Hair", subcategory: "Head Spa" },
  { name: "Korean Glass Hair", category: "Hair", subcategory: "Treatments" },
  { name: "Manicure & Pedicure", price: "From ₹1,200", category: "Nails", subcategory: "Manicure", img: "/Services/manicure.jpeg" },
  { name: "Gel Extensions", price: "From ₹3,200", category: "Nails", subcategory: "Nail Extensions", img: "/Services/gel extensions.jpeg" },
  { name: "Nail Art", category: "Nails", subcategory: "Gel Polish" },
  { name: "Builder Gel", price: "From ₹3,250", category: "Nails", subcategory: "Nail Extensions", img: "/Services/builder gel.png" },
  { name: "Shellac", price: "From ₹1,200", category: "Nails", subcategory: "Gel Polish", img: "/Services/nails.jpeg" },
  { name: "HydraFacial", price: "₹7,000", category: "Skin Care", subcategory: "Facials", img: "/Services/hydrafacial.png" },
  { name: "Anti-Aging Treatment", category: "Skin Care", subcategory: "Facials" },
  { name: "Signature Facial", price: "₹14,000", category: "Skin Care", subcategory: "Facials", img: "/Services/facial.jpeg" },
  { name: "Red Light Therapy", price: "₹3,500", category: "Skin Care", subcategory: "Facials", img: "/Services/red light theraphy.jpg" },
  { name: "Makeovers", price: "From ₹5,000", category: "Skin Care", subcategory: "Make-up & Bridal", img: "/Services/MAKEOVERS.jpeg" },
  { name: "Bridal Makeup", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Makeup", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Gentlemen's Cuts", price: "From ₹1,500", category: "Barber", subcategory: "Grooming", img: "/Services/gentlemans cut.jpg" },
  { name: "Beard Trims & Shaping", category: "Barber", subcategory: "Grooming", img: "/Services/beard triming and shaping.jpg" },
  { name: "Gentlemen's Facials", category: "Barber", subcategory: "Grooming", img: "/Services/gentlemans spa.jpeg" },
  { name: "Hair & Beard Colour", price: "From ₹2,000", category: "Barber", subcategory: "Grooming", img: "/Services/beard and hair color.jpeg" },
  // ── Hair: Cuts & Styling ──
  { name: "Hair Cut & Styling - Women", desc: "Signature cut, consultation included", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Hair Cut & Styling - Men", desc: "Considered cut with proper consultation", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Hair Cut & Styling - Children (under 12)", desc: "Gentle, patient, and unhurried", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Bangs / Fringes", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Blast Dry", desc: "Quick, clean finish", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Styling - Blow Dry", desc: "Full round-brush blow-dry", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Ironing", desc: "Sleek, glass-smooth finish", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Tonging", desc: "Soft waves and curls", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Crimping", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Evening Hair Do", desc: "Occasion-ready updo or styling", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Party Hair Do", desc: "Showstopping look for a night out", category: "Hair", subcategory: "Cuts & Styling" },
  { name: "Bridal Hair Do", desc: "Your most important look - given the time it deserves", category: "Hair", subcategory: "Cuts & Styling" },
  // ── Hair: Colour ──
  { name: "Root Touch-up", desc: "Seamless regrowth correction", category: "Hair", subcategory: "Colour" },
  { name: "Global Colour", desc: "All-over colour, head to tip", category: "Hair", subcategory: "Colour" },
  { name: "Natural Skinkissed", desc: "Sun-drenched, natural warmth", category: "Hair", subcategory: "Colour" },
  { name: "Choco Griffe", desc: "Rich chocolate with claw-effect dimension", category: "Hair", subcategory: "Colour" },
  { name: "Ruby Touched", desc: "Deep wine-red tones, editorial", category: "Hair", subcategory: "Colour" },
  { name: "Latte Contour", desc: "Warm latte with soft face-framing", category: "Hair", subcategory: "Colour" },
  { name: "Classic Highlights", desc: "Timeless lightening, section by section", category: "Hair", subcategory: "Colour" },
  { name: "Balayage", desc: "Hand-painted, freehand technique", category: "Hair", subcategory: "Colour" },
  { name: "Sun Glazing", desc: "Luminous gloss with sun-kissed effect", category: "Hair", subcategory: "Colour" },
  { name: "Toner", desc: "Tone correction and shine enhancement", category: "Hair", subcategory: "Colour" },
  { name: "Partial Highlights", desc: "Face-framing or crown lightening", category: "Hair", subcategory: "Colour" },
  { name: "Per Strand Highlights", desc: "Precision, strand by strand", category: "Hair", subcategory: "Colour" },
  // ── Hair: Treatments ──
  { name: "Express Spa (30 mins)", desc: "Personalised hydration, incl. blast dry", category: "Hair", subcategory: "Treatments" },
  { name: "Power Dose (30 mins)", desc: "Intense moisture, frizz control, incl. blast dry", category: "Hair", subcategory: "Treatments" },
  { name: "Korean Glass Hair Treatment", desc: "Mirror-like sleekness, exceptional shine", category: "Hair", subcategory: "Treatments" },
  { name: "Scalp Care (45 mins)", desc: "AI-powered analysis + targeted scalp treatment", category: "Hair", subcategory: "Treatments" },
  { name: "Smooth & Anti-Frizz Hairspa (45 mins)", desc: "Tames unruly strands, lasting manageability", category: "Hair", subcategory: "Treatments" },
  { name: "Signature Revive & Restore Hairspa (45 mins)", desc: "Nourishes dry, damaged hair from root to tip", category: "Hair", subcategory: "Treatments" },
  { name: "VIP Advanced Repair & Strength Ritual (60 mins)", desc: "Rebuilds, strengthens and restores chemically treated hair", category: "Hair", subcategory: "Treatments" },
  { name: "Partial Hair Treatment", desc: "Targeted repair on selected sections", category: "Hair", subcategory: "Treatments" },
  { name: "Full Hair Treatment", desc: "Intensive restoration, root to tip", category: "Hair", subcategory: "Treatments" },
  // ── Hair: Peptide ──
  { name: "Peptide Hair Repair Treatment", desc: "Bond-restoring intensive peptide infusion, incl. blast dry", category: "Hair", subcategory: "Peptide Treatment" },
  { name: "Add-on: Peptide Treatment", category: "Hair", subcategory: "Peptide Treatment" },
  { name: "Add-on: Powder Dose", category: "Hair", subcategory: "Peptide Treatment" },
  { name: "Add-on: Scrub", category: "Hair", subcategory: "Peptide Treatment" },
  // ── Hair: Head Spa ──
  { name: "AI-Powered Japanese Head Spa", desc: "Scalp analysis · deep cleanse · therapeutic massage · steam · face mask", category: "Hair", subcategory: "Head Spa" },
  { name: "Add-on: Mask (Head Spa)", category: "Hair", subcategory: "Head Spa" },
  { name: "Add-on: Blow Dry (Head Spa)", category: "Hair", subcategory: "Head Spa" },
  // ── Hair: Korean Scalp ──
  { name: "Express Scalp Treatment (30 mins)", desc: "In-depth scalp analysis + deep cleanse", category: "Hair", subcategory: "Korean Scalp Treatments" },
  { name: "Dry Scalp Treatment", desc: "AI-powered personalised hydration for dry scalp", category: "Hair", subcategory: "Korean Scalp Treatments" },
  { name: "Oily Scalp Treatment", desc: "Rebalancing treatment for excess oil", category: "Hair", subcategory: "Korean Scalp Treatments" },
  { name: "Dandruff Scalp Treatment", desc: "Targets flaking and scalp irritation", category: "Hair", subcategory: "Korean Scalp Treatments" },
  { name: "Hair Fall Scalp Treatment", desc: "Strengthens scalp, promotes healthier growth", category: "Hair", subcategory: "Korean Scalp Treatments" },
  // ── Hair: Extensions ──
  { name: "3 Piece Clip-on Extensions", desc: "Available in 18\", 20\", 22\" & 24\"", category: "Hair", subcategory: "Extensions" },
  { name: "Ponytail Extensions", desc: "Available in 18\", 20\", 22\" & 24\"", category: "Hair", subcategory: "Extensions" },
  { name: "Fringe Extensions (18\")", category: "Hair", subcategory: "Extensions" },
  { name: "Tape Extensions", desc: "Per tape, multiple lengths available", category: "Hair", subcategory: "Extensions" },
  { name: "Great Lengths Extensions", desc: "Per strand, 18\"-24\" available", category: "Hair", subcategory: "Extensions" },
  { name: "Servicing Extensions - Wash & Dry", category: "Hair", subcategory: "Extensions" },
  { name: "Highlights on Extensions", category: "Hair", subcategory: "Extensions" },

  // ── Skin Care: Facials ──
  { name: "AI-Enhanced Purity Ritual (30 mins)", desc: "Express facial with nourishing marine actives, all skin types", category: "Skin Care", subcategory: "Facials" },
  { name: "AI-Enhanced City Life Hydration Treatment (60 mins)", desc: "Deep urban-skin hydration, restores natural vitality", category: "Skin Care", subcategory: "Facials" },
  { name: "AI-Enhanced Clarifying Mineral Treatment (60 mins)", desc: "Purifying mineral facial for oily and acne-prone skin", category: "Skin Care", subcategory: "Facials" },
  { name: "AI-Enhanced Radiance Antiox Treatment (75 mins)", desc: "Brightening antioxidant facial targeting pigmentation and dullness", category: "Skin Care", subcategory: "Facials" },
  { name: "Ivory Signature Facial (90 mins)", desc: "LumiSpa + Galvanic Spa + eye treatment - deeply hydrating, radiant result", category: "Skin Care", subcategory: "Facials" },
  { name: "AI-Enhanced Multi Peptide Better Ageing Treatment (75 mins)", desc: "Peptide firming facial to reduce signs of ageing", category: "Skin Care", subcategory: "Facials" },
  { name: "AI-Enhanced HydraFacial (45-50 mins)", desc: "Deep cleanse · hydrate · lift · glow - all in one session", category: "Skin Care", subcategory: "Facials" },
  { name: "Red Light Therapy (20 mins)", desc: "Improves texture, reduces fine lines and supports acne healing", category: "Skin Care", subcategory: "Facials" },
  { name: "Eye Care Ritual Treatment (30 mins)", desc: "Targets dark circles, fine lines and puffiness around the eye area", category: "Skin Care", subcategory: "Facials" },
  // ── Skin Care: Face Gym ──
  { name: "Face Gym - Cardio (30 mins)", desc: "High-energy facial muscle workout to tone and sculpt", category: "Skin Care", subcategory: "Face Gym" },
  { name: "Face Gym - Sculpting (45 mins)", desc: "Deep tissue massage to lift, tone and define facial contours", category: "Skin Care", subcategory: "Face Gym" },
  { name: "Face Gym - Cool Down (60 mins)", desc: "Gua Sha + nutrient-rich skincare for restoration and radiance", category: "Skin Care", subcategory: "Face Gym" },
  { name: "Add-on: Eye Treatment with Facial", category: "Skin Care", subcategory: "Face Gym" },
  { name: "Add-on: Mask (Face Gym)", category: "Skin Care", subcategory: "Face Gym" },
  { name: "Add-on: Red Light Therapy (Face Gym)", category: "Skin Care", subcategory: "Face Gym" },
  { name: "Add-on: HydraFacial (Face Gym)", category: "Skin Care", subcategory: "Face Gym" },
  // ── Skin Care: Threading ──
  { name: "Threading - Upper Lip", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Threading - Chin", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Threading - Eyebrow", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Threading - Forehead", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Threading - Side Locks", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Threading - Full Face", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Waxing - Upper Lip", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Waxing - Eyebrows", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Waxing - Chin", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Waxing - Nose", category: "Skin Care", subcategory: "Threading & Waxing" },
  { name: "Waxing - Full Face", category: "Skin Care", subcategory: "Threading & Waxing" },
  // ── Skin Care: Body Waxing ──
  { name: "Body Waxing - Half Arms", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Full Arms", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Underarms", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Half Legs", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Full Legs", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Bikini Line", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Brazilian", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - G-String", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Stomach", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Chest", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Back", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Body Waxing - Glutes", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Full Body Waxing", desc: "Complete body waxing package", category: "Skin Care", subcategory: "Body Waxing" },
  { name: "Men's Body Waxing", desc: "Cartridge wax - arms, underarms, chest, stomach, back", category: "Skin Care", subcategory: "Body Waxing" },
  // ── Skin Care: Make-up & Bridal ──
  { name: "Day / Light Make-up (60 mins)", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Evening Make-up (60 mins)", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Eye Make-up", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Saree Draping", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Stick-on Lashes", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Bridal Hair & Make-up - at the Salon", desc: "Complete bridal look at Ivory Atelier", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Bridal Hair & Make-up - at the Venue", desc: "Our team comes to you on your day", category: "Skin Care", subcategory: "Make-up & Bridal" },
  { name: "Pre-Bridal Package", desc: "Spa Mani + Spa Pedi + Full Body Wax + Hair Spa + Facial + Massage + Body Exfoliation + Body Wrap · Valid 2 months", category: "Skin Care", subcategory: "Make-up & Bridal" },
  // ── Skin Care: Bleach & Add-ons ──
  { name: "Bleach - Face", category: "Skin Care", subcategory: "Bleach & Add-ons" },
  { name: "Bleach - Full Hands", category: "Skin Care", subcategory: "Bleach & Add-ons" },
  { name: "Bleach - Full Legs", category: "Skin Care", subcategory: "Bleach & Add-ons" },
  { name: "Bleach - Chest", category: "Skin Care", subcategory: "Bleach & Add-ons" },
  { name: "Bleach - Back", category: "Skin Care", subcategory: "Bleach & Add-ons" },
  { name: "Bleach - Full Body", desc: "Excluding face", category: "Skin Care", subcategory: "Bleach & Add-ons" },
  { name: "Head Massage", desc: "30, 45 or 60 minutes - relieves tension, improves circulation", category: "Skin Care", subcategory: "Bleach & Add-ons" },
  { name: "Foot Massage", desc: "30, 45 or 60 minutes - soothing and restorative", category: "Skin Care", subcategory: "Bleach & Add-ons" },

  // ── Nails: Hands ──
  { name: "Nail Polish Application", category: "Nails", subcategory: "Manicure" },
  { name: "French Polish Application", category: "Nails", subcategory: "Manicure" },
  { name: "Shape & Polish", category: "Nails", subcategory: "Manicure" },
  { name: "Classic Manicure", desc: "Soaked, shaped, buffed and polished", category: "Nails", subcategory: "Manicure" },
  { name: "French Manicure", desc: "The timeless classic", category: "Nails", subcategory: "Manicure" },
  { name: "Warm Candle Manicure", desc: "Deeply moisturising warm wax treatment", category: "Nails", subcategory: "Manicure" },
  { name: "Spa Manicure", desc: "Full ritual - soak, scrub, mask, massage and polish", category: "Nails", subcategory: "Manicure" },
  // ── Nails: Pedicure ──
  { name: "Nail Polish Application - Toes", category: "Nails", subcategory: "Pedicure" },
  { name: "French Polish Application - Toes", category: "Nails", subcategory: "Pedicure" },
  { name: "Shape & Polish - Toes", category: "Nails", subcategory: "Pedicure" },
  { name: "Classic Pedicure", desc: "Soaked, shaped, buffed and polished", category: "Nails", subcategory: "Pedicure" },
  { name: "French Pedicure", category: "Nails", subcategory: "Pedicure" },
  { name: "Warm Candle Pedicure", desc: "Deeply moisturising warm wax treatment", category: "Nails", subcategory: "Pedicure" },
  { name: "Spa Pedicure", desc: "Full ritual - soak, scrub, mask, massage and polish", category: "Nails", subcategory: "Pedicure" },
  // ── Nails: Gel ──
  { name: "Gel Polish Application", category: "Nails", subcategory: "Gel Polish" },
  { name: "Gel Polish - French", category: "Nails", subcategory: "Gel Polish" },
  { name: "Gel Polish - Cat Eye", category: "Nails", subcategory: "Gel Polish" },
  { name: "Gel Polish - Ombre", category: "Nails", subcategory: "Gel Polish" },
  { name: "Gel Polish - Glitter", category: "Nails", subcategory: "Gel Polish" },
  { name: "Gel Polish - Chrome", category: "Nails", subcategory: "Gel Polish" },
  { name: "Gel Polish Removal", category: "Nails", subcategory: "Gel Polish" },
  { name: "Nail Art - Stickers (per finger)", category: "Nails", subcategory: "Gel Polish" },
  { name: "Nail Art - Stones (per finger)", category: "Nails", subcategory: "Gel Polish" },
  { name: "Nail Art - Freehand (per finger)", desc: "All types", category: "Nails", subcategory: "Gel Polish" },
  // ── Nails: Extensions ──
  { name: "Gel Nail Extensions", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Gel Nail Refilling", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Gel Inbuilt Nail Art", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Builder Gel - French", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Builder Gel - Ombre", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Acrylic Nail Extension", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Acrylic Overlay", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Acrylic Refilling", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Acrylic Inbuilt Art", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Acrylic Inbuilt French", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Acrylic Inbuilt Ombre", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Tip Repair", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Toe Repair", category: "Nails", subcategory: "Nail Extensions" },
  { name: "Extension Removal", category: "Nails", subcategory: "Nail Extensions" },
];

const CATEGORIES = ["All", "Hair", "Skin Care", "Nails", "Barber"] as const;
type Cat = (typeof CATEGORIES)[number];

// ─── Highlight matching text ──────────────────────────────────────────────────

function Highlighted({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-brass/25 text-espresso rounded-sm px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

// ─── Category colour accent ───────────────────────────────────────────────────

const CAT_ACCENT: Record<string, string> = {
  "Hair": "text-[#8B6B4A]",
  "Skin Care": "text-[#7A8B6A]",
  "Nails": "text-[#8A6A7A]",
  "Barber": "text-[#4A5D8B]",
};

// ─── Service Card ─────────────────────────────────────────────────────────────

function ServiceCard({
  service,
  query,
  onSelect,
}: {
  service: Service;
  query: string;
  onSelect: (s: Service) => void;
}) {
  return (
    <button
      onClick={() => onSelect(service)}
      className="group flex items-center text-left gap-4 rounded-xl border border-espresso/10 p-3 transition-all duration-400 w-full overflow-hidden hover:-translate-y-1 relative"
      style={{
        background: "linear-gradient(160deg, #fff 0%, #faf6f0 100%)",
        boxShadow: "0 4px 20px rgba(51,38,29,0.03), inset 0 1px 0 rgba(255,255,255,1)",
        border: "1px solid rgba(185,155,110,0.12)",
      }}
    >
      {/* Subtle hover warm wash */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(185,150,90,0.05) 0%, transparent 60%)" }}
      />

      {/* Service Image */}
      {service.img ? (
        <div className="w-[84px] h-[84px] sm:w-[92px] sm:h-[92px] shrink-0 rounded-lg overflow-hidden border border-espresso/5 shadow-sm relative z-10">
          <Image src={service.img} alt={service.name} fill sizes="92px" quality={20} className="object-cover transition-transform duration-500 group-hover:scale-110" />
        </div>
      ) : (
        <div className="w-[84px] h-[84px] sm:w-[92px] sm:h-[92px] shrink-0 rounded-lg bg-espresso/5 flex items-center justify-center border border-espresso/5 text-espresso/20 shadow-sm relative z-10">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      )}

      {/* Text Content */}
      <div className="flex-1 w-full relative z-10">
        <div className="flex items-start justify-between gap-3">
          <p className="font-display text-[1.1rem] sm:text-xl leading-tight text-espresso group-hover:text-brass transition-colors duration-300">
            <Highlighted text={service.name} query={query} />
          </p>
          <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full border border-espresso/15 flex items-center justify-center text-espresso/25 group-hover:border-brass/40 group-hover:text-brass transition-all duration-200 bg-white/50">
            <svg viewBox="0 0 10 10" fill="none" className="w-2.5 h-2.5">
              <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
        {service.desc && (
          <p className="text-[0.75rem] text-espresso/50 leading-relaxed line-clamp-2 mt-1.5 pr-2">
            <Highlighted text={service.desc} query={query} />
          </p>
        )}
        <div className="mt-2.5 flex items-baseline justify-between gap-3">
          <span className={`label text-[0.55rem] tracking-[0.2em] uppercase ${CAT_ACCENT[service.category] ?? "text-espresso/30"}`}>
            {service.subcategory}
          </span>
          {service.price && (
            <span className="font-display text-base text-espresso">{service.price}</span>
          )}
        </div>
      </div>
    </button>
  );
}

// ─── Service Drawer (bottom-sheet modal) ──────────────────────────────────────

function ServiceDrawer({
  service,
  onClose,
}: {
  service: Service | null;
  onClose: () => void;
}) {
  // Drag to close logic
  const [dragY, setDragY] = useState(0);
  const startY = useRef(0);
  const isDragging = useRef(false);

  const handleDragStart = (e: React.TouchEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>) => {
    isDragging.current = true;
    startY.current = 'touches' in e ? e.touches[0].clientY : e.clientY;
  };

  const handleDragMove = (e: React.TouchEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const delta = y - startY.current;
    if (delta > 0) {
      setDragY(delta);
    }
  };

  const handleDragEnd = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (dragY > 100) {
      onClose();
      setTimeout(() => setDragY(0), 300);
    } else {
      setDragY(0);
    }
  };

  // Prevent body scroll when open
  useEffect(() => {
    if (service) {
      document.body.style.overflow = "hidden";
      setDragY(0);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [service]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!service) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-espresso/30 backdrop-blur-sm"
        style={{ animation: "fadeIn 0.2s ease" }}
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <div
        className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-2xl bg-alabaster shadow-2xl"
        style={{
          animation: "slideUp 0.28s cubic-bezier(0.32,0.72,0,1)",
          transform: dragY > 0 ? `translateY(${dragY}px)` : 'translateY(0)',
          transition: isDragging.current ? 'none' : 'transform 0.3s cubic-bezier(0.32,0.72,0,1)'
        }}
        role="dialog"
        aria-modal
        aria-label={service.name}
      >
        {/* Drag handle */}
        <div
          className="sticky top-0 z-10 flex items-center justify-center pt-5 pb-4 bg-alabaster/95 backdrop-blur-md cursor-grab active:cursor-grabbing touch-none"
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
        >
          <div className="w-12 h-1.5 rounded-full bg-espresso/20" />
        </div>

        <div className="px-6 sm:px-8 pb-10 pt-2">
          {/* Category breadcrumb */}
          <p className={`label text-[0.6rem] tracking-[0.25em] ${CAT_ACCENT[service.category] ?? "text-espresso/40"}`}>
            {service.category} · {service.subcategory}
          </p>

          {/* Service name */}
          <h2 className="mt-3 font-display text-3xl sm:text-4xl text-espresso leading-tight">
            {service.name}
          </h2>

          {service.price && (
            <p className="mt-2 font-display text-2xl text-brass">{service.price}</p>
          )}

          {/* Description */}
          {service.desc && (
            <p className="mt-4 text-espresso/60 leading-relaxed text-base max-w-lg">
              {service.desc}
            </p>
          )}

          {/* Divider */}
          <div className="my-7 h-px bg-espresso/10" />

          {/* Info note */}
          <div className="flex gap-3 items-start p-4 rounded-sm bg-sand/40 border border-espresso/8">
            <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 shrink-0 mt-0.5 text-brass">
              <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 9v5M10 7v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <p className="text-sm text-espresso/55 leading-relaxed">
              Our booking system is general - mention <span className="font-medium text-espresso/80">{service.name}</span> when you book and our team will ensure everything is arranged for you.
            </p>
          </div>

          {/* CTA */}
          <a
            href="https://dingg.app/booking/ivory-atelier-juhu/services"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-between gap-4 bg-espresso text-ivory px-7 py-5 hover:bg-ink transition-colors duration-300 group"
          >
            <div>
              <p className="font-display text-xl italic">Book an appointment</p>
              <p className="label text-[0.62rem] text-ivory/40 tracking-[0.2em] mt-0.5">Opens booking page</p>
            </div>
            <span className="text-brass text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>

        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        @keyframes slideUp { from { transform:translateY(100%) } to { transform:translateY(0) } }
      `}</style>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    category: "Hair",
    img: serviceHair,
    signatures: [
      "Hair Cutting & Styling",
      "Hair Color",
      "Korean Hair Treatment",
      // "Japanese Head Spa", // 0 images
      // "Korean Glass Hair", // 0 images
    ]
  },
  {
    category: "Nails",
    img: serviceNails,
    signatures: [
      "Manicure & Pedicure",
      "Gel Extensions",
      // "Nail Art", // 0 images
      "Builder Gel",
      "Shellac",
    ]
  },
  {
    category: "Skin & Beauty",
    img: serviceBeauty,
    signatures: [
      "HydraFacial",
      // "Anti-Aging Treatment", // 0 images
      "Signature Facial",
      "Red Light Therapy",
      "Makeovers",
      // "Bridal Makeup", // 0 images
      // "Makeup", // 0 images
    ]
  },
  {
    category: "Barber",
    img: serviceBarber,
    signatures: [
      "Gentlemen's Cuts",
      "Beard Trims & Shaping",
      "Gentlemen's Facials",
      "Hair & Beard Colour",
    ]
  }
];

export default function Services() {
  const [selected, setSelected] = useState<Service | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const FILTER_CATEGORIES = ["All", "Hair", "Nails", "Skin & Beauty", "Barber"];

  return (
    <>
      <ServiceDrawer service={selected} onClose={() => setSelected(null)} />
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative bg-sand/20 pt-24 sm:pt-32 pb-10 sm:pb-14">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="label text-espresso/75 tracking-[0.15em]">JVPD Scheme · Juhu, Mumbai</p>
            <h1 className="mt-3 font-display text-[clamp(2.45rem,7vw,5.5rem)] leading-[0.98] tracking-tight text-espresso">
              Hair &amp; beauty salon <span className="italic text-espresso/75">in Juhu.</span>
            </h1>
            <p className="mt-4 text-espresso/80 max-w-xl leading-relaxed">
              Looking for a salon near you? Visit Ivory Atelier, a luxury unisex salon in JVPD, Juhu for haircuts, colour, nails, facials and head spa rituals.
            </p>
            <p className="mt-3 text-sm font-medium text-espresso/80">{HOURS_LONG} · Ground floor, 10th Road, JVPD Scheme</p>
          </div>
          <div className="flex flex-col gap-3 sm:max-w-md lg:min-w-[270px]">
            <a href="https://dingg.app/booking/ivory-atelier-juhu/services" target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center bg-espresso text-ivory px-6 py-3 hover:bg-ink transition-colors">
              <span className="font-display text-xl italic">Book an appointment</span>
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a href="tel:+919920631414" className="min-h-12 flex items-center justify-center border border-espresso/30 px-3 text-sm font-medium text-espresso hover:bg-sand/50">Call salon</a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="min-h-12 flex items-center justify-center border border-espresso/30 px-3 text-sm font-medium text-espresso hover:bg-sand/50">Get directions</a>
            </div>
            <a href="/Ivory%20Atelier%20Menu.pdf" target="_blank" rel="noopener noreferrer" className="py-2 text-center text-sm text-espresso underline underline-offset-4">View full price menu (PDF)</a>
          </div>
        </div>
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10 mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { label: "Women's haircut", price: "From ₹2,000", slug: "hair-salon-juhu" },
            { label: "Men's haircut", price: "From ₹1,500", slug: "hair-salon-juhu" },
            { label: "Manicure", price: "₹1,200", slug: "luxury-nail-salon-juhu" },
            { label: "Gel nail extensions", price: "₹3,200", slug: "luxury-nail-salon-juhu" },
          ].map(({ label, price, slug }) => (
            <a key={label} href={"/services/" + slug} className="min-h-16 border border-espresso/15 bg-white/40 p-3 hover:border-brass transition-colors">
              <span className="block text-sm text-espresso/80">{label}</span>
              <span className="block font-display text-lg text-espresso">{price} <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </section>

      <nav aria-label="Service guides" className="mx-auto max-w-[1400px] px-5 sm:px-10 pb-12">
        <h2 className="text-4xl mb-5 text-espresso">Explore services and prices</h2>
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map(({ slug, title }) => (
            <a key={slug} href={"/services/" + slug}
              className="flex items-center justify-between gap-3 border-b border-espresso/20 py-4 text-espresso hover:underline underline-offset-4">
              {title} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </nav>

      <section aria-label="Plan your salon visit" className="mx-auto max-w-[1400px] px-5 sm:px-10 pb-12">
        <div className="grid gap-6 border-y border-espresso/15 py-8 md:grid-cols-3">
          <div>
            <h2 className="font-display text-2xl text-espresso">Haircuts, colour &amp; styling</h2>
            <p className="mt-3 text-espresso/75 leading-relaxed">Cuts for women and men, blow-dries, root touch-ups, global colour, highlights and balayage. Start with a consultation about your hair and the look you want.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-espresso">Nails, beauty &amp; head spa</h2>
            <p className="mt-3 text-espresso/75 leading-relaxed">Manicures, pedicures, gel extensions, nail art and facials, alongside Japanese Head Spa and Korean scalp treatments. Browse the menu to find your next ritual.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-espresso">Visit Ivory Atelier in Juhu</h2>
            <p className="mt-3 text-espresso/75 leading-relaxed">{ADDRESS_FULL}.</p>
            <p className="mt-2 text-espresso/75">{HOURS_LONG}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-espresso underline underline-offset-4">
              <a href="tel:+919920631414" className="hover:text-brass">Call +91 99206 31414</a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brass">Get directions</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter Controls (Desktop Only) ──────────────────────────────────── */}
      <section className="hidden md:block bg-background/95 border-y border-espresso/10 py-4 md:py-5 transition-all duration-300 mb-16">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 md:pb-0 [&::-webkit-scrollbar]:hidden w-full md:w-auto" style={{ scrollbarWidth: "none" }}>
            {FILTER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 md:px-5 md:py-2.5 rounded-full border text-[0.65rem] md:text-xs transition-all duration-300 tracking-[0.15em] shrink-0 font-medium ${activeFilter === cat
                  ? "bg-espresso text-ivory border-espresso shadow-lg shadow-espresso/20"
                  : "border-espresso/10 text-espresso/60 hover:border-espresso/30 hover:text-espresso bg-white/50 hover:bg-white hover:shadow-sm"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Signatures ──────────────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 pb-24 space-y-20 md:space-y-32">
        {SECTIONS.filter(sec => activeFilter === "All" || sec.category === activeFilter).map((sec, idx) => {
          const isEven = idx % 2 === 0;
          const sectionServices = sec.signatures.map(name => ALL_SERVICES.find(s => s.name === name)).filter(Boolean) as Service[];

          return (
            <section key={sec.category} className={`grid md:grid-cols-[1fr_1.5fr] gap-8 md:gap-16 items-start ${isEven ? "" : "md:[direction:rtl]"}`}>
              <div className="relative aspect-[21/9] sm:aspect-[16/9] md:aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(51,38,29,0.08)] border border-espresso/5">
                <Image
                  src={sec.img}
                  alt={`${sec.category} services at Ivory Atelier`}
                  placeholder="blur"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  quality={20}
                  className="object-cover object-[50%_25%]"
                />
              </div>
              <div className={`min-w-0 ${isEven ? "" : "md:[direction:ltr]"}`}>
                <div className="flex items-center gap-5 mb-10">
                  <h2 className="font-display text-4xl sm:text-5xl text-espresso leading-none">{sec.category}</h2>
                  <div className="flex-1 h-px bg-gradient-to-r from-espresso/15 via-brass/20 to-transparent" />
                </div>
                <div
                  className="flex md:grid overflow-x-auto md:overflow-visible pb-4 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 md:grid-cols-2 gap-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
                  style={{ scrollbarWidth: "none" }}
                >
                  {sectionServices.map((s) => (
                    <div key={`${s.category}/${s.name}`} className="shrink-0 w-[280px] sm:w-[320px] md:w-auto md:shrink h-full snap-center md:snap-align-none">
                      <ServiceCard service={s} query="" onSelect={setSelected} />
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-espresso/10 pt-5">
                  <p className="text-[0.8rem] text-espresso/70 italic">
                    Showing signature {sec.category.toLowerCase()} rituals.
                  </p>
                  <a
                    href="/Ivory%20Atelier%20Menu.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.8rem] tracking-wider uppercase text-espresso/75 hover:text-brass transition-colors group flex items-center gap-2"
                  >
                    Explore full menu
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      {/* ── CTA ──────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-sand/30 border-t border-espresso/10">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass/40 to-transparent" />

        <div className="mx-auto max-w-[1400px] px-5 sm:px-10 py-20 sm:py-24 flex flex-col sm:flex-row gap-10 items-start sm:items-center justify-between">
          <div>
            <div className="relative h-10 w-10 mb-5">
              <Image
                src="/images/logo-icon.png"
                alt=""
                fill
                sizes="48px"
                quality={20}
                className="object-contain"
              />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-espresso leading-tight">
              Take the afternoon.{" "}
              <span className="italic text-brass">We'll take care of the rest.</span>
            </h2>
            <p className="mt-4 text-espresso/70 max-w-md leading-relaxed">
              Not sure what you need? Book an appointment and we'll start with a consultation.
            </p>
          </div>
          <a
            href="https://dingg.app/booking/ivory-atelier-juhu/services"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 group inline-flex items-center gap-4 bg-espresso border border-espresso px-8 sm:px-10 py-5 text-ivory hover:bg-ink hover:border-brass/30 hover:text-brass transition-all duration-300"
          >
            <span className="font-display text-xl italic">Book an appointment</span>
            <span className="transition-transform duration-300 group-hover:translate-x-2 text-brass">→</span>
          </a>
        </div>
      </section>

      {/* ── Mobile Floating Filter Button ────────────────────────────────────── */}
      <div className="fixed bottom-4 left-3 z-40 md:hidden pointer-events-none">
        <button
          onClick={() => setIsFilterOpen(true)}
          className="pointer-events-auto bg-espresso/95 backdrop-blur-md text-ivory px-3.5 py-2 rounded-full shadow-lg font-medium tracking-wide flex items-center gap-1.5 hover:bg-espresso transition-colors text-[0.8rem]"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
            <path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Filter
        </button>
      </div>

      {/* ── Mobile Filter Bottom Sheet ───────────────────────────────────────── */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:hidden">
          <style>{`
            #global-book-btn {
              display: none !important;
            }
          `}</style>
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-espresso/20 backdrop-blur-sm transition-opacity"
            onClick={() => setIsFilterOpen(false)}
          />
          {/* Sheet */}
          <div className="relative w-full bg-[#FAFAFA] rounded-t-3xl shadow-2xl p-6 pb-12 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-display text-2xl text-espresso tracking-tight">Services Filters</h3>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="p-2 text-espresso/50 hover:text-espresso transition-colors rounded-full bg-espresso/5"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                  <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              {/* Categories */}
              <div>
                <p className="text-xs text-espresso/50 mb-3 font-semibold tracking-[0.15em] uppercase">Categories</p>
                <div className="flex flex-wrap gap-2.5">
                  {FILTER_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={`px-4 py-2.5 rounded-xl border text-sm transition-all duration-300 tracking-wide font-medium ${activeFilter === cat
                        ? "bg-espresso text-ivory border-espresso shadow-md"
                        : "border-espresso/10 text-espresso/70 hover:border-espresso/30 bg-white"
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setIsFilterOpen(false)}
                className="w-full bg-espresso text-ivory py-4 rounded-xl font-medium tracking-wide mt-4 shadow-lg hover:bg-espresso/90 transition-all active:scale-[0.98]"
              >
                View Services
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
