"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * ============================================================================
 *  AMBIENT BACKGROUND — Vrindavan-themed animated decorations
 * ============================================================================
 *
 * Adds floating, interactive spiritual elements over the white background:
 *  - Floating flute (bansuri) outlines
 *  - Peacock feathers drifting
 *  - Lotus petals falling
 *  - Om symbols fading in/out
 *  - Diya (lamp) glow dots
 *  - Subtle music wave ripples
 *
 * All pure CSS/SVG — no external assets, no performance hit.
 * Elements are positioned absolute, pointer-events: none (don't block UI).
 * Respects prefers-reduced-motion.
 * ============================================================================
 */

export function AmbientBackground() {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (!mounted || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{ pointerEvents: "none" }}
    >
      {/* Soft radial gradient tint behind everything */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(217,119,6,0.06), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(180,83,9,0.05), transparent 50%)",
        }}
      />

      {/* Floating flute (bansuri) SVGs */}
      <FloatingFlute delay={0} duration={22} top="12%" left="8%" />
      <FloatingFlute delay={4} duration={26} top="68%" left="82%" scale={0.7} />
      <FloatingFlute delay={8} duration={30} top="40%" left="92%" scale={0.5} />

      {/* Peacock feathers drifting */}
      <FloatingPeacock delay={2} duration={28} top="20%" left="75%" />
      <FloatingPeacock delay={6} duration="32" top="75%" left="15%" scale={0.6} />

      {/* Lotus petals falling */}
      <FallingPetal delay={0} duration={14} left="10%" />
      <FallingPetal delay={3} duration={18} left="30%" />
      <FallingPetal delay={7} duration={16} left="55%" />
      <FallingPetal delay={10} duration={20} left="70%" />
      <FallingPetal delay={13} duration={15} left="88%" />

      {/* Om symbols fading in/out */}
      <FadingOm top="25%" left="50%" delay={0} />
      <FadingOm top="60%" left="40%" delay={5} />
      <FadingOm top="85%" left="65%" delay={9} />

      {/* Diya glow dots — small warm sparkles */}
      <DiyaGlow top="15%" left="20%" delay={0} />
      <DiyaGlow top="30%" left="85%" delay={2} />
      <DiyaGlow top="50%" left="10%" delay={4} />
      <DiyaGlow top="70%" left="60%" delay={1} />
      <DiyaGlow top="85%" left="35%" delay={3} />
      <DiyaGlow top="45%" left="75%" delay={6} />
    </div>
  );
}

// ---------------------------------------------------------------------------
//  Floating Flute (Bansuri) — Krishna's signature instrument
// ---------------------------------------------------------------------------
function FloatingFlute({
  delay,
  duration,
  top,
  left,
  scale = 1,
}: {
  delay: number;
  duration: number;
  top: string;
  left: string;
  scale?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 0.12, 0.08, 0.12, 0],
        y: [0, -20, 10, -15, 0],
        rotate: [0, 5, -3, 2, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        top,
        left,
        transform: `scale(${scale})`,
      }}
    >
      <svg width="80" height="200" viewBox="0 0 80 200" fill="none">
        {/* Bamboo flute body */}
        <rect
          x="35"
          y="10"
          width="10"
          height="180"
          rx="5"
          fill="none"
          stroke="#92400e"
          strokeWidth="1.5"
          opacity="0.7"
        />
        {/* Binding rings */}
        <line x1="35" y1="50" x2="45" y2="50" stroke="#92400e" strokeWidth="1" opacity="0.5" />
        <line x1="35" y1="100" x2="45" y2="100" stroke="#92400e" strokeWidth="1" opacity="0.5" />
        <line x1="35" y1="150" x2="45" y2="150" stroke="#92400e" strokeWidth="1" opacity="0.5" />
        {/* Finger holes */}
        <circle cx="40" cy="70" r="2" fill="#92400e" opacity="0.6" />
        <circle cx="40" cy="85" r="2" fill="#92400e" opacity="0.6" />
        <circle cx="40" cy="115" r="2" fill="#92400e" opacity="0.6" />
        <circle cx="40" cy="130" r="2" fill="#92400e" opacity="0.6" />
        {/* Mouthpiece */}
        <ellipse cx="40" cy="20" rx="4" ry="3" fill="none" stroke="#92400e" strokeWidth="1" opacity="0.6" />
      </svg>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
