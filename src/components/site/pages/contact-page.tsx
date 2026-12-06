"use client";

import { Contact } from "@/components/site/contact";
import { PageHero } from "@/components/site/page-hero";
import { VrindavanSectionBackground } from "@/components/site/section-background";
import { usePageStore } from "@/lib/page-store";

export function ContactPage() {
  const contactPrefill = usePageStore((s) => s.contactPrefill);
  // Key forces Contact to remount when prefill changes, so the form
  // initializes with the prefilled values (Radix Select needs the value
  // present on first render, not set via useEffect after mount).
  const formKey = contactPrefill
    ? `${contactPrefill.yatraPackage || ""}-${contactPrefill.pickup || ""}-${contactPrefill.drop || ""}`
    : "no-prefill";

  return (
    <div className="pb-16">
      <PageHero
        title="Begin Your Sacred Braj Yatra"
        sanskritTitle="अपनी ब्रज यात्रा आरंभ करें"
        subtitle="Share your sankalp and our Braj team will call you back within 15 minutes to confirm your yatra. For instant confirmation, use WhatsApp or Call — your yatra details go straight to us with a warm Radhe Radhe."
        badge="Book Your Yatra"
        image="/sites/vishram-ghat.jpg"
      />
      <VrindavanSectionBackground seed={7} blur={89}>
        <div className="mt-10">
          <Contact key={formKey} />
        </div>
      </VrindavanSectionBackground>
    </div>
  );
}
