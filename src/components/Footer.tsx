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
    <footer className="relative bg-gradient-to-b from-[#45110B] via-[#2A0A07] to-[#180504] pb-24 text-ivory md:pb-12">
      <div className="mx-auto w-full max-w-[1520px] px-4 pt-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="dark" size={58} showWordmark />
            <p className="max-w-md text-xs leading-relaxed text-sandstone-light/80">
              {BRAND_INFO.kitchenName}. Pure-vegetarian homestyle tiffin mess,
              PG student meal plans, corporate boxes, fast food &amp;{" "}
              <strong className="text-gold-light">
                {BRAND_INFO.cateringBrandName}
              </strong>{" "}
              for weddings &amp; parties across Nagpur.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-herb/25 px-3.5 py-2 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              <span>FSSAI License No: {BRAND_INFO.fssai}</span>
            </div>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-[0.2em] text-gold-light">
              Kitchen &amp; Leadership
            </p>
            <div className="flex items-start gap-2.5 text-sandstone-light/90">
              <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                Managing Director:{" "}
                <strong className="text-ivory">
                  {BRAND_INFO.managingDirector}
                </strong>
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-sandstone-light/90">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <a
                  href={`tel:${BRAND_INFO.primaryPhone.replace(/\s+/g, "")}`}
                  className="block font-semibold text-gold-light hover:underline"
                >
                  Primary WhatsApp &amp; Orders: {BRAND_INFO.primaryPhone}
                </a>
                <a
                  href={`tel:${BRAND_INFO.secondaryPhone.replace(/\s+/g, "")}`}
                  className="block text-sandstone-light/75 hover:text-ivory"
                >
                  Secondary Line: {BRAND_INFO.secondaryPhone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-sandstone-light/90">
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-saffron-light" />
              <a
                href="https://instagram.com/hari_omcaterers"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light"
              >
                Instagram: {BRAND_INFO.instagram}
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-sandstone-light/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{BRAND_INFO.address}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <p className="font-bold uppercase tracking-[0.2em] text-gold-light">
              Explore
            </p>
            <ul className="space-y-2 text-sandstone-light/80">
              <li>
                <a href="/#tiffin" className="hover:text-gold-light">
                  Daily Thali &amp; PG Monthly Plans
                </a>
              </li>
              <li>
                <a href="/#menu" className="hover:text-gold-light">
                  South Indian &amp; Indo-Chinese Menu
                </a>
              </li>
              <li>
                <a href="/#party-caterers" className="hover:text-gold-light">
                  {BRAND_INFO.cateringBrandName} (Parties &amp; Events)
                </a>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-light">
                  Kitchen &amp; Banquet Gallery
                </Link>
              </li>
              <li>
                <Link href="/scan" className="hover:text-gold-light">
                  QR Box Quick Actions (/scan)
                </Link>
              </li>
              <li>
                <Link
                  href="/tiffin-service-dighori-nagpur"
                  className="hover:text-gold-light"
                >
                  Tiffin Service in Dighori
                </Link>
              </li>
              <li>
                <Link
                  href="/pg-hostel-mess-sarvashree-nagar"
                  className="hover:text-gold-light"
                >
                  PG Mess Sarvashree Nagar
                </Link>
              </li>
              <li>
                <Link
                  href="/veg-catering-nagpur"
                  className="hover:text-gold-light"
                >
                  Pure Veg Catering Nagpur
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate-bulk-tiffin-nagpur"
                  className="hover:text-gold-light"
                >
                  Corporate Bulk Tiffins
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-gold-light hover:underline">
                  Owner Kitchen Admin (/admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Clean Editorial Agency Signature */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] tracking-wide text-sandstone-light/65">
            © {new Date().getFullYear()} {BRAND_INFO.name} • 100% Pure Veg •
            Sarvashree Nagar, Nagpur.
          </p>

          <a
            href={BRAND_INFO.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-xs tracking-wide text-sandstone-light/65 transition-colors duration-300 hover:text-gold-light"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-sandstone-light/55">
              Built by
            </span>
            <span className="relative font-serif text-sm font-semibold tracking-wide text-gold-light transition-colors group-hover:text-ivory">
              {BRAND_INFO.agencyName}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-gold via-gold-light to-saffron transition-transform duration-300 group-hover:scale-x-100"
              />
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-gold/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-light" />
          </a>
        </div>
      </div>
    </footer>
  );
}
