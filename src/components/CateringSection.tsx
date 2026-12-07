"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Calculator,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Crown,
  FileDown,
  Flame,
  LayoutGrid,
  MapPin,
  PackageCheck,
  RotateCcw,
  Sparkles,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { BRAND_INFO, CATERING_PACKAGES, CateringPackage } from "@/data/menuData";
import {
  CATERING_CUSTOM_MENUS,
  CateringDishCategory,
  CateringTierId,
} from "@/data/cateringCustomMenu";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";
import { generateCateringProposalPDF } from "@/lib/pdfProposal";
import { useStore } from "@/context/StoreContext";

const EVENT_TYPES = [
  "Wedding / Reception",
  "Birthday Party",
  "Corporate / Govt Meeting",
  "Small Get-Together",
];

interface LiveBuffetStall {
  id: string;
  station: string;
  label: string;
  sub: string;
  addonPerPlate: number;
  staffCount: number;
  sqft: number;
  core?: boolean;
}

const BUFFET_FLOOR_STALLS: LiveBuffetStall[] = [
  {
    id: "welcome-bar",
    station: "Zone 01 • Entry",
    label: "Welcome Drink & Soup Bar",
    sub: "Blue Lagoon / Mint Mojito + Sweet Corn",
    addonPerPlate: 0,
    staffCount: 2,
    sqft: 55,
    core: true,
  },
  {
    id: "live-chaat",
    station: "Zone 02 • Live Crowd",
    label: "Live Chaat & Pani Puri",
    sub: "Dahi Puri, Tikki Chaat & Mint Water",
    addonPerPlate: 28,
    staffCount: 2,
    sqft: 70,
  },
  {
    id: "live-dosa",
    station: "Zone 03 • Hot Tawa",
    label: "Live Benne & Masala Dosa",
    sub: "Crisp butter dosa live on iron tawa",
    addonPerPlate: 32,
    staffCount: 2,
    sqft: 65,
  },
  {
    id: "chafing-main",
    station: "Zone 04 • Center Stage",
    label: "Royal Hammered-Brass Main Line",
    sub: "Paneer, Veg, Dal Makhani, Pulao & Bar",
    addonPerPlate: 0,
    staffCount: 5,
    sqft: 180,
    core: true,
  },
  {
    id: "live-roti",
    station: "Zone 05 • Hot Breads",
    label: "Live Chakki Fulka & Tandoor",
    sub: "Piping hot butter fulkas & baby naan",
    addonPerPlate: 0,
    staffCount: 2,
    sqft: 65,
    core: true,
  },
  {
    id: "dessert-paan",
    station: "Zone 06 • Grand Finale",
    label: "Hot Gulab Jamun & Paan Bar",
    sub: "Kesar Gulab Jamun + Ice Cream / Banarasi Paan",
    addonPerPlate: 24,
    staffCount: 2,
    sqft: 60,
  },
];

const TASTING_BOX_DISHES = [
  "Shahi Paneer Gravy",
  "Dal Makhani",
  "Paneer Tikka / Crispy Veg",
  "Benne Masala Dosa",
  "Saffron Jeera Pulao",
  "4 Butter Chakki Fulkas",
  "Hot Kesar Gulab Jamun",
  "Dry Veg Seasonal",
];

const TASTING_SLOTS = [
  "This Saturday • 1 PM",
  "This Saturday • 7:30 PM",
  "This Sunday • 1 PM",
];

