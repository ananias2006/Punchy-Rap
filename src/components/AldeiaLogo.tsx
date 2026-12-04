import React from 'react';

interface AldeiaLogoProps {
  size?: number;
  className?: string;
}

export const AldeiaLogoEmblem: React.FC<AldeiaLogoProps> = ({ size = 44, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Logo Aninha Pet House"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="#C21354"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      {/* Stylized dog & cat line-art silhouette for Aninha Pet House */}
      <path
        d="M27 78C26 64 30 50 38 42C36 35 38 25 45 22C50 20 55 24 56 30C61 29 66 32 67 37C67 41 63 45 58 47C55 48 53 51 54 56C56 62 56 70 53 78"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cat silhouette nestled beside the dog */}
      <path
        d="M57 78C58 67 60 58 63 52L61 42L68 48C71 47 74 47 77 48L84 42L82 52C85 58 86 67 84 78"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Gentle heart / nose detail */}
      <circle cx="48" cy="33" r="1.8" fill="#FFFFFF" />
      <circle cx="70" cy="56" r="1.5" fill="#FFFFFF" />
      <circle cx="76" cy="56" r="1.5" fill="#FFFFFF" />
    </svg>
  );
};
