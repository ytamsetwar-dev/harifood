import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CutoffCountdownBanner } from "@/components/CutoffCountdownBanner";
import { Navbar } from "@/components/Navbar";
import { ModernGalleryShowcase } from "@/components/ModernGalleryShowcase";
import { Footer } from "@/components/Footer";
import { MobileNavigationAndCart } from "@/components/OrderSidebarAndMobileBars";
import { WaiterBotDrawer } from "@/components/WaiterBotDrawer";

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-[#1D0705] text-ivory">
      <CutoffCountdownBanner />
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-[#2A0B08] px-4 py-2 text-xs font-semibold text-gold-light transition hover:border-gold"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
      </div>

      <ModernGalleryShowcase isFullPage />

      <Footer />
      <MobileNavigationAndCart />
      <WaiterBotDrawer />
    </div>
  );
}
