import { motion } from 'framer-motion'
import { BookOpen, Video, Users, Download, CheckCircle, Star, Clock, Target } from 'lucide-react'

export default function ProductSection() {
  const modules = [
    {
      icon: Target,
      title: 'Módulo 1: Diagnóstico Financeiro',
      description: 'Descubra exatamente onde você está errando e como sair do vermelho',
      duration: '2h de conteúdo'
    },
    {
      icon: BookOpen,
      title: 'Módulo 2: Planejamento Estratégico',
      description: 'Monte seu plano financeiro personalizado em 7 passos simples',
      duration: '3h de conteúdo'
    },
    {
      icon: Star,
      title: 'Módulo 3: Investimentos Descomplicados',
      description: 'Aprenda a fazer seu dinheiro trabalhar para você, sem complicação',
      duration: '4h de conteúdo'
    },
    {
      icon: Clock,
      title: 'Módulo 4: Liberdade em 90 Dias',
      description: 'O passo a passo para conquistar sua independência financeira',
      duration: '2h de conteúdo'
    }
  ]

  const bonuses = [
    {
      icon: Download,
      title: 'Planilha de Controle Financeiro',
      value: 'R$ 197',
      description: 'Planilha exclusiva para organizar suas finanças'
    },
    {
      icon: Users,
      title: 'Grupo VIP no Telegram',
      value: 'R$ 297',
      description: 'Acesso ao grupo exclusivo com suporte direto'
    },
    {
      icon: Video,
      title: 'Masterclass: Renda Extra',
      value: 'R$ 497',
      description: '5 formas comprovadas de aumentar sua renda'
    }
  ]

  const features = [
    'Acesso vitalício ao conteúdo',
    'Atualizações gratuitas',
    'Suporte por 90 dias',
    'Certificado de conclusão',
    'Acesso pelo celular e computador',
    'Download dos materiais'
  ]

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-coral rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-petrol rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-mint-400 rounded-full"></div>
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
            🎯 O que você vai receber
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-petrol leading-tight mb-6">
            O Método <span className="text-coral">Me Poupe!</span>
            <br />que vai mudar sua vida
          </h2>
          
          <p className="text-xl text-gray-dark max-w-3xl mx-auto leading-relaxed">
            Um sistema completo e prático para você sair do vermelho, 
            organizar suas finanças e construir sua liberdade financeira em apenas 90 dias.
          </p>
        </motion.div>

        {/* Product Overview */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-petrol to-petrol-600 rounded-3xl p-8 md:p-12 text-white mb-16 relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full transform translate-x-32 -translate-y-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-coral rounded-full transform -translate-x-24 translate-y-24"></div>
          </div>

          <div className="relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">
                  Mais de <span className="text-coral">11 horas</span> de conteúdo prático
                </h3>
                <p className="text-xl mb-8 text-white/90">
                  Dividido em 4 módulos estratégicos que vão te levar do zero à liberdade financeira, 
                  sem enrolação e com linguagem que qualquer pessoa entende.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-coral mb-2">4</div>
                    <div className="text-sm text-white/80">Módulos Completos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-coral mb-2">11h</div>
                    <div className="text-sm text-white/80">De Conteúdo</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-coral mb-2">90</div>
                    <div className="text-sm text-white/80">Dias para Resultados</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-coral mb-2">∞</div>
                    <div className="text-sm text-white/80">Acesso Vitalício</div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                {/* Product Mockup */}
                <div className="bg-white rounded-2xl p-6 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="aspect-video bg-gradient-to-br from-coral to-coral-600 rounded-lg mb-4 flex items-center justify-center">
                    <Video className="w-16 h-16 text-white" />
                  </div>
                  <h4 className="font-bold text-petrol mb-2">Método Me Poupe!</h4>
                  <p className="text-sm text-gray-600">Sua jornada para a liberdade financeira</p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">(4.9/5)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Modules */}
        <div className="mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-petrol text-center mb-12"
          >
            O que você vai aprender em cada módulo:
          </motion.h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {modules.map((module, index) => {
              const Icon = module.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-coral/10 p-3 rounded-xl group-hover:bg-coral group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6 text-coral group-hover:text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-petrol text-xl mb-3">{module.title}</h4>
                      <p className="text-gray-dark mb-4 leading-relaxed">{module.description}</p>
                      <div className="inline-flex items-center bg-mint-100 text-mint-700 px-3 py-1 rounded-full text-sm font-medium">
                        <Clock className="w-4 h-4 mr-2" />
                        {module.duration}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bonuses */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-mint-50 rounded-3xl p-8 md:p-12 mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-petrol mb-4">
              Mas espera! Tem mais! 🎁
            </h3>
            <p className="text-xl text-gray-dark">
              Além do curso completo, você também recebe estes bônus exclusivos:
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {bonuses.map((bonus, index) => {
              const Icon = bonus.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-6 shadow-lg text-center relative overflow-hidden group hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Value Badge */}
                  <div className="absolute top-4 right-4 bg-coral text-white px-3 py-1 rounded-full text-sm font-bold">
                    {bonus.value}
                  </div>
                  
                  <div className="bg-mint-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-coral group-hover:text-white transition-colors duration-300">
                    <Icon className="w-8 h-8 text-mint-600 group-hover:text-white" />
                  </div>
                  
                  <h4 className="font-bold text-petrol text-lg mb-3">{bonus.title}</h4>
                  <p className="text-gray-dark">{bonus.description}</p>
                  
                  <div className="mt-4 text-coral font-bold text-lg">
                    GRÁTIS!
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-petrol text-center mb-8">
            Tudo isso com as seguintes garantias:
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <CheckCircle className="w-5 h-5 text-coral flex-shrink-0" fill="currentColor" />
                <span className="text-gray-dark">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}