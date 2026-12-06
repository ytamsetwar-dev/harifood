"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PauseCircle, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead } from "@/lib/whatsapp";

export function PauseMealModal() {
  const { pauseModalOpen, setPauseModalOpen, selectedZone } = useStore();
  const [subscriberName, setSubscriberName] = useState("");
  const [phone, setPhone] = useState("");
  const [mealToSkip, setMealToSkip] = useState<"Lunch" | "Dinner" | "Both Meals">(
    "Dinner"
  );
  const [pauseDate, setPauseDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [reason, setReason] = useState("Out of station / Hostel");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void dispatchWhatsAppLead({
      leadType: "pause_meal",
      customerName: subscriberName || undefined,
      phone: phone || undefined,
      zone: selectedZone,
      estimatedValue: 0,
      details: `Pause ${mealToSkip} on ${pauseDate} (${reason})`,
      source: "pause_meal_modal",
      message: `Namaste Hari Food Hospitality! 🙏\n*Tiffin Pause / Skip Request*\n• *Member:* ${subscriberName || "Monthly Subscriber"}\n• *Phone:* ${phone || "Same as WhatsApp"}\n• *Pause Meal:* ${mealToSkip}\n• *Date:* ${pauseDate}\n• *Zone:* ${selectedZone}\n• *Note:* ${reason}\nPlease carry forward / pause this meal.`,
    });
    setPauseModalOpen(false);
  };

  return (
    <AnimatePresence>
      {pauseModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setPauseModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="gold-shimmer-border w-full max-w-md rounded-3xl bg-obsidian-card p-6 text-ivory shadow-obsidian"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-saffron/20 text-saffron-light">
                  <PauseCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold">
                    Pause / Skip Meal
                  </h3>
                  <p className="text-xs text-ivory/60">
                    For PG &amp; Monthly Tiffin Subscribers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPauseModalOpen(false)}
                aria-label="Close Pause Modal"
                className="rounded-full border border-ivory/15 p-1.5 text-ivory/70"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ivory/70">
                  Subscriber Name
                </label>
                <input
                  type="text"
                  required
                  value={subscriberName}
                  onChange={(e) => setSubscriberName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ivory/70">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ivory/70">
                    Date
                  </label>
                  <input
                    type="date"
                    value={pauseDate}
                    onChange={(e) => setPauseDate(e.target.value)}
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-ivory/70">
                  Meal to Skip
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Lunch", "Dinner", "Both Meals"] as const).map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setMealToSkip(slot)}
                      className={`rounded-xl border py-2 text-xs font-semibold transition ${
                        mealToSkip === slot
                          ? "border-gold bg-gold/20 text-gold-light"
                          : "border-ivory/15 bg-obsidian text-ivory/70"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-ivory/70">
                  Reason (Optional)
                </label>
                <input
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gold-gradient py-3 text-xs font-bold text-obsidian shadow-gold"
              >
                Send Pause Alert on WhatsApp →
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
