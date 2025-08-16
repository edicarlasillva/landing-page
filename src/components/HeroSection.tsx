import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { useState } from 'react'

export default function HeroSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  const handleCtaClick = () => {
    // Scroll to offer section or handle purchase
    const offerSection = document.querySelector('#offer-section')
    if (offerSection) {
      offerSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleVideoClick = () => {
    setShowVideo(true)
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-coral-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-coral/5 to-transparent"></div>
        <div className="absolute top-20 right-20 w-32 h-32 bg-coral/10 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-mint-400/10 rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-petrol/10 rounded-full"></div>
      </div>
      
      <div className="relative container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center bg-mint-300 text-petrol px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              ✨ Método comprovado por +10.000 pessoas
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-petrol leading-tight mb-6"
            >
              Saia do{' '}
              <span className="text-coral relative">
                Vermelho
                <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 100 10" fill="none">
                  <path d="M0 8C20 4 40 2 60 4C80 6 90 8 100 6" stroke="#FF5A5F" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
              {' '}e Construa sua{' '}
              <span className="text-coral">Liberdade Financeira</span>
              {' '}em 90 Dias!
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-dark mb-8 leading-relaxed"
            >
              O método <strong>passo a passo</strong> que já transformou a vida financeira de milhares de pessoas. 
              <span className="text-coral font-semibold">Sem enrolação, sem teoria chata</span> - só resultados reais!
            </motion.p>

            {/* Benefits List */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid md:grid-cols-2 gap-4 mb-8"
            >
              {[
                '✅ Quite suas dívidas de vez',
                '✅ Crie sua reserva de emergência',
                '✅ Aprenda a investir do zero',
                '✅ Multiplique sua renda'
              ].map((benefit, index) => (
                <div key={index} className="flex items-center text-gray-dark font-medium">
                  {benefit}
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start"
            >
              <button
                onClick={handleCtaClick}
                className="group bg-coral hover:bg-coral-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2 w-full sm:w-auto"
              >
                QUERO TRANSFORMAR MINHA VIDA AGORA!
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => setIsVideoPlaying(true)}
                className="group flex items-center gap-2 text-petrol font-semibold hover:text-coral transition-colors"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                  <Play className="w-5 h-5 ml-1" fill="currentColor" />
                </div>
                Ver como funciona (2 min)
              </button>
            </motion.div>

            {/* Social Proof */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-600"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-8 h-8 bg-gradient-to-br from-coral to-coral-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>+10.000 pessoas já transformaram suas vidas</span>
            </motion.div>
          </motion.div>

          {/* Right Column - Image/Video */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-[4/5] bg-gradient-to-br from-mint-300 to-mint-500 rounded-xl flex items-center justify-center relative overflow-hidden">
                {/* Placeholder for creator image/video */}
                <div className="absolute inset-0 bg-gradient-to-t from-petrol/20 to-transparent"></div>
                <div className="text-center z-10">
                  <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <span className="text-2xl">👩‍💼</span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Nath Arcuri</h3>
                  <p className="text-white/90 text-sm">Especialista em Educação Financeira</p>
                </div>
                
                {/* Play button overlay */}
                {!isVideoPlaying && (
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors group"
                  >
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-coral ml-1" fill="currentColor" />
                    </div>
                  </button>
                )}
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-coral rounded-full"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-mint-400 rounded-full"></div>
            </div>

            {/* Floating testimonial */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-xl p-4 max-w-xs"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-coral">
                  {'★'.repeat(5)}
                </div>
                <span className="text-sm font-medium text-gray-600">Maria S.</span>
              </div>
              <p className="text-sm text-gray-700">
                "Em 30 dias saí do vermelho e já tenho R$ 2.000 na poupança!"
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoPlaying && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setIsVideoPlaying(false)}
        >
          <motion.div 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-lg p-4 max-w-4xl w-full aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
              <p className="text-gray-600">Vídeo explicativo aqui</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}