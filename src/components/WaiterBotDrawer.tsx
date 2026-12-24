"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronRight, Sparkles, X } from "lucide-react";
import { BRAND_INFO } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead } from "@/lib/whatsapp";

interface BotAction {
  id: string;
  label: string;
  subtitle: string;
  reply: string;
  ctaLabel: string;
  onCta: () => void;
}

export function WaiterBotDrawer() {
  const { waiterBotOpen, setWaiterBotOpen, selectedZone } = useStore();
  const [selectedActionId, setSelectedActionId] = useState<string>("banquet");

  const jumpToMenuTab = (
    tab: "banquets" | "short" | "snacks" | "trays",
    targetId = "catering-menus"
  ) => {
    setWaiterBotOpen(false);
    window.dispatchEvent(new CustomEvent("select-menu-tab", { detail: tab }));
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${targetId}`;
    }
  };

  const actions: BotAction[] = [
    {
      id: "banquet",
      label: "Wedding & Grand Banquets (500–1,500+ Plates)",
      subtitle: "Basic ₹1.5L • Standard ₹2.3L • Platinum ₹2.75L",
      reply:
        "Shaadi aur grand receptions ke liye 500, 700 aur 1,000+ plate pure-veg packages available hain — aur 500+ plates par +10% extra food buffer bilkul FREE milta hai!",
      ctaLabel: "Open Quote & Live Buffet Studio",
      onCta: () => {
        setWaiterBotOpen(false);
        const calc = document.getElementById("catering-calculator");
        if (calc) calc.scrollIntoView({ behavior: "smooth" });
        else window.location.href = "/#catering-calculator";
      },
    },
    {
      id: "short",
      label: "Short Party Combos (15–100 Guests)",
      subtitle: "Fixed Combos ₹10,000 se ₹28,000 tak (10 Options)",
      reply:
        "Birthday, anniversary ya ghar ke function (15–100 guests) ke liye 10 special combinations available hain: ₹10k (15–25 pax), ₹18k (26–50), ₹23k (51–70) aur ₹28k (71–100).",
      ctaLabel: "View All 10 Short Menus",
      onCta: () => jumpToMenuTab("short"),
    },
    {
      id: "snacks",
      label: "Snacks & Hi-Tea (25–200 People)",
      subtitle: "25–50 Pax @ ₹250 • 50–200 Pax @ ₹200 + Free Water",
      reply:
        "Corporate events aur morning/evening hi-tea ke liye 5 crisp Snacks combinations hain (Idli/Wada, Upma/Vadapav, Paratha/Sandwich, Poha/Chana Rassa, Upavas) — Mineral Water Bottles complimentary!",
      ctaLabel: "Open Snacks Calculator",
      onCta: () => jumpToMenuTab("snacks"),
    },
    {
      id: "trays",
      label: "Box-Packed Executive Veg Trays (₹120–₹360)",
      subtitle: "9 Hygienic Variants: Special, Vardhadi, Diet & Upavas",
      reply:
        "Corporate meetings, poojas aur guest hospitality ke liye 9 individual sealed Box Trays ready hain (₹120 Executive se ₹360 Special Veg Tray tak).",
      ctaLabel: "Browse 9 Box Veg Trays",
      onCta: () => jumpToMenuTab("trays"),
    },
    {
      id: "date",
      label: "Direct Talk & Date Availability Check",
      subtitle: `WhatsApp Nikhil Sir (${BRAND_INFO.primaryPhone})`,
      reply: `Apne event ki date aur location (${selectedZone}, Nagpur) WhatsApp par share karein — hum turant availability aur customized quotation bhej denge.`,
      ctaLabel: "Chat on WhatsApp Now",
      onCta: () => {
        void dispatchWhatsAppLead({
          leadType: "waiter_bot",
          estimatedValue: 180000,
          zone: selectedZone,
          details: "Catering Concierge Direct Date Inquiry",
          source: "catering_concierge_bot",
          message: `Namaste *${BRAND_INFO.cateringBrandName}* (${BRAND_INFO.name}) / Nikhil Sir! 🙏\nMujhe Nagpur me catering booking / date availability check karni hai.\nArea: ${selectedZone}, Nagpur.`,
        });
      },
    },
  ];

  const activeAction =
    actions.find((a) => a.id === selectedActionId) ?? actions[0];

  return (
    <>
      {/* Desktop & Tablet Subtle Floating Concierge Pill */}
      <button
        type="button"
        onClick={() => setWaiterBotOpen(true)}
        className="hidden md:flex fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full border border-[#D6B06A]/45 bg-[#110806]/95 px-4 py-2.5 text-xs font-semibold text-[#E5C585] shadow-lg transition hover:border-[#D6B06A]"
      >
        <Bot className="h-4 w-4 text-[#D6B06A]" />
        <span>Catering Concierge</span>
      </button>

      <AnimatePresence>
        {waiterBotOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-end bg-black/60 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setWaiterBotOpen(false)}
          >
            <motion.div
              initial={{ y: 36, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 36, opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-3xl border border-[#D6B06A]/35 bg-[#170C09] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D6B06A]/20 bg-[#110806] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-gradient text-[#110806]">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#FAF6EE]">
                      {BRAND_INFO.cateringBrandName} Concierge
                    </h3>
                    <p className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
                      <Sparkles className="h-3 w-3" />
                      Instant Event Packages &amp; Quotes
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWaiterBotOpen(false)}
                  aria-label="Close Concierge"
                  className="rounded-full border border-white/15 p-1.5 text-[#FAF6EE]/70 hover:border-[#D6B06A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[75vh] space-y-4 overflow-y-auto p-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FAF6EE]/50">
                    What are you planning?
                  </p>
                  {actions.map((action) => {
                    const selected = action.id === activeAction.id;
                    return (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => setSelectedActionId(action.id)}
                        className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                          selected
                            ? "border-[#D6B06A] bg-[#D6B06A]/15"
                            : "border-white/10 bg-[#110806] hover:border-[#D6B06A]/45"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-[#FAF6EE]">
                            {action.label}
                          </p>
                          <p className="text-[11px] text-[#FAF6EE]/60">
                            {action.subtitle}
                          </p>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 ${
                            selected ? "text-[#D6B06A]" : "text-[#FAF6EE]/35"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-3 rounded-2xl border border-[#D6B06A]/30 bg-[#110806] p-4">
                  <p className="text-xs leading-relaxed text-[#FAF6EE]/90">
                    {activeAction.reply}
                  </p>
                  <button
                    type="button"
                    onClick={activeAction.onCta}
                    className="w-full rounded-full bg-gold-gradient py-3 text-xs font-bold text-[#110806] shadow-gold transition hover:brightness-105"
                  >
                    {activeAction.ctaLabel} →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
