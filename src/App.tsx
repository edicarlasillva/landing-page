import HeroSection from "./components/HeroSection";
import PersonalSection from "./components/PersonalSection";
import ProductSection from "./components/ProductSection";
import BenefitsSection from "./components/BenefitsSection";
import ObjectionsSection from "./components/ObjectionsSection";
import SocialProofSection from "./components/SocialProofSection";
import GuaranteeSection from "./components/GuaranteeSection";
import FinalCTASection from "./components/FinalCTASection";
import FAQSection from "./components/FAQSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <PersonalSection />
      <ProductSection />
      <BenefitsSection />
      <ObjectionsSection />
      <SocialProofSection />
      <GuaranteeSection />
      <FinalCTASection />
      <FAQSection />
    </div>
  );
}
