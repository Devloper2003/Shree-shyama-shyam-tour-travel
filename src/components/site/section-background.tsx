"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * ============================================================================
 *  SECTION BACKGROUND IMAGE — Vrindavan photo with light white blur overlay
 * ============================================================================
 *
 * Renders a real Braj/Vrindavan temple photo as the section background
 * with a white blur overlay so the image is visible but content stays
 * readable. Used on white-background sections (packages, services, etc.)
 *
 * The overlay uses backdrop-blur + white opacity to create a "frosted glass"
 * effect — image shows through softly, text is fully readable.
 * ============================================================================
 */

type SectionBgProps = {
  image: string; // e.g. "/sites/banke-bihari.jpg"
  blur?: number; // overlay opacity 0-100 (default 82 = very light, image barely visible)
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
  blur = 82,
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
      {/* Real Vrindavan image — fixed within section */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={image}
          alt=""
          className="block w-full h-full object-cover"
        />
        {/* Light white blur overlay — image visible, content readable */}
        <div
          className="absolute inset-0 backdrop-blur-[3px]"
          style={{
            backgroundColor: `rgba(255, 255, 255, ${blur / 100})`,
          }}
        />
        {/* Subtle warm tint for Braj feel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(217,119,6,0.04), transparent 70%)",
          }}
        />
      </div>

      {/* Content above the image */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/**
 * Auto-rotating Vrindavan background — picks a random temple photo
 * for variety across different sections.
 */
export function VrindavanSectionBackground({
  children,
  className = "",
  id,
  ariaLabelledby,
  blur = 82,
  seed = 0,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabelledby?: string;
  blur?: number;
  seed?: number;
}) {
  const [imgIndex, setImgIndex] = useState(seed % vrindavanImages.length);

  return (
    <SectionBackground
      image={vrindavanImages[imgIndex]}
      blur={blur}
      className={className}
      id={id}
      ariaLabelledby={ariaLabelledby}
    >
      {children}
    </SectionBackground>
  );
}
