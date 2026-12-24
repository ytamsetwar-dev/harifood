"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileDown,
  MapPin,
  PackageCheck,
  RotateCcw,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { BRAND_INFO, CATERING_PACKAGES } from "@/data/menuData";
import {
  CATERING_CUSTOM_MENUS,
  CateringDishCategory,
  CateringTierId,
} from "@/data/cateringCustomMenu";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";
import { generateCateringProposalPDF } from "@/lib/pdfProposal";
import { useStore } from "@/context/StoreContext";

const EVENT_TYPES = [
  "Wedding / Reception",
  "Birthday Party",
  "Corporate Event",
  "Family / Pooja",
];

const BUFFET_STALLS = [
  { id: "welcome-bar", label: "Welcome Drink Bar", addon: 0, crew: 2, sqft: 55, core: true },
  { id: "chafing-main", label: "Brass Chafing Line", addon: 0, crew: 5, sqft: 180, core: true },
  { id: "live-roti", label: "Live Fulka & Tandoor", addon: 0, crew: 2, sqft: 65, core: true },
  { id: "live-chaat", label: "Live Chaat Stall", addon: 28, crew: 2, sqft: 70 },
  { id: "live-dosa", label: "Live Dosa Tawa", addon: 32, crew: 2, sqft: 65 },
  { id: "dessert-paan", label: "Gulab Jamun & Paan", addon: 24, crew: 2, sqft: 60 },
];

const TASTING_DISHES = [
  "Shahi Paneer",
  "Dal Makhani",
  "Crispy Starter",
  "Benne Dosa",
  "Jeera Pulao",
  "Butter Fulkas",
  "Gulab Jamun",
];

const TASTING_SLOTS = [
  "Sat • 1:00 PM",
  "Sat • 7:30 PM",
  "Sun • 1:00 PM",
];

function estimateCateringBudget(tier: CateringTierId, plates: number): number {
  if (tier === "small") return plates * 260;
  const pkg = CATERING_PACKAGES.find((p) => p.id === tier);
  if (!pkg) return plates * 300;
  if (plates === 500) return pkg.prices[500];
  if (plates === 700) return pkg.prices[700];
  if (plates === 1000) return pkg.prices[1000];
  if (plates < 500) return Math.round(plates * (pkg.prices[500] / 500) * 1.06);
  if (plates < 700) {
    const t = (plates - 500) / 200;
    return Math.round(pkg.prices[500] + t * (pkg.prices[700] - pkg.prices[500]));
  }
  if (plates < 1000) {
    const t = (plates - 700) / 300;
    return Math.round(pkg.prices[700] + t * (pkg.prices[1000] - pkg.prices[700]));
  }
  return Math.round(plates * (pkg.prices[1000] / 1000));
}

function buildInitialSelections(
  tier: CateringTierId
): Record<string, Set<string>> {
  const map: Record<string, Set<string>> = {};
  for (const cat of CATERING_CUSTOM_MENUS[tier]) {
    map[cat.title] = new Set(cat.dishes);
  }
  return map;
}

