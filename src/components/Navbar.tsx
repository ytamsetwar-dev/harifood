"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND_INFO } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/#party-caterers", label: "Occasions" },
  { href: "/#catering-menus", label: "Menus & Rates" },
  { href: "/#catering-calculator", label: "Quote Studio" },
  { href: "/#kitchen", label: "Our Kitchen" },
  { href: "/gallery", label: "Gallery" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, setMobileCartOpen } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-[#C9A050]/15 bg-[#0C0A09]/95">
      <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-4 px-5 py-2 sm:px-8 lg:px-12">
        <Link href="/" className="shrink-0 py-0.5 focus:outline-none">
          <BrandLogo variant="dark" size={68} showWordmark />
        </Link>

        {/* Clean Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-medium tracking-wide text-[#FAF8F4]/80 transition-colors hover:text-[#E5C585]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Single-Line Action Cluster */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C9A050]/30 px-3.5 py-2 text-xs font-medium text-[#E5C585] transition hover:border-[#C9A050]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{BRAND_INFO.primaryPhone}</span>
          </a>

          {totalItems > 0 ? (
            <button
              type="button"
              onClick={() => setMobileCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-4 py-2 text-xs font-bold text-[#0C0A09] shadow-gold"
              aria-label="Open Catering Request Bag"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Tray Bag ({totalItems})</span>
            </button>
          ) : (
            <a
              href="/#catering-calculator"
              className="hidden md:inline-flex items-center rounded-full bg-gold-gradient px-4 py-2 text-xs font-bold text-[#0C0A09] shadow-gold transition hover:brightness-105"
            >
              Get Event Quote
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-[#C9A050]/30 p-2 text-[#E5C585]"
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

      {/* Minimal Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#C9A050]/15 bg-[#0C0A09] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#FAF8F4]/90 hover:bg-white/5 hover:text-[#E5C585]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-[#C9A050]/15 pt-3 flex gap-2">
              <a
                href="/#catering-calculator"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-gold-gradient py-2.5 text-center text-xs font-bold text-[#0C0A09]"
              >
                Get Event Quote
              </a>
              <a
                href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
                className="rounded-full border border-[#C9A050]/35 px-4 py-2.5 text-xs font-medium text-[#E5C585]"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
