"use client";

import { useEffect } from "react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { AmbientBackground, MusicToggle } from "@/components/site/ambient-background";
import { HomePage } from "@/components/site/pages/home-page";
import { PackagePage } from "@/components/site/pages/package-page";
import { ServicesPage } from "@/components/site/pages/services-page";
import { BlogsPage } from "@/components/site/pages/blogs-page";
import { ContactPage } from "@/components/site/pages/contact-page";
import { AboutPage } from "@/components/site/pages/about-page";
import { PrivacyPage } from "@/components/site/pages/privacy-page";
import { TermsPage } from "@/components/site/pages/terms-page";
import { AdminPage } from "@/components/site/pages/admin-page";
import { usePageStore } from "@/lib/page-store";

export default function Home() {
  const currentPage = usePageStore((s) => s.currentPage);
  const setPageFromUrl = usePageStore((s) => s.setPageFromUrl);

  // Listen to browser back/forward (popstate) so URL changes update the page
  useEffect(() => {
    const handlePopState = () => {
      setPageFromUrl();
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [setPageFromUrl]);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden" style={{ background: "oklch(0.985 0.006 70)" }}>
      <AmbientBackground />
      <div className="relative flex flex-col min-h-screen" style={{ zIndex: 10, background: "transparent" }}>
        <Header />
        <main className="flex-1 relative" style={{ background: "transparent" }}>
          {currentPage === "home" && <HomePage />}
          {currentPage === "package" && <PackagePage />}
          {currentPage === "services" && <ServicesPage />}
          {currentPage === "blogs" && <BlogsPage />}
          {currentPage === "contact" && <ContactPage />}
          {currentPage === "about" && <AboutPage />}
          {currentPage === "privacy" && <PrivacyPage />}
          {currentPage === "terms" && <TermsPage />}
          {currentPage === "admin" && <AdminPage />}
        </main>
        <Footer />
        <WhatsAppFloat />
        <MusicToggle />
      </div>
    </div>
  );
}
