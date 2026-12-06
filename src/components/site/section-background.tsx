"use client";

import { useState } from "react";

/**
 * ============================================================================
 *  SECTION BACKGROUND — Vrindavan photo with GLASSMORPHISM overlay
 * ============================================================================
 *
 * Renders a real Braj/Vrindavan temple photo as the section background
 * with a frosted glass (glassmorphism) effect:
 *   - Image is clearly visible (not washed out)
 *   - Strong backdrop-blur creates frosted glass texture
 *   - Light semi-transparent white tint for readability
 *   - Content sits on top, fully readable
 *
 * The "glass" effect uses backdrop-filter: blur() which blurs whatever
 * is BEHIND the glass layer (i.e. the temple photo), making it look
 * like frosted glass — image visible but softened.
 * ============================================================================
 */

type SectionBgProps = {
  image: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabelledby?: string;
};

const vrindavanImages = [
  "/sites/banke-bihari.jpg",
  "/sites/prem-mandir.jpg",
  "/sites/iskcon.jpg",
  "/sites/seva-kunj.jpg",
  "/sites/janmabhoomi.jpg",
  "/sites/gokulnath.jpg",
  "/sites/radha-rani.jpg",
  "/sites/radha-kund.jpg",
  "/sites/maan-mandir.jpg",
  "/sites/nand-bhavan.jpg",
  "/sites/vishram-ghat.jpg",
  "/sites/govardhan.webp",
];

export function SectionBackground({
  image,
  children,
  className = "",
  id,
  ariaLabelledby,
}: SectionBgProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`relative py-16 sm:py-20 overflow-hidden ${className}`}
    >
      {/* Real Vrindavan temple photo — full clarity, NO blur, NO wash */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={image}
          alt=""
          className="block w-full h-full object-cover"
        />
      </div>

      {/* Light overlay ONLY behind content areas for readability
          — image stays clear, just a subtle dark gradient at edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0.35) 100%)",
        }}
      />

      {/* Warm saffron tint for Braj spiritual feel */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(217,119,6,0.08), transparent 70%)",
        }}
      />

      {/* Content above the glass */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/**
 * Auto-rotating Vrindavan background — picks a temple photo
 * for variety across different sections.
 */
export function VrindavanSectionBackground({
  children,
  className = "",
  id,
  ariaLabelledby,
  seed = 0,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabelledby?: string;
  seed?: number;
}) {
  const [imgIndex] = useState(seed % vrindavanImages.length);

  return (
    <SectionBackground
      image={vrindavanImages[imgIndex]}
      className={className}
      id={id}
      ariaLabelledby={ariaLabelledby}
    >
      {children}
    </SectionBackground>
  );
}
