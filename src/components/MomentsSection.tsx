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
  positionClass?: string;
}

const MOMENTS: MomentItem[] = [
  {
    id: 'm1',
    caption: 'Estética animal e tosa com acabamento impecável',
    type: 'video',
    src: MEDIA_ASSETS.dogvipGroomingVideo,
    aspect: 'w-[280px] sm:w-[320px] h-[380px] sm:h-[430px]',
  },
  {
    id: 'm2',
    caption: 'Sorriso e estilo depois de um atendimento VIP',
    type: 'image',
    src: MEDIA_ASSETS.dogvipBulldogPhoto,
    aspect: 'w-[280px] sm:w-[320px] h-[380px] sm:h-[430px]',
    positionClass: 'object-[center_20%]',
  },
  {
    id: 'm3',
    caption: 'Brincadeiras e socialização no gramado da DOGVIP',
    type: 'video',
    src: MEDIA_ASSETS.dogvipDaycareVideo,
    aspect: 'w-[280px] sm:w-[320px] h-[380px] sm:h-[430px]',
  },
  {
    id: 'm4',
    caption: 'Banho relaxante com muito carinho e atenção',
    type: 'image',
    src: MEDIA_ASSETS.dogvipBathPhoto,
    aspect: 'w-[320px] sm:w-[370px] h-[380px] sm:h-[430px]',
  },
];

export const MomentsSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const halfTrack = [...MOMENTS, ...MOMENTS];
  const trackItems = [...halfTrack, ...halfTrack];

  return (
    <section
      id="momentos"
      className="relative bg-[#070606] text-[#F7F3EB] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#F3D28F]">
            <span>Momentos Especiais</span>
            <Heart className="w-4 h-4 fill-[#D91262]/30 text-[#D91262]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            Felicidade que <span className="text-[#F43F85]">dá vontade de guardar.</span>
          </h2>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D4A04D]/40 bg-[#120F0D] hover:bg-[#1B1612] text-sm font-medium text-[#F7F3EB] transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={isPaused}
        >
          {isPaused ? <Play className="w-4 h-4 text-[#F3D28F]" /> : <Pause className="w-4 h-4 text-[#F3D28F]" />}
          <span>{isPaused ? 'Retomar galeria' : 'Pausar galeria'}</span>
        </button>
      </div>

      {/* Smooth Horizontal Marquee Gallery */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div className={`animate-marquee gap-5 sm:gap-7 px-3 ${isPaused ? 'paused' : ''}`}>
          {trackItems.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className={`${item.aspect} relative shrink-0 rounded-[2.25rem] overflow-hidden shadow-lg bg-[#120F0D] border border-[#D4A04D]/35 group`}
            >
              {item.type === 'video' ? (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className={`w-full h-full object-cover ${item.positionClass ?? 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                />
              ) : (
                <SmartMedia
                  src={item.src}
                  alt={item.caption}
                  className={`w-full h-full object-cover ${item.positionClass ?? 'object-center'} transition-transform duration-700 group-hover:scale-105`}
                  containerClassName="w-full h-full"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#070606]/90 via-transparent to-transparent opacity-90"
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
        <WaveDivider fill="#120F0D" accentLayer accentColor="#D4A04D" />
      </div>
    </section>
  );
};
