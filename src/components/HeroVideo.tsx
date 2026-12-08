import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo da DOGVIP"
      className="relative w-full bg-[#070606] overflow-hidden"
    >
      <video
        src={MEDIA_ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full aspect-video h-auto block"
      />

      {/* Seamless organic bottom transition placed below the video so no frame area is clipped */}
      <div className="w-full -mt-[1px] bg-[#070606] pointer-events-none">
        <WaveDivider fill="#120F0D" accentLayer accentColor="#D4A04D" />
      </div>
    </section>
  );
};
