import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle, Clock, CreditCard, Shield, Users, BookOpen, Headphones } from 'lucide-react'
import { useState } from 'react'

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const faqs = [
    {
      category: 'Sobre o Método',
      icon: BookOpen,
      questions: [
        {
          question: 'O método realmente funciona para qualquer pessoa?',
          answer: 'Sim! O método foi testado com mais de 10.000 pessoas de diferentes idades, profissões e situações financeiras. Desde donas de casa até executivas, todas conseguiram resultados aplicando as estratégias. O segredo está na simplicidade: não importa sua situação atual, o método se adapta à sua realidade.'
        },
        {
          question: 'Quanto tempo leva para ver os primeiros resultados?',
          answer: 'A maioria das nossas alunas vê os primeiros resultados já na primeira semana! Isso porque começamos com ações simples que geram impacto imediato, como identificar vazamentos financeiros e reorganizar gastos. Em 30 dias, você já terá uma visão completamente nova das suas finanças.'
        },
        {
          question: 'Preciso ter conhecimento prévio sobre finanças?',
          answer: 'Absolutamente não! Na verdade, é melhor se você for iniciante. O método foi criado justamente para quem nunca estudou finanças. Uso uma linguagem super simples, como se estivéssemos conversando entre amigas. Nada de termos complicados ou fórmulas difíceis.'
        },
        {
          question: 'E se eu já tentei outros métodos e não deu certo?',
          answer: 'Entendo perfeitamente! Eu mesma tentei vários métodos antes de criar o meu. A diferença é que este método foca no comportamento, não apenas em planilhas. Trabalhamos sua relação com o dinheiro de forma prática e sustentável, sem sofrimento ou privações extremas.'
        }
      ]
    },
    {
      category: 'Sobre o Curso',
      icon: Users,
      questions: [
        {
          question: 'Como funciona o acesso ao curso?',
          answer: 'Assim que o pagamento for confirmado, você recebe por email os dados de acesso à nossa plataforma exclusiva. O curso fica disponível 24h por dia, 7 dias por semana, e você pode assistir quantas vezes quiser, no seu ritmo. Funciona no celular, tablet ou computador.'
        },
        {
          question: 'Por quanto tempo tenho acesso ao conteúdo?',
          answer: 'O acesso é VITALÍCIO! Você paga uma vez e tem acesso para sempre. Além disso, todas as atualizações futuras do curso são incluídas sem custo adicional. É como ter uma consultora financeira pessoal disponível 24h.'
        },
        {
          question: 'Vou ter suporte se tiver dúvidas?',
          answer: 'Claro! Você terá 6 meses de suporte direto comigo e minha equipe. Suas dúvidas serão respondidas em até 24h. Além disso, você entra no grupo VIP do Telegram onde pode trocar experiências com outras alunas e receber dicas exclusivas.'
        },
        {
          question: 'O curso é só teoria ou tem parte prática?',
          answer: 'É 90% prática! Cada módulo vem com exercícios, planilhas prontas e planos de ação. Você não vai apenas aprender, vai APLICAR imediatamente. Inclusive, tem uma planilha mágica que organiza tudo automaticamente para você.'
        }
      ]
    },
    {
      category: 'Pagamento e Garantia',
      icon: CreditCard,
      questions: [
        {
          question: 'Quais são as formas de pagamento?',
          answer: 'Você pode pagar à vista no PIX, cartão de débito ou cartão de crédito (até 12x sem juros). Também aceitamos boleto bancário. O pagamento é 100% seguro, processado pela Hotmart, uma das maiores plataformas de cursos online do Brasil.'
        },
        {
          question: 'Como funciona a garantia de 30 dias?',
          answer: 'É simples: se em 30 dias você não estiver 100% satisfeita com o curso, basta enviar um email solicitando o reembolso. Devolvemos todo seu dinheiro, sem perguntas, sem burocracia. Assumo todo o risco para que você não precise se preocupar.'
        },
        {
          question: 'O preço vai aumentar depois?',
          answer: 'Sim! Este é um preço promocional especial. Após esta oferta, o curso volta para o valor normal de R$ 1.997. Estou fazendo esta promoção para ajudar o máximo de pessoas possível, mas não posso manter este preço para sempre.'
        },
        {
          question: 'Por que o curso é tão barato comparado a uma consultoria?',
          answer: 'Uma consultoria financeira individual custa entre R$ 3.000 a R$ 10.000. Minha missão é democratizar a educação financeira. Por isso, coloquei todo meu conhecimento em um formato acessível. Você tem o mesmo conteúdo de uma consultoria premium por uma fração do preço.'
        }
      ]
    },
    {
      category: 'Dúvidas Técnicas',
      icon: Headphones,
      questions: [
        {
          question: 'Preciso de algum programa especial para acessar?',
          answer: 'Não! Você só precisa de internet e um dispositivo (celular, tablet ou computador). O curso funciona em qualquer navegador. As planilhas são em Excel, mas também funcionam no Google Sheets (gratuito).'
        },
        {
          question: 'E se eu tiver problemas técnicos?',
          answer: 'Nossa equipe de suporte técnico está disponível para ajudar com qualquer problema. Além disso, temos tutoriais em vídeo explicando como acessar tudo. É muito simples, mas se precisar, estaremos aqui para ajudar.'
        },
        {
          question: 'Posso baixar o conteúdo para assistir offline?',
          answer: 'Sim! Você pode baixar as aulas para assistir offline quando quiser. Também disponibilizamos os áudios separadamente para quem prefere escutar no carro ou durante exercícios.'
        }
      ]
    }
  ]

  const allQuestions = faqs.flatMap((category, categoryIndex) => 
    category.questions.map((q, questionIndex) => ({
      ...q,
      id: categoryIndex * 100 + questionIndex,
      category: category.category,
      icon: category.icon
    }))
  )

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-32 h-32 bg-coral rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-petrol rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-mint-400 rounded-full"></div>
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
          <div className="inline-flex items-center bg-mint-100 text-mint-700 px-6 py-3 rounded-full text-sm font-medium mb-6">
            ❓ TIRE SUAS DÚVIDAS
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-petrol leading-tight mb-6">
            Perguntas que sempre
            <br />recebo das <span className="text-coral">minhas alunas</span>
          </h2>
          
          <p className="text-xl text-gray-dark max-w-3xl mx-auto leading-relaxed">
            Separei as dúvidas mais comuns para que você tenha todas as informações 
            <strong> antes de tomar sua decisão!</strong>
          </p>
        </motion.div>

        {/* FAQ Categories */}
        <div className="grid lg:grid-cols-4 gap-6 mb-12">
          {faqs.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="bg-coral/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-coral" />
                </div>
                <h3 className="font-bold text-petrol text-lg">{category.category}</h3>
                <p className="text-gray-600 text-sm mt-2">{category.questions.length} perguntas</p>
              </motion.div>
            )
          })}
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto">
          {allQuestions.map((faq, index) => {
            const Icon = faq.icon
            const isOpen = openFAQ === faq.id
            
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                  <button
                    onClick={() => setOpenFAQ(isOpen ? null : faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="bg-coral/10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-coral" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-coral font-medium mb-1">{faq.category}</div>
                        <h3 className="font-bold text-petrol text-lg leading-tight">{faq.question}</h3>
                      </div>
                    </div>
                    
                    <div className="ml-4">
                      {isOpen ? (
                        <Minus className="w-6 h-6 text-coral" />
                      ) : (
                        <Plus className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6">
                          <div className="bg-gray-50 rounded-xl p-6 ml-16">
                            <p className="text-gray-dark leading-relaxed">{faq.answer}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Still Have Questions */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-petrol to-petrol-600 text-white rounded-3xl p-8 md:p-12">
            <HelpCircle className="w-16 h-16 mx-auto mb-6 text-coral" />
            
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ainda tem alguma <span className="text-coral">dúvida</span>?
            </h3>
            
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Não se preocupe! Nossa equipe está aqui para ajudar você. 
              Entre em contato e teremos prazer em esclarecer tudo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-coral text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
              >
                <Headphones className="w-5 h-5" />
                FALAR COM SUPORTE
              </motion.button>
              
              <div className="text-white/80 text-sm">
                📱 WhatsApp • 📧 Email • 💬 Chat online
              </div>
            </div>
          </div>
        </motion.div>

        {/* Final Reassurance */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-mint-50 border border-mint-200 rounded-3xl p-8">
            <h4 className="text-2xl font-bold text-petrol mb-4">
              💚 Lembre-se: você tem <span className="text-coral">30 dias de garantia!</span>
            </h4>
            
            <p className="text-lg text-gray-dark max-w-2xl mx-auto">
              Se mesmo depois de todas essas informações você ainda tiver dúvidas, 
              pode comprar tranquila. Se não gostar, devolvemos 100% do seu dinheiro!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}