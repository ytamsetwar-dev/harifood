"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  MapPin,
  MessageSquareHeart,
  Search,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { BRAND_INFO, DELIVERY_ZONES } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead } from "@/lib/whatsapp";
import { logWebsiteLead } from "@/lib/supabase";

export function GrowthRetentionSection() {
  const { selectedZone, setSelectedZone, showToast } = useStore();

  const [zoneQuery, setZoneQuery] = useState("");
  const filteredZones = DELIVERY_ZONES.filter((z) =>
    z.name.toLowerCase().includes(zoneQuery.trim().toLowerCase())
  );
  const activeZoneObj =
    DELIVERY_ZONES.find((z) => z.name === selectedZone) ?? DELIVERY_ZONES[0];

  const [hoveredStar, setHoveredStar] = useState(0);
  const [selectedStar, setSelectedStar] = useState(0);
  const [privateNote, setPrivateNote] = useState("");

  const googleReviewUrl =
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ||
    "https://www.google.com/search?q=Hari+Om+Caterers+Sarvashree+Nagar+Nagpur";

  const handleStarClick = (rating: number) => {
    setSelectedStar(rating);
    if (rating >= 4) {
      void logWebsiteLead({
        leadType: "feedback",
        estimatedValue: 0,
        zone: selectedZone,
        details: `${rating}-Star Catering Review Booster Click`,
        source: "catering_review_booster",
      });
      showToast("Thank you! Redirecting to Google Reviews...");
      if (typeof window !== "undefined") {
        window.open(googleReviewUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  const handlePrivateFeedbackSubmit = () => {
    void dispatchWhatsAppLead({
      leadType: "feedback",
      estimatedValue: 0,
      zone: selectedZone,
      details: `Private ${selectedStar}-Star Event Feedback: ${privateNote || "Catering review"}`,
      source: "catering_feedback_private",
      message: `Namaste Nikhil Sir (${BRAND_INFO.cateringBrandName}) 🙏\nEvent Rating: *${selectedStar}/5*\nFeedback:\n"${privateNote || "Please connect regarding my event catering feedback."}"\nVenue Area: ${selectedZone}, Nagpur`,
    });
    setPrivateNote("");
  };

  return (
    <section
      id="zones"
      className="bg-[#FAF8F4] text-[#181412] border-b border-[#181412]/10 py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 1. Nagpur Lawns, Halls & Banquet Dispatch Coverage */}
          <div className="lg:col-span-7 rounded-2xl border border-[#181412]/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C621B]">
                  <Truck className="h-4 w-4" />
                  Nagpur Event Venues &amp; Dispatch
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#181412] sm:text-3xl">
                  Best Caterers Across Nagpur Lawns &amp; Halls
                </h2>
              </div>

              <div className="relative w-full sm:w-52">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#181412]/45" />
                <input
                  type="text"
                  value={zoneQuery}
                  onChange={(e) => setZoneQuery(e.target.value)}
                  placeholder="Search Nagpur area..."
                  className="w-full rounded-xl border border-[#181412]/15 bg-[#FAF8F4] py-2 pl-8 pr-3 text-xs text-[#181412] focus:border-[#8C621B] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {filteredZones.map((zone) => {
                const active = zone.name === selectedZone;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZone(zone.name)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-[#151210] bg-[#151210] text-[#E5C585]"
                        : "border-[#181412]/15 bg-[#FAF8F4] text-[#181412]/80 hover:border-[#8C621B]"
                    }`}
                  >
                    <MapPin className="h-3 w-3 text-[#8C621B]" />
                    {zone.name}
                  </button>
                );
              })}
            </div>

            {/* Active Banquet Readiness Panel */}
            <div className="mt-6 rounded-2xl border border-[#C9A050]/45 bg-[#FAF8F4] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Turnkey Banquet Setup Ready
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-[#181412]">
                    {activeZoneObj.name}, Nagpur
                  </h3>
                  <p className="text-xs text-[#181412]/65">
                    {activeZoneObj.distanceLabel} from Sarvashree Nagar Commissary
                  </p>
                </div>
                <span className="rounded-full bg-[#151210] px-3.5 py-1 text-xs font-bold text-[#E5C585]">
                  15 – 1,500+ Plates
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#181412]/10 pt-4 sm:grid-cols-2">
                <div className="rounded-xl bg-white p-3 border border-[#181412]/10">
                  <span className="block text-[10px] font-bold uppercase text-[#181412]/55">
                    Setup Arrival Lead
                  </span>
                  <span className="mt-0.5 block font-semibold text-sm text-[#181412]">
                    2 Hours Prior to Guest Arrival
                  </span>
                </div>
                <div className="rounded-xl bg-white p-3 border border-[#181412]/10">
                  <span className="block text-[10px] font-bold uppercase text-[#181412]/55">
                    Included Support
                  </span>
                  <span className="mt-0.5 block font-semibold text-sm text-[#181412]">
                    Chafing Setup &amp; Uniformed Staff
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Royal Promise & Client Feedback Booster */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-2xl border border-[#C9A050]/35 bg-[#151210] p-6 text-[#FAF8F4] shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9A050]">
                    Why Nagpur Chooses Us
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold">
                    The {BRAND_INFO.cateringBrandName} Guarantee
                  </h3>
                </div>
                <Sparkles className="h-5 w-5 text-[#C9A050] shrink-0" />
              </div>

              <ul className="mt-4 space-y-2.5 text-xs text-[#FAF8F4]/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>+10% Complimentary Food Buffer on 500+ Plates</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Dedicated Jain, Upavas &amp; Pure-Veg Vessels</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>₹399 Home Tasting Box (Adjusted in Event Bill)</span>
                </li>
              </ul>

              <a
                href="#catering-calculator"
                className="mt-5 block w-full rounded-full bg-gold-gradient py-2.5 text-center text-xs font-bold text-[#0C0A09] shadow-gold hover:brightness-105"
              >
                Lock Your Event Date &amp; Quote →
              </a>
            </div>

            {/* 1-Click Event Feedback & Google Review Booster */}
            <div className="rounded-2xl border border-[#181412]/12 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C621B]">
                    Event Experience Feedback
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-bold text-[#181412]">
                    Hosted an event with us?
                  </h3>
                </div>
                <MessageSquareHeart className="h-5 w-5 text-[#8C621B]" />
              </div>

              <div className="mt-4 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = star <= (hoveredStar || selectedStar);
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => handleStarClick(star)}
                      aria-label={`Rate ${star} stars`}
                      className="rounded-xl border border-[#181412]/12 bg-[#FAF8F4] p-2.5 transition hover:scale-110 hover:border-[#C9A050]"
                    >
                      <Star
                        className={`h-5 w-5 transition ${
                          filled
                            ? "fill-[#C9A050] text-[#C9A050]"
                            : "text-[#181412]/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {selectedStar >= 4 && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-800">
                  <span>Thank you for the {selectedStar}-star rating!</span>
                  <a
                    href={googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-emerald-700 px-3 py-1 text-[11px] font-bold text-white hover:opacity-90"
                  >
                    Write Google Review →
                  </a>
                </div>
              )}

              {selectedStar > 0 && selectedStar <= 3 && (
                <div className="mt-3 space-y-2 rounded-xl border border-[#8C621B]/25 bg-[#FAF8F4] p-3">
                  <p className="text-xs font-semibold text-[#181412]">
                    Share private feedback directly with Nikhil Sir:
                  </p>
                  <textarea
                    rows={2}
                    value={privateNote}
                    onChange={(e) => setPrivateNote(e.target.value)}
                    placeholder="Share how we can make your experience better..."
                    className="w-full rounded-lg border border-[#181412]/15 bg-white p-2 text-xs text-[#181412] focus:border-[#8C621B] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handlePrivateFeedbackSubmit}
                    className="w-full rounded-lg bg-[#151210] py-2 text-xs font-bold text-[#E5C585]"
                  >
                    Send Feedback to Nikhil Sir
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
