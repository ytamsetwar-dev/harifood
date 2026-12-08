import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ChefHat, ShieldCheck, Sparkles } from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { CutoffCountdownBanner } from "@/components/CutoffCountdownBanner";
import { Navbar } from "@/components/Navbar";
import { MovingDishCarousel } from "@/components/MovingDishCarousel";
import { VirtualThali3DShowcase } from "@/components/VirtualThali3DShowcase";
import { TiffinAndPlannerSection } from "@/components/TiffinAndPlannerSection";
import { AlaCarteMenuSection } from "@/components/AlaCarteMenuSection";
import { GrowthRetentionSection } from "@/components/GrowthRetentionSection";
import { MobileNavigationAndCart } from "@/components/OrderSidebarAndMobileBars";
import { WaiterBotDrawer } from "@/components/WaiterBotDrawer";
import { PauseMealModal } from "@/components/PauseMealModal";
import { Footer } from "@/components/Footer";
import {
  ScrollProgressRibbon,
  TIFFIN_CHAPTERS,
} from "@/components/ScrollProgressRibbon";

export const metadata: Metadata = {
  title: "Daily Tiffin, PG Mess & Fresh Spiral Menu Book",
  description:
    "Hari Food Hospitality Daily Mega Kitchen in Sarvashree Nagar, Dighori, Nagpur. Order ₹80 Daily Thali, ₹99 Student/PG Trial Meal, Monthly PG Mess Plans, South Indian Dosas, Pizzas & Indo-Chinese.",
  alternates: { canonical: "/tiffin" },
};

export default function TiffinAndFastFoodPage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-ivory">
      {/* Live Lunch & Dinner Cut-Off Timer */}
      <CutoffCountdownBanner />

      {/* Tiffin Page Chapter Navigator */}
      <ScrollProgressRibbon chapters={TIFFIN_CHAPTERS} />

      <Navbar />

      <main className="relative z-20">
        {/* Compact Tiffin & Fast-Food Subpage Header Banner */}
        <section
          id="top"
          className="relative overflow-hidden border-b border-gold/20 bg-gradient-to-b from-[#2A0D09] via-[#1B0806] to-obsidian py-12 sm:py-16"
        >
          <div className="mx-auto flex w-full max-w-[1520px] flex-col justify-between gap-6 px-4 sm:px-8 lg:flex-row lg:items-end lg:px-12">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-obsidian px-3.5 py-1.5 text-xs font-bold text-gold-light hover:border-gold"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Main Catering Home
                </Link>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  100% Pure Veg • FSSAI {BRAND_INFO.fssai}
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold text-ivory sm:text-5xl">
                Daily Tiffin, PG Mess &amp;{" "}
                <span className="gold-text-gradient italic font-semibold">
                  Fresh Spiral Menu
                </span>
              </h1>

              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full border border-gold/35 bg-obsidian-card px-3 py-1 text-gold-light">
                  ₹80 Daily Thali Box
                </span>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-herb/20 px-3 py-1 text-emerald-300">
                  ₹99 First PG Trial
                </span>
                <span className="rounded-full border border-saffron/35 bg-saffron/15 px-3 py-1 text-saffron-light">
                  South Indian • Pizza • Indo-Chinese
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="#tiffin"
                className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-5 py-3 text-xs font-bold text-obsidian shadow-gold"
              >
                <Sparkles className="h-4 w-4" />
                Order Daily Tiffin / PG Plan
              </a>
              <a
                href="#menu"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-obsidian-card px-5 py-3 text-xs font-bold text-gold-light hover:border-gold"
              >
                <ChefHat className="h-4 w-4 text-saffron-light" />
                Open Spiral Menu Book ↓
              </a>
            </div>
          </div>
        </section>

        {/* Scroll-Driven Dishes Marquee */}
        <MovingDishCarousel />

        {/* Scroll-Exploded 3D Royal Thali */}
        <VirtualThali3DShowcase />

        {/* Daily Thali, PG Plans, Custom Box & Weekly Mon-Sun Menu */}
        <TiffinAndPlannerSection />

        {/* 3D Corner-Drag Single-Column Spiral Menu Book */}
        <AlaCarteMenuSection />

        {/* Dighori & Sarvashree Nagar Delivery Zones, Pause Meal & Referral */}
        <GrowthRetentionSection variant="tiffin" />
      </main>

      <Footer />

      <MobileNavigationAndCart />
      <WaiterBotDrawer />
      <PauseMealModal />
    </div>
  );
}
