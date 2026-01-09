import { HeroSection } from "@/components/landing/HeroSection";
import { ChallengeSection } from "@/components/landing/ChallengeSection";
import { SolutionSection } from "@/components/landing/SolutionSection";
import { ContentSection } from "@/components/landing/ContentSection";
import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { AudienceSection } from "@/components/landing/AudienceSection";
import { HowToUseSection } from "@/components/landing/HowToUseSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { CollectionSection } from "@/components/landing/CollectionSection";
import { AppSection } from "@/components/landing/AppSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FinalCTASection } from "@/components/landing/FinalCTASection";
import { FAQSection } from "@/components/landing/FAQSection";
import { Footer } from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ChallengeSection />
      <SolutionSection />
      <ContentSection />
      <BenefitsSection />
      <AudienceSection />
      <HowToUseSection />
      <AboutSection />
      <CollectionSection />
      <AppSection />
      <TestimonialsSection />
      <FinalCTASection />
      <FAQSection />
      <Footer />
    </main>
  );
};

export default Index;
