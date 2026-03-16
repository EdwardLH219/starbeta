import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/sections/hero";
import { WhyStarBetaSection } from "@/components/sections/why-starbeta";
import { InfrastructureSection } from "@/components/sections/infrastructure";
import { OshPlatformSection } from "@/components/sections/osh-platform";
import { WhoWeWorkWithSection } from "@/components/sections/who-we-work-with";
import { ClosingSection } from "@/components/sections/closing";

export default function HomePage() {
  return (
    <>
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
    </>
  );
}
