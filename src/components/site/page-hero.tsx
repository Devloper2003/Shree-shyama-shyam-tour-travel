"use client";

import { motion } from "framer-motion";

/**
 * ============================================================================
 *  PAGE HERO BANNER — Real image header for every page
 * ============================================================================
 *
 * A reusable hero banner with a real background image, dark gradient overlay,
 * and centered title + subtitle. Used on Package, Services, Blogs, Contact,
 * and About pages so every page has a visual identity.
 *
 * Image must be a real photo from /public/sites/ — no SVG placeholders.
 * ============================================================================
 */

type PageHeroProps = {
  title: string;
  subtitle?: string;
  sanskritTitle?: string;
  image: string; // e.g. "/sites/banke-bihari.jpg"
  badge?: string;
};

export function PageHero({
  title,
  subtitle,
  sanskritTitle,
  image,
  badge,
}: PageHeroProps) {
  return (
    <section
      className="relative w-full min-h-[320px] sm:min-h-[380px] flex items-center justify-center text-white overflow-hidden"
      aria-label={title}
    >
      {/* Real background image */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={image}
          alt={title}
          className="block w-full h-full object-cover"
        />
        {/* Dark gradient overlay for text readability — image stays visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-braj-deep/75 via-braj-deep/55 to-braj-deep/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-4xl px-4 sm:px-6 text-center py-16">
        {badge && (
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-block px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs sm:text-sm font-medium mb-4 backdrop-blur-sm"
          >
            {badge}
          </motion.span>
        )}

        {sanskritTitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-lg sm:text-xl font-medium mb-2"
          >
            {sanskritTitle}
          </motion.p>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
