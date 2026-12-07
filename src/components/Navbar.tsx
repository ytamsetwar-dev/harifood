"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Menu,
  PauseCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND_INFO } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/#tiffin", label: "Tiffin & PG" },
  { href: "/#menu", label: "Signature Menu" },
  { href: "/#party-caterers", label: "Hari Food Caterers" },
  { href: "/#catering", label: "Banquet Tiers" },
  { href: "/gallery", label: "Gallery" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { totalItems, setPauseModalOpen, setWaiterBotOpen, setMobileCartOpen } =
    useStore();

  return (
    <header className="relative z-40 border-b border-gold/25 bg-gradient-to-r from-[#160806] via-[#260D09] to-[#160806] lg:backdrop-blur-xl">
      {/* Subtle Top Ornamental Gold Hairline */}
      <div
        aria-hidden
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold/55 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-[1640px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10 xl:px-12">
        {/* Brand Identity (Guaranteed Single Line) */}
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap focus:outline-none"
        >
          <BrandLogo variant="dark" size={46} showWordmark />
        </Link>

        {/* Center Floating Royal Pill Navigation Dock */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredIdx(null)}
          className="hidden lg:flex items-center gap-1 rounded-full border border-gold/30 bg-[#1B0907]/90 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          {NAV_LINKS.map((link, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="relative whitespace-nowrap rounded-full px-3.5 xl:px-4 py-1.5 text-xs font-semibold tracking-wide text-ivory/85 transition-colors hover:text-obsidian"
              >
                {isHovered && (
                  <motion.span
                    layoutId="navRoyalPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gold-gradient shadow-gold"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {link.href === "/#party-caterers" && (
                    <Sparkles
                      className={`h-3 w-3 transition-colors ${
                        isHovered ? "text-obsidian" : "text-saffron-light"
                      }`}
                    />
                  )}
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Crisp Single-Line Action Cluster */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setPauseModalOpen(true)}
            className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-gold/30 bg-[#220B08] px-3.5 py-2 text-xs font-semibold text-sandstone-light transition hover:border-gold hover:bg-gold/15"
          >
            <PauseCircle className="h-3.5 w-3.5 text-saffron-light shrink-0" />
            <span>Pause Meal</span>
          </button>

          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-ivory/15 bg-[#220B08]/70 px-3.5 py-2 text-xs font-medium text-ivory/85 transition hover:border-gold/55 hover:text-gold-light"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-gold shrink-0" />
            <span>Admin</span>
          </Link>

          <a
            href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
            className="hidden 2xl:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-gold/35 bg-[#2B0E0A] px-3.5 py-2 text-xs font-semibold text-gold-light transition hover:border-gold hover:bg-gold/15"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>{BRAND_INFO.primaryPhone}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileCartOpen(true)}
            className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gold-gradient px-4 py-2 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
            aria-label="Open Order Bag"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Order Bag</span>
            <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-obsidian px-1 text-[10px] font-bold text-gold-light">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-gold/30 bg-[#220B08] p-2 text-gold-light"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-gold/20 bg-[#1B0907] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ivory/90 hover:bg-gold/15 hover:text-gold-light"
              >
                {link.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gold/15">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setPauseModalOpen(true);
                }}
                className="rounded-xl border border-gold/35 px-3 py-2.5 text-xs font-semibold text-gold-light"
              >
                Pause Today&apos;s Tiffin
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setWaiterBotOpen(true);
                }}
                className="rounded-xl bg-gold-gradient px-3 py-2.5 text-xs font-bold text-obsidian"
              >
                Ask Waiter Bot
              </button>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 rounded-xl border border-ivory/15 px-3 py-2.5 text-center text-xs font-semibold text-ivory/85"
              >
                Owner Kitchen Admin (/admin)
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
