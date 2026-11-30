"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * ============================================================================
 *  AMBIENT BACKGROUND — Vrindavan-themed animated decorations
 * ============================================================================
 *
 * Floating spiritual elements over the white background:
 *  - Floating flute (bansuri) outlines
 *  - Peacock feathers drifting
 *  - Lotus petals falling
 *  - Om symbols fading in/out
 *  - Diya (lamp) glow dots
 *
 * Pure CSS/SVG, pointer-events:none, respects prefers-reduced-motion.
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
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ pointerEvents: "none", zIndex: 1 }}
    >
      {/* Soft radial gradient tint — warm saffron glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 15% 8%, rgba(217,119,6,0.12), transparent 60%), radial-gradient(ellipse 50% 40% at 85% 85%, rgba(180,83,9,0.10), transparent 60%), radial-gradient(ellipse 40% 30% at 50% 50%, rgba(251,191,36,0.05), transparent 70%)",
        }}
      />

      {/* Floating flute (bansuri) SVGs — clearly visible */}
      <FloatingFlute delay={0} duration={22} top="12%" left="6%" />
      <FloatingFlute delay={4} duration={26} top="68%" left="88%" scale={0.7} />
      <FloatingFlute delay={8} duration={30} top="35%" left="92%" scale={0.55} />

      {/* Peacock feathers drifting */}
      <FloatingPeacock delay={2} duration={28} top="18%" left="80%" />
      <FloatingPeacock delay={6} duration={32} top="78%" left="12%" scale={0.65} />

      {/* Lotus petals falling */}
      <FallingPetal delay={0} duration={14} left="8%" />
      <FallingPetal delay={3} duration={18} left="28%" />
      <FallingPetal delay={7} duration={16} left="52%" />
      <FallingPetal delay={10} duration={20} left="72%" />
      <FallingPetal delay={13} duration={15} left="90%" />

      {/* Om symbols fading in/out — more visible */}
      <FadingOm top="22%" left="48%" delay={0} />
      <FadingOm top="58%" left="38%" delay={5} />
      <FadingOm top="82%" left="62%" delay={9} />

      {/* Diya glow dots — warm sparkles */}
      <DiyaGlow top="15%" left="22%" delay={0} />
      <DiyaGlow top="28%" left="82%" delay={2} />
      <DiyaGlow top="48%" left="12%" delay={4} />
      <DiyaGlow top="68%" left="58%" delay={1} />
      <DiyaGlow top="84%" left="32%" delay={3} />
      <DiyaGlow top="42%" left="72%" delay={6} />
      <DiyaGlow top="10%" left="55%" delay={8} />
      <DiyaGlow top="90%" left="78%" delay={5} />
    </div>
  );
}

// ---------------------------------------------------------------------------
//  Floating Flute (Bansuri)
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
        opacity: [0, 0.35, 0.25, 0.35, 0],
        y: [0, -25, 12, -18, 0],
        rotate: [0, 6, -4, 3, 0],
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
      <svg width="70" height="180" viewBox="0 0 70 180" fill="none">
        {/* Bamboo flute body */}
        <rect
          x="30"
          y="10"
          width="10"
          height="160"
          rx="5"
          fill="#d97706"
          fillOpacity="0.08"
          stroke="#b45309"
          strokeWidth="1.8"
        />
        {/* Binding rings */}
        <line x1="30" y1="45" x2="40" y2="45" stroke="#b45309" strokeWidth="1.5" />
        <line x1="30" y1="90" x2="40" y2="90" stroke="#b45309" strokeWidth="1.5" />
        <line x1="30" y1="135" x2="40" y2="135" stroke="#b45309" strokeWidth="1.5" />
        {/* Finger holes */}
        <circle cx="35" cy="65" r="2.5" fill="#b45309" />
        <circle cx="35" cy="80" r="2.5" fill="#b45309" />
        <circle cx="35" cy="105" r="2.5" fill="#b45309" />
        <circle cx="35" cy="120" r="2.5" fill="#b45309" />
        {/* Mouthpiece */}
        <ellipse cx="35" cy="20" rx="4" ry="3" fill="none" stroke="#b45309" strokeWidth="1.5" />
      </svg>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
