import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const handleCtaClick = () => {
    window.open("https://hotmart.com/pt-br", "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-coral-50 to-white overflow-hidden flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-coral/5 to-transparent"></div>
        <div className="absolute top-20 right-20 w-32 h-32 bg-coral/10 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-mint-400/10 rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-petrol/10 rounded-full"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        <div className="mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center bg-mint-300 text-petrol px-6 py-3 rounded-full text-base font-medium mb-8"
          >
            ✨ +10.000 pessoas já transformaram suas vidas
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-5xl xl:text-7xl font-bold xl:max-w-6xl mx-auto text-petrol leading-tight mb-8"
          >
            Saia do <span className="text-coral relative">vermelho</span> e
            construa sua{" "}
            <span className="text-coral">liberdade financeira</span> em 90 dias!
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-1xl md:text-3xl lg:text-3xl text-gray-dark mb-12 leading-relaxed max-w-4xl mx-auto"
          >
            O método <strong>passo a passo</strong> que já transformou a vida
            financeira de milhares de pessoas.{" "}
            <span className="text-coral font-semibold">
              Sem enrolação, sem teoria chata.
            </span>
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center"
          >
            <button
              onClick={handleCtaClick}
              className="group bg-coral hover:bg-coral-600 text-white font-bold py-6 px-12 rounded-full text-[14px] md:text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl flex items-center gap-4 max-w-2xl"
            >
              QUERO TRANSFORMAR MINHA VIDA AGORA!
              <ArrowRight className="w-4 h-4 md:w-8 md:h-8 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="mt-12 flex flex-wrap justify-center items-center gap-8 text-gray-600"
          >
            <div className="flex items-center gap-2">
              <i className="fas fa-shield-alt text-mint"></i>
              <span className="font-medium">Garantia de 30 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-users text-mint"></i>
              <span className="font-medium">+15.000 alunos</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-star text-yellow-500"></i>
              <span className="font-medium">4.9/5 estrelas</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-certificate text-mint"></i>
              <span className="font-medium">Certificado incluso</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
