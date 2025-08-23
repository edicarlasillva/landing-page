import { motion } from "framer-motion";
import { Award } from "lucide-react";

import avatar from "../assets/avatar.png";

export default function PersonalSection() {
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
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full h-full flex justify-center"
          >
            <img
              src={avatar}
              alt="Instrutora do curso"
              className="w-full h-full max-w-lg max-h-lg object-cover rounded-2xl shadow-lg"
            />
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
                👋 Oi, eu sou a Mari!
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-petrol leading-tight mb-6"
              >
                A mulher que vai te tirar do{" "}
                <span className="text-coral">aperto financeiro</span> de uma vez
                por todas!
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
                <strong className="text-coral">
                  Eu já estive no seu lugar.
                </strong>{" "}
                Endividada, sem saber por onde começar, achando que educação
                financeira era coisa de rico.{" "}
                <span className="font-semibold">Que engano!</span>
              </p>

              <p>
                Depois de anos estudando, testando e aplicando, criei um método
                <strong className="text-petrol"> simples e prático</strong> que
                já transformou a vida de mais de{" "}
                <span className="bg-mint-300 px-2 py-1 rounded font-bold">
                  10.000 pessoas
                </span>{" "}
                pelo Brasil.
              </p>

              <p>
                <strong className="text-coral">
                  Não é sobre ter muito dinheiro.
                </strong>{" "}
                É sobre ter{" "}
                <span className="font-semibold">
                  controle, planejamento e estratégia.
                </span>{" "}
                E eu vou te ensinar tudo isso de forma descomplicada!
              </p>
            </motion.div>

            {/* Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-lg"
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
                "Meu objetivo não é te impressionar com termos complicados. É te
                dar ferramentas práticas para você <strong>viver melhor</strong>{" "}
                e ter a <strong>liberdade financeira</strong> que merece!"
              </p>
              <div className="text-center mt-4">
                <span className="text-coral font-bold">
                  - Mariana Fernandes
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
