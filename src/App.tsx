import HeroSection from './components/HeroSection'
import PersonalSection from './components/PersonalSection'
import ProductSection from './components/ProductSection'
import BenefitsSection from './components/BenefitsSection'
import ObjectionsSection from './components/ObjectionsSection'
import SocialProofSection from './components/SocialProofSection'
import OfferSection from './components/OfferSection'
import GuaranteeSection from './components/GuaranteeSection'
import FinalCTASection from './components/FinalCTASection'
import FAQSection from './components/FAQSection'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* 1. Hero Section - Promessa clara e CTA principal */}
      <HeroSection />
      
      {/* 2. Apresentação Pessoal - Credibilidade e conexão */}
      <PersonalSection />
      
      {/* 3. Explicação do Produto - O que é e como funciona */}
      <ProductSection />
      
      {/* 4. Benefícios - Transformações e resultados */}
      <BenefitsSection />
      
      {/* 5. Quebra de Objeções - Respostas diretas */}
      <ObjectionsSection />
      
      {/* 6. Prova Social - Depoimentos e números */}
      <SocialProofSection />
      
      {/* 7. Oferta Detalhada - Preço, bônus e urgência */}
      <OfferSection />
      
      {/* 8. Garantia - Redução de risco */}
      <GuaranteeSection />
      
      {/* 9. CTA Final - Última chance de conversão */}
      <FinalCTASection />
      
      {/* 10. FAQ - Eliminação de dúvidas finais */}
      <FAQSection />
    </div>
  );
}
