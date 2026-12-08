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
import { AmbientGoldCanvas } from "@/components/AmbientGoldCanvas";
import {
  CATERING_CHAPTERS,
  ScrollProgressRibbon,
} from "@/components/ScrollProgressRibbon";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-ivory">
      {/* 60fps 3D Projected Golden Saffron & Ember Atmosphere */}
      <AmbientGoldCanvas />

      {/* Scroll Progress Line & Right-Edge Catering Chapter Navigator */}
      <ScrollProgressRibbon chapters={CATERING_CHAPTERS} />

      {/* Main Navigation */}
      <Navbar />

      <main className="relative z-20">
        {/* Luxury Pure-Veg Catering in Nagpur Hero */}
        <Hero3DStage />

        {/* Dedicated Party & Event Wing: Hari Food Caterers */}
        <PartyEventsSection />

        {/* Short Menus (15-100 Pax), Snacks (₹200-₹250) & 9 Box-Packed Veg Trays */}
        <CateringShortMenusSection />

        {/* Grand 500–1,500+ Plate Packages, Live Buffet Visualizer & ₹399 Tasting Box */}
        <CateringSection />

        {/* 4s Live Kitchen Steam Reel & FSSAI Hygiene Trust Pillars */}
        <KitchenStorySection />

        {/* Architectural Banquet & Mega Kitchen Gallery */}
        <ModernGalleryShowcase />

        {/* Nagpur Event Venue Coverage, Daily Tiffin Link & Review Booster */}
        <GrowthRetentionSection variant="catering" />
      </main>

      <Footer />

      {/* Executive Floating Order Bag Drawer & Mobile Bottom Navigation */}
      <MobileNavigationAndCart />

      {/* Floating Digital Waiter Bot & Subscriber Pause Modal */}
      <WaiterBotDrawer />
      <PauseMealModal />
    </div>
  );
}
