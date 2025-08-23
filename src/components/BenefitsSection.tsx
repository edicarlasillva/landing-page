import { motion } from "framer-motion";
import {
  TrendingUp,
  Shield,
  Heart,
  Zap,
  Target,
  Crown,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export default function BenefitsSection() {
  const mainBenefits = [
    {
      icon: TrendingUp,
      title: "Saia do vermelho em 30 dias",
      description:
        "Pare de se desesperar todo final de mês. Você vai ter controle total sobre seu dinheiro e nunca mais vai passar aperto.",
      highlight: "30 dias",
    },
    {
      icon: Shield,
      title: "Crie sua reserva de emergência",
      description:
        "Durma tranquila sabendo que tem dinheiro guardado para qualquer imprevisto. Sem mais ansiedade financeira!",
      highlight: "Sem ansiedade",
    },
    {
      icon: Crown,
      title: "Conquiste sua liberdade financeira",
      description:
        "Imagine poder escolher trabalhar porque quer, não porque precisa. Essa liberdade está mais perto do que você imagina.",
      highlight: "Liberdade real",
    },
  ];

  const detailedBenefits = [
    {
      category: "💰 Controle Financeiro",
      benefits: [
        "Nunca mais ficar no vermelho",
        "Saber exatamente para onde vai cada centavo",
        "Eliminar gastos desnecessários sem sofrimento",
        "Organizar todas as contas em uma planilha simples",
      ],
    },
    {
      category: "📈 Crescimento Patrimonial",
      benefits: [
        "Fazer seu dinheiro render mais que a poupança",
        "Investir sem medo e sem complicação",
        "Criar múltiplas fontes de renda",
        "Construir um patrimônio sólido para o futuro",
      ],
    },
    {
      category: "🧠 Mindset Financeiro",
      benefits: [
        "Acabar com a mentalidade de escassez",
        "Tomar decisões financeiras inteligentes",
        "Parar de ter medo de falar sobre dinheiro",
        "Desenvolver disciplina sem se privar de tudo",
      ],
    },
    {
      category: "🎯 Resultados Práticos",
      benefits: [
        "Economizar pelo menos R$ 500 por mês",
        "Quitar dívidas de forma estratégica",
        "Realizar sonhos que pareciam impossíveis",
        "Ter dinheiro para emergências e oportunidades",
      ],
    },
  ];

  const transformations = [
    {
      before: "Conta sempre no vermelho",
      after: "Sobra dinheiro todo mês",
      icon: TrendingUp,
    },
    {
      before: "Ansiedade com as contas",
      after: "Tranquilidade e controle",
      icon: Heart,
    },
    {
      before: "Sem dinheiro para emergências",
      after: "Reserva de emergência robusta",
      icon: Shield,
    },
    {
      before: "Medo de investir",
      after: "Investidora confiante",
      icon: Target,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-petrol to-petrol-600 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-coral rounded-full"></div>
        <div className="absolute top-1/2 right-20 w-24 h-24 bg-mint-400 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-white rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center bg-coral px-6 py-3 rounded-full text-sm font-medium mb-6">
            ✨ Sua vida depois do método
          </div>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Imagine sua vida com
            <br />
            <span className="text-coral">liberdade financeira</span>
          </h2>

          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Não é sobre ficar rica da noite para o dia. É sobre ter{" "}
            <strong>controle, tranquilidade e escolhas</strong>. Veja o que vai
            mudar na sua vida:
          </p>
        </motion.div>

        {/* Main Benefits */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {mainBenefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/20 transition-all duration-300 group"
              >
                <div className="bg-coral w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-10 h-10 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-white/90 leading-relaxed mb-4">
                  {benefit.description}
                </p>

                <div className="inline-flex items-center bg-coral px-4 py-2 rounded-full text-sm font-bold">
                  {benefit.highlight}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Before vs After */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 mb-20"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Sua transformação em <span className="text-coral">90 dias</span>
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {transformations.map((transformation, index) => {
              const Icon = transformation.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="bg-white/20 rounded-2xl p-6 mb-4">
                    <div className="text-white/70 text-sm mb-2 font-medium">
                      ANTES:
                    </div>
                    <div className="text-white/90 mb-4">
                      {transformation.before}
                    </div>

                    <div className="flex justify-center mb-4">
                      <ArrowRight className="w-6 h-6 text-coral" />
                    </div>

                    <div className="text-coral text-sm mb-2 font-medium">
                      DEPOIS:
                    </div>
                    <div className="text-white font-semibold">
                      {transformation.after}
                    </div>
                  </div>

                  <div className="bg-coral w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Detailed Benefits */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {detailedBenefits.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, x: categoryIndex % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-coral">
                {category.category}
              </h3>

              <div className="space-y-4">
                {category.benefits.map((benefit, benefitIndex) => (
                  <motion.div
                    key={benefitIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: categoryIndex * 0.2 + benefitIndex * 0.1,
                    }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle
                      className="w-5 h-5 text-coral flex-shrink-0 mt-0.5"
                      fill="currentColor"
                    />
                    <span className="text-white/90">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-coral rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Pronta para essa transformação?
          </h3>

          <p className="text-xl mb-8 text-white/90">
            Não deixe mais um mês passar com você no vermelho.{" "}
            <strong>Sua liberdade financeira começa hoje!</strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-coral px-8 py-4 rounded-full font-bold md:text-lg text-[14px] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
            >
              <Zap className="w-5 h-5" />
              QUERO MINHA LIBERDADE AGORA!
            </motion.button>

            <div className="text-white/90 text-sm">
              ⚡ Acesso imediato • 💳 Parcelamento disponível
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
