import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface MomentItem {
  id: string;
  caption: string;
  type: 'image' | 'video';
  src: string;
  aspect: string;
}

const MOMENTS: MomentItem[] = [
  {
    id: 'm4',
    caption: 'Corrida feliz no gramado ensolarado',
    type: 'image',
    src: MEDIA_ASSETS.serviceDaycareSocial,
    aspect: 'w-[340px] sm:w-[440px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm5',
    caption: 'Soneca tranquila no lounge dos gatos',
    type: 'image',
    src: MEDIA_ASSETS.spaceCatLounge,
    aspect: 'w-[310px] sm:w-[380px] h-[360px] sm:h-[420px]',
  },
  {
    id: 'm6',
    caption: 'Descanso merecido após um dia inteiro de diversão',
    type: 'image',
    src: MEDIA_ASSETS.serviceHospedagemSuite,
    aspect: 'w-[330px] sm:w-[420px] h-[360px] sm:h-[420px]',
  },
];

export const MomentsSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const halfTrack = [...MOMENTS, ...MOMENTS];
  const trackItems = [...halfTrack, ...halfTrack];

  return (
    <section
      id="momentos"
      className="relative bg-[#FFF9FB] text-[#2D1620] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#DF1B63]">
            <span>Momentos Especiais</span>
            <Heart className="w-4 h-4 fill-[#DF1B63]/20 text-[#DF1B63]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#2D1620]">
            Felicidade que <span className="text-[#DF1B63]">dá vontade de guardar.</span>
          </h2>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DF1B63]/20 bg-white hover:bg-[#FDEBF1] text-sm font-medium text-[#2D1620] transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={isPaused}
        >
          {isPaused ? <Play className="w-4 h-4 text-[#DF1B63]" /> : <Pause className="w-4 h-4 text-[#DF1B63]" />}
          <span>{isPaused ? 'Retomar galeria' : 'Pausar galeria'}</span>
        </button>
      </div>

      {/* Smooth Horizontal Marquee Gallery */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div className={`animate-marquee gap-5 sm:gap-7 px-3 ${isPaused ? 'paused' : ''}`}>
          {trackItems.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className={`${item.aspect} relative shrink-0 rounded-[2.25rem] overflow-hidden shadow-lg bg-[#9E0F45] group`}
            >
              {item.type === 'video' ? (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <SmartMedia
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#4A0922]/88 via-transparent to-transparent opacity-90"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white text-sm sm:text-base font-medium leading-snug">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Wave into Depoimentos */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#DF1B63" />
      </div>
    </section>
  );
};
