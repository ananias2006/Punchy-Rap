import React from 'react';
import { motion } from 'motion/react';
import { Home, UserCheck, Sun, Trees, HeartHandshake, Sparkles } from 'lucide-react';

const DIFFERENTIALS = [
  {
    icon: Home,
    title: 'Ambiente acolhedor',
    description:
      'Espaços tranquilos, iluminados e pensados para reduzir o estresse e acolher desde o primeiro minuto.',
  },
  {
    icon: UserCheck,
    title: 'Atenção individualizada',
    description:
      'Respeitamos a personalidade, o porte, a idade e as preferências particulares de cada cão ou gato.',
  },
  {
    icon: Sun,
    title: 'Diversão e socialização',
    description:
      'Brincadeiras monitoradas e grupos equilibrados para estimular a alegria e o convívio saudável.',
  },
  {
    icon: Trees,
    title: 'Espaços preparados para os pets',
    description:
      'Pisos seguros, áreas sombreadas e suítes pensadas exclusivamente para o conforto animal.',
  },
  {
    icon: HeartHandshake,
    title: 'Carinho e dedicação em cada detalhe',
    description:
      'Nossa equipe acompanha cada refeição, passeio, descanso e carinho com presença verdadeira.',
  },
  {
    icon: Sparkles,
    title: 'Experiências pensadas para o bem-estar animal',
    description:
      'Rotinas equilibradas entre movimento, enriquecimento ambiental e descanso sereno.',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="relative bg-[#FDEBF1] text-[#2D1620] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-18 space-y-3"
        >
          <span className="inline-block text-sm font-semibold tracking-wide text-[#DF1B63]">
            Por que escolher a Aninha Pet House?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#2D1620]">
            Mais que cuidado.{' '}
            <span className="text-[#DF1B63]">Uma segunda casa para seu pet.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col items-start pt-6 border-t border-[#DF1B63]/15"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#DF1B63] text-white flex items-center justify-center mb-5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:bg-[#C21354]">
                  <Icon className="w-6 h-6" strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-xl text-[#2D1620] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#6B4D59] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
