import { motion } from 'framer-motion'
import { Award, Users, TrendingUp, Heart } from 'lucide-react'

export default function PersonalSection() {
  const achievements = [
    {
      icon: Users,
      number: '+10.000',
      label: 'Vidas transformadas'
    },
    {
      icon: TrendingUp,
      number: '95%',
      label: 'Taxa de sucesso'
    },
    {
      icon: Award,
      number: '5 anos',
      label: 'De experiência'
    }
  ]

  return (
    <section className="py-20 bg-mint-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-coral rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-petrol rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-mint-400 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="aspect-[3/4] bg-gradient-to-br from-petrol to-petrol-600 rounded-2xl flex items-end justify-center relative overflow-hidden">
                  {/* Placeholder for creator photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="relative z-10 text-center pb-8">
                    <div className="w-32 h-32 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                      <span className="text-4xl">👩‍💼</span>
                    </div>
                    <h3 className="text-white font-bold text-2xl mb-2">Nath Arcuri</h3>
                    <p className="text-white/90">Educadora Financeira</p>
                  </div>
                </div>
              </div>

              {/* Floating Quote */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                viewport={{ once: true }}
                className="absolute -top-6 -right-6 bg-coral text-white p-6 rounded-2xl shadow-xl max-w-xs transform rotate-6"
              >
                <Heart className="w-6 h-6 mb-2" fill="currentColor" />
                <p className="font-medium text-sm">
                  "Minha missão é democratizar a educação financeira no Brasil!"
                </p>
              </motion.div>

              {/* Achievement Badges */}
              <div className="absolute -bottom-4 -left-4 grid grid-cols-3 gap-2">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-white rounded-lg shadow-lg p-3 text-center min-w-[80px]"
                    >
                      <Icon className="w-5 h-5 text-coral mx-auto mb-1" />
                      <div className="text-xs font-bold text-petrol">{achievement.number}</div>
                      <div className="text-xs text-gray-600">{achievement.label}</div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Section Header */}
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="inline-flex items-center bg-coral text-white px-4 py-2 rounded-full text-sm font-medium mb-4"
              >
                👋 Oi, eu sou a Nath!
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-petrol leading-tight mb-6"
              >
                A mulher que vai te tirar do{' '}
                <span className="text-coral">aperto financeiro</span>
                {' '}de uma vez por todas!
              </motion.h2>
            </div>

            {/* Personal Story */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
              className="space-y-6 text-lg text-gray-dark leading-relaxed"
            >
              <p>
                <strong className="text-coral">Eu já estive no seu lugar.</strong> Endividada, sem saber por onde começar, 
                achando que educação financeira era coisa de rico. 
                <span className="font-semibold">Que engano!</span>
              </p>
              
              <p>
                Depois de anos estudando, testando e aplicando, criei um método 
                <strong className="text-petrol"> simples e prático</strong> que já transformou a vida de mais de 
                <span className="bg-mint-300 px-2 py-1 rounded font-bold">10.000 pessoas</span> pelo Brasil.
              </p>
              
              <p>
                <strong className="text-coral">Não é sobre ter muito dinheiro.</strong> É sobre ter 
                <span className="font-semibold">controle, planejamento e estratégia.</span> 
                E eu vou te ensinar tudo isso de forma descomplicada!
              </p>
            </motion.div>

            {/* Credentials */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-coral"
            >
              <h3 className="font-bold text-petrol mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-coral" />
                Minhas credenciais:
              </h3>
              <ul className="space-y-2 text-gray-dark">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-coral rounded-full"></span>
                  Especialista em Educação Financeira há 5+ anos
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-coral rounded-full"></span>
                  +10.000 alunos transformados
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-coral rounded-full"></span>
                  Método validado e comprovado
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-coral rounded-full"></span>
                  Linguagem simples, sem economês
                </li>
              </ul>
            </motion.div>

            {/* Personal Touch */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              viewport={{ once: true }}
              className="bg-mint-100 rounded-2xl p-6 border border-mint-300"
            >
              <p className="text-petrol font-medium italic text-center">
                "Meu objetivo não é te impressionar com termos complicados. 
                É te dar ferramentas práticas para você <strong>viver melhor</strong> 
                e ter a <strong>liberdade financeira</strong> que merece!"
              </p>
              <div className="text-center mt-4">
                <span className="text-coral font-bold">- Nath Arcuri</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}