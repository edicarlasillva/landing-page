import { motion } from 'framer-motion'
import { AlertCircle, Clock, DollarSign, BookOpen, Users, Zap, CheckCircle, X } from 'lucide-react'

export default function ObjectionsSection() {
  const objections = [
    {
      icon: DollarSign,
      objection: '"Não tenho dinheiro para investir em curso"',
      response: 'Olha só, se você não tem dinheiro é EXATAMENTE por isso que precisa deste curso! O investimento se paga em 30 dias com as economias que você vai fazer. É como comprar uma ferramenta que vai te dar dinheiro de volta.',
      highlight: 'Se paga em 30 dias',
      color: 'coral'
    },
    {
      icon: Clock,
      objection: '"Não tenho tempo para fazer curso"',
      response: 'São apenas 20 minutos por dia! Menos tempo do que você gasta no Instagram. E sabe o que é pior que não ter tempo? Passar a vida toda sem dinheiro porque não dedicou 20 minutinhos para aprender.',
      highlight: 'Apenas 20 min/dia',
      color: 'petrol'
    },
    {
      icon: BookOpen,
      objection: '"Já tentei organizar as finanças e não deu certo"',
      response: 'Claro que não deu! Porque você tentou sozinha, sem um método comprovado. É como tentar fazer um bolo sem receita. Aqui você tem o passo a passo exato que já funcionou para mais de 10.000 pessoas.',
      highlight: '+10.000 pessoas',
      color: 'mint'
    },
    {
      icon: Users,
      objection: '"Isso funciona para qualquer pessoa?"',
      response: 'Funciona para quem QUER que funcione! Não importa se você ganha R$ 1.500 ou R$ 15.000. O método se adapta à sua realidade. Já tive alunas que saíram do vermelho ganhando salário mínimo.',
      highlight: 'Qualquer renda',
      color: 'coral'
    },
    {
      icon: AlertCircle,
      objection: '"E se eu não conseguir aplicar o que aprendi?"',
      response: 'Por isso você tem 90 dias de suporte direto comigo! Não vai ficar sozinha. Além disso, o método é TÃO simples que até criança entende. Se não conseguir, eu te ajudo pessoalmente.',
      highlight: '90 dias de suporte',
      color: 'petrol'
    },
    {
      icon: Zap,
      objection: '"Parece bom demais para ser verdade"',
      response: 'Eu entendo sua desconfiança! Por isso ofereço 30 dias de garantia total. Se não ficar satisfeita, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo meu!',
      highlight: 'Garantia de 30 dias',
      color: 'mint'
    }
  ]

  const myths = [
    {
      myth: 'Educação financeira é só para quem tem muito dinheiro',
      truth: 'MENTIRA! É justamente quem tem pouco que mais precisa aprender a multiplicar.',
      icon: X
    },
    {
      myth: 'Preciso ser boa em matemática',
      truth: 'MENTIRA! Você só precisa saber somar, subtrair e usar uma calculadora.',
      icon: X
    },
    {
      myth: 'Vou ter que me privar de tudo',
      truth: 'MENTIRA! Você vai aprender a gastar melhor, não a parar de gastar.',
      icon: X
    },
    {
      myth: 'Investimento é muito arriscado',
      truth: 'MENTIRA! O que é arriscado é deixar o dinheiro parado perdendo para a inflação.',
      icon: X
    }
  ]

  const guarantees = [
    {
      title: 'Garantia de Resultados',
      description: 'Se você não economizar pelo menos R$ 300 no primeiro mês, devolvemos seu dinheiro.',
      icon: CheckCircle
    },
    {
      title: 'Garantia de Satisfação',
      description: '30 dias para testar tudo. Não gostou? Devolvemos 100% sem perguntas.',
      icon: CheckCircle
    },
    {
      title: 'Garantia de Suporte',
      description: '90 dias de acesso direto para tirar todas as suas dúvidas.',
      icon: CheckCircle
    }
  ]

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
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
            🤔 Sei que você está pensando...
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-petrol leading-tight mb-6">
            "Mas Nath, e se..."
            <br />
            <span className="text-coral">Calma, eu explico!</span>
          </h2>
          
          <p className="text-xl text-gray-dark max-w-3xl mx-auto leading-relaxed">
            Eu sei que você tem dúvidas. É normal! Eu também teria. 
            Por isso vou responder as principais objeções que recebo:
          </p>
        </motion.div>

        {/* Main Objections */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {objections.map((objection, index) => {
            const Icon = objection.icon
            const colorClasses = {
              coral: 'bg-coral text-white',
              petrol: 'bg-petrol text-white',
              mint: 'bg-mint-500 text-white'
            }
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-3 rounded-xl ${colorClasses[objection.color]} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-petrol text-lg mb-2">{objection.objection}</h3>
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${colorClasses[objection.color]}`}>
                      {objection.highlight}
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-2xl p-6 border-l-4 border-coral">
                  <p className="text-gray-dark leading-relaxed font-medium">
                    {objection.response}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Myths vs Truth */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 mb-20 shadow-lg"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-petrol mb-4">
              Vamos quebrar alguns <span className="text-coral">mitos</span>?
            </h3>
            <p className="text-xl text-gray-dark">
              Essas crenças limitantes só te impedem de ter a vida que você merece:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {myths.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Myth */}
                <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-4 relative">
                  <div className="absolute -top-3 -right-3 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                    <X className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-red-700 mb-2">MITO:</h4>
                  <p className="text-red-600">{item.myth}</p>
                </div>
                
                {/* Truth */}
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6 relative">
                  <div className="absolute -top-3 -right-3 bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" fill="currentColor" />
                  </div>
                  <h4 className="font-bold text-green-700 mb-2">VERDADE:</h4>
                  <p className="text-green-600 font-medium">{item.truth}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Guarantees */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-petrol to-petrol-600 rounded-3xl p-8 md:p-12 text-white mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ainda com medo? Olha só minhas <span className="text-coral">garantias</span>:
            </h3>
            <p className="text-xl text-white/90">
              Eu assumo TODOS os riscos para você não ter nenhuma desculpa!
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {guarantees.map((guarantee, index) => {
              const Icon = guarantee.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-colors duration-300"
                >
                  <div className="bg-coral w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h4 className="font-bold text-xl mb-3">{guarantee.title}</h4>
                  <p className="text-white/90">{guarantee.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-coral rounded-3xl p-8 md:p-12 text-white"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto! Acabaram as desculpas! 😉
          </h3>
          
          <p className="text-xl mb-8 text-white/90">
            Agora você já sabe que o método funciona, que tem garantia total 
            e que eu vou te apoiar em cada passo. <strong>O que está esperando?</strong>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-coral px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
            >
              <Zap className="w-5 h-5" />
              SIM, EU QUERO MUDAR MINHA VIDA!
            </motion.button>
            
            <div className="text-white/90 text-sm">
              🔒 Compra 100% segura • 💳 Parcelamento em até 12x
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}