"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#0C0A09] pb-24 text-[#FAF8F4] md:pb-12 border-t border-[#C9A050]/15">
      <div className="mx-auto w-full max-w-[1380px] px-5 pt-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="dark" size={74} showWordmark />
            <p className="max-w-md text-xs leading-relaxed text-[#FAF8F4]/75">
              <strong className="text-[#E5C585]">
                {BRAND_INFO.cateringBrandName} ({BRAND_INFO.name}) - Nagpur
              </strong>{" "}
              — Pure-Vegetarian Wedding Banquets, Short Party Menus, Event
              Snacks &amp; Box-Packed Corporate Catering (15 to 1,500+ Plates).
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-950/40 px-3.5 py-2 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              <span>FSSAI License No: {BRAND_INFO.fssai}</span>
            </div>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-[0.2em] text-[#C9A050]">
              Booking Desk &amp; Leadership
            </p>
            <div className="flex items-start gap-2.5 text-[#FAF8F4]/85">
              <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A050]" />
              <span>
                Managing Director:{" "}
                <strong className="text-[#FAF8F4]">
                  {BRAND_INFO.managingDirector}
                </strong>
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-[#FAF8F4]/85">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A050]" />
              <div>
                <a
                  href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
                  className="block font-semibold text-[#E5C585] hover:underline"
                >
                  Primary WhatsApp &amp; Booking: {BRAND_INFO.primaryPhone}
                </a>
                <a
                  href={`tel:${BRAND_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                  className="block text-[#FAF8F4]/70 hover:text-[#FAF8F4]"
                >
                  Secondary Desk: {BRAND_INFO.secondaryPhone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-[#FAF8F4]/85">
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <a
                href="https://instagram.com/hari_omcaterers"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E5C585]"
              >
                Instagram: {BRAND_INFO.instagram}
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-[#FAF8F4]/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A050]" />
              <span>{BRAND_INFO.address}</span>
            </div>
          </div>

          {/* Pure Catering Quick Links */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-[0.2em] text-[#C9A050]">
              Explore Catering
            </p>
            <ul className="space-y-2 text-[#FAF8F4]/75">
              <li>
                <a href="/#party-caterers" className="hover:text-[#E5C585]">
                  Catering Formats (15–1,500+ Pax)
                </a>
              </li>
              <li>
                <a href="/#catering-menus" className="hover:text-[#E5C585]">
                  Banquets, Short Menu, Snacks &amp; Trays
                </a>
              </li>
              <li>
                <a href="/#catering-calculator" className="hover:text-[#E5C585]">
                  Quote &amp; Live Buffet Studio
                </a>
              </li>
              <li>
                <a href="/#kitchen" className="hover:text-[#E5C585]">
                  Our Nagpur Kitchen Hygiene
                </a>
              </li>
              <li>
                <Link
                  href="/best-caterers-in-nagpur"
                  className="hover:text-[#E5C585]"
                >
                  Best Caterers in Nagpur
                </Link>
              </li>
              <li>
                <Link href="/veg-catering-nagpur" className="hover:text-[#E5C585]">
                  Pure Veg Catering Nagpur Guide
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#E5C585]">
                  Event &amp; Kitchen Gallery
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Clean Agency Credit */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C9A050]/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] tracking-wide text-[#FAF8F4]/60">
            © {new Date().getFullYear()} {BRAND_INFO.cateringBrandName} ({BRAND_INFO.name}) - Nagpur • 100% Pure Veg Catering.
          </p>

          <a
            href={BRAND_INFO.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-xs tracking-wide text-[#FAF8F4]/65 transition-colors duration-300 hover:text-[#E5C585]"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF8F4]/55">
              Built by
            </span>
            <span className="relative font-serif text-sm font-semibold tracking-wide text-[#E5C585] transition-colors group-hover:text-white">
              {BRAND_INFO.agencyName}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-[#C9A050] via-[#E5C585] to-amber-500 transition-transform duration-300 group-hover:scale-x-100"
              />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A050]/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E5C585]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
