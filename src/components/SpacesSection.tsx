import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Heart, ArrowRight } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { MEDIA_ASSETS } from '../assets/media';

interface SpacesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

interface SpaceGalleryItem {
  id: string;
  category: string;
  title: string;
  description: string;
  type: 'image' | 'video';
  src: string;
  spanClass: string;
  mediaPositionClass?: string;
}

const SPACES: SpaceGalleryItem[] = [
  {
    id: 'estetica-animal',
    category: 'Centro de Estética',
    title: 'Salão de Banho & Tosa',
    description: 'Ambiente climatizado, bancadas equipadas e cuidado individual para deixar seu pet impecável.',
    type: 'video',
    src: MEDIA_ASSETS.dogvipGroomingVideo,
    spanClass: 'lg:col-span-6 h-[420px] sm:h-[480px]',
  },
  {
    id: 'patio-recreacao',
    category: 'Área Externa',
    title: 'Pátio de Brincadeiras',
    description: 'Gramado amplo e cercado com circuitos divertidos para corrida e socialização supervisionada.',
    type: 'video',
    src: MEDIA_ASSETS.dogvipDaycareVideo,
    spanClass: 'lg:col-span-6 h-[420px] sm:h-[480px]',
  },
  {
    id: 'spa-banho',
    category: 'Higiene & Relaxamento',
    title: 'Banho & Hidratação',
    description: 'Banheiras confortáveis com água morna e produtos de alta qualidade para o bem-estar do seu cão.',
    type: 'image',
    src: MEDIA_ASSETS.dogvipBathPhoto,
    spanClass: 'lg:col-span-6 h-[420px] sm:h-[460px]',
  },
  {
    id: 'acolhimento-pet',
    category: 'Atenção e Carinho',
    title: 'Atendimento Acolhedor',
    description: 'Cada pet é recebido com paciência, respeito e muito afeto em um ambiente familiar e seguro.',
    type: 'image',
    src: MEDIA_ASSETS.dogvipBulldogPhoto,
    spanClass: 'lg:col-span-6 h-[420px] sm:h-[460px]',
    mediaPositionClass: 'object-[center_20%]',
  },
];

export const SpacesSection: React.FC<SpacesSectionProps> = ({ onOpenWhatsApp }) => {
  const [selectedItem, setSelectedItem] = useState<SpaceGalleryItem | null>(null);

  return (
    <section id="espaco" className="relative bg-[#070606] text-[#F7F3EB] pt-14 sm:pt-20 pb-20 sm:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#F3D28F]">
            <span>Nosso Espaço</span>
            <Heart className="w-4 h-4 fill-[#D91262]/30 text-[#D91262]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            Conforto, segurança e <span className="text-[#F43F85]">diversão!</span>
          </h2>
          <p className="text-base sm:text-lg text-[#CFC6B8] leading-relaxed">
            Cada ambiente da DOGVIP foi planejado para oferecer liberdade segura, descanso sereno e
            momentos inesquecíveis.
          </p>
        </motion.div>

        {/* Sophisticated Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {SPACES.map((space, idx) => (
            <motion.div
              key={space.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              className={`${space.spanClass} relative group`}
            >
              <button
                type="button"
                onClick={() => setSelectedItem(space)}
                className="w-full h-full block text-left relative overflow-hidden rounded-[2rem] bg-[#120F0D] border border-[#D4A04D]/35 shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D28F]"
                aria-label={`Ampliar mídia de ${space.title}`}
              >
                {space.type === 'video' ? (
                  <video
                    src={space.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className={`w-full h-full object-cover ${space.mediaPositionClass ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                ) : (
                  <SmartMedia
                    src={space.src}
                    alt={space.title}
                    className={`w-full h-full object-cover ${space.mediaPositionClass ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
                    containerClassName="w-full h-full min-h-[260px]"
                  />
                )}

                {/* Measured Contrast Scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070606]/95 via-[#070606]/30 to-transparent transition-opacity duration-300"
                  aria-hidden="true"
                />

                {/* Zoom affordance */}
                <span
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#070606]/70 border border-[#D4A04D]/45 backdrop-blur-md text-[#F3D28F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-hidden="true"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="block text-xs sm:text-sm font-medium text-[#F3D28F] mb-1">
                    {space.category}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
                    {space.title}
                  </h3>
                  <p className="text-sm text-[#CFC6B8] leading-relaxed line-clamp-2 max-w-[42ch]">
                    {space.description}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Section Action */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Conhecer o Espaço')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#D91262] hover:bg-[#B80D52] text-white font-semibold text-sm sm:text-base rounded-full shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D28F]"
          >
            <span>Agendar Visita ao Nosso Espaço</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#070606]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#120F0D] rounded-[2rem] overflow-hidden shadow-2xl border border-[#D4A04D]/40"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-[#070606]/85 border border-[#D4A04D]/40 hover:bg-[#D91262] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-[62vh] max-h-[68vh] w-full bg-black flex items-center justify-center">
                {selectedItem.type === 'video' ? (
                  <video
                    src={selectedItem.src}
                    autoPlay
                    loop
                    muted
                    controls
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <SmartMedia
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    className="w-full h-full object-contain bg-black"
                    containerClassName="w-full h-full"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#120F0D] text-[#F7F3EB] border-t border-[#D4A04D]/25">
                <div>
                  <span className="text-xs font-semibold text-[#F3D28F]">{selectedItem.category}</span>
                  <h3 className="font-display font-bold text-2xl mt-0.5 text-white">{selectedItem.title}</h3>
                  <p className="text-sm sm:text-base text-[#CFC6B8] mt-1 max-w-[55ch]">
                    {selectedItem.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedItem.title;
                    setSelectedItem(null);
                    onOpenWhatsApp(`Conhecer: ${title}`);
                  }}
                  className="shrink-0 px-6 py-3 rounded-full bg-[#D91262] hover:bg-[#B80D52] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Falar no WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
