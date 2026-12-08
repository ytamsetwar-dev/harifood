"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShoppingBag, UtensilsCrossed, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND_INFO } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/#catering-menus", label: "Catering Menus" },
  { href: "/#catering-calculator", label: "Quote Calculator" },
  { href: "/gallery", label: "Gallery" },
  { href: "/tiffin", label: "Daily Tiffin & PG" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, setMobileCartOpen } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6B06A]/15 bg-[#110806]/95">
      <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
        <Link href="/" className="shrink-0 focus:outline-none">
          <BrandLogo variant="dark" size={42} showWordmark />
        </Link>

        {/* Clean Calm Desktop Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-medium tracking-wide text-[#FAF6EE]/80 transition-colors hover:text-[#E5C585]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Clean Action Cluster */}
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#D6B06A]/30 px-3.5 py-2 text-xs font-medium text-[#E5C585] transition hover:border-[#D6B06A]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{BRAND_INFO.primaryPhone}</span>
          </a>

          {totalItems > 0 ? (
            <button
              type="button"
              onClick={() => setMobileCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-4 py-2 text-xs font-bold text-[#110806] shadow-gold"
              aria-label="Open Order Bag"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Bag ({totalItems})</span>
            </button>
          ) : (
            <a
              href="/#catering-calculator"
              className="hidden md:inline-flex items-center rounded-full bg-gold-gradient px-4 py-2 text-xs font-bold text-[#110806] shadow-gold transition hover:brightness-105"
            >
              Get Quote
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-[#D6B06A]/30 p-2 text-[#E5C585]"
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

      {/* Minimal Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#D6B06A]/15 bg-[#150A07] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-[#FAF6EE]/90 hover:bg-white/5 hover:text-[#E5C585]"
              >
                <span>{link.label}</span>
                {link.href === "/tiffin" && (
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#D6B06A]" />
                )}
              </Link>
            ))}
            <div className="mt-2 border-t border-[#D6B06A]/15 pt-3 flex gap-2">
              <a
                href="/#catering-calculator"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-gold-gradient py-2.5 text-center text-xs font-bold text-[#110806]"
              >
                Get Event Quote
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[#D6B06A]/30 px-4 py-2.5 text-xs font-medium text-[#FAF6EE]/80"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
