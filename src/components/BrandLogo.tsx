"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/**
 * Renders the official Hari Food Hospitality circular brand logo
 * (/images/hari-logo.png) with adaptive Dark Obsidian & Gold or
 * Warm Ivory & Gold framing and Daily Mega Kitchen wordmark.
 */
export function BrandLogo({
  variant = "dark",
  size = 54,
  showWordmark = true,
  className = "",
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <div
        style={{ width: size, height: size }}
        className={`relative shrink-0 overflow-hidden rounded-full transition-transform duration-300 hover:scale-105 ${
          isDark
            ? "ring-2 ring-gold/70 shadow-[0_6px_24px_rgba(200,157,84,0.32)] bg-obsidian"
            : "ring-2 ring-gold-dark/70 shadow-[0_8px_24px_rgba(11,13,16,0.18)] bg-obsidian"
        }`}
      >
        <img
          src="/images/hari-logo.png"
          alt="Hari Food Hospitality Logo"
          className="h-full w-full rounded-full object-cover scale-[1.03]"
        />
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-tight whitespace-nowrap">
          <span
            className={`font-display text-base sm:text-lg font-bold tracking-wide ${
              isDark ? "text-ivory" : "text-obsidian"
            }`}
          >
            Hari Food Hospitality
          </span>
          <span
            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] ${
              isDark ? "text-gold-light" : "text-terracotta"
            }`}
          >
            Daily Mega Kitchen • Nagpur
          </span>
        </div>
      )}
    </div>
  );
}
