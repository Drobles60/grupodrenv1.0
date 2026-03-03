"use client";

import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import dynamic from "next/dynamic";

const TechnologySection = dynamic(() => import("@/components/landing/technology-section").then(mod => mod.TechnologySection), {
  loading: () => <div className="min-h-screen bg-background animate-pulse" />,
});
const SolutionsPanel = dynamic(() => import("@/components/landing/solutions-panel").then(mod => mod.SolutionsPanel), {
  loading: () => null,
});
const CtaSection = dynamic(() => import("@/components/landing/cta-section").then(mod => mod.CtaSection), {
  loading: () => <div className="min-h-screen bg-background animate-pulse" />,
});
const ContactFormSection = dynamic(() => import("@/components/landing/contact-form-section").then(mod => mod.ContactFormSection), {
  loading: () => <div className="min-h-screen bg-background animate-pulse" />,
});
const SiteFooter = dynamic(() => import("@/components/landing/site-footer").then(mod => mod.SiteFooter), {
  loading: () => null,
});

function scrollToPanel() {
  document.getElementById("soluciones-panel")?.scrollIntoView({ behavior: "smooth" });
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection onVerSoluciones={scrollToPanel} />
      <div className="content-visibility-auto">
        <TechnologySection />
        {/* Panel de soluciones hoteles / restaurantes – siempre visible */}
        <SolutionsPanel isOpen={true} onClose={() => { }} />
        <CtaSection />
        <ContactFormSection />
        <SiteFooter />
      </div>
    </main>
  );
}