//  Peacock Feather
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
        opacity: [0, 0.3, 0.2, 0.3, 0],
        y: [0, -18, 8, -12, 0],
        rotate: [0, 10, -6, 4, 0],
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
      <svg width="60" height="90" viewBox="0 0 60 90" fill="none">
        {/* Feather stem */}
        <line x1="30" y1="45" x2="30" y2="88" stroke="#b45309" strokeWidth="1.5" />
        {/* Eye of the feather */}
        <ellipse cx="30" cy="32" rx="16" ry="22" fill="#0d9488" fillOpacity="0.1" stroke="#0d9488" strokeWidth="1.5" />
        <ellipse cx="30" cy="32" rx="11" ry="16" fill="#0891b2" fillOpacity="0.12" stroke="#0891b2" strokeWidth="1.5" />
        <ellipse cx="30" cy="32" rx="6" ry="10" fill="#7c3aed" fillOpacity="0.15" stroke="#7c3aed" strokeWidth="1.5" />
        <ellipse cx="30" cy="32" rx="3" ry="5" fill="#1e3a8a" fillOpacity="0.3" />
        {/* Feather barbs */}
        {[...Array(7)].map((_, i) => (
          <g key={i} opacity="0.4">
            <line x1="30" y1={42 + i * 5} x2="18" y2={38 + i * 5} stroke="#0d9488" strokeWidth="0.8" />
            <line x1="30" y1={42 + i * 5} x2="42" y2={38 + i * 5} stroke="#0d9488" strokeWidth="0.8" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
//  Falling Lotus Petal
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
        opacity: [0, 0.6, 0.5, 0.6, 0],
        rotate: [0, 180, 360, 540],
        x: [0, 35, -25, 12],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ position: "absolute", left, top: 0 }}
    >
      <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
        <path
          d="M11 0 C 17 7, 20 14, 11 26 C 2 14, 5 7, 11 0 Z"
          fill="#f9a8d4"
          fillOpacity="0.6"
        />
        <path
          d="M11 4 C 14 9, 15 15, 11 22 C 7 15, 8 9, 11 4 Z"
          fill="#ec4899"
          fillOpacity="0.4"
        />
      </svg>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
//  Fading Om Symbol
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
        opacity: [0, 0.18, 0.12, 0.18, 0],
        scale: [0.8, 1.15, 1, 1.15, 0.8],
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
        fontSize: "3.5rem",
        color: "#d97706",
        fontWeight: 300,
        fontFamily: "serif",
        textShadow: "0 0 20px rgba(217,119,6,0.3)",
      }}
    >
      ॐ
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
//  Diya Glow — warm sparkles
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
        opacity: [0, 0.8, 0.4, 0.8, 0],
        scale: [0.5, 1.3, 0.9, 1.2, 0.5],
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
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(251,191,36,0.9) 0%, rgba(217,119,6,0.4) 50%, transparent 70%)",
        boxShadow: "0 0 16px rgba(251,191,36,0.6), 0 0 32px rgba(217,119,6,0.3)",
      }}
    />
  );
}

// ---------------------------------------------------------------------------
//  Music Toggle Button
// ---------------------------------------------------------------------------
export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = new Audio("/ambient-flute.mp3");
    a.loop = true;
    a.volume = 0.25;
    setAudio(a);
    return () => {
      a.pause();
    };
  }, []);

  const toggle = () => {
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? "Pause ambient music" : "Play ambient flute music"}
      className="fixed bottom-20 right-4 z-50 w-11 h-11 rounded-full bg-braj-deep/90 text-gold border border-gold/40 shadow-lg flex items-center justify-center hover:bg-braj-deep hover:scale-110 transition-all duration-300 backdrop-blur-sm"
      title={playing ? "Pause music" : "Play ambient flute"}
    >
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
          <rect x="4" y="10" width="16" height="4" rx="2" fill="currentColor" opacity="0.9" />
          <circle cx="8" cy="12" r="0.9" fill="#1a1f3a" />
          <circle cx="12" cy="12" r="0.9" fill="#1a1f3a" />
          <circle cx="16" cy="12" r="0.9" fill="#1a1f3a" />
        </svg>
      )}
    </button>
  );
}
