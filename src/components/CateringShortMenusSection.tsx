"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Droplets,
  Plus,
} from "lucide-react";
import {
  BOX_PACKED_TRAYS,
  BRAND_INFO,
  CATERING_PACKAGES,
  SHORT_MENU_OPTIONS,
  SHORT_MENU_SLABS,
  SNACKS_COMBO_OPTIONS,
  SNACKS_TIERS,
} from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

type MenuTab = "banquets" | "short" | "snacks" | "trays";

export function CateringShortMenusSection() {
  const { addToCart, selectedZone } = useStore();
  const [activeTab, setActiveTab] = useState<MenuTab>("banquets");
  const [expandedPkg, setExpandedPkg] = useState<string | null>(null);

  // Short Menu State
  const [selectedSlabId, setSelectedSlabId] = useState<string>(
    SHORT_MENU_SLABS[1].id
  );
  const [selectedComboNum, setSelectedComboNum] = useState<number>(1);

  // Snacks State (25-50 @ ₹250 | 50-200 @ ₹200)
  const [selectedSnacksTierId, setSelectedSnacksTierId] = useState<string>(
    SNACKS_TIERS[0].id
  );
  const [snacksGuests, setSnacksGuests] = useState<number>(40);
  const [selectedSnacksCombo, setSelectedSnacksCombo] = useState<number>(1);

  // Allow Hero & 3D Occasion Cards to switch active tab seamlessly
  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<MenuTab>;
      if (custom.detail) setActiveTab(custom.detail);
    };
    window.addEventListener("select-menu-tab", handler);
    return () => window.removeEventListener("select-menu-tab", handler);
  }, []);

  const activeSlab =
    SHORT_MENU_SLABS.find((s) => s.id === selectedSlabId) ??
    SHORT_MENU_SLABS[0];
  const activeCombo =
    SHORT_MENU_OPTIONS.find((o) => o.number === selectedComboNum) ??
    SHORT_MENU_OPTIONS[0];

  const activeSnacksTier =
    SNACKS_TIERS.find((t) => t.id === selectedSnacksTierId) ?? SNACKS_TIERS[0];
  const activeSnacksComboObj =
    SNACKS_COMBO_OPTIONS.find((o) => o.number === selectedSnacksCombo) ??
    SNACKS_COMBO_OPTIONS[0];
  const snacksTotal = snacksGuests * activeSnacksTier.ratePerPerson;

  const handleSelectSnacksTier = (tierId: string) => {
    setSelectedSnacksTierId(tierId);
    const tierObj = SNACKS_TIERS.find((t) => t.id === tierId);
    if (!tierObj) return;
    setSnacksGuests((prev) =>
      Math.min(tierObj.maxPeople, Math.max(tierObj.minPeople, prev))
    );
  };

  const handleJumpToCalculator = (tierId: "basic" | "standard" | "platinum") => {
    window.dispatchEvent(
      new CustomEvent("select-catering-tier", { detail: tierId })
    );
    document
      .getElementById("catering-calculator")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBookShortMenu = () => {
    void dispatchWhatsAppLead({
      leadType: "catering",
      zone: selectedZone,
      estimatedValue: activeSlab.price,
      details: `Short Party Menu • ${activeSlab.personsLabel} (${formatINR(activeSlab.price)}) • Option #${activeCombo.number}`,
      source: "short_menu_builder",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* / Nikhil Sir! 🙏\nI would like to book the *Short Menu Party Package*:\n• *Guests:* ${activeSlab.personsLabel} — *${formatINR(activeSlab.price)}/-*\n• *Option #${activeCombo.number}:* ${activeCombo.items}\n• *Area:* ${selectedZone}, Nagpur\nPlease confirm availability.`,
    });
  };

  const handleBookSnacksMenu = () => {
    void dispatchWhatsAppLead({
      leadType: "catering",
      zone: selectedZone,
      estimatedValue: snacksTotal,
      details: `Snacks Catering • ${snacksGuests} Pax (${activeSnacksTier.peopleLabel} @ ₹${activeSnacksTier.ratePerPerson}) • Option #${activeSnacksComboObj.number}`,
      source: "snacks_catering_builder",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* / Nikhil Sir! 🙏\nI would like to book *Snacks Catering*:\n• *Slab Rate:* ${activeSnacksTier.peopleLabel} @ *₹${activeSnacksTier.ratePerPerson}/person*\n• *Guests:* ${snacksGuests} People\n• *Estimated Total:* *${formatINR(snacksTotal)}/-*\n• *Option #${activeSnacksComboObj.number}:* ${activeSnacksComboObj.items}\n• *Complimentary:* Mineral Water Bottles Included\n• *Area:* ${selectedZone}, Nagpur`,
    });
  };

  return (
    <section
      id="catering-menus"
      className="bg-[#FAF6EE] text-[#1F1714] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Clean Header & Touch-Friendly Tab Pills */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#1F1714]/15 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#7C2D12]">
              Updated Catering Dishes Catalogue
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#1F1714] sm:text-5xl">
              Catering Packages &amp; Menus
            </h2>
          </div>

          <div
            role="tablist"
            className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {[
              { id: "banquets" as const, label: "Grand Banquets (500–1,000+)" },
              { id: "short" as const, label: "Short Menu (15–100 Pax)" },
              { id: "snacks" as const, label: "Snacks (₹200–₹250)" },
              { id: "trays" as const, label: "Box Veg Trays (9)" },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "border-[#140B08] bg-[#140B08] text-[#E5C585] shadow-md"
                      : "border-[#1F1714]/15 bg-white text-[#1F1714]/70 hover:border-[#7C2D12]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 60fps GPU 3D Tab Content Stage */}
        <div style={{ perspective: "1400px" }}>
          <AnimatePresence mode="wait">
            {/* TAB 1: GRAND BANQUETS (500 / 700 / 1000+ PLATES) */}
            {activeTab === "banquets" && (
              <motion.div
                key="banquets"
                initial={{ opacity: 0.45, y: 12, rotateX: 4 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0.45, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-3"
              >
                {CATERING_PACKAGES.map((pkg) => {
                  const isStandard = pkg.id === "standard";
                  const isOpen = expandedPkg === pkg.id;
                  return (
                    <div
                      key={pkg.id}
                      className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition duration-300 hover:-translate-y-1 ${
                        isStandard
                          ? "border-[#D6B06A] bg-[#140B08] text-[#FAF6EE] shadow-[0_24px_60px_rgba(20,10,6,0.18)]"
                          : "border-[#1F1714]/15 bg-white text-[#1F1714] shadow-[0_12px_32px_rgba(31,23,20,0.05)]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest">
                          <span
                            className={
                              isStandard ? "text-[#D6B06A]" : "text-[#7C2D12]"
                            }
                          >
                            {pkg.tierBadge}
                          </span>
                          <span className="text-emerald-600 font-semibold">
                            100% Pure Veg
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-bold">
                          {pkg.name}
                        </h3>
                        <p
                          className={`mt-1 text-xs ${
                            isStandard
                              ? "text-[#FAF6EE]/65"
                              : "text-[#1F1714]/65"
                          }`}
                        >
                          {pkg.tagline}
                        </p>

                        <div
                          className={`mt-6 divide-y border-y text-xs ${
                            isStandard
                              ? "divide-[#D6B06A]/15 border-[#D6B06A]/20"
                              : "divide-[#1F1714]/10 border-[#1F1714]/12"
                          }`}
                        >
                          {[500, 700, 1000].map((qty) => (
                            <div
                              key={qty}
                              className="flex items-center justify-between py-2.5"
                            >
                              <span
                                className={
                                  isStandard
                                    ? "text-[#FAF6EE]/75"
                                    : "text-[#1F1714]/70"
                                }
                              >
                                {qty} Plates Package
                              </span>
                              <span
                                className={`font-display text-base font-bold ${
                                  isStandard ? "text-[#E5C585]" : "text-[#1F1714]"
                                }`}
                              >
                                {formatINR(pkg.prices[qty as 500 | 700 | 1000])}
                              </span>
                            </div>
                          ))}
                        </div>

                        <p
                          className={`mt-4 text-xs leading-relaxed ${
                            isStandard
                              ? "text-[#FAF6EE]/75"
                              : "text-[#1F1714]/70"
                          }`}
                        >
                          Includes{" "}
                          <strong>{pkg.categories.length} full courses</strong>:{" "}
                          {pkg.categories
                            .slice(0, 6)
                            .map((c) => c.title)
                            .join(", ")}
                          {pkg.categories.length > 6 ? " & more." : "."}
                        </p>

                        {isOpen && (
                          <div
                            className={`mt-4 max-h-56 space-y-2.5 overflow-y-auto border-t pt-3 text-xs ${
                              isStandard
                                ? "border-[#D6B06A]/20 text-[#FAF6EE]/80"
                                : "border-[#1F1714]/10 text-[#1F1714]/80"
                            }`}
                          >
                            {pkg.categories.map((cat) => (
                              <div key={cat.title}>
                                <span
                                  className={`font-bold ${
                                    isStandard ? "text-[#D6B06A]" : "text-[#7C2D12]"
                                  }`}
                                >
                                  {cat.title}:{" "}
                                </span>
                                <span>{cat.items}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => setExpandedPkg(isOpen ? null : pkg.id)}
                          className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold hover:underline ${
                            isStandard ? "text-[#D6B06A]" : "text-[#7C2D12]"
                          }`}
                        >
                          {isOpen ? (
                            <>
                              Hide menu breakdown{" "}
                              <ChevronUp className="h-3.5 w-3.5" />
                            </>
                          ) : (
                            <>
                              View full {pkg.categories.length} course menu{" "}
                              <ChevronDown className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleJumpToCalculator(pkg.id)}
                        className={`mt-6 w-full rounded-full py-3 text-xs font-bold transition ${
                          isStandard
                            ? "bg-gold-gradient text-[#110806] shadow-gold hover:brightness-105"
                            : "border border-[#1F1714] bg-[#1F1714] text-[#FAF6EE] hover:bg-[#7C2D12] hover:border-[#7C2D12]"
                        }`}
                      >
                        Customize {pkg.name} &amp; PDF Quote →
                      </button>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {/* TAB 2: SHORT MENU (15–100 PERSON PARTY COMBOS) */}
            {activeTab === "short" && (
              <motion.div
                key="short"
                initial={{ opacity: 0.45, y: 12, rotateX: 4 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0.45, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {SHORT_MENU_SLABS.map((slab) => {
                    const selected = slab.id === selectedSlabId;
                    return (
                      <button
                        key={slab.id}
                        type="button"
                        onClick={() => setSelectedSlabId(slab.id)}
                        className={`rounded-2xl border p-5 text-left transition ${
                          selected
                            ? "border-[#140B08] bg-[#140B08] text-[#FAF6EE] shadow-lg"
                            : "border-[#1F1714]/15 bg-white text-[#1F1714] hover:border-[#7C2D12]"
                        }`}
                      >
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            selected ? "text-[#D6B06A]" : "text-[#7C2D12]"
                          }`}
                        >
                          {slab.personsLabel}
                        </span>
                        <p
                          className={`mt-2 font-display text-2xl font-bold sm:text-3xl ${
                            selected ? "text-[#E5C585]" : "text-[#1F1714]"
                          }`}
                        >
                          {formatINR(slab.price)}/-
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl border border-[#1F1714]/12 bg-white p-6 sm:p-8 shadow-sm">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#1F1714]/10 pb-4">
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#1F1714]">
                        Any One Combination of 10 Options
                      </h3>
                      <p className="text-xs text-[#1F1714]/60">
                        Ideal for birthdays, house events &amp; intimate dinners.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#7C2D12]">
                      {activeSlab.personsLabel} • {formatINR(activeSlab.price)}/-
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-8 gap-y-1 md:grid-cols-2">
                    {SHORT_MENU_OPTIONS.map((opt) => {
                      const chosen = opt.number === selectedComboNum;
                      return (
                        <button
                          key={opt.number}
                          type="button"
                          onClick={() => setSelectedComboNum(opt.number)}
                          className={`flex items-start justify-between gap-3 border-b border-[#1F1714]/10 py-3.5 px-2.5 text-left transition ${
                            chosen ? "bg-[#FAF6EE]" : "hover:bg-[#FAF6EE]/60"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 font-mono text-xs font-bold ${
                                chosen ? "text-[#7C2D12]" : "text-[#1F1714]/45"
                              }`}
                            >
                              {String(opt.number).padStart(2, "0")}.
                            </span>
                            <div>
                              <p className="font-serif text-base font-bold text-[#1F1714]">
                                {opt.title}
                              </p>
                              <p className="mt-0.5 text-xs text-[#1F1714]/70">
                                {opt.items}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              chosen
                                ? "border-[#140B08] bg-[#140B08] text-[#FAF6EE]"
                                : "border-[#1F1714]/25"
                            }`}
                          >
                            {chosen && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#1F1714]/12 pt-5 sm:flex-row sm:items-center">
                    <div className="text-xs">
                      <span className="font-bold text-[#1F1714]">
                        Selected: #{activeCombo.number} {activeCombo.title}
                      </span>
                      <span className="block text-[#1F1714]/65">
                        {activeSlab.personsLabel} —{" "}
                        <strong className="text-[#7C2D12]">
                          {formatINR(activeSlab.price)}/-
                        </strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleBookShortMenu}
                      className="rounded-full bg-[#140B08] px-6 py-3 text-xs font-bold text-[#E5C585] transition hover:bg-[#7C2D12] hover:text-white"
                    >
                      Book Short Menu on WhatsApp →
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: SNACKS CATERING (25–50 @ ₹250 | 50–200 @ ₹200) */}
            {activeTab === "snacks" && (
              <motion.div
                key="snacks"
                initial={{ opacity: 0.45, y: 12, rotateX: 4 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0.45, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 space-y-4">
                  {SNACKS_TIERS.map((tier) => {
                    const active = tier.id === selectedSnacksTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => handleSelectSnacksTier(tier.id)}
                        className={`w-full flex items-center justify-between rounded-2xl border p-5 text-left transition ${
                          active
                            ? "border-[#140B08] bg-[#140B08] text-[#FAF6EE] shadow-md"
                            : "border-[#1F1714]/15 bg-white text-[#1F1714] hover:border-[#7C2D12]"
                        }`}
                      >
                        <div>
                          <span
                            className={`text-[10.5px] font-bold uppercase tracking-wider ${
                              active ? "text-[#D6B06A]" : "text-[#7C2D12]"
                            }`}
                          >
                            Snacks Slab Rate
                          </span>
                          <p className="mt-1 font-serif text-xl font-bold">
                            {tier.peopleLabel}
                          </p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`font-display text-3xl font-bold ${
                              active ? "text-[#E5C585]" : "text-[#1F1714]"
                            }`}
                          >
                            ₹{tier.ratePerPerson}
                          </span>
                          <span className="block text-[10px] opacity-70">
                            per person
                          </span>
                        </div>
                      </button>
                    );
                  })}

                  <div className="flex items-center gap-2 rounded-2xl border border-emerald-700/20 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
                    <Droplets className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>Complimentary Mineral Water Bottles Included</span>
                  </div>

                  <div className="rounded-2xl border border-[#1F1714]/15 bg-white p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>Guests ({snacksGuests} People)</span>
                      <span className="text-[#7C2D12]">
                        {formatINR(snacksTotal)}/-
                      </span>
                    </div>
                    <input
                      type="range"
                      min={activeSnacksTier.minPeople}
                      max={activeSnacksTier.maxPeople}
                      step={5}
                      value={snacksGuests}
                      onChange={(e) => setSnacksGuests(Number(e.target.value))}
                      className="w-full accent-[#7C2D12] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#1F1714]/15 bg-white p-6 sm:p-7 shadow-sm">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1F1714]">
                      Any One Combination of 5 Options
                    </h3>
                    <div className="mt-4 divide-y divide-[#1F1714]/10">
                      {SNACKS_COMBO_OPTIONS.map((opt) => {
                        const chosen = opt.number === selectedSnacksCombo;
                        return (
                          <button
                            key={opt.number}
                            type="button"
                            onClick={() => setSelectedSnacksCombo(opt.number)}
                            className={`w-full flex items-center justify-between gap-3 py-3.5 px-2.5 text-left transition ${
                              chosen ? "bg-[#FAF6EE]" : "hover:bg-[#FAF6EE]/60"
                            }`}
                          >
                            <div>
                              <p className="font-serif text-base font-bold text-[#1F1714]">
                                0{opt.number}. {opt.title}
                              </p>
                              <p className="mt-0.5 text-xs text-[#1F1714]/70">
                                {opt.items}
                              </p>
                            </div>
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                chosen
                                  ? "border-[#140B08] bg-[#140B08] text-[#FAF6EE]"
                                  : "border-[#1F1714]/25"
                              }`}
                            >
                              {chosen && <Check className="h-3 w-3" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleBookSnacksMenu}
                    className="mt-6 w-full rounded-full bg-[#140B08] py-3.5 text-xs font-bold text-[#E5C585] transition hover:bg-[#7C2D12] hover:text-white"
                  >
                    Book Snacks Menu ({snacksGuests} Pax •{" "}
                    {formatINR(snacksTotal)}/-) →
                  </button>
                </div>
              </motion.div>
            )}

            {/* TAB 4: EXECUTIVE BOX-PACKED VEG TRAYS (9 OPTIONS) */}
            {activeTab === "trays" && (
              <motion.div
                key="trays"
                initial={{ opacity: 0.45, y: 12, rotateX: 4 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0.45, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-[#1F1714]/15 bg-white p-6 sm:p-8 shadow-sm"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1F1714]/10 pb-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1F1714]">
                      Box-Packed Executive Veg Trays (9 Variants)
                    </h3>
                    <p className="text-xs text-[#1F1714]/60">
                      Hygienic sealed individual trays for events, corporate meetings &amp; bulk dispatch.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
                  {BOX_PACKED_TRAYS.map((tray) => (
                    <div
                      key={tray.id}
                      className="flex flex-col justify-between border-b border-[#1F1714]/10 py-4"
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-serif text-base font-bold text-[#1F1714]">
                            {tray.name}
                          </h4>
                          <span className="font-display text-lg font-bold text-[#7C2D12] shrink-0">
                            ₹{tray.price}/-
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-snug text-[#1F1714]/70">
                          {tray.items}
                        </p>
                      </div>

                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              key: `tray-${tray.id}`,
                              id: tray.id,
                              name: tray.name,
                              variantLabel: "Box Packed Tray",
                              unitPrice: tray.price,
                              category: "Executive Veg Tray",
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-[#140B08] px-3.5 py-1.5 text-[11px] font-bold text-[#FAF6EE] hover:bg-[#7C2D12]"
                        >
                          <Plus className="h-3 w-3" />
                          Add Tray
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void dispatchWhatsAppLead({
                              leadType: "bulk_box",
                              zone: selectedZone,
                              estimatedValue: tray.price * 25,
                              details: `${tray.name} (₹${tray.price}/tray) Bulk Inquiry`,
                              source: "box_packed_tray",
                              message: `Namaste *${BRAND_INFO.cateringBrandName}*! 🙏\nQuote needed for *${tray.name} (₹${tray.price}/-)*:\n${tray.items}\nArea: ${selectedZone}`,
                            })
                          }
                          className="rounded-full border border-[#1F1714]/25 px-3.5 py-1.5 text-[11px] font-semibold text-[#1F1714]/80 hover:border-[#7C2D12]"
                        >
                          Bulk Quote
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