//  Peacock Feather — Krishna wears peacock feather in His crown
// ---------------------------------------------------------------------------
function FloatingPeacock({
  delay,
  duration,
  top,
  left,
  scale = 1,
}: {
  delay: number;
  duration: number | string;
  top: string;
  left: string;
  scale?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 0.1, 0.06, 0.1, 0],
        y: [0, -15, 5, -10, 0],
        rotate: [0, 8, -5, 3, 0],
      }}
      transition={{
        duration: typeof duration === "string" ? parseFloat(duration) : duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        top,
        left,
        transform: `scale(${scale})`,
      }}
    >
      <svg width="70" height="100" viewBox="0 0 70 100" fill="none">
        {/* Feather stem */}
        <line x1="35" y1="50" x2="35" y2="95" stroke="#92400e" strokeWidth="1" opacity="0.5" />
        {/* Eye of the feather */}
        <ellipse cx="35" cy="35" rx="18" ry="25" fill="none" stroke="#0d9488" strokeWidth="1" opacity="0.4" />
        <ellipse cx="35" cy="35" rx="12" ry="18" fill="none" stroke="#0891b2" strokeWidth="1" opacity="0.5" />
        <ellipse cx="35" cy="35" rx="7" ry="11" fill="none" stroke="#7c3aed" strokeWidth="1" opacity="0.5" />
        <ellipse cx="35" cy="35" rx="3" ry="5" fill="#1e3a8a" opacity="0.4" />
        {/* Feather barbs */}
        {[...Array(8)].map((_, i) => (
          <g key={i} opacity="0.3">
            <line
              x1="35"
              y1={45 + i * 5}
              x2="20"
              y2={40 + i * 5}
              stroke="#0d9488"
              strokeWidth="0.5"
            />
            <line
              x1="35"
              y1={45 + i * 5}
              x2="50"
              y2={40 + i * 5}
              stroke="#0d9488"
              strokeWidth="0.5"
            />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
//  Falling Lotus Petal — Braj is the land of Radha-Krishna's lotus pastimes
// ---------------------------------------------------------------------------
function FallingPetal({
  delay,
  duration,
  left,
}: {
  delay: number;
  duration: number;
  left: string;
}) {
  return (
    <motion.div
      initial={{ y: "-10%", opacity: 0, rotate: 0 }}
      animate={{
        y: "110vh",
        opacity: [0, 0.4, 0.3, 0],
        rotate: [0, 180, 360, 540],
        x: [0, 30, -20, 10],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ position: "absolute", left, top: 0 }}
    >
      <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
        <path
          d="M10 0 C 15 6, 18 12, 10 24 C 2 12, 5 6, 10 0 Z"
          fill="#f9a8d4"
          opacity="0.5"
        />
        <path
          d="M10 4 C 13 8, 14 14, 10 20 C 6 14, 7 8, 10 4 Z"
          fill="#ec4899"
          opacity="0.3"
        />
      </svg>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
//  Fading Om Symbol — sacred sound vibration
// ---------------------------------------------------------------------------
function FadingOm({
  top,
  left,
  delay,
}: {
  top: string;
  left: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: [0, 0.08, 0.05, 0.08, 0],
        scale: [0.8, 1.1, 1, 1.1, 0.8],
      }}
      transition={{
        duration: 12,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        top,
        left,
        fontSize: "3rem",
        color: "#d97706",
        fontWeight: 300,
        fontFamily: "serif",
      }}
    >
      ॐ
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
//  Diya Glow — warm sparkles like oil lamps in temples
// ---------------------------------------------------------------------------
function DiyaGlow({
  top,
  left,
  delay,
}: {
  top: string;
  left: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 0.6, 0.3, 0.6, 0],
        scale: [0.5, 1.2, 0.8, 1.1, 0.5],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        top,
        left,
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(251,191,36,0.8) 0%, rgba(217,119,6,0.3) 50%, transparent 70%)",
        boxShadow: "0 0 12px rgba(251,191,36,0.5), 0 0 24px rgba(217,119,6,0.3)",
      }}
    />
  );
}

// ---------------------------------------------------------------------------
//  Music Toggle Button — ambient flute sound (optional, requires audio file)
// ---------------------------------------------------------------------------
export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Audio element — user must click to start (browser autoplay policy)
    if (!audioRef.current) {
      audioRef.current = new Audio("/ambient-flute.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.25;
    }
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Audio file not found — silently fail
      });
    }
    setPlaying(!playing);
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? "Pause ambient music" : "Play ambient flute music"}
      className="fixed bottom-20 right-4 z-50 w-11 h-11 rounded-full bg-braj-deep/90 text-gold border border-gold/30 shadow-lg flex items-center justify-center hover:bg-braj-deep hover:scale-110 transition-all duration-300 backdrop-blur-sm"
      title={playing ? "Pause music" : "Play ambient flute"}
    >
      {/* Animated equalizer bars when playing */}
      {playing ? (
        <div className="flex items-end gap-0.5 h-4">
          {[0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="w-0.5 bg-gold rounded-full"
              animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
              style={{ height: "100%" }}
            />
          ))}
        </div>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          {/* Flute icon */}
          <rect x="4" y="10" width="16" height="4" rx="2" fill="currentColor" opacity="0.8" />
          <circle cx="8" cy="12" r="0.8" fill="#1a1f3a" />
          <circle cx="12" cy="12" r="0.8" fill="#1a1f3a" />
          <circle cx="16" cy="12" r="0.8" fill="#1a1f3a" />
        </svg>
      )}
    </button>
  );
}
