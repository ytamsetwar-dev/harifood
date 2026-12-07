"use client";

import React, { useState } from "react";
import {
  Briefcase,
  CalendarDays,
  Check,
  Gift,
  Plus,
  Sparkles,
  Utensils,
} from "lucide-react";
import {
  BULK_CORPORATE_BOXES,
  THALI_ADDONS,
  TIFFIN_PLANS,
  TiffinPlan,
} from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

export function TiffinAndPlannerSection() {
  const { kitchenSettings, weeklyMenu, addToCart, selectedZone } = useStore();

  // Build-Your-Own Thali state
  const [selectedBaseId, setSelectedBaseId] = useState<string>("standard-thali");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [mealSlot, setMealSlot] = useState<"Lunch" | "Dinner">("Lunch");

  // Weekly planner active day
  const [activeDay, setActiveDay] = useState<string>(() => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return days[new Date().getDay()] || "Mon";
  });

  const getPlanPrice = (plan: TiffinPlan) => {
    if (plan.priceKey) {
      return Number(kitchenSettings[plan.priceKey] ?? plan.defaultPrice);
    }
    return plan.defaultPrice;
  };

  const basePlans = TIFFIN_PLANS.slice(0, 3);
  const selectedBasePlan =
    basePlans.find((p) => p.id === selectedBaseId) || basePlans[0];
  const basePrice = getPlanPrice(selectedBasePlan);
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = THALI_ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const customThaliTotal = basePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomThali = () => {
    const addonNames = selectedAddons
      .map((id) => THALI_ADDONS.find((a) => a.id === id)?.name)
      .filter(Boolean)
      .join(", ");

    const variantLabel = `${mealSlot}${addonNames ? ` + ${addonNames}` : ""}`;
    addToCart({
      key: `custom-${selectedBasePlan.id}-${mealSlot}-${selectedAddons.sort().join(",")}`,
      id: selectedBasePlan.id,
      name: selectedBasePlan.name,
      variantLabel,
      unitPrice: customThaliTotal,
      category: "Daily Thali",
      notes: addonNames || undefined,
    });
  };

  const handlePlanWhatsApp = (plan: TiffinPlan) => {
    const price = getPlanPrice(plan);
    void dispatchWhatsAppLead({
      leadType: "tiffin",
      estimatedValue: price,
      zone: selectedZone,
      details: `${plan.name} (${formatINR(price)} ${plan.unitLabel})`,
      source: "tiffin_plan_card",
      message: `Namaste Hari Food Hospitality! 🙏\nI want to inquire / book: *${plan.name}* (${formatINR(price)} ${plan.unitLabel}).\nDelivery Zone: ${selectedZone}\nPlease share next steps & slot timing.`,
    });
  };

  const handleBulkQuote = (box: (typeof BULK_CORPORATE_BOXES)[number]) => {
    void dispatchWhatsAppLead({
      leadType: "bulk_box",
      estimatedValue: box.estimatedBasePrice,
      zone: selectedZone,
      details: `${box.name} (${box.minQtyLabel})`,
      source: "bulk_corporate_card",
      message: `Namaste Hari Food Hospitality! 🙏\nI need an instant bulk quote for:\n*${box.name}* (${box.minQtyLabel})\nArea: ${selectedZone}\nPlease share per-box pricing & availability.`,
    });
  };

  const activeDayMenu =
    weeklyMenu.find((d) => d.dayKey === activeDay) || weeklyMenu[0];

  return (
    <section id="tiffin" className="relative bg-obsidian py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Daily Mega Kitchen Tiffin &amp; PG Mess
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ivory sm:text-4xl lg:text-5xl">
              Ghar Ka Khana,{" "}
              <span className="gold-text-gradient italic">Delivered Hot.</span>
            </h2>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full border border-gold/30 bg-obsidian-card px-3 py-1 text-gold-light">
                PG &amp; Hostel Monthly Plans
              </span>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-herb/20 px-3 py-1 text-emerald-300">
                ₹{kitchenSettings.trialThaliPrice} 1st Trial Meal
              </span>
              <span className="rounded-full border border-ivory/15 bg-obsidian-card px-3 py-1 text-ivory/80">
                1-Tap Meal Pause
              </span>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-herb/20 px-4 py-2 text-xs font-semibold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              Lunch: {kitchenSettings.lunchAvailable ? "Open" : "Closed"} •
              Dinner: {kitchenSettings.dinnerAvailable ? "Open" : "Closed"}
            </span>
          </div>
        </div>

        {/* 1. Daily Thali & PG Plans Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {TIFFIN_PLANS.map((plan) => {
            const livePrice = getPlanPrice(plan);
            const isMonthly = plan.id.startsWith("pg-");
            return (
              <Tilt3DCard
                key={plan.id}
                className={`gold-shimmer-border flex flex-col justify-between rounded-3xl p-6 ${
                  plan.featured
                    ? "bg-gradient-to-b from-[#1A1D24] to-obsidian-card shadow-gold"
                    : "bg-obsidian-card"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    {plan.badge && (
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          plan.featured
                            ? "bg-gold text-obsidian"
                            : "border border-gold/30 bg-gold/10 text-gold-light"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                    {plan.customizableNote && (
                      <span className="rounded-full border border-saffron/40 bg-saffron/10 px-2.5 py-0.5 text-[10px] font-semibold text-saffron-light">
                        {plan.customizableNote}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-bold text-ivory">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/65">
                    {plan.subtitle}
                  </p>

                  <div className="mt-4 flex items-baseline gap-2 border-y border-gold/15 py-3">
                    <span className="font-display text-3xl font-bold text-gold-light">
                      {formatINR(livePrice)}
                    </span>
                    <span className="text-xs text-ivory/60">
                      {plan.unitLabel}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {plan.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-ivory/80"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex gap-2">
                  {!isMonthly ? (
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          key: `${plan.id}-default`,
                          id: plan.id,
                          name: plan.name,
                          variantLabel: plan.unitLabel,
                          unitPrice: livePrice,
                          category: "Daily Thali",
                        })
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-gradient px-4 py-2.5 text-xs font-bold text-obsidian transition hover:brightness-110"
                    >
                      <Plus className="h-4 w-4" />
                      Add to Bag
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => handlePlanWhatsApp(plan)}
                    className={`${
                      isMonthly
                        ? "flex-1 bg-gold-gradient text-obsidian font-bold"
                        : "border border-gold/40 bg-obsidian-soft text-gold-light font-semibold hover:bg-gold/10"
                    } inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs transition`}
                  >
                    {isMonthly ? "Subscribe on WhatsApp" : "Quick Order"}
                  </button>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* 2. Chef's Custom Thali Counter (Unique Restaurant Order Ticket UI) */}
        <div className="overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-[#151820] via-obsidian-card to-obsidian shadow-obsidian">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Customizer Controls */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/15 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-saffron-light">
                    Made To Your Taste
                  </p>
                  <h3 className="mt-0.5 font-serif text-2xl font-bold text-ivory sm:text-3xl">
                    Craft Your Daily Thali Box
                  </h3>
                </div>

                {/* Slot Switch */}
                <div className="inline-flex rounded-full border border-gold/30 bg-obsidian p-1 text-xs">
                  {(["Lunch", "Dinner"] as const).map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setMealSlot(slot)}
                      className={`rounded-full px-4 py-1.5 font-bold transition ${
                        mealSlot === slot
                          ? "bg-gold text-obsidian"
                          : "text-ivory/70 hover:text-ivory"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 1: Base Selector */}
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ivory/55">
                  1. Select Base Platter
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {basePlans.map((plan) => {
                    const p = getPlanPrice(plan);
                    const active = selectedBaseId === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedBaseId(plan.id)}
                        className={`group rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-gold bg-gold/15 shadow-gold"
                            : "border-ivory/12 bg-obsidian hover:border-gold/45"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-2xl font-bold text-gold-light">
                            {formatINR(p)}
                          </span>
                          <span
                            className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                              active
                                ? "border-gold bg-gold text-obsidian"
                                : "border-ivory/30"
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5" />}
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-bold text-ivory">
                          {plan.name.replace(" Box", "")}
                        </p>
                        <p className="mt-0.5 text-[10px] text-ivory/55 line-clamp-2">
                          {plan.items.slice(0, 3).join(" • ")}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: 1-Tap Add-ons */}
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ivory/55">
                  2. Kitchen Extras &amp; Dietary Preferences
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {THALI_ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                          active
                            ? "border-saffron bg-saffron/15 text-ivory"
                            : "border-ivory/12 bg-obsidian text-ivory/75 hover:border-gold/40"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded border ${
                              active
                                ? "border-saffron bg-saffron text-obsidian"
                                : "border-ivory/30"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                          {addon.name}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-gold-light">
                          {addon.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Itemized Restaurant Kitchen Ticket */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t border-gold/20 bg-[#0E1117] p-6 sm:p-8 lg:border-l lg:border-t-0">
              <div>
                <div className="flex items-center justify-between border-b border-dashed border-gold/25 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                      Kitchen Order Ticket
                    </span>
                    <h4 className="font-serif text-xl font-bold text-ivory">
                      {mealSlot} Tiffin Summary
                    </h4>
                  </div>
                  <span className="rounded-full bg-emerald-herb/25 px-3 py-1 text-[10px] font-bold text-emerald-300">
                    100% Pure Veg
                  </span>
                </div>

                {/* Line Items */}
                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-ivory">
                    <span className="font-semibold">
                      1 × {selectedBasePlan.name}
                    </span>
                    <span className="font-mono font-bold text-gold-light">
                      {formatINR(basePrice)}
                    </span>
                  </div>

                  <p className="text-[11px] text-ivory/55 leading-relaxed">
                    Includes: {selectedBasePlan.items.join(", ")}
                  </p>

                  {selectedAddons.length > 0 ? (
                    <div className="space-y-1.5 border-t border-ivory/10 pt-2.5">
                      {selectedAddons.map((id) => {
                        const addon = THALI_ADDONS.find((a) => a.id === id);
                        if (!addon) return null;
                        return (
                          <div
                            key={addon.id}
                            className="flex items-center justify-between text-ivory/85"
                          >
                            <span>+ {addon.name}</span>
                            <span className="font-mono text-gold-light">
                              {addon.price > 0
                                ? formatINR(addon.price)
                                : "Free"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="border-t border-ivory/10 pt-2.5 text-[11px] italic text-ivory/45">
                      Standard homestyle spice &amp; prep selected
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-dashed border-gold/25 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ivory/60">
                    Total Per Box
                  </span>
                  <span className="font-display text-4xl font-bold text-gold-light">
                    {formatINR(customThaliTotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAddCustomThali}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-[1.01]"
                >
                  <Utensils className="h-4 w-4" />
                  Add {mealSlot} Box to Order Bag →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Monday–Sunday Weekly Tiffin Planner Grid */}
        <div className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                <CalendarDays className="h-3.5 w-3.5" />
                Monday–Sunday Weekly Tiffin Planner
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-ivory sm:text-3xl">
                7-Day Rotating Homestyle Menu
              </h3>
            </div>
            <p className="text-xs text-ivory/60">
              Live synced with Kitchen Admin (/admin)
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {weeklyMenu.map((day) => {
              const isActive = day.dayKey === activeDay;
              return (
                <button
                  key={day.dayKey}
                  type="button"
                  onClick={() => setActiveDay(day.dayKey)}
                  className={`shrink-0 rounded-2xl border px-4 py-2.5 text-xs font-bold transition ${
                    isActive
                      ? "border-gold bg-gold text-obsidian shadow-gold"
                      : "border-ivory/15 bg-obsidian-card text-ivory/75 hover:border-gold/40"
                  }`}
                >
                  {day.dayFull}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-gold/25 bg-obsidian-card p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-saffron/20 px-3 py-1 text-[11px] font-bold text-saffron-light">
                  {activeDayMenu.dayFull} • Lunch Menu
                </span>
                {activeDayMenu.specialNote && (
                  <span className="text-[11px] text-gold-light">
                    {activeDayMenu.specialNote}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ivory/90">
                {activeDayMenu.lunch}
              </p>
            </div>

            <div className="rounded-2xl border border-gold/25 bg-obsidian-card p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-herb/25 px-3 py-1 text-[11px] font-bold text-emerald-300">
                  {activeDayMenu.dayFull} • Dinner Menu
                </span>
                <span className="text-[11px] text-ivory/60">
                  Fresh Chakki Atta Fulkas
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ivory/90">
                {activeDayMenu.dinner}
              </p>
            </div>
          </div>
        </div>

        {/* 4. Bulk & Corporate Boxes (From Brochure) */}
        <div className="space-y-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              <Briefcase className="h-3.5 w-3.5" />
              Bulk Parcels, Corporate &amp; Festive Hampers
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold text-ivory sm:text-3xl">
              Bulk &amp; Corporate Boxes
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BULK_CORPORATE_BOXES.map((box) => (
              <Tilt3DCard
                key={box.id}
                className="flex flex-col justify-between rounded-2xl border border-gold/25 bg-obsidian-card p-5"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold text-gold-light">
                    <Gift className="h-3 w-3" />
                    {box.minQtyLabel}
                  </span>
                  <h4 className="mt-3 font-serif text-lg font-bold text-ivory">
                    {box.name}
                  </h4>
                  <p className="mt-1 text-[11px] font-semibold text-saffron-light">
                    {box.badge}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {box.highlights.slice(0, 2).map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-1.5 text-[11px] text-ivory/80"
                      >
                        <Check className="h-3 w-3 text-emerald-400 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleBulkQuote(box)}
                  className="mt-5 w-full rounded-xl border border-gold/40 bg-gold/10 py-2.5 text-xs font-bold text-gold-light transition hover:bg-gold hover:text-obsidian"
                >
                  Get Instant Bulk Quote →
                </button>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
