import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { TechnologySection } from "@/components/landing/technology-section";
import { CtaSection } from "@/components/landing/cta-section";
import { ContactFormSection } from "@/components/landing/contact-form-section";
import { SiteFooter } from "@/components/landing/site-footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <TechnologySection />
      <CtaSection />
      <ContactFormSection />
      <SiteFooter />
    </main>
  );
}
