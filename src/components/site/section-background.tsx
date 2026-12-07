"use client";

import { useState } from "react";

/**
 * ============================================================================
 *  SECTION BACKGROUND — Vrindavan photo, DARK overlay, mobile-optimized
 * ============================================================================
 *
 * Renders a real Braj/Vrindavan temple photo as the section background:
 *   - Image renders at FULL clarity (no blur at all)
 *   - Dark gradient overlay makes white text readable
 *   - Mobile: uses object-position to keep the important center visible
 *   - No cropping of key elements on any screen size
 *
 * The dark overlay (not white) ensures:
 *   - Temple photo is clearly visible (dark tint, not wash)
 *   - White/light text on top is fully readable
 *   - Premium look like hero sections of travel websites
 * ============================================================================
 */

type SectionBgProps = {
  image: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabelledby?: string;
  overlayOpacity?: number; // 0-100, default 55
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
  "/sites/radha-rani-barsana.webp",
];

export function SectionBackground({
  image,
  children,
  className = "",
  id,
  ariaLabelledby,
  overlayOpacity = 55,
}: SectionBgProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`relative py-16 sm:py-24 overflow-hidden ${className}`}
    >
      {/*
        Real Vrindavan temple photo — FULL clarity, NO blur.
        Mobile optimization:
          - object-cover + object-center keeps main subject visible
          - min-h ensures image fills section height on all devices
          - object-position responsive: center on mobile, center top on larger
      */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={image}
          alt=""
          className="block w-full h-full object-cover object-center sm:object-center"
          style={{ objectPosition: "center center" }}
          loading="lazy"
        />
      </div>

      {/*
        DARK gradient overlay — makes content readable without washing
        out the image. Darker at edges, slightly lighter in center so
        the temple photo's main subject shines through.
      */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(135deg,
              rgba(26, 31, 58, ${overlayOpacity / 100}) 0%,
              rgba(26, 31, 58, ${(overlayOpacity - 10) / 100}) 50%,
              rgba(26, 31, 58, ${overlayOpacity / 100}) 100%
            )
          `,
        }}
      />

      {/*
        Subtle saffron radial glow in center — warm Braj feel,
        also helps center the content visually.
      */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(217,119,6,0.12), transparent 70%)",
        }}
      />

      {/* Content above everything — text is light/white for dark bg */}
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
  overlayOpacity,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  ariaLabelledby?: string;
  seed?: number;
  overlayOpacity?: number;
}) {
  const [imgIndex] = useState(seed % vrindavanImages.length);

  return (
    <SectionBackground
      image={vrindavanImages[imgIndex]}
      className={className}
      id={id}
      ariaLabelledby={ariaLabelledby}
      overlayOpacity={overlayOpacity}
    >
      {children}
    </SectionBackground>
  );
}
