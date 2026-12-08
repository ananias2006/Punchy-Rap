import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Heart, MessageCircle } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface TestimonialsSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    label: 'Avaliação de Tutor · Hospedagem Pet',
    placeholderQuote:
      'Espaço preparado para receber o depoimento verdadeiro de um tutor que confiou a estadia do seu pet à DOGVIP.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
  {
    id: 'slot-2',
    label: 'Avaliação de Tutor · Estética & Day Care',
    placeholderQuote:
      'Espaço reservado para compartilhar a experiência real de famílias que acompanham o dia a dia do seu melhor amigo aqui.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
  {
    id: 'slot-3',
    label: 'Avaliação de Tutor · Cuidado e Carinho',
    placeholderQuote:
      'Área pronta para publicar novas histórias autênticas de carinho, confiança e bem-estar vividas na DOGVIP.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="depoimentos"
      className="relative bg-[#120F0D] text-[#F7F3EB] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#F3D28F]">
            <span>Depoimentos</span>
            <Heart className="w-4 h-4 fill-[#D91262]/30 text-[#D91262]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            O que nossos clientes <span className="text-[#F43F85]">dizem.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#CFC6B8] leading-relaxed">
            Espaços reservados para exibir avaliações reais e verificadas dos tutores da família
            DOGVIP.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIAL_SLOTS.map((slot, idx) => (
            <motion.article
              key={slot.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-[2rem] border border-[#D4A04D]/40 bg-[#16120F] p-7 sm:p-8 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1" aria-label="Espaço para avaliação de 5 estrelas">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 text-[#F3D28F] fill-[#D4A04D]/60"
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#D4A04D]/80" strokeWidth={1.6} />
                </div>

                <p className="text-xs font-medium text-[#F3D28F] mb-3">{slot.label}</p>
                <p className="text-sm sm:text-base text-[#F7F3EB]/90 leading-relaxed italic">
                  “{slot.placeholderQuote}”
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#D4A04D]/20 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full border border-dashed border-[#D4A04D]/65 bg-[#0B0908] flex items-center justify-center text-xs font-semibold text-[#F3D28F] shrink-0">
                  Pet
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-white">
                    {slot.tutorPlaceholder}
                  </p>
                  <p className="text-xs text-[#CFC6B8]/80">{slot.petPlaceholder}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Enviar Depoimento')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#CFC6B8] hover:text-[#F3D28F] transition-colors cursor-pointer py-2"
          >
            <MessageCircle className="w-4 h-4 text-[#F3D28F]" />
            <span>Já é cliente? Envie sua avaliação pelo WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Gold-accented wave into Contact Section */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#16110E" accentLayer accentColor="#D4A04D" />
      </div>
    </section>
  );
};
