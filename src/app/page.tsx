"use client";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/sections/hero";
import { WhyStarBetaSection } from "@/components/sections/why-starbeta";
import { InfrastructureSection } from "@/components/sections/infrastructure";
import { OshPlatformSection } from "@/components/sections/osh-platform";
import { WhoWeWorkWithSection } from "@/components/sections/who-we-work-with";
import { ClosingSection } from "@/components/sections/closing";
import { ApplyModalProvider } from "@/components/shared/apply-modal";

export default function HomePage() {
  return (
    <ApplyModalProvider>
      <SiteHeader />
      <main>
        <HeroSection />
        <WhyStarBetaSection />
        <InfrastructureSection />
        <OshPlatformSection />
        <WhoWeWorkWithSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </ApplyModalProvider>
  );
}
