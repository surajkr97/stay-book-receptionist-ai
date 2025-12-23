import { HeroSection } from "@/components/hero-section"
import { HowItWorks } from "@/components/how-it-works"
import { KeyFeatures } from "@/components/key-features"
import { DemoSection } from "@/components/demo-section"
import { LanguageSupport } from "@/components/language-support"
import { StaybookIntegration } from "@/components/staybook-integration"
import { Benefits } from "@/components/benefits"
import { CTASection } from "@/components/cta-section"

export default function Home() {
  return (
    <>
      <HeroSection />
      <KeyFeatures />
      <HowItWorks />
      <DemoSection />
      <LanguageSupport />
      <StaybookIntegration />
      <Benefits />
      <CTASection />
    </>
  );
}