function estimateCateringBudget(tier: CateringTierId, plates: number): number {
  if (tier === "small") {
    return plates * 260;
  }
  const pkg = CATERING_PACKAGES.find((p) => p.id === tier);
  if (!pkg) return plates * 300;

  if (plates === 500) return pkg.prices[500];
  if (plates === 700) return pkg.prices[700];
  if (plates === 1000) return pkg.prices[1000];

  if (plates < 500) {
    const perPlate500 = pkg.prices[500] / 500;
    return Math.round(plates * perPlate500 * 1.06);
  }
  if (plates < 700) {
    const t = (plates - 500) / 200;
    return Math.round(pkg.prices[500] + t * (pkg.prices[700] - pkg.prices[500]));
  }
  if (plates < 1000) {
    const t = (plates - 700) / 300;
    return Math.round(
      pkg.prices[700] + t * (pkg.prices[1000] - pkg.prices[700])
    );
  }
  const perPlate1000 = pkg.prices[1000] / 1000;
  return Math.round(plates * perPlate1000);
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

function PackageTierCard({
  pkg,
  onSelectInCalculator,
}: {
  pkg: CateringPackage;
  onSelectInCalculator: (tier: CateringTierId) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isPlatinum = pkg.id === "platinum";

  return (
    <Tilt3DCard
      maxTilt={6}
      className={`gold-shimmer-border flex flex-col justify-between rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 ${
        isPlatinum
          ? "relative bg-gradient-to-b from-[#3E130D] via-[#270B08] to-[#1A0705] shadow-gold lg:-translate-y-2"
          : "bg-[#260B08]"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
              isPlatinum
                ? "bg-gold-gradient text-obsidian shadow-gold"
                : "border border-gold/35 bg-gold/10 text-gold-light"
            }`}
          >
            <Crown className="h-3 w-3" />
            {pkg.tierBadge}
          </span>
          <span className="text-[11px] font-semibold text-emerald-400">
            100% Pure Veg
          </span>
        </div>

        <h3 className="mt-3.5 font-display text-2xl font-bold text-ivory sm:text-3xl">
          {pkg.name}
        </h3>
        <p className="mt-0.5 text-xs text-ivory/65 line-clamp-1">
          {pkg.tagline}
        </p>

        {/* Exact Brochure 500 / 700 / 1000 Plate Pricing */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-gold/25 bg-[#1B0705] p-3 text-center">
          <div>
            <span className="block text-[10px] font-semibold uppercase text-ivory/55">
              500 Plates
            </span>
            <span className="mt-0.5 block font-display text-sm font-bold text-gold-light sm:text-base">
              {formatINR(pkg.prices[500])}
            </span>
          </div>
          <div className="border-x border-gold/20 px-1">
            <span className="block text-[10px] font-semibold uppercase text-ivory/55">
              700 Plates
            </span>
            <span className="mt-0.5 block font-display text-sm font-bold text-gold-light sm:text-base">
              {formatINR(pkg.prices[700])}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase text-ivory/55">
              1000 Plates
            </span>
            <span className="mt-0.5 block font-display text-sm font-bold text-gold-light sm:text-base">
              {formatINR(pkg.prices[1000])}
            </span>
          </div>
        </div>

        {/* Scannable Visual Category Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {pkg.categories.map((cat) => (
            <span
              key={cat.title}
              className="rounded-full border border-gold/20 bg-[#1D0806] px-2.5 py-1 text-[10.5px] font-semibold text-ivory/80"
            >
              {cat.title}
            </span>
          ))}
        </div>

        {expanded && (
          <div className="mt-3 max-h-52 space-y-2 overflow-y-auto pr-1">
            {pkg.categories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-xl border border-gold/15 bg-[#1D0806]/90 px-3 py-2"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
                  {cat.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-ivory/75">
                  {cat.items}
                </p>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gold-light hover:underline"
        >
          {expanded ? (
            <>
              Hide full dish list <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              Peek {pkg.categories.length} menu courses{" "}
              <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelectInCalculator(pkg.id)}
        className="mt-5 w-full rounded-xl bg-gold-gradient py-3 text-xs font-bold text-obsidian shadow-gold transition hover:brightness-110"
      >
        Customize &amp; Design Buffet ↓
      </button>
    </Tilt3DCard>
  );
}

export function CateringSection() {
  const { selectedZone, bookedDates, showToast } = useStore();
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [tier, setTier] = useState<CateringTierId>("standard");
  const [plates, setPlates] = useState<number>(500);
  const [eventDate, setEventDate] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [venueArea, setVenueArea] = useState<string>("Dighori / Sarvashree Nagar, Nagpur");
  const [showDishCustomizer, setShowDishCustomizer] = useState<boolean>(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);

  // Interactive Buffet & Live Stall Floor Visualizer State
  const [activeStalls, setActiveStalls] = useState<string[]>([
    "welcome-bar",
    "live-chaat",
    "chafing-main",
    "live-roti",
    "dessert-paan",
  ]);

  // Royal Tasting Box (₹399 — Adjusted 100% on Booking) State
  const [tastingPicks, setTastingPicks] = useState<string[]>([
    "Shahi Paneer Gravy",
    "Dal Makhani",
    "Paneer Tikka / Crispy Veg",
    "Saffron Jeera Pulao",
    "4 Butter Chakki Fulkas",
    "Hot Kesar Gulab Jamun",
  ]);
  const [tastingSlot, setTastingSlot] = useState<string>(TASTING_SLOTS[0]);
  const [tastingName, setTastingName] = useState<string>("");

  const [selectedDishMap, setSelectedDishMap] = useState<
    Record<string, Set<string>>
  >(() => buildInitialSelections("standard"));

  useEffect(() => {
    setSelectedDishMap(buildInitialSelections(tier));
  }, [tier]);

  const stallAddonsTotal = useMemo(() => {
    const extraPerPlate = BUFFET_FLOOR_STALLS.filter(
      (s) => !s.core && activeStalls.includes(s.id)
    ).reduce((acc, s) => acc + s.addonPerPlate, 0);
    return extraPerPlate * plates;
  }, [activeStalls, plates]);

  const estimatedBudget = useMemo(
    () => estimateCateringBudget(tier, plates) + stallAddonsTotal,
    [tier, plates, stallAddonsTotal]
  );

  const floorMetrics = useMemo(() => {
    const selectedObjects = BUFFET_FLOOR_STALLS.filter((s) =>
      activeStalls.includes(s.id)
    );
    const counters = selectedObjects.length;
    const staff =
      selectedObjects.reduce((a, b) => a + b.staffCount, 0) +
      Math.max(2, Math.floor(plates / 120));
    const sqft =
      selectedObjects.reduce((a, b) => a + b.sqft, 0) +
      Math.round(plates * 1.15);
    const freeBufferPlates = plates >= 500 ? Math.round(plates * 0.1) : 0;
    return { counters, staff, sqft, freeBufferPlates };
  }, [activeStalls, plates]);

  const toggleStall = (stall: LiveBuffetStall) => {
    if (stall.core) return;
    setActiveStalls((prev) =>
      prev.includes(stall.id)
        ? prev.filter((id) => id !== stall.id)
        : [...prev, stall.id]
    );
  };

  const toggleTastingDish = (dish: string) => {
    setTastingPicks((prev) => {
      if (prev.includes(dish)) {
        return prev.length > 2 ? prev.filter((d) => d !== dish) : prev;
      }
      if (prev.length >= 6) {
        return [...prev.slice(1), dish];
      }
      return [...prev, dish];
    });
  };

  const handleBookTastingBox = () => {
    void dispatchWhatsAppLead({
      leadType: "catering",
      customerName: tastingName.trim() || undefined,
      zone: selectedZone,
      estimatedValue: 399,
      details: `Royal Tasting Box ₹399 • ${tastingSlot} • ${tastingPicks.join(", ")}`,
      source: "royal_tasting_box_funnel",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* / Nikhil Sir! 🙏\nI want to book the *₹399 Royal Tasting Box at Home* (100% Adjustable on Final Event Booking):\n• *Guest:* ${tastingName.trim() || "Family Host"}\n• *Slot:* ${tastingSlot}\n• *Zone:* ${selectedZone}, Nagpur\n• *Est. Future Event:* ${plates} Plates (${tierLabel})\n• *Selected 6 Sample Dishes:* ${tastingPicks.join(", ")}\n\nPlease confirm dispatch timing!`,
    });
  };

  const hasBufferBonus = plates >= 500;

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
        if (picked.length > 0) {
          cats.push({ title: cat.title, dishes: picked });
        }
      }
      return {
        totalAvailableDishes: avail,
        totalSelectedDishes: sel,
        selectedCategories: cats,
      };
    }, [tierTemplate, selectedDishMap]);

  // Live Event Date Availability Check
  const dateStatus = useMemo(() => {
    if (!eventDate) return null;
    const match = bookedDates.find((d) => d.eventDate === eventDate);
    if (match?.status === "booked") {
      return {
        type: "booked" as const,
        label: "Fully Booked",
        message: `Date Fully Booked — Contact ${BRAND_INFO.primaryPhone} for Waitlist or Alternate Slot`,
      };
    }
    if (match?.status === "limited") {
      return {
        type: "limited" as const,
        label: "High Demand Date",
        message:
          "High Demand Date — Only 1 Catering Slot Remaining. Lock with 50% Advance!",
      };
    }
    return {
      type: "available" as const,
      label: "Date Available",
      message: "Date Available — Reserve Now Before Slot Fills",
    };
  }, [eventDate, bookedDates]);

  const toggleDish = (categoryTitle: string, dish: string) => {
    setSelectedDishMap((prev) => {
      const next = { ...prev };
      const currentSet = new Set(next[categoryTitle] ?? []);
      if (currentSet.has(dish)) {
        currentSet.delete(dish);
      } else {
        currentSet.add(dish);
      }
      next[categoryTitle] = currentSet;
      return next;
    });
  };

  const handleSelectFromCard = (selected: CateringTierId) => {
    setTier(selected);
    if (selected !== "small" && plates < 200) {
      setPlates(500);
    }
    setShowDishCustomizer(true);
    const el = document.getElementById("catering-calculator");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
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
    const bufferNote = hasBufferBonus
      ? `10% complimentary extra food buffer (+${floorMetrics.freeBufferPlates} plates free)`
      : "Standard custom batch preparation";

    const chosenStallNames = BUFFET_FLOOR_STALLS.filter((s) =>
      activeStalls.includes(s.id)
    )
      .map((s) => s.label)
      .join(", ");

    const menuSummary = selectedCategories
      .slice(0, 8)
      .map((c) => `• *${c.title}:* ${c.dishes.join(", ")}`)
      .join("\n");

    const extraCatNote =
      selectedCategories.length > 8
        ? `\n(+ ${selectedCategories.length - 8} more categories included in PDF proposal)`
        : "";

    void dispatchWhatsAppLead({
      leadType: "catering",
      customerName: customerName || undefined,
      zone: venueArea || selectedZone,
      estimatedValue: estimatedBudget,
      details: `${tierLabel} • ${plates} Plates • ${floorMetrics.counters} Live Counters • ${eventType}`,
      source: "catering_custom_menu_builder",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* (${BRAND_INFO.name}) / Nikhil Sir! 🙏\nI designed a Live Buffet & Menu Proposal:\n• *Client:* ${customerName || "Guest"}\n• *Event:* ${eventType}\n• *Package:* ${tierLabel}\n• *Guest Count:* ${plates} Plates\n• *Live Stalls (${floorMetrics.counters}):* ${chosenStallNames}\n• *Floor Need:* ~${floorMetrics.sqft} sq.ft (${floorMetrics.staff} Uniformed Staff)\n• *Date:* ${eventDate || "To be finalized"} (${dateStatus?.label || "Check availability"})\n• *Venue / Area:* ${venueArea || selectedZone}\n• *Estimated Total:* ${formatINR(estimatedBudget)}\n• *Selected Dishes (${totalSelectedDishes}):*\n${menuSummary}${extraCatNote}\n\n• *Bonus:* ${bufferNote}\nPlease confirm tasting & booking slot.`,
    });
  };

  return (
    <section
      id="catering"
      className="relative bg-gradient-to-b from-[#F8ECDA] via-[#EED7B4] to-[#E2BE8E] text-bronze"
    >
      <HeritageFrieze />
      <div className="mx-auto w-full max-w-[1520px] px-4 py-20 sm:px-8 lg:px-12 sm:py-28 space-y-14">
        {/* Header + Grand Banquet Visual */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-terracotta">
              {BRAND_INFO.cateringBrandName} • Nagpur Events
            </p>
            <h2 className="font-display text-3xl font-bold text-bronze sm:text-4xl lg:text-5xl">
              Royal Catering{" "}
              <span className="text-terracotta italic font-semibold">
                (25 – 1,500+ Plates)
              </span>
            </h2>
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold text-bronze">
              <span className="rounded-full bg-white/75 px-3 py-1 border border-bronze/20">
                100% Pure Veg
              </span>
              <span className="rounded-full bg-white/75 px-3 py-1 border border-bronze/20">
                +10% Extra Food Free (500+ Plates)
              </span>
              <span className="rounded-full bg-terracotta px-3 py-1 text-ivory">
                Managed by {BRAND_INFO.managingDirector}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="gold-shimmer-border relative overflow-hidden rounded-3xl">
              <div className="aspect-[16/9]">
                <img
                  src="/images/grand-catering.jpg"
                  alt="Hari Om Catering Grand Pure-Veg Banquet Setup"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="font-serif text-base font-bold text-ivory">
                    500 &amp; 1000 Plate Orders: +10% Food Buffer
                  </span>
                  <span className="rounded-full bg-emerald-herb px-2.5 py-0.5 text-[10px] font-bold text-ivory">
                    Complimentary
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Exact Brochure Tier Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CATERING_PACKAGES.map((pkg) => (
            <PackageTierCard
              key={pkg.id}
              pkg={pkg}
              onSelectInCalculator={handleSelectFromCard}
            />
          ))}
        </div>

        {/* UNIQUE NAGPUR FEATURE: Interactive Buffet & Live Stall Visualizer + ₹399 Royal Tasting Box Funnel */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Buffet & Live Stall Floor Visualizer */}
          <div
            id="catering-visualizer"
            className="lg:col-span-7 rounded-[2rem] border border-gold/45 bg-gradient-to-br from-[#2B0C08] to-[#170604] p-5 sm:p-7 text-ivory shadow-obsidian"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 pb-3.5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-saffron-light">
                  <LayoutGrid className="h-3.5 w-3.5" />
                  First in Nagpur • Live Floor Blueprint
                </span>
                <h3 className="mt-0.5 font-display text-2xl font-bold text-ivory">
                  Interactive Buffet &amp; Stall Designer
                </h3>
              </div>
              <span className="rounded-full border border-gold/45 bg-gold/15 px-3 py-1 text-xs font-bold text-gold-light">
                {plates} Guests Active
              </span>
            </div>

            {/* Live Venue Telemetry */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-xl border border-gold/20 bg-obsidian/80 p-3">
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-ivory/50">
                  Live Counters
                </p>
                <p className="mt-0.5 font-display text-xl font-bold text-gold-light">
                  {floorMetrics.counters} Stalls
                </p>
              </div>
              <div className="rounded-xl border border-gold/20 bg-obsidian/80 p-3">
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-ivory/50">
                  Service Staff
                </p>
                <p className="mt-0.5 font-display text-xl font-bold text-ivory">
                  {floorMetrics.staff} Crew
                </p>
              </div>
              <div className="rounded-xl border border-gold/20 bg-obsidian/80 p-3">
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-ivory/50">
                  Venue Space
                </p>
                <p className="mt-0.5 font-display text-xl font-bold text-saffron-light">
                  ~{floorMetrics.sqft} sq.ft
                </p>
              </div>
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-herb/20 p-3">
                <p className="text-[9.5px] font-bold uppercase tracking-wider text-emerald-300">
                  Free Buffer
                </p>
                <p className="mt-0.5 font-display text-xl font-bold text-emerald-200">
                  {floorMetrics.freeBufferPlates > 0
                    ? `+${floorMetrics.freeBufferPlates} Plates`
                    : "At 500+"}
                </p>
              </div>
            </div>

            {/* Clickable 6-Zone Counter Grid */}
            <p className="mt-4 text-[11px] font-semibold text-sandstone-light/80">
              Tap optional live counters below to add/swap on your wedding/event setup:
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {BUFFET_FLOOR_STALLS.map((stall) => {
                const isActive = activeStalls.includes(stall.id);
                return (
                  <button
                    key={stall.id}
                    type="button"
                    onClick={() => toggleStall(stall)}
                    className={`group flex items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition ${
                      isActive
                        ? "border-gold bg-gradient-to-br from-gold/20 to-[#200906] shadow-[0_8px_24px_rgba(200,157,84,0.16)]"
                        : "border-ivory/10 bg-obsidian/55 opacity-60 hover:opacity-100 hover:border-gold/40"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-[9.5px] font-bold uppercase tracking-widest text-saffron-light">
                        {stall.station}
                      </span>
                      <p className="mt-0.5 font-serif text-base font-bold text-ivory">
                        {stall.label}
                      </p>
                      <p className="text-[10.5px] text-sandstone-light/70 line-clamp-1">
                        {stall.sub}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          isActive
                            ? "border-gold bg-gold text-obsidian"
                            : "border-ivory/30"
                        }`}
                      >
                        {isActive && <Check className="h-3 w-3" />}
                      </span>
                      <span className="text-[9.5px] font-bold text-gold-light">
                        {stall.core
                          ? "Included"
                          : stall.addonPerPlate > 0
                            ? `+₹${stall.addonPerPlate}/pl`
                            : "Live"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Book ₹399 Royal Tasting Box at Home Funnel */}
          <div
            id="tasting-box"
            className="lg:col-span-5 flex flex-col justify-between rounded-[2rem] border-2 border-gold/55 bg-gradient-to-b from-[#3A140C] via-[#220A06] to-[#160504] p-5 sm:p-7 text-ivory shadow-gold"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-herb/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300 border border-emerald-400/35">
                    <Flame className="h-3 w-3" />
                    Taste Before Booking
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ivory sm:text-3xl">
                    Royal Tasting Box
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="block font-display text-3xl font-bold text-gold-light">
                    ₹399
                  </span>
                  <span className="block text-[9.5px] font-bold uppercase tracking-wider text-emerald-300">
                    100% Adjustable*
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-gold/25 bg-obsidian/70 px-3 py-2 text-[11px] font-semibold text-sandstone-light">
                Pick any <strong className="text-gold-light">6 sample dishes</strong> delivered hot to your home — ₹399 adjusted in final event bill!
              </div>

              {/* 6-Dish Selector Pills */}
              <div className="flex flex-wrap gap-1.5">
                {TASTING_BOX_DISHES.map((dish) => {
                  const picked = tastingPicks.includes(dish);
                  return (
                    <button
                      key={dish}
                      type="button"
                      onClick={() => toggleTastingDish(dish)}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                        picked
                          ? "border-gold bg-gold text-obsidian shadow-sm"
                          : "border-ivory/15 bg-obsidian text-ivory/75 hover:border-gold/50"
                      }`}
                    >
                      {picked && <Check className="h-3 w-3" />}
                      {dish}
                    </button>
                  );
                })}
              </div>

              {/* Slot & Name */}
              <div className="space-y-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-ivory/60">
                  Select Tasting Slot ({tastingPicks.length}/6 picked)
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {TASTING_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTastingSlot(slot)}
                      className={`rounded-xl border px-2 py-2 text-[10px] font-bold transition ${
                        tastingSlot === slot
                          ? "border-saffron bg-saffron/20 text-ivory"
                          : "border-ivory/12 bg-obsidian text-ivory/65"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                value={tastingName}
                onChange={(e) => setTastingName(e.target.value)}
                placeholder="Your Name / Family Event (Optional)"
                className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2 text-xs text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleBookTastingBox}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-[1.01]"
            >
              <PackageCheck className="h-4 w-4" />
              Book ₹399 Royal Tasting Box →
            </button>
          </div>
        </div>

        {/* Interactive Build Your Catering Menu & Branded PDF Proposal Builder */}
        <div
          id="catering-calculator"
          className="overflow-hidden rounded-[2rem] border border-gold/45 bg-gradient-to-br from-[#3A110C] via-[#270B08] to-[#1A0705] shadow-obsidian text-ivory"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Concierge Controls & Dish Customizer */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              <div className="border-b border-gold/15 pb-4">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-saffron-light">
                  <Calculator className="h-4 w-4" />
                  Build Your Catering Menu &amp; PDF Proposal
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-ivory sm:text-3xl">
                  Customize Dishes, Check Date &amp; Download Quote
                </h3>
              </div>

              {/* 1. Event Occasion */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-ivory/60">
                  1. Event Occasion
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {EVENT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEventType(type)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        eventType === type
                          ? "border-gold bg-gold text-obsidian shadow-sm"
                          : "border-ivory/12 bg-obsidian text-ivory/75 hover:border-gold/45"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Package Tier */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-ivory/60">
                  2. Culinary Package Tier
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    {
                      id: "small" as const,
                      label: "Small Event",
                      sub: "25–100 Plates",
                    },
                    {
                      id: "basic" as const,
                      label: "Basic",
                      sub: "From ₹1.5L",
                    },
                    {
                      id: "standard" as const,
                      label: "Standard",
                      sub: "From ₹2.3L",
                    },
                    {
                      id: "platinum" as const,
                      label: "Platinum",
                      sub: "From ₹2.75L",
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setTier(opt.id);
                        if (opt.id === "small" && plates > 150) setPlates(75);
                        if (opt.id !== "small" && plates < 150) setPlates(500);
                      }}
                      className={`rounded-xl border p-3 text-left transition ${
                        tier === opt.id
                          ? "border-saffron bg-saffron/15 text-ivory shadow-sm"
                          : "border-ivory/12 bg-obsidian text-ivory/75 hover:border-gold/45"
                      }`}
                    >
                      <p className="text-xs font-bold">{opt.label}</p>
                      <p className="mt-0.5 text-[10px] text-gold-light">
                        {opt.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Guest Stepper & Slider */}
              <div className="space-y-3 rounded-2xl border border-ivory/10 bg-obsidian p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ivory/65">
                    <Users className="h-3.5 w-3.5 text-gold" />
                    3. Guest Count (Plates)
                  </label>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPlates((p) => Math.max(25, p - 25))}
                      className="rounded-lg border border-ivory/15 px-2.5 py-1 text-xs font-bold text-ivory hover:border-gold"
                    >
                      -25
                    </button>
                    <span className="min-w-[88px] rounded-full bg-gold px-3 py-1 text-center text-xs font-bold text-obsidian">
                      {plates} Plates
                    </span>
                    <button
                      type="button"
                      onClick={() => setPlates((p) => Math.min(1500, p + 25))}
                      className="rounded-lg border border-ivory/15 px-2.5 py-1 text-xs font-bold text-ivory hover:border-gold"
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
                  className="w-full accent-[#C89D54] cursor-pointer"
                />

                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  {[50, 100, 300, 500, 700, 1000, 1200].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setPlates(preset);
                        if (preset <= 100) setTier("small");
                        else if (tier === "small") setTier("standard");
                      }}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition ${
                        plates === preset
                          ? "bg-gold/25 text-gold-light border border-gold/50"
                          : "bg-obsidian-card text-ivory/55 hover:text-ivory"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Customer Name, Venue & Live Availability Event Date */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ivory/70">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Suresh Patil"
                    className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2.5 text-xs text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-ivory/70">
                    Venue / Area in Nagpur
                  </label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold/70" />
                    <input
                      type="text"
                      value={venueArea}
                      onChange={(e) => setVenueArea(e.target.value)}
                      placeholder="Lawn / Hall / Locality"
                      className="w-full rounded-xl border border-ivory/15 bg-obsidian py-2.5 pl-8 pr-3 text-xs text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-ivory/70">
                    Event Date (Live Check)
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gold/70" />
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-xl border border-ivory/15 bg-obsidian py-2.5 pl-8 pr-3 text-xs text-ivory focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Live Date Availability & Urgency Banner */}
              {dateStatus && (
                <div
                  className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs font-semibold ${
                    dateStatus.type === "booked"
                      ? "border-red-400/50 bg-red-950/60 text-red-200"
                      : dateStatus.type === "limited"
                        ? "border-saffron/60 bg-saffron/20 text-saffron-light"
                        : "border-emerald-400/45 bg-emerald-herb/25 text-emerald-200"
                  }`}
                >
                  {dateStatus.type === "booked" ? (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                  ) : dateStatus.type === "limited" ? (
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron-light" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  )}
                  <span>{dateStatus.message}</span>
                </div>
              )}

              {/* 5. Interactive Dish Customizer Accordion */}
              <div className="rounded-2xl border border-gold/25 bg-obsidian/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setShowDishCustomizer((prev) => !prev)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-light"
                  >
                    <UtensilsCrossed className="h-4 w-4 text-saffron-light" />
                    <span>
                      Customize Menu Dishes ({totalSelectedDishes}/
                      {totalAvailableDishes} Selected)
                    </span>
                    {showDishCustomizer ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedDishMap(buildInitialSelections(tier))
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-ivory/15 px-2.5 py-1 text-[10px] font-semibold text-ivory/70 hover:border-gold hover:text-gold-light"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset All
                  </button>
                </div>

                {showDishCustomizer && (
                  <div className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
                    {tierTemplate.map((cat) => {
                      const activeSet =
                        selectedDishMap[cat.title] ?? new Set<string>();
                      return (
                        <div
                          key={cat.title}
                          className="rounded-xl border border-ivory/10 bg-[#1B0907] p-3"
                        >
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-gold-light">
                              {cat.title}
                            </span>
                            <span className="text-[10px] text-ivory/55">
                              {activeSet.size}/{cat.dishes.length} selected
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cat.dishes.map((dish) => {
                              const checked = activeSet.has(dish);
                              return (
                                <button
                                  key={dish}
                                  type="button"
                                  onClick={() => toggleDish(cat.title, dish)}
                                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                                    checked
                                      ? "border-gold/60 bg-gold/20 text-ivory"
                                      : "border-ivory/10 bg-obsidian text-ivory/45 line-through"
                                  }`}
                                >
                                  <span
                                    className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                                      checked
                                        ? "bg-gold text-obsidian"
                                        : "border border-ivory/25"
                                    }`}
                                  >
                                    {checked && <Check className="h-2.5 w-2.5" />}
                                  </span>
                                  <span>{dish}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Right Banquet Estimate Folio + Branded PDF + WhatsApp Dispatch */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t border-gold/25 bg-[#1B0705] p-6 sm:p-8 lg:border-l lg:border-t-0">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-dashed border-gold/25 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                      Executive Banquet Proposal
                    </span>
                    <h4 className="font-serif text-xl font-bold text-ivory">
                      {eventType}
                    </h4>
                  </div>
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-bold text-gold-light">
                    {plates} Plates
                  </span>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-wider text-ivory/50">
                    Estimated Catering Budget
                  </span>
                  <p className="mt-1 font-display text-4xl font-bold text-gold-light sm:text-5xl">
                    {formatINR(estimatedBudget)}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-ivory/75">
                    <span className="rounded-lg bg-obsidian-card px-2.5 py-1 border border-ivory/10">
                      ~{formatINR(Math.round(estimatedBudget / plates))} / plate
                    </span>
                    <span className="rounded-lg bg-obsidian-card px-2.5 py-1 border border-ivory/10">
                      50% Booking Advance:{" "}
                      <strong className="text-gold-light">
                        {formatINR(Math.round(estimatedBudget * 0.5))}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Custom Menu Tally */}
                <div className="rounded-2xl border border-gold/20 bg-obsidian/70 p-4 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-ivory/65">Selected Package</span>
                    <span className="font-bold text-gold-light">{tierLabel}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ivory/65">Custom Dishes Chosen</span>
                    <span className="font-bold text-ivory">
                      {totalSelectedDishes} dishes across{" "}
                      {selectedCategories.length} categories
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ivory/65">Event Date Status</span>
                    <span className="font-bold text-emerald-300">
                      {dateStatus?.label || "Select date to verify"}
                    </span>
                  </div>
                </div>

                {hasBufferBonus && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-400/35 bg-emerald-herb/20 p-3.5 text-xs text-emerald-200">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      <strong>+10% Complimentary Extra Food Buffer</strong>{" "}
                      included automatically on 500–1000+ plate bookings!
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 border-t border-dashed border-gold/20 pt-3 text-[11px] font-semibold text-ivory/75">
                  <span className="inline-flex items-center gap-1 rounded-full bg-obsidian px-2.5 py-1 border border-gold/20">
                    <CheckCircle2 className="h-3 w-3 text-gold" />
                    50% Booking Advance
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-obsidian px-2.5 py-1 border border-gold/20">
                    <CheckCircle2 className="h-3 w-3 text-gold" />
                    +10% Buffer Free (500+)
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  disabled={isGeneratingPdf || totalSelectedDishes === 0}
                  onClick={() => void handleDownloadPDF()}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-obsidian py-3.5 text-xs font-bold text-gold-light transition hover:bg-gold/15 disabled:opacity-50"
                >
                  <FileDown className="h-4 w-4" />
                  {isGeneratingPdf
                    ? "Generating Branded PDF..."
                    : "Download Custom Menu Proposal (PDF)"}
                </button>

                <button
                  type="button"
                  onClick={handleSendCateringQuote}
                  className="w-full rounded-full bg-gold-gradient py-4 text-sm font-bold text-obsidian shadow-gold transition hover:scale-[1.01]"
                >
                  Send Custom Menu to Nikhil Sir on WhatsApp →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Heritage3DCaravanBorder />
      <HeritageFrieze flip />
    </section>
  );
}
