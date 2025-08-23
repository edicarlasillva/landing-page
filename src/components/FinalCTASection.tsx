import { motion } from "framer-motion";
import { ArrowRight, Clock, Shield, Users, Crown } from "lucide-react";
import { useState, useEffect } from "react";

export default function FinalCTASection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-br from-coral to-coral-600 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-petrol rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-mint-400 rounded-full"></div>
        <div className="absolute bottom-1/4 left-1/2 w-16 h-16 bg-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Main Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center bg-white text-coral px-6 py-3 rounded-full text-sm font-medium mb-6">
            🔥 ÚLTIMA CHANCE
          </div>

          <h2 className="text-4xl md:text-7xl font-bold leading-tight mb-6">
            Sua <span className="text-yellow-300">liberdade financeira</span>
            <br />
            começa AGORA!
          </h2>

          <p className="text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed mb-8">
            Você chegou até aqui porque sabe que precisa mudar.
            <br />
            <strong>Não deixe essa oportunidade passar!</strong>
          </p>
        </motion.div>

        {/* Timer Urgency */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center mb-16 border border-white/20"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Clock className="w-8 h-8 text-yellow-300" />
            <span className="font-bold text-2xl">OFERTA EXPIRA EM:</span>
          </div>

          <div className="flex justify-center items-center gap-4 md:gap-8 mb-6">
            <div className="text-center">
              <div className="bg-white text-coral rounded-2xl p-6 text-4xl md:text-5xl font-bold mb-2">
                {String(timeLeft.hours).padStart(2, "0")}
              </div>
              <div className="text-lg font-medium">HORAS</div>
            </div>
            <div className="text-5xl font-bold text-yellow-300">:</div>
            <div className="text-center">
              <div className="bg-white text-coral rounded-2xl p-6 text-4xl md:text-5xl font-bold mb-2">
                {String(timeLeft.minutes).padStart(2, "0")}
              </div>
              <div className="text-lg font-medium">MINUTOS</div>
            </div>
            <div className="text-5xl font-bold text-yellow-300">:</div>
            <div className="text-center">
              <div className="bg-white text-coral rounded-2xl p-6 text-4xl md:text-5xl font-bold mb-2">
                {String(timeLeft.seconds).padStart(2, "0")}
              </div>
              <div className="text-lg font-medium">SEGUNDOS</div>
            </div>
          </div>

          <p className="text-xl">
            Depois disso, você perde <strong>R$ 1.500 de desconto</strong> e as
            vagas se esgotam!
          </p>
        </motion.div>

        {/* Price Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white text-petrol rounded-3xl p-8 md:p-12 text-center mb-16 shadow-2xl"
        >
          <div className="mb-8">
            <div className="text-2xl text-gray-600 mb-4">Valor normal:</div>
            <div className="text-4xl text-gray-400 line-through mb-4">
              R$ 1.997
            </div>

            <div className="text-2xl text-coral font-bold mb-4">
              HOJE APENAS:
            </div>
            <div className="text-6xl md:text-8xl font-bold text-coral mb-4">
              R$ 497
            </div>

            <div className="text-xl text-gray-600">
              Ou 12x de <span className="font-bold text-petrol">R$ 49,70</span>{" "}
              sem juros
            </div>
          </div>

          <div className="bg-mint-100 border border-mint-200 rounded-2xl p-6 mb-8">
            <div className="text-2xl font-bold text-mint-700 mb-2">
              💰 Você economiza R$ 1.500!
            </div>
            <div className="text-mint-600">
              Isso é <strong>75% de desconto</strong> - uma oportunidade única!
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-4xl md:text-5xl font-bold mb-8">
            Chegou a sua hora de
            <br />
            <span className="text-yellow-300">MUDAR DE VIDA!</span>
          </h3>

          <p className="text-2xl mb-12 max-w-3xl mx-auto">
            Você pode continuar lutando sozinha ou pode ter o método que já
            transformou mais de 10.000 vidas. <strong>A escolha é sua!</strong>
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-yellow-300 text-coral px-16 py-8 rounded-full font-bold md:text-3xl text-[12px] shadow-2xl hover:shadow-3xl transition-all duration-300 mb-8 flex items-center gap-4 mx-auto"
          >
            SIM! QUERO MUDAR MINHA VIDA AGORA!
            <ArrowRight className="w-4 h-4 md:w-8 md:h-8" />
          </motion.button>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto text-sm">
            <div className="flex items-center justify-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Compra Segura</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Acesso Imediato</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Users className="w-4 h-4" />
              <span>+10.000 Alunas</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Crown className="w-4 h-4" />
              <span>Garantia 30 Dias</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
