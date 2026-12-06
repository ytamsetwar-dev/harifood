import React from "react";
import { CutoffCountdownBanner } from "@/components/CutoffCountdownBanner";
import { Navbar } from "@/components/Navbar";
import { Hero3DStage } from "@/components/Hero3DStage";
import { MovingDishCarousel } from "@/components/MovingDishCarousel";
import { VirtualThali3DShowcase } from "@/components/VirtualThali3DShowcase";
import { KitchenStorySection } from "@/components/KitchenStorySection";
import { TiffinAndPlannerSection } from "@/components/TiffinAndPlannerSection";
import { AlaCarteMenuSection } from "@/components/AlaCarteMenuSection";
import { PartyEventsSection } from "@/components/PartyEventsSection";
import { CateringSection } from "@/components/CateringSection";
import { GrowthRetentionSection } from "@/components/GrowthRetentionSection";
import { ModernGalleryShowcase } from "@/components/ModernGalleryShowcase";
import { MobileNavigationAndCart } from "@/components/OrderSidebarAndMobileBars";
import { WaiterBotDrawer } from "@/components/WaiterBotDrawer";
import { PauseMealModal } from "@/components/PauseMealModal";
import { Footer } from "@/components/Footer";
import { AmbientGoldCanvas } from "@/components/AmbientGoldCanvas";
import { ScrollProgressRibbon } from "@/components/ScrollProgressRibbon";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-ivory">
      {/* 60fps 3D Projected Golden Saffron & Ember Atmosphere */}
      <AmbientGoldCanvas />

      {/* Scroll Progress Line & Right-Edge Chapter Navigator */}
      <ScrollProgressRibbon />

      {/* Live Kitchen Cut-Off Countdown Banner */}
      <CutoffCountdownBanner />

      {/* Main Navigation */}
      <Navbar />

      <main className="relative z-20">
        {/* 4K Backdrop + Interactive 3D Revolving Dish Carousel Hero */}
        <Hero3DStage />

        {/* Scroll-Driven 3D Kinetic Dishes in Motion */}
        <MovingDishCarousel />

        {/* Interactive 3D Exploded Brass Thali & Katori Anatomy */}
        <VirtualThali3DShowcase />

        {/* Classic Editorial Kitchen Hygiene Story (Ivory & Gold) */}
        <KitchenStorySection />

        {/* Full-Width Daily Tiffin, Build-Your-Own Thali, Weekly Planner & Bulk Boxes */}
        <TiffinAndPlannerSection />

        {/* Classic Editorial 2-Column À La Carte Tasting Menu */}
        <AlaCarteMenuSection />

        {/* Dedicated Party & Event Wing: Hari Food Caterers */}
        <PartyEventsSection />

        {/* Grand Catering Packages & Interactive Plate Calculator */}
        <CateringSection />

        {/* Modern 3D Architectural Kitchen & Banquet Gallery */}
        <ModernGalleryShowcase />

        {/* Nagpur Delivery Zones, Pause/Referral & Review Booster */}
        <GrowthRetentionSection />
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
