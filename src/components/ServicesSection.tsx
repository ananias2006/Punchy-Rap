import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface ServicesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  mediaType: 'image' | 'video';
  mediaSrc: string;
  mediaAlt: string;
  accentColor: string;
  organicRadius: string;
  aspectClass: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'estetica',
    number: '01',
    title: 'Estética Animal & Tosa',
    subtitle: 'Beleza e cuidado nos mínimos detalhes',
    description:
      'Tosa na tesoura e à máquina, hidratação e acabamentos pensados para valorizar a pelagem e o conforto do seu pet.',
    mediaType: 'video',
    mediaSrc: MEDIA_ASSETS.dogvipGroomingVideo,
    mediaAlt: 'Spitz Alemão recém-tosado na mesa de estética da DOGVIP',
    accentColor: '#F3D28F',
    organicRadius: 'rounded-[3rem_1.5rem_3.5rem_1.75rem]',
    aspectClass: 'aspect-[4/5] max-w-[440px] mx-auto',
  },
  {
    id: 'daycare',
    number: '02',
    title: 'Day Care & Recreação',
    subtitle: 'Energia positiva ao ar livre',
    description:
      'Brincadeiras no gramado, socialização supervisionada e atividades divertidas para gastar energia com segurança.',
    mediaType: 'video',
    mediaSrc: MEDIA_ASSETS.dogvipDaycareVideo,
    mediaAlt: 'Cães se divertindo juntos no gramado de recreação da DOGVIP',
    accentColor: '#F43F85',
    organicRadius: 'rounded-[1.75rem_3.5rem_1.5rem_3rem]',
    aspectClass: 'aspect-[4/5] max-w-[440px] mx-auto',
  },
  {
    id: 'banho',
    number: '03',
    title: 'Banho, Spa & Pet Shop',
    subtitle: 'Bem-estar e carinho de ponta a ponta',
    description:
      'Banho relaxante com água morna, produtos selecionados e atendimento acolhedor para deixar seu melhor amigo limpo e feliz.',
    mediaType: 'image',
    mediaSrc: MEDIA_ASSETS.dogvipBathPhoto,
    mediaAlt: 'Golden Retriever feliz tomando banho na banheira da DOGVIP',
    accentColor: '#F3D28F',
    organicRadius: 'rounded-[2.75rem_1.5rem_3rem_2.25rem]',
    aspectClass: 'aspect-square max-w-[460px] mx-auto',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="servicos"
      className="relative bg-[#120F0D] text-[#F7F3EB] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      {/* Subtle organic radial glow accents */}
      <div
        className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-[#D4A04D]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-40 -right-32 w-96 h-96 rounded-full bg-[#D91262]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-24 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#F3D28F]">
            <span>Nossos Serviços</span>
            <Heart className="w-4 h-4 fill-[#D91262]/30 text-[#D91262]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            Tudo o que seu pet precisa <span className="text-[#F43F85]">em um só lugar!</span>
          </h2>
          <p className="text-base sm:text-lg text-[#CFC6B8] leading-relaxed">
            Experiências pensadas com respeito ao ritmo, à alegria e ao conforto de cada hóspede.
          </p>
        </motion.div>

        {/* Asymmetric Flowing Service Showcases */}
        <div className="space-y-16 sm:space-y-24">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Media Showcase */}
                <div
                  className={`lg:col-span-6 relative ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${service.organicRadius} ${service.aspectClass} shadow-2xl bg-[#070606] ring-1 ring-[#D4A04D]/40 group`}
                  >
                    {service.mediaType === 'video' ? (
                      <video
                        src={service.mediaSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-label={service.mediaAlt}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <SmartMedia
                        src={service.mediaSrc}
                        alt={service.mediaAlt}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        containerClassName="w-full h-full"
                      />
                    )}
                    {/* Subtle integrated vignette */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#070606]/55 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center gap-3 text-sm font-semibold tracking-wide text-[#CFC6B8]">
                    <span
                      className="font-display text-lg font-bold tabular-nums"
                      style={{ color: service.accentColor }}
                    >
                      {service.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.subtitle}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.125rem] leading-tight text-white">
                    {service.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#CFC6B8] leading-relaxed max-w-[44ch]">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenWhatsApp(service.title)}
                      className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#F3D28F] hover:text-white transition-colors duration-150 cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D28F] rounded-lg"
                    >
                      <span>Consultar sobre {service.title}</span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#D91262] group-hover:bg-[#B80D52] text-white transition-colors duration-150">
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Organic Wave into Nosso Espaço */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#070606" accentLayer accentColor="#D4A04D" />
      </div>
    </section>
  );
};
