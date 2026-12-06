"use client";

import { SacredSites } from "@/components/site/sacred-sites";
import { Coverage } from "@/components/site/coverage";
import { AuspiciousDates } from "@/components/site/auspicious-dates";
import { Routes } from "@/components/site/routes";
import { FareCalculator } from "@/components/site/fare-calculator";
import { Fleet } from "@/components/site/fleet";
import { PageHero } from "@/components/site/page-hero";
import { VrindavanSectionBackground } from "@/components/site/section-background";

export function ServicesPage() {
  return (
    <div className="pb-16">
      <PageHero
        title="Braj Yatra Services & Sacred Sites"
        sanskritTitle="ब्रज यात्रा सेवाएँ"
        subtitle="Explore the complete 84-kosa Braj Mandala — sacred sites, pilgrimage routes, festival calendar, fare calculator, and our pilgrimage fleet."
        badge="Our Services"
        image="/sites/banke-bihari.jpg"
      />
      <VrindavanSectionBackground seed={2} blur={87}>
        <div className="mt-10">
          <SacredSites />
          <Coverage />
          <AuspiciousDates />
          <Routes />
          <FareCalculator />
          <Fleet />
        </div>
      </VrindavanSectionBackground>
    </div>
  );
}
