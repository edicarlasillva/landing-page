import { motion } from 'framer-motion'
import { Star, TrendingUp, Users, Award, Quote, CheckCircle, Heart, DollarSign } from 'lucide-react'

export default function SocialProofSection() {
  const stats = [
    {
      number: '+10.000',
      label: 'Vidas transformadas',
      icon: Users,
      color: 'coral'
    },
    {
      number: '95%',
      label: 'Taxa de sucesso',
      icon: TrendingUp,
      color: 'petrol'
    },
    {
      number: 'R$ 2.5M',
      label: 'Economizados pelos alunos',
      icon: DollarSign,
      color: 'mint'
    },
    {
      number: '4.9/5',
      label: 'Avaliação média',
      icon: Star,
      color: 'coral'
    }
  ]

  const testimonials = [
    {
      name: 'Maria Silva',
      age: '34 anos, Professora',
      photo: '👩‍🏫',
      rating: 5,
      result: 'Saiu de -R$ 3.000 para +R$ 5.000 em 60 dias',
      testimonial: 'Gente, eu não acreditava que ia conseguir! Estava devendo no cartão, no cheque especial, um desespero total. A Nath me ensinou um método tão simples que em 2 meses eu não só quitei tudo como ainda sobrou dinheiro. Hoje durmo tranquila!',
      highlight: 'R$ 8.000 de diferença'
    },
    {
      name: 'Ana Costa',
      age: '28 anos, Enfermeira',
      photo: '👩‍⚕️',
      rating: 5,
      result: 'Criou reserva de emergência de R$ 10.000',
      testimonial: 'Sempre achei que com meu salário era impossível guardar dinheiro. A Nath me provou o contrário! Aprendi a cortar gastos sem sofrimento e hoje tenho uma reserva que me dá segurança. Melhor investimento da minha vida!',
      highlight: 'R$ 10.000 guardados'
    },
    {
      name: 'Carla Mendes',
      age: '42 anos, Autônoma',
      photo: '👩‍💼',
      rating: 5,
      result: 'Aumentou renda em 150% com estratégias do curso',
      testimonial: 'Não era só sobre economizar, era sobre GANHAR mais também! As dicas de renda extra da Nath mudaram minha vida. Hoje ganho mais que o dobro e ainda tenho tempo para a família. Gratidão eterna!',
      highlight: '+150% de renda'
    },
    {
      name: 'Juliana Santos',
      age: '31 anos, Vendedora',
      photo: '👩‍💻',
      rating: 5,
      result: 'Quitou financiamento da casa em 3 anos',
      testimonial: 'Eu ia levar 20 anos para quitar minha casa. Com o método da Nath, organizei tudo e consegui quitar em 3 anos! A sensação de liberdade não tem preço. Agora estou investindo para comprar a segunda casa!',
      highlight: '17 anos a menos'
    },
    {
      name: 'Fernanda Lima',
      age: '26 anos, Designer',
      photo: '👩‍🎨',
      rating: 5,
      result: 'Viajou para Europa com dinheiro próprio',
      testimonial: 'Sempre sonhei em conhecer a Europa mas achava impossível. A Nath me ensinou a planejar e em 1 ano eu estava lá! Não usei cartão, não me endividei. Foi tudo planejado e conquistado. Emocionante demais!',
      highlight: 'Sonho realizado'
    },
    {
      name: 'Patrícia Rocha',
      age: '38 anos, Empresária',
      photo: '👩‍💼',
      rating: 5,
      result: 'Abriu empresa própria com reserva criada',
      testimonial: 'Trabalhava para os outros há 15 anos sonhando em ter meu negócio. O curso me deu a base financeira e a coragem. Hoje tenho minha empresa e uma reserva que me dá segurança para crescer!',
      highlight: 'Empresa própria'
    }
  ]

  const mediaLogos = [
    { name: 'Globo', logo: '📺' },
    { name: 'SBT', logo: '📻' },
    { name: 'Record', logo: '🎬' },
    { name: 'Folha', logo: '📰' },
    { name: 'UOL', logo: '💻' },
    { name: 'G1', logo: '📱' }
  ]

  const achievements = [
    {
      title: 'Top 1 Educação Financeira',
      description: 'Curso mais vendido do Brasil',
      icon: Award
    },
    {
      title: 'Reconhecimento Nacional',
      description: 'Destaque na mídia brasileira',
      icon: Star
    },
    {
      title: 'Comunidade Ativa',
      description: '+50.000 membros engajados',
      icon: Users
    }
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
            ⭐ Não é só eu falando...
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-petrol leading-tight mb-6">
            Mais de <span className="text-coral">10.000 pessoas</span>
            <br />já mudaram de vida!
          </h2>
          
          <p className="text-xl text-gray-dark max-w-3xl mx-auto leading-relaxed">
            Veja os resultados reais de quem aplicou o método e descobriu que 
            <strong> liberdade financeira não é privilégio, é planejamento!</strong>
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const colorClasses = {
              coral: 'bg-coral text-white',
              petrol: 'bg-petrol text-white',
              mint: 'bg-mint-500 text-white'
            }
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className={`w-20 h-20 rounded-full ${colorClasses[stat.color]} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-10 h-10" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-petrol mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-coral/20" fill="currentColor" />
              
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-coral to-coral-600 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.photo}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-petrol text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.age}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Result Highlight */}
              <div className="bg-mint-50 border border-mint-200 rounded-2xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-mint-600" fill="currentColor" />
                  <span className="font-bold text-mint-700">Resultado:</span>
                </div>
                <p className="text-mint-700 font-medium">{testimonial.result}</p>
              </div>
              
              {/* Testimonial */}
              <p className="text-gray-dark leading-relaxed mb-6 italic">
                "{testimonial.testimonial}"
              </p>
              
              {/* Highlight */}
              <div className="inline-flex items-center bg-coral text-white px-4 py-2 rounded-full text-sm font-bold">
                <Heart className="w-4 h-4 mr-2" fill="currentColor" />
                {testimonial.highlight}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Media Recognition */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-3xl p-8 md:p-12 mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-petrol mb-4">
              Reconhecida pela <span className="text-coral">mídia nacional</span>
            </h3>
            <p className="text-xl text-gray-dark">
              Meu trabalho já foi destaque nos principais veículos do país:
            </p>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
            {mediaLogos.map((media, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group cursor-pointer"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {media.logo}
                </div>
                <div className="text-sm text-gray-600 font-medium">{media.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="bg-coral/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-coral group-hover:text-white transition-colors duration-300">
                  <Icon className="w-8 h-8 text-coral group-hover:text-white" />
                </div>
                
                <h4 className="font-bold text-petrol text-xl mb-3">{achievement.title}</h4>
                <p className="text-gray-dark">{achievement.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Final Social Proof CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-br from-petrol to-petrol-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Você vai ser a próxima <span className="text-coral">história de sucesso</span>?
          </h3>
          
          <p className="text-xl mb-8 text-white/90">
            Mais de 10.000 pessoas já transformaram suas vidas. 
            <strong>Sua vez chegou!</strong>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-coral text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
            >
              <Star className="w-5 h-5" fill="currentColor" />
              QUERO SER A PRÓXIMA!
            </motion.button>
            
            <div className="text-white/90 text-sm">
              ⭐ Junte-se a mais de 10.000 pessoas • 🔒 Compra segura
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}