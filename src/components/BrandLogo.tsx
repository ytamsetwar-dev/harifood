"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/**
 * Renders the official Hari Om Caterers (Hari Food Hospitality) - Nagpur logo
 * (/images/hariom-caterers-logo.png) with adaptive Charcoal-Gold framing.
 */
export function BrandLogo({
  variant = "dark",
  size = 54,
  showWordmark = true,
  className = "",
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const boxHeight = Math.max(36, Math.round(size * 0.92));
  const boxWidth = Math.round(boxHeight * 1.38);

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        style={{ width: boxWidth, height: boxHeight }}
        className={`relative shrink-0 overflow-hidden rounded-xl px-1.5 py-0.5 transition-transform duration-300 hover:scale-105 bg-[#CFBB98] ${
          isDark
            ? "ring-1 ring-[#C9A050]/80 shadow-[0_6px_22px_rgba(201,160,80,0.28)]"
            : "ring-1 ring-[#8C621B]/60 shadow-[0_6px_20px_rgba(12,10,9,0.14)]"
        }`}
      >
        <img
          src="/images/hariom-caterers-logo.png"
          alt="Hari Om Caterers (Hari Food Hospitality) - Nagpur Logo"
          className="h-full w-full object-contain"
        />
      </div>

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
