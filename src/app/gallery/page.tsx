import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ModernGalleryShowcase } from "@/components/ModernGalleryShowcase";
import { Footer } from "@/components/Footer";
import { MobileNavigationAndCart } from "@/components/OrderSidebarAndMobileBars";
import { WaiterBotDrawer } from "@/components/WaiterBotDrawer";
import { VisitorEnquiryPopup } from "@/components/VisitorEnquiryPopup";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore wedding buffets, pure-veg dishes, and the Sarvashree Nagar banquet kitchen of Hari Om Caterers (Hari Food Hospitality) - Nagpur.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-[#0C0A09] text-[#FAF8F4]">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A050]/40 bg-[#151210] px-4 py-2 text-xs font-semibold text-[#E5C585] transition hover:border-[#C9A050]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
      </div>

      <ModernGalleryShowcase isFullPage />

      <Footer />
      <MobileNavigationAndCart />
      <WaiterBotDrawer />
      <VisitorEnquiryPopup />
    </div>
  );
}
