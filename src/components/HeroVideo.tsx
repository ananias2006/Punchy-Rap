import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo da Aninha Pet House"
      className="relative w-full aspect-video md:aspect-auto md:h-[100svh] md:min-h-[540px] md:max-h-[960px] bg-gradient-to-b from-white via-[#FFF7FA] to-[#FCE4EE] overflow-hidden flex items-center justify-center"
    >
      <video
        src={MEDIA_ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-contain block"
      />

      {/* Seamless organic bottom transition into the vibrant pink trust band */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-10 pointer-events-none">
        <WaveDivider fill="#DF1B63" accentLayer accentColor="#F9A8C6" />
      </div>
    </section>
  );
};
