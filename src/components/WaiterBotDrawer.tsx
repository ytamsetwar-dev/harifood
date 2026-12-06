"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronRight, Sparkles, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

interface BotAction {
  id: string;
  label: string;
  hinglish: string;
  reply: string;
  ctaLabel: string;
  onCta: () => void;
}

export function WaiterBotDrawer() {
  const {
    waiterBotOpen,
    setWaiterBotOpen,
    kitchenSettings,
    selectedZone,
    setPauseModalOpen,
  } = useStore();
  const [selectedActionId, setSelectedActionId] = useState<string>("tiffin");

  const actions: BotAction[] = [
    {
      id: "tiffin",
      label: "Aaj Ka Tiffin Menu & Order",
      hinglish: "Today's Sabzi, Roti & Thali Box (₹80 / ₹120)",
      reply: `Aaj ka special: "${kitchenSettings.todaySpecialTitle}". Standard Veg Thali ${formatINR(kitchenSettings.standardThaliPrice)} & Deluxe Paneer Thali ${formatINR(kitchenSettings.deluxeThaliPrice)} pure sunflower oil aur fresh chakki atta rotis ke saath ready hai!`,
      ctaLabel: "Order Today's Tiffin on WhatsApp",
      onCta: () => {
        void dispatchWhatsAppLead({
          leadType: "waiter_bot",
          estimatedValue: kitchenSettings.standardThaliPrice,
          zone: selectedZone,
          details: `Waiter Bot: Aaj Ka Tiffin Order (${kitchenSettings.todaySpecialTitle})`,
          source: "waiter_bot",
          message: `Namaste Hari Food Hospitality! 🙏\nDigital Waiter Bot se order:\n• *Aaj Ka Tiffin:* ${kitchenSettings.todaySpecialTitle}\n• *Zone:* ${selectedZone}\nPlease confirm Lunch/Dinner slot.`,
        });
      },
    },
    {
      id: "pg",
      label: "PG / Hostel Monthly Plan & ₹99 Trial",
      hinglish: "1-Time ₹2,200/mo • 2-Time ₹4,000/mo",
      reply: `Students & PG members ke liye First-Time Trial Meal sirf ${formatINR(kitchenSettings.trialThaliPrice)} mein! Monthly 1-Time Plan (${formatINR(kitchenSettings.pgOneTimePrice)}/mo) aur 2-Time Full Plan (${formatINR(kitchenSettings.pgTwoTimePrice)}/mo) mein flexible meal pause bhi milta hai.`,
      ctaLabel: "Book ₹99 Trial / PG Plan",
      onCta: () => {
        void dispatchWhatsAppLead({
          leadType: "waiter_bot",
          estimatedValue: kitchenSettings.trialThaliPrice,
          zone: selectedZone,
          details: "Waiter Bot: PG Monthly Plan & ₹99 Trial Inquiry",
          source: "waiter_bot",
          message: `Namaste! 🙏 Mujhe PG / Hostel Monthly Plan aur *₹${kitchenSettings.trialThaliPrice} Trial Meal* ki details chahiye.\nArea: ${selectedZone}, Nagpur.`,
        });
      },
    },
    {
      id: "catering",
      label: "25–1000 Plates Catering Quote",
      hinglish: "Basic, Standard & Platinum Wedding / Office Packages",
      reply:
        "Shaadi, Birthday ya Corporate Event ke liye Basic (₹1.5L/500 plates), Standard (₹2.3L/500 plates) aur Platinum (₹2.75L/500 plates) packages available hain — aur 500/1000 plates par 10% extra food buffer FREE!",
      ctaLabel: "Open Catering Calculator",
      onCta: () => {
        setWaiterBotOpen(false);
        document
          .getElementById("catering-calculator")
          ?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "delivery",
      label: "Dighori & Nearby Delivery Check",
      hinglish: "Sarvashree Nagar, Hudkeshwar, Umred Rd, Besa",
      reply: `Hum Sarvashree Nagar, Dighori Naka, Hudkeshwar Road, Umred Road, Narsala, Besa, Manewada aur Sakardara mein hot delivery karte hain. Aapka current selected zone: ${selectedZone}.`,
      ctaLabel: "Check Delivery Slots",
      onCta: () => {
        setWaiterBotOpen(false);
        document.getElementById("zones")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "pause",
      label: "Pause Today's Tiffin (Subscribers)",
      hinglish: "1-tap skip alert so your meal credit stays safe",
      reply:
        "Agar aap aaj bahar hain ya fast hai, toh 1 tap mein apna aaj ka Lunch ya Dinner pause karein — WhatsApp par kitchen ko instant update mil jayega.",
      ctaLabel: "Open Pause / Skip Modal",
      onCta: () => {
        setWaiterBotOpen(false);
        setPauseModalOpen(true);
      },
    },
  ];

  const activeAction =
    actions.find((a) => a.id === selectedActionId) ?? actions[0];

  return (
    <>
      {/* Desktop & Tablet Floating Concierge Launcher */}
      <button
        type="button"
        onClick={() => setWaiterBotOpen(true)}
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full border border-gold/60 bg-obsidian px-4 py-3 text-xs font-bold text-gold-light shadow-gold transition hover:scale-105"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gold-gradient text-obsidian">
          <Bot className="h-4 w-4" />
        </span>
        <span className="pr-1">Digital Waiter Bot</span>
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
              className="gold-shimmer-border w-full max-w-md overflow-hidden rounded-3xl bg-obsidian-card shadow-obsidian"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gold/20 bg-obsidian p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-gradient text-obsidian">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-ivory">
                      Hari Digital Waiter Bot
                    </h3>
                    <p className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
                      <Sparkles className="h-3 w-3" />
                      English &amp; Hinglish Instant Concierge
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWaiterBotOpen(false)}
                  aria-label="Close Digital Waiter Bot"
                  className="rounded-full border border-ivory/15 p-1.5 text-ivory/75 hover:border-gold"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Options */}
              <div className="space-y-3 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ivory/55">
                  Namaste! Kaise madad kar sakta hoon?
                </p>

                <div className="space-y-2">
                  {actions.map((act) => {
                    const active = act.id === selectedActionId;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setSelectedActionId(act.id)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                          active
                            ? "border-gold bg-gold/15 text-ivory"
                            : "border-ivory/10 bg-obsidian-soft text-ivory/80 hover:border-gold/40"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold">{act.label}</p>
                          <p className="text-[10px] text-ivory/55">
                            {act.hinglish}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-gold" />
                      </button>
                    );
                  })}
                </div>

                {/* Reply Bubble */}
                <div className="rounded-2xl border border-gold/30 bg-obsidian p-4">
                  <p className="text-xs leading-relaxed text-ivory/90">
                    {activeAction.reply}
                  </p>
                  <button
                    type="button"
                    onClick={activeAction.onCta}
                    className="mt-3 w-full rounded-full bg-gold-gradient py-2.5 text-xs font-bold text-obsidian shadow-gold transition hover:brightness-110"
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
