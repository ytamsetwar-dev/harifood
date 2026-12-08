import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero3DStage } from "@/components/Hero3DStage";
import { PartyEventsSection } from "@/components/PartyEventsSection";
import { CateringShortMenusSection } from "@/components/CateringShortMenusSection";
import { CateringSection } from "@/components/CateringSection";
import { KitchenStorySection } from "@/components/KitchenStorySection";
import { ModernGalleryShowcase } from "@/components/ModernGalleryShowcase";
import { GrowthRetentionSection } from "@/components/GrowthRetentionSection";
import { MobileNavigationAndCart } from "@/components/OrderSidebarAndMobileBars";
import { WaiterBotDrawer } from "@/components/WaiterBotDrawer";
import { PauseMealModal } from "@/components/PauseMealModal";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#110806] text-[#FAF6EE]">
      <Navbar />

      <main>
        {/* Minimal Luxury Pure-Veg Catering Hero */}
        <Hero3DStage />

        {/* Clean 4-Format Celebration Hairline Strip */}
        <PartyEventsSection />

        {/* Unified Catering Menus: Banquets, Short Menu, Snacks & Box Trays */}
        <CateringShortMenusSection />

        {/* Calm Split Event Quote, Live Stalls & ₹399 Tasting Box Studio */}
        <CateringSection />

        {/* Unobstructed Real Kitchen Photo & 4 Hygiene Pillars */}
        <KitchenStorySection />

        {/* Real Events & Mega Kitchen Gallery */}
        <ModernGalleryShowcase />

        {/* Nagpur Venue Dispatch Coverage, Daily Tiffin Link & Reviews */}
        <GrowthRetentionSection variant="catering" />
      </main>

      <Footer />

      <MobileNavigationAndCart />
      <WaiterBotDrawer />
      <PauseMealModal />
    </div>
  );
}
