"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/**
 * Renders the 3D embossed transparent Hari Om Caterers logo (pure white on dark,
 * deep obsidian on light) with zero background box or border.
 */
export function BrandLogo({
  variant = "dark",
  size = 58,
  showWordmark = true,
  className = "",
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={
          isDark
            ? "/images/hariom-logo-white.png"
            : "/images/hariom-logo-dark.png"
        }
        alt="Hari Om Caterers (Hari Food Hospitality) - Nagpur"
        style={{
          height: size,
          width: "auto",
          filter: isDark
            ? "drop-shadow(0 1.5px 0 rgba(201,160,80,0.78)) drop-shadow(0 3.5px 0 rgba(12,10,9,0.95)) drop-shadow(0 8px 16px rgba(0,0,0,0.72))"
            : "drop-shadow(0 1.5px 0 rgba(201,160,80,0.55)) drop-shadow(0 4px 10px rgba(0,0,0,0.18))",
        }}
        className="shrink-0 object-contain select-none transition-transform duration-300 [transform:perspective(550px)_rotateX(5deg)] hover:[transform:perspective(550px)_rotateX(0deg)_scale(1.06)]"
      />

      {showWordmark && (
        <div className="flex flex-col leading-tight whitespace-nowrap">
          <span
            className={`font-display text-base sm:text-lg font-bold tracking-wide ${
              isDark ? "text-[#FAF8F4]" : "text-[#181412]"
            }`}
          >
            Hari Om Caterers
          </span>
          <span
            className={`text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
              isDark ? "text-[#E5C585]" : "text-[#8C621B]"
            }`}
          >
            Hari Food Hospitality • Nagpur
          </span>
        </div>
      )}
    </div>
  );
}