export function CateringSection() {
  const { selectedZone, bookedDates, showToast } = useStore();
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [tier, setTier] = useState<CateringTierId>("standard");
  const [plates, setPlates] = useState<number>(500);
  const [eventDate, setEventDate] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [venueArea, setVenueArea] = useState<string>("");

  // Optional clean accordions so screen never looks overloaded
  const [showDishCustomizer, setShowDishCustomizer] = useState<boolean>(false);
  const [showTastingBox, setShowTastingBox] = useState<boolean>(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);

  const [activeStalls, setActiveStalls] = useState<string[]>([
    "welcome-bar",
    "chafing-main",
    "live-roti",
    "live-chaat",
  ]);
  const [selectedDishMap, setSelectedDishMap] = useState<
    Record<string, Set<string>>
  >(() => buildInitialSelections("standard"));

  // ₹399 Royal Tasting Box
  const [tastingPicks, setTastingPicks] = useState<string[]>([
    "Shahi Paneer",
    "Dal Makhani",
    "Crispy Starter",
    "Jeera Pulao",
    "Butter Fulkas",
    "Gulab Jamun",
  ]);
  const [tastingSlot, setTastingSlot] = useState<string>(TASTING_SLOTS[0]);

  useEffect(() => {
    setSelectedDishMap(buildInitialSelections(tier));
  }, [tier]);

  // Listen to package clicks from Menu Showcase cleanly
  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<CateringTierId>;
      if (custom.detail) {
        setTier(custom.detail);
        if (custom.detail !== "small" && plates < 200) setPlates(500);
      }
    };
    window.addEventListener("select-catering-tier", handler);
    return () => window.removeEventListener("select-catering-tier", handler);
  }, [plates]);

  const stallAddonTotal = useMemo(() => {
    const perPlate = BUFFET_STALLS.filter(
      (s) => !s.core && activeStalls.includes(s.id)
    ).reduce((acc, s) => acc + s.addon, 0);
    return perPlate * plates;
  }, [activeStalls, plates]);

  const estimatedBudget = useMemo(
    () => estimateCateringBudget(tier, plates) + stallAddonTotal,
    [tier, plates, stallAddonTotal]
  );

  const floorMetrics = useMemo(() => {
    const activeObjs = BUFFET_STALLS.filter((s) => activeStalls.includes(s.id));
    const counters = activeObjs.length;
    const crew =
      activeObjs.reduce((a, b) => a + b.crew, 0) +
      Math.max(2, Math.floor(plates / 120));
    const sqft =
      activeObjs.reduce((a, b) => a + b.sqft, 0) + Math.round(plates * 1.15);
    const bufferPlates = plates >= 500 ? Math.round(plates * 0.1) : 0;
    return { counters, crew, sqft, bufferPlates };
  }, [activeStalls, plates]);

  const tierLabel =
    tier === "small"
      ? "Small Event (25–100 Plates)"
      : CATERING_PACKAGES.find((p) => p.id === tier)?.name ?? "Standard Package";

  const tierTemplate = CATERING_CUSTOM_MENUS[tier];

  const { totalAvailableDishes, totalSelectedDishes, selectedCategories } =
    useMemo(() => {
      let avail = 0;
      let sel = 0;
      const cats: CateringDishCategory[] = [];
      for (const cat of tierTemplate) {
        avail += cat.dishes.length;
        const set = selectedDishMap[cat.title] ?? new Set<string>();
        const picked = cat.dishes.filter((d) => set.has(d));
        sel += picked.length;
        if (picked.length > 0) cats.push({ title: cat.title, dishes: picked });
      }
      return {
        totalAvailableDishes: avail,
        totalSelectedDishes: sel,
        selectedCategories: cats,
      };
    }, [tierTemplate, selectedDishMap]);

  const dateStatus = useMemo(() => {
    if (!eventDate) return null;
    const match = bookedDates.find((d) => d.eventDate === eventDate);
    if (match?.status === "booked") {
      return {
        type: "booked" as const,
        label: "Booked — Call for Waitlist",
        message: `Date Fully Booked — Call ${BRAND_INFO.primaryPhone} for alternate slot`,
      };
    }
    if (match?.status === "limited") {
      return {
        type: "limited" as const,
        label: "1 Slot Left",
        message: "High Demand Date — Lock with 50% advance soon.",
      };
    }
    return {
      type: "available" as const,
      label: "Available",
      message: "Date Available for Booking in Nagpur.",
    };
  }, [eventDate, bookedDates]);

  const toggleStall = (stallId: string, isCore?: boolean) => {
    if (isCore) return;
    setActiveStalls((prev) =>
      prev.includes(stallId)
        ? prev.filter((id) => id !== stallId)
        : [...prev, stallId]
    );
  };

  const toggleDish = (categoryTitle: string, dish: string) => {
    setSelectedDishMap((prev) => {
      const next = { ...prev };
      const currentSet = new Set(next[categoryTitle] ?? []);
      if (currentSet.has(dish)) currentSet.delete(dish);
      else currentSet.add(dish);
      next[categoryTitle] = currentSet;
      return next;
    });
  };

  const toggleTastingDish = (dish: string) => {
    setTastingPicks((prev) => {
      if (prev.includes(dish)) return prev.length > 2 ? prev.filter((d) => d !== dish) : prev;
      return prev.length >= 6 ? [...prev.slice(1), dish] : [...prev, dish];
    });
  };

  const handleDownloadPDF = async () => {
    setIsGeneratingPdf(true);
    try {
      await generateCateringProposalPDF({
        customerName: customerName.trim() || "Valued Guest",
        eventType,
        eventDate: eventDate || "To be finalized",
        venueArea: venueArea.trim() || `${selectedZone}, Nagpur`,
        tierLabel,
        plates,
        estimatedBudget,
        availabilityLabel: dateStatus?.label || "Inquiry",
        selectedCategories,
      });
      showToast("Branded PDF Catering Proposal downloaded!");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleSendCateringQuote = () => {
    const stallNames = BUFFET_STALLS.filter((s) =>
      activeStalls.includes(s.id)
    )
      .map((s) => s.label)
      .join(", ");
    const menuSummary = selectedCategories
      .slice(0, 8)
      .map((c) => `• *${c.title}:* ${c.dishes.join(", ")}`)
      .join("\n");

    void dispatchWhatsAppLead({
      leadType: "catering",
      customerName: customerName.trim() || undefined,
      zone: venueArea.trim() || selectedZone,
      estimatedValue: estimatedBudget,
      details: `${tierLabel} • ${plates} Plates • ${floorMetrics.counters} Stalls • ${eventType}`,
      source: "catering_custom_menu_builder",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* (${BRAND_INFO.name}) / Nikhil Sir! 🙏\nCatering Event Quote Request:\n• *Client:* ${customerName || "Guest"}\n• *Event:* ${eventType}\n• *Package:* ${tierLabel}\n• *Guests:* ${plates} Plates\n• *Live Stalls (${floorMetrics.counters}):* ${stallNames}\n• *Space / Staff:* ~${floorMetrics.sqft} sq.ft (${floorMetrics.crew} Staff)\n• *Date:* ${eventDate || "To finalize"} (${dateStatus?.label || "Check"})\n• *Venue:* ${venueArea || selectedZone}, Nagpur\n• *Est. Total:* ${formatINR(estimatedBudget)}\n${floorMetrics.bufferPlates > 0 ? `• *Free Buffer:* +${floorMetrics.bufferPlates} Extra Plates Included\n` : ""}• *Selected Dishes (${totalSelectedDishes}):*\n${menuSummary}`,
    });
  };

  const handleBookTastingBox = () => {
    void dispatchWhatsAppLead({
      leadType: "catering",
      customerName: customerName.trim() || undefined,
      zone: venueArea.trim() || selectedZone,
      estimatedValue: 399,
      details: `Royal Tasting Box ₹399 • ${tastingSlot} • ${tastingPicks.join(", ")}`,
      source: "royal_tasting_box_funnel",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* / Nikhil Sir! 🙏\nI want to book the *₹399 Royal Tasting Box at Home* (100% Adjustable in Event Bill):\n• *Host:* ${customerName || "Family Guest"}\n• *Slot:* ${tastingSlot}\n• *Area:* ${venueArea || selectedZone}, Nagpur\n• *6 Sample Dishes:* ${tastingPicks.join(", ")}`,
    });
  };

  return (
    <section
      id="catering-calculator"
      className="bg-[#0C0A09] text-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C9A050]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C9A050]">
              Instant Event Quote &amp; Proposal Studio
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold text-[#FAF8F4] sm:text-4xl lg:text-5xl">
              Estimate Your Celebration
            </h2>
          </div>
          <p className="text-xs text-[#FAF8F4]/60">
            50% Advance • +10% Extra Buffer Free on 500+ Plates
          </p>
        </div>

        {/* Clean Split Event Studio */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Concierge Controls */}
          <div className="lg:col-span-7 space-y-6 rounded-2xl border border-[#C9A050]/20 bg-[#151210] p-6 sm:p-8">
            {/* Occasion & Package Row */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#FAF8F4]/55">
                  Occasion
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {EVENT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition ${
                        eventType === type
                          ? "border-[#C9A050] bg-[#C9A050] text-[#0C0A09] font-bold"
                          : "border-white/10 bg-[#0C0A09] text-[#FAF8F4]/75 hover:border-[#C9A050]/45"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#FAF8F4]/55">
                  Package Tier
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: "small" as const, label: "Small (25–100)" },
                    { id: "basic" as const, label: "Basic (₹1.5L+)" },
                    { id: "standard" as const, label: "Standard (₹2.3L+)" },
                    { id: "platinum" as const, label: "Platinum (₹2.75L+)" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setTier(opt.id);
                        if (opt.id === "small" && plates > 150) setPlates(75);
                        if (opt.id !== "small" && plates < 150) setPlates(500);
                      }}
                      className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition ${
                        tier === opt.id
                          ? "border-[#C9A050] bg-[#C9A050] text-[#0C0A09] font-bold"
                          : "border-white/10 bg-[#0C0A09] text-[#FAF8F4]/75 hover:border-[#C9A050]/45"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Guest Count Slider */}
            <div className="space-y-3 border-y border-white/10 py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#FAF8F4]/55">
                  Expected Guests (Plates)
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPlates((p) => Math.max(25, p - 25))}
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-bold hover:border-[#C9A050]"
                  >
                    -25
                  </button>
                  <span className="min-w-[88px] rounded-full bg-[#C9A050] px-3 py-1 text-center text-xs font-bold text-[#0C0A09]">
                    {plates} Plates
                  </span>
                  <button
                    type="button"
                    onClick={() => setPlates((p) => Math.min(1500, p + 25))}
                    className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-bold hover:border-[#C9A050]"
                  >
                    +25
                  </button>
                </div>
              </div>

              <input
                type="range"
                min={25}
                max={1500}
                step={25}
                value={plates}
                onChange={(e) => setPlates(Number(e.target.value))}
                className="w-full accent-[#C9A050] cursor-pointer"
              />
            </div>

            {/* Clean Live Counters Selector Chips */}
            <div id="catering-visualizer" className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FAF8F4]/55">
                  Buffet Setup &amp; Live Stalls ({floorMetrics.counters} Active)
                </span>
                <span className="text-[11px] text-[#C9A050]">
                  {floorMetrics.crew} Staff • ~{floorMetrics.sqft} sq.ft
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {BUFFET_STALLS.map((stall) => {
                  const active = activeStalls.includes(stall.id);
                  return (
                    <button
                      key={stall.id}
                      type="button"
                      onClick={() => toggleStall(stall.id, stall.core)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-[#C9A050] bg-[#C9A050]/15 text-[#E5C585]"
                          : "border-white/15 bg-[#0C0A09] text-[#FAF8F4]/55 hover:border-white/35"
                      }`}
                    >
                      {active && <Check className="h-3 w-3 text-[#C9A050]" />}
                      <span>{stall.label}</span>
                      {!stall.core && (
                        <span className="text-[10px] opacity-75">
                          (+₹{stall.addon})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Client Inputs + Live Date Check */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name"
                className="rounded-xl border border-white/15 bg-[#0C0A09] px-3.5 py-2.5 text-xs text-[#FAF8F4] placeholder:text-[#FAF8F4]/40 focus:border-[#C9A050] focus:outline-none"
              />
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#C9A050]/70" />
                <input
                  type="text"
                  value={venueArea}
                  onChange={(e) => setVenueArea(e.target.value)}
                  placeholder="Hall / Nagpur Locality"
                  className="w-full rounded-xl border border-white/15 bg-[#0C0A09] py-2.5 pl-8 pr-3 text-xs text-[#FAF8F4] placeholder:text-[#FAF8F4]/40 focus:border-[#C9A050] focus:outline-none"
                />
              </div>
              <div className="relative">
                <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#C9A050]/70" />
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0C0A09] py-2.5 pl-8 pr-3 text-xs text-[#FAF8F4] focus:border-[#C9A050] focus:outline-none"
                />
              </div>
            </div>

            {dateStatus && (
              <div
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  dateStatus.type === "booked"
                    ? "border-red-400/40 bg-red-950/50 text-red-200"
                    : dateStatus.type === "limited"
                      ? "border-amber-400/40 bg-amber-950/40 text-amber-200"
                      : "border-emerald-400/35 bg-emerald-950/35 text-emerald-200"
                }`}
              >
                {dateStatus.type === "booked" ? (
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                ) : dateStatus.type === "limited" ? (
                  <Clock className="h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                )}
                <span>{dateStatus.message}</span>
              </div>
            )}

            {/* Clean Expandable Toggles for Dish Customizer & ₹399 Tasting Box */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setShowDishCustomizer((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A050] hover:underline"
                >
                  <UtensilsCrossed className="h-3.5 w-3.5" />
                  <span>
                    Customize Dishes ({totalSelectedDishes}/
                    {totalAvailableDishes})
                  </span>
                  {showDishCustomizer ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowTastingBox((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:underline"
                >
                  <PackageCheck className="h-3.5 w-3.5" />
                  <span>
                    Book ₹399 Home Tasting Box (100% Adjustable)
                  </span>
                  {showTastingBox ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {showDishCustomizer && (
                <div className="max-h-72 space-y-3 overflow-y-auto rounded-xl border border-white/10 bg-[#0C0A09] p-4">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedDishMap(buildInitialSelections(tier))
                      }
                      className="inline-flex items-center gap-1 text-[11px] text-[#FAF8F4]/60 hover:text-[#C9A050]"
                    >
                      <RotateCcw className="h-3 w-3" /> Reset Dishes
                    </button>
                  </div>
                  {tierTemplate.map((cat) => {
                    const activeSet =
                      selectedDishMap[cat.title] ?? new Set<string>();
                    return (
                      <div key={cat.title} className="space-y-1.5">
                        <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#C9A050]">
                          {cat.title}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {cat.dishes.map((dish) => {
                            const checked = activeSet.has(dish);
                            return (
                              <button
                                key={dish}
                                type="button"
                                onClick={() => toggleDish(cat.title, dish)}
                                className={`rounded-full border px-2.5 py-1 text-[11px] transition ${
                                  checked
                                    ? "border-[#C9A050]/55 bg-[#C9A050]/15 text-[#FAF8F4]"
                                    : "border-white/10 text-[#FAF8F4]/35 line-through"
                                }`}
                              >
                                {dish}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {showTastingBox && (
                <div
                  id="tasting-box"
                  className="space-y-3 rounded-xl border border-emerald-400/25 bg-[#0C0A09] p-4"
                >
                  <p className="text-xs text-[#FAF8F4]/80">
                    Pick any <strong>6 signature dishes</strong> — ₹399 is
                    100% adjusted when you book your event.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {TASTING_DISHES.map((dish) => {
                      const picked = tastingPicks.includes(dish);
                      return (
                        <button
                          key={dish}
                          type="button"
                          onClick={() => toggleTastingDish(dish)}
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                            picked
                              ? "border-emerald-400 bg-emerald-400/20 text-emerald-200"
                              : "border-white/15 text-[#FAF8F4]/65"
                          }`}
                        >
                          {dish}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex gap-1.5">
                      {TASTING_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTastingSlot(slot)}
                          className={`rounded-lg border px-2.5 py-1 text-[10.5px] font-semibold ${
                            tastingSlot === slot
                              ? "border-[#C9A050] bg-[#C9A050] text-[#0C0A09]"
                              : "border-white/15 text-[#FAF8F4]/65"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleBookTastingBox}
                      className="rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      Book ₹399 Tasting Box →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Calm Proposal Folio */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#C9A050]/25 bg-[#151210] p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9A050]">
                    Estimated Proposal
                  </span>
                  <h3 className="mt-0.5 font-serif text-xl font-bold text-[#FAF8F4]">
                    {eventType} • {tierLabel}
                  </h3>
                </div>
                <span className="rounded-full border border-[#C9A050]/40 px-3 py-1 text-xs font-semibold text-[#E5C585]">
                  {plates} Plates
                </span>
              </div>

              <div>
                <p className="font-display text-4xl font-bold text-[#E5C585] sm:text-5xl">
                  {formatINR(estimatedBudget)}
                </p>
                <p className="mt-2 text-xs text-[#FAF8F4]/65">
                  ~{formatINR(Math.round(estimatedBudget / plates))} / plate •{" "}
                  50% Advance: {formatINR(Math.round(estimatedBudget * 0.5))}
                </p>
              </div>

              {/* Interactive Guest Experience Meter */}
              {(() => {
                const expScore = Math.min(
                  100,
                  (tier === "platinum"
                    ? 84
                    : tier === "standard"
                      ? 76
                      : tier === "basic"
                        ? 68
                        : 62) +
                    Math.min(10, activeStalls.length * 2) +
                    (plates >= 500 ? 6 : 0)
                );
                const expLabel =
                  expScore >= 92
                    ? "Royal VIP Experience"
                    : expScore >= 82
                      ? "Grand Feast Setup"
                      : "Classic Celebration";
                return (
                  <div className="rounded-xl border border-[#C9A050]/25 bg-[#0C0A09] p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold uppercase tracking-wider text-[#FAF8F4]/65">
                        Guest Experience Meter
                      </span>
                      <span className="font-bold text-[#E5C585]">
                        {expScore}% • {expLabel}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gold-gradient transition-all duration-500"
                        style={{ width: `${expScore}%` }}
                      />
                    </div>
                  </div>
                );
              })()}

              <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                <div className="flex justify-between py-2.5">
                  <span className="text-[#FAF8F4]/60">Active Counters</span>
                  <span className="font-semibold">
                    {floorMetrics.counters} Live Stalls ({floorMetrics.crew}{" "}
                    Staff)
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#FAF8F4]/60">Recommended Space</span>
                  <span className="font-semibold">
                    ~{floorMetrics.sqft} sq.ft
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#FAF8F4]/60">Custom Dishes</span>
                  <span className="font-semibold">
                    {totalSelectedDishes} across {selectedCategories.length}{" "}
                    courses
                  </span>
                </div>
              </div>

              {floorMetrics.bufferPlates > 0 && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-950/35 px-3.5 py-2.5 text-xs text-emerald-200">
                  <Sparkles className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Includes{" "}
                    <strong>
                      +{floorMetrics.bufferPlates} Complimentary Buffer Plates
                    </strong>{" "}
                    (10% extra free)
                  </span>
                </div>
              )}
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                disabled={isGeneratingPdf || totalSelectedDishes === 0}
                onClick={() => void handleDownloadPDF()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#C9A050]/50 py-3.5 text-xs font-bold text-[#E5C585] transition hover:bg-[#C9A050]/10 disabled:opacity-50"
              >
                <FileDown className="h-4 w-4" />
                {isGeneratingPdf
                  ? "Generating PDF..."
                  : "Download PDF Proposal"}
              </button>

              <button
                type="button"
                onClick={handleSendCateringQuote}
                className="w-full rounded-full bg-gold-gradient py-4 text-xs sm:text-sm font-bold text-[#0C0A09] shadow-gold transition hover:brightness-105"
              >
                Send Proposal to Nikhil Sir on WhatsApp →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
