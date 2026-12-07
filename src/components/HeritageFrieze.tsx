"use client";

import React from "react";

/**
 * Custom Rajasthani Block-Print Terracotta & Gold Architectural Frieze
 * inspired directly by Hari Food Hospitality's Sarvashree Nagar kitchen wall.
 */
export function HeritageFrieze({ flip = false }: { flip?: boolean }) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <div
      aria-hidden
      className={`w-full overflow-hidden border-y border-gold/45 bg-terracotta ${
        flip ? "rotate-180" : ""
      }`}
    >
      <svg
        className="h-7 w-full sm:h-8"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id={`frieze-${uid}`}
            width="44"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="3"
              x2="44"
              y2="3"
              stroke="#E4BA86"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            <line
              x1="0"
              y1="29"
              x2="44"
              y2="29"
              stroke="#E4BA86"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            <path
              d="M22 6 L26 12 L22 18 L18 12 Z"
              fill="#E4BA86"
              fillOpacity="0.9"
            />
            <circle cx="22" cy="22.5" r="2.2" fill="#E4BA86" fillOpacity="0.85" />
            <path
              d="M14 25 Q22 19 30 25"
              stroke="#E4BA86"
              strokeWidth="1.2"
              fill="none"
              strokeOpacity="0.7"
            />
            <circle cx="0" cy="16" r="1.6" fill="#C89D54" />
            <circle cx="44" cy="16" r="1.6" fill="#C89D54" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#frieze-${uid})`} />
      </svg>
    </div>
  );
}

/**
 * Authentic Rajasthani Painted Camels, Desert Hills, Windmills & 3-Hut Dhaba Mural
 * extracted directly from Hari Food Hospitality's Sarvashree Nagar kitchen wall
 * with feathered upper edge blending seamlessly into every Sandstone section.
 */
export function Heritage3DCaravanBorder() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative w-full overflow-hidden select-none pt-4"
    >
      <img
        src="/images/kitchen-caravan-mural.png"
        alt="Rajasthani Painted Camels, Village Dhaba Huts and Desert Caravan Mural"
        loading="lazy"
        decoding="async"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 100%)",
        }}
        className="block w-full h-auto mix-blend-multiply opacity-95"
      />
    </div>
  );
}
