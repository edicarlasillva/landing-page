import { motion } from 'framer-motion'
import { Shield, CheckCircle, Clock, Heart, Star, RefreshCw, Headphones, Award } from 'lucide-react'

export default function GuaranteeSection() {
  const guarantees = [
    {
      icon: Shield,
      title: 'Garantia Incondicional de 30 Dias',
      description: 'Se em 30 dias você não estiver 100% satisfeita, devolvemos todo seu dinheiro. Sem perguntas, sem burocracia.',
      highlight: '100% do dinheiro de volta',
      color: 'coral'
    },
    {
      icon: CheckCircle,
      title: 'Garantia de Resultados',
      description: 'Se você aplicar o método e não conseguir organizar suas finanças em 90 dias, faremos uma mentoria individual gratuita.',
      highlight: 'Mentoria gratuita',
      color: 'petrol'
    },
    {
      icon: Headphones,
      title: 'Garantia de Suporte',
      description: 'Suporte direto comigo e minha equipe por 6 meses. Suas dúvidas serão respondidas em até 24h.',
      highlight: '6 meses de suporte',
      color: 'mint'
    }
  ]

  const riskReversals = [
    {
      risk: 'E se eu não conseguir aplicar?',
      solution: 'Método simples, passo a passo, impossível errar',
      icon: Star
    },
    {
      risk: 'E se não funcionar para mim?',
      solution: 'Garantia de 30 dias, risco zero para você',
      icon: Shield
    },
    {
      risk: 'E se eu não tiver tempo?',
      solution: 'Apenas 30 minutos por semana são suficientes',
      icon: Clock
    },
    {
      risk: 'E se for muito complicado?',
      solution: 'Linguagem simples, como conversa entre amigas',
      icon: Heart
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-petrol to-petrol-600 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-coral rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-mint-400 rounded-full"></div>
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
          <div className="inline-flex items-center bg-coral text-white px-6 py-3 rounded-full text-sm font-medium mb-6">
            🛡️ RISCO ZERO PARA VOCÊ
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Sua <span className="text-coral">segurança</span> é minha
            <br />prioridade número 1!
          </h2>
          
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Eu sei que investir em si mesma pode gerar ansiedade. Por isso, 
            <strong> assumo TODO o risco para que você não precise se preocupar!</strong>
          </p>
        </motion.div>

        {/* Main Guarantees */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {guarantees.map((guarantee, index) => {
            const Icon = guarantee.icon
            const colorClasses = {
              coral: 'bg-coral border-coral',
              petrol: 'bg-petrol-400 border-petrol-400',
              mint: 'bg-mint-500 border-mint-500'
            }
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                <div className={`w-20 h-20 ${colorClasses[guarantee.color]} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{guarantee.title}</h3>
                <p className="text-white/90 mb-6 leading-relaxed">{guarantee.description}</p>
                
                <div className="bg-coral text-white px-6 py-3 rounded-full font-bold text-lg">
                  {guarantee.highlight}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Risk Reversal */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Ainda tem <span className="text-coral">dúvidas</span>? Vou resolver todas!
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {riskReversals.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="bg-coral w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-lg mb-2 text-coral">{item.risk}</h4>
                    <p className="text-white/90">{item.solution}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Guarantee Details */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white text-petrol rounded-3xl p-8 md:p-12 text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <Shield className="w-16 h-16 text-coral" />
            <div className="text-left">
              <h3 className="text-3xl md:text-4xl font-bold">Garantia Blindada</h3>
              <p className="text-xl text-gray-600">Sua proteção total</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="bg-coral/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="w-8 h-8 text-coral" />
              </div>
              <h4 className="font-bold text-lg mb-2">Processo Simples</h4>
              <p className="text-gray-600">Basta enviar um email e pronto</p>
            </div>
            
            <div className="text-center">
              <div className="bg-coral/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-coral" />
              </div>
              <h4 className="font-bold text-lg mb-2">Reembolso Rápido</h4>
              <p className="text-gray-600">Dinheiro de volta em até 5 dias úteis</p>
            </div>
            
            <div className="text-center">
              <div className="bg-coral/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-coral" />
              </div>
              <h4 className="font-bold text-lg mb-2">Sem Burocracia</h4>
              <p className="text-gray-600">Não precisa justificar o motivo</p>
            </div>
          </div>
          
          <div className="bg-coral/5 border border-coral/20 rounded-2xl p-6">
            <h4 className="font-bold text-xl mb-4 text-coral">💝 Minha Promessa Pessoal</h4>
            <p className="text-lg leading-relaxed">
              "Eu acredito tanto no meu método que assumo todo o risco. Se você não ficar 
              completamente satisfeita, eu faço questão de devolver cada centavo. 
              <strong>Sua confiança vale mais que qualquer venda.</strong>"
            </p>
            <div className="mt-4 text-right">
              <span className="font-bold text-petrol">- Nathalia Arcuri</span>
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Pronta para transformar sua vida
            <br /><span className="text-coral">sem nenhum risco</span>?
          </h3>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-coral text-white px-12 py-6 rounded-full font-bold text-2xl shadow-lg hover:shadow-xl transition-all duration-300 mb-6"
          >
            SIM, QUERO GARANTIR MINHA VAGA!
          </motion.button>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Garantia de 30 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Acesso imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              <span>Suporte personalizado</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}