import { motion } from 'framer-motion'
import { Check, X, Clock, Users, Gift, Zap, Shield, Star, Crown, Sparkles, Timer, AlertCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function OfferSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const courseModules = [
    {
      title: 'Módulo 1: Diagnóstico Financeiro',
      description: 'Descubra exatamente onde está errando e como corrigir',
      duration: '2h de conteúdo',
      value: 'R$ 297'
    },
    {
      title: 'Módulo 2: Método dos 4 Pilares',
      description: 'O sistema completo para organizar suas finanças',
      duration: '3h de conteúdo',
      value: 'R$ 497'
    },
    {
      title: 'Módulo 3: Estratégias de Economia',
      description: 'Como economizar sem sofrimento e sem abrir mão do que ama',
      duration: '2.5h de conteúdo',
      value: 'R$ 397'
    },
    {
      title: 'Módulo 4: Renda Extra Inteligente',
      description: 'Métodos práticos para aumentar sua renda rapidamente',
      duration: '2h de conteúdo',
      value: 'R$ 597'
    },
    {
      title: 'Módulo 5: Investimentos para Iniciantes',
      description: 'Como fazer seu dinheiro trabalhar para você',
      duration: '3h de conteúdo',
      value: 'R$ 697'
    },
    {
      title: 'Módulo 6: Mindset Milionário',
      description: 'Reprograme sua mente para a abundância',
      duration: '1.5h de conteúdo',
      value: 'R$ 397'
    }
  ]

  const bonuses = [
    {
      title: 'BÔNUS 1: Planilha Mágica do Orçamento',
      description: 'Planilha automatizada que organiza suas finanças sozinha',
      icon: Sparkles,
      value: 'R$ 197',
      highlight: 'Exclusivo!'
    },
    {
      title: 'BÔNUS 2: 30 Receitas de Renda Extra',
      description: 'Ideias práticas para ganhar dinheiro ainda este mês',
      icon: Zap,
      value: 'R$ 297',
      highlight: 'Novo!'
    },
    {
      title: 'BÔNUS 3: Grupo VIP no Telegram',
      description: 'Acesso exclusivo à comunidade de alunos de sucesso',
      icon: Crown,
      value: 'R$ 497',
      highlight: 'Vitalício!'
    },
    {
      title: 'BÔNUS 4: Mentoria Relâmpago',
      description: '3 sessões ao vivo para tirar todas as suas dúvidas',
      icon: Star,
      value: 'R$ 997',
      highlight: 'Imperdível!'
    },
    {
      title: 'BÔNUS 5: Kit Emergência Financeira',
      description: 'Plano de ação para sair de qualquer crise em 30 dias',
      icon: Shield,
      value: 'R$ 397',
      highlight: 'Essencial!'
    }
  ]

  const comparison = {
    traditional: {
      title: 'Método Tradicional',
      items: [
        { text: 'Planilhas complicadas', included: false },
        { text: 'Teorias que não funcionam', included: false },
        { text: 'Sem suporte personalizado', included: false },
        { text: 'Resultados em anos', included: false },
        { text: 'Linguagem técnica', included: false },
        { text: 'Sem garantia', included: false }
      ],
      price: 'R$ 5.000+',
      note: 'Consultoria tradicional'
    },
    ourMethod: {
      title: 'Método Me Poupe!',
      items: [
        { text: 'Sistema simples e prático', included: true },
        { text: 'Estratégias comprovadas', included: true },
        { text: 'Suporte direto comigo', included: true },
        { text: 'Resultados em 90 dias', included: true },
        { text: 'Linguagem clara e direta', included: true },
        { text: 'Garantia de 30 dias', included: true }
      ],
      price: 'R$ 497',
      note: 'Oferta especial'
    }
  }

  const totalValue = courseModules.reduce((sum, module) => sum + parseInt(module.value.replace('R$ ', '')), 0) +
                   bonuses.reduce((sum, bonus) => sum + parseInt(bonus.value.replace('R$ ', '')), 0)

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-20 w-40 h-40 bg-coral rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-petrol rounded-full"></div>
        <div className="absolute top-1/2 left-10 w-24 h-24 bg-mint-400 rounded-full"></div>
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
            🔥 OFERTA ESPECIAL
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-petrol leading-tight mb-6">
            Tudo que você precisa para
            <br />sair do <span className="text-coral">vermelho</span> de vez!
          </h2>
          
          <p className="text-xl text-gray-dark max-w-3xl mx-auto leading-relaxed">
            Um método completo, testado e aprovado por mais de 10.000 pessoas.
            <strong> Não é teoria, são resultados reais!</strong>
          </p>
        </motion.div>

        {/* Timer */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-coral text-white rounded-3xl p-6 md:p-8 text-center mb-16 shadow-xl"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <AlertCircle className="w-6 h-6" />
            <span className="font-bold text-lg">ATENÇÃO: Oferta por tempo limitado!</span>
          </div>
          
          <div className="flex justify-center items-center gap-4 md:gap-8">
            <div className="text-center">
              <div className="bg-white text-coral rounded-xl p-4 text-3xl md:text-4xl font-bold mb-2">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <div className="text-sm font-medium">HORAS</div>
            </div>
            <div className="text-4xl font-bold">:</div>
            <div className="text-center">
              <div className="bg-white text-coral rounded-xl p-4 text-3xl md:text-4xl font-bold mb-2">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <div className="text-sm font-medium">MINUTOS</div>
            </div>
            <div className="text-4xl font-bold">:</div>
            <div className="text-center">
              <div className="bg-white text-coral rounded-xl p-4 text-3xl md:text-4xl font-bold mb-2">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <div className="text-sm font-medium">SEGUNDOS</div>
            </div>
          </div>
          
          <p className="mt-4 text-lg">
            Depois disso, o preço volta para <span className="line-through">R$ 1.997</span>
          </p>
        </motion.div>

        {/* Course Modules */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-petrol text-center mb-12">
            O que você vai receber <span className="text-coral">hoje mesmo</span>:
          </h3>
          
          <div className="grid lg:grid-cols-2 gap-6">
            {courseModules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="font-bold text-petrol text-lg mb-2">{module.title}</h4>
                    <p className="text-gray-dark mb-3">{module.description}</p>
                    <div className="text-sm text-gray-600">{module.duration}</div>
                  </div>
                  <div className="bg-mint-100 text-mint-700 px-3 py-1 rounded-full text-sm font-bold ml-4">
                    {module.value}
                  </div>
                </div>
                
                <div className="flex items-center text-mint-600">
                  <Check className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">Acesso vitalício incluído</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bonuses */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-petrol text-center mb-4">
            E ainda leva <span className="text-coral">5 bônus exclusivos</span>:
          </h3>
          
          <p className="text-xl text-gray-dark text-center mb-12">
            Porque eu quero garantir que você tenha TUDO para ter sucesso!
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bonuses.map((bonus, index) => {
              const Icon = bonus.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-coral to-coral-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-4 right-4 bg-white text-coral px-3 py-1 rounded-full text-xs font-bold">
                    {bonus.highlight}
                  </div>
                  
                  <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <h4 className="font-bold text-lg mb-3">{bonus.title}</h4>
                  <p className="text-white/90 mb-4 text-sm">{bonus.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{bonus.value}</span>
                    <Gift className="w-6 h-6" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Comparison */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-petrol text-center mb-12">
            Compare e veja a <span className="text-coral">diferença</span>:
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Traditional Method */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
              <h4 className="text-2xl font-bold text-gray-600 text-center mb-6">{comparison.traditional.title}</h4>
              
              <div className="space-y-4 mb-8">
                {comparison.traditional.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-gray-600">{item.text}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-600 mb-2">{comparison.traditional.price}</div>
                <div className="text-sm text-gray-500">{comparison.traditional.note}</div>
              </div>
            </div>
            
            {/* Our Method */}
            <div className="bg-gradient-to-br from-petrol to-petrol-600 text-white rounded-2xl p-8 shadow-xl border-2 border-petrol relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-coral text-white px-6 py-2 rounded-full text-sm font-bold">
                RECOMENDADO
              </div>
              
              <h4 className="text-2xl font-bold text-center mb-6">{comparison.ourMethod.title}</h4>
              
              <div className="space-y-4 mb-8">
                {comparison.ourMethod.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-mint-400 flex-shrink-0" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">{comparison.ourMethod.price}</div>
                <div className="text-sm text-white/80">{comparison.ourMethod.note}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Price Anchor */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl text-center mb-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-petrol mb-8">
            Valor total se comprado separadamente:
          </h3>
          
          <div className="text-6xl md:text-8xl font-bold text-gray-400 line-through mb-4">
            R$ {totalValue.toLocaleString()}
          </div>
          
          <div className="text-2xl text-gray-600 mb-8">
            Mas hoje você leva tudo por apenas:
          </div>
          
          <div className="text-6xl md:text-8xl font-bold text-coral mb-4">
            R$ 497
          </div>
          
          <div className="text-xl text-gray-600 mb-8">
            Ou 12x de <span className="font-bold text-petrol">R$ 49,70</span> sem juros
          </div>
          
          <div className="bg-mint-100 border border-mint-200 rounded-2xl p-6 mb-8">
            <div className="text-2xl font-bold text-mint-700 mb-2">
              🎯 Economia de R$ {(totalValue - 497).toLocaleString()}
            </div>
            <div className="text-mint-600">
              Isso é mais de <strong>90% de desconto</strong>!
            </div>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-coral text-white px-12 py-6 rounded-full font-bold text-2xl shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
          >
            QUERO APROVEITAR ESTA OFERTA!
          </motion.button>
          
          <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Shield className="w-4 h-4" />
              Compra 100% segura
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              Acesso imediato
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              +10.000 alunos
            </div>
          </div>
        </motion.div>

        {/* Urgency */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-red-500 to-coral text-white rounded-3xl p-8 text-center"
        >
          <Timer className="w-16 h-16 mx-auto mb-4" />
          
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            ⚠️ ÚLTIMAS VAGAS DISPONÍVEIS!
          </h3>
          
          <p className="text-xl mb-6">
            Para garantir a qualidade do suporte, limitamos a <strong>apenas 100 vagas por mês</strong>.
            Restam apenas <span className="bg-white text-coral px-3 py-1 rounded-full font-bold">23 vagas</span>!
          </p>
          
          <div className="text-lg">
            Não perca esta oportunidade única de transformar sua vida financeira!
          </div>
        </motion.div>
      </div>
    </section>
  )
}