"use client";

import React, { useState } from "react";
import {
  Check,
  Coffee,
  Droplets,
  PackageCheck,
  Plus,
  Sparkles,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import {
  BOX_PACKED_TRAYS,
  BRAND_INFO,
  SHORT_MENU_OPTIONS,
  SHORT_MENU_SLABS,
  SNACKS_COMBO_OPTIONS,
  SNACKS_TIERS,
} from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

type MenuTab = "short" | "snacks" | "trays";

export function CateringShortMenusSection() {
  const { addToCart, selectedZone } = useStore();
  const [activeTab, setActiveTab] = useState<MenuTab>("short");

  // Short Menu State
  const [selectedSlabId, setSelectedSlabId] = useState<string>(
    SHORT_MENU_SLABS[1].id
  );
  const [selectedComboNum, setSelectedComboNum] = useState<number>(1);

  // Snacks State (Tier 0: 25-50 @ ₹250, Tier 1: 50-200 @ ₹200)
  const [selectedSnacksTierId, setSelectedSnacksTierId] = useState<string>(
    SNACKS_TIERS[0].id
  );
  const [snacksGuests, setSnacksGuests] = useState<number>(40);
  const [selectedSnacksCombo, setSelectedSnacksCombo] = useState<number>(1);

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

  const handleBookShortMenu = () => {
    void dispatchWhatsAppLead({
      leadType: "catering",
      zone: selectedZone,
      estimatedValue: activeSlab.price,
      details: `Short Party Menu • ${activeSlab.personsLabel} (${formatINR(activeSlab.price)}) • Option #${activeCombo.number}: ${activeCombo.title}`,
      source: "short_menu_builder",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* / Nikhil Sir! 🙏\nI want to book the *Short Menu Party Package*:\n• *Guests Slab:* ${activeSlab.personsLabel} — *${formatINR(activeSlab.price)}/-*\n• *Selected Combination (#${activeCombo.number}):* ${activeCombo.items}\n• *Area:* ${selectedZone}, Nagpur\nPlease confirm date & availability!`,
    });
  };

  const handleBookSnacksMenu = () => {
    void dispatchWhatsAppLead({
      leadType: "catering",
      zone: selectedZone,
      estimatedValue: snacksTotal,
      details: `Snacks Catering • ${snacksGuests} Pax (${activeSnacksTier.peopleLabel} @ ₹${activeSnacksTier.ratePerPerson}) • Option #${activeSnacksComboObj.number}`,
      source: "snacks_catering_builder",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* / Nikhil Sir! 🙏\nI want to book the *Pure-Veg Snacks Catering Menu*:\n• *Package Rate:* ${activeSnacksTier.peopleLabel} @ *₹${activeSnacksTier.ratePerPerson}/person*\n• *Guests:* ${snacksGuests} People\n• *Estimated Total:* *${formatINR(snacksTotal)}/-*\n• *Selected Combination (#${activeSnacksComboObj.number}):* ${activeSnacksComboObj.items}\n• *Complimentary:* Mineral Water Bottles Included\n• *Area:* ${selectedZone}, Nagpur\nPlease confirm!`,
    });
  };

  return (
    <section
      id="short-snacks-menus"
      className="relative bg-gradient-to-b from-[#2B0A07] via-[#1E0705] to-[#170504] py-16 text-ivory sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-8 lg:px-12 space-y-8">
        {/* Crisp Header + 3 Visual Category Tabs */}
        <div className="flex flex-col justify-between gap-5 border-b border-gold/20 pb-7 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-gold-light">
              <UtensilsCrossed className="h-3.5 w-3.5 text-saffron-light" />
              Ready Event &amp; Corporate Menus • 100% Pure Veg
            </p>
            <h2 className="font-display text-3xl font-bold text-ivory sm:text-5xl">
              Short Party, Snacks &amp;{" "}
              <span className="gold-text-gradient italic font-semibold">
                Executive Trays
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              {
                id: "short" as const,
                label: "Short Menu (15–100 Pax)",
                badge: "₹10k – ₹28k",
              },
              {
                id: "snacks" as const,
                label: "Snacks (25–200 Pax)",
                badge: "₹200 – ₹250",
              },
              {
                id: "trays" as const,
                label: "Executive Box Trays (9)",
                badge: "₹120 – ₹360",
              },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition ${
                    active
                      ? "border-gold bg-gold text-obsidian shadow-gold"
                      : "border-gold/30 bg-obsidian-card text-ivory/80 hover:border-gold"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      active
                        ? "bg-obsidian text-gold-light"
                        : "bg-gold/15 text-gold-light"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: SHORT MENU (15–100 PERSON COMBINATIONS) */}
        {activeTab === "short" && (
          <div className="space-y-6">
            {/* 4 Exact Package Size Slabs */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {SHORT_MENU_SLABS.map((slab) => {
                const selected = slab.id === selectedSlabId;
                return (
                  <button
                    key={slab.id}
                    type="button"
                    onClick={() => setSelectedSlabId(slab.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-gold bg-gradient-to-br from-gold/25 to-[#2D1008] shadow-gold"
                        : "border-gold/25 bg-obsidian-card/90 hover:border-gold/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-saffron-light">
                        <Users className="h-3.5 w-3.5" />
                        {slab.personsLabel}
                      </span>
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                          selected
                            ? "border-gold bg-gold text-obsidian"
                            : "border-ivory/30"
                        }`}
                      >
                        {selected && <Check className="h-2.5 w-2.5" />}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-2xl font-bold text-gold-light sm:text-3xl">
                      {formatINR(slab.price)}/-
                    </p>
                  </button>
                );
              })}
            </div>

            {/* 10 Short Menu Combinations Grid */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                  Pick Any 1 Combination (10 Signature Options)
                </p>
                <span className="text-xs font-semibold text-emerald-300">
                  Selected: Option #{activeCombo.number} ({activeSlab.personsLabel})
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {SHORT_MENU_OPTIONS.map((opt) => {
                  const chosen = opt.number === selectedComboNum;
                  return (
                    <button
                      key={opt.number}
                      type="button"
                      onClick={() => setSelectedComboNum(opt.number)}
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                        chosen
                          ? "border-gold bg-gold/15 shadow-sm"
                          : "border-gold/20 bg-obsidian-card/80 hover:border-gold/55"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${
                            chosen
                              ? "bg-gold text-obsidian"
                              : "bg-[#2C110A] text-gold-light border border-gold/30"
                          }`}
                        >
                          {String(opt.number).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-serif text-base font-bold text-ivory">
                              {opt.title}
                            </h3>
                            <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[9.5px] font-bold uppercase text-gold-light">
                              {opt.tag}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-snug text-sandstone-light/85">
                            {opt.items}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          chosen
                            ? "border-gold bg-gold text-obsidian"
                            : "border-ivory/25"
                        }`}
                      >
                        {chosen && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sticky Action Footer for Selected Short Menu */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold/45 bg-gradient-to-r from-[#34120B] to-[#1B0705] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold-light">
                  Selected Party Combo • {activeSlab.personsLabel}
                </p>
                <p className="font-serif text-lg font-bold text-ivory sm:text-xl">
                  #{activeCombo.number} {activeCombo.title} —{" "}
                  <span className="text-gold-light">
                    {formatINR(activeSlab.price)}/-
                  </span>
                </p>
                <p className="text-xs text-ivory/70">{activeCombo.items}</p>
              </div>
              <button
                type="button"
                onClick={handleBookShortMenu}
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-[1.02]"
              >
                <Sparkles className="h-4 w-4" />
                Book {formatINR(activeSlab.price)}/- Package →
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: SNACKS CATERING (25–50 Pax @ ₹250 | 50–200 Pax @ ₹200) */}
        {activeTab === "snacks" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Updated Snacks Rate Cards */}
              <div className="lg:col-span-5 space-y-3">
                {SNACKS_TIERS.map((tier) => {
                  const active = tier.id === selectedSnacksTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => handleSelectSnacksTier(tier.id)}
                      className={`w-full flex items-center justify-between rounded-2xl border p-5 text-left transition ${
                        active
                          ? "border-gold bg-gradient-to-r from-gold/25 to-[#2D1008] shadow-gold"
                          : "border-gold/25 bg-obsidian-card hover:border-gold/60"
                      }`}
                    >
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-widest text-saffron-light">
                          Snacks Gathering Slab
                        </span>
                        <p className="mt-1 font-serif text-xl font-bold text-ivory">
                          {tier.peopleLabel}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="font-display text-3xl font-bold text-gold-light">
                          ₹{tier.ratePerPerson}
                        </span>
                        <span className="block text-[10px] font-semibold uppercase text-ivory/65">
                          Per Person
                        </span>
                      </div>
                    </button>
                  );
                })}

                <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-herb/25 px-4 py-3 text-xs font-bold text-emerald-200">
                  <Droplets className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span>Complimentary Mineral Water Bottles Included</span>
                </div>

                {/* Live Guest Slider Inside Chosen Slab */}
                <div className="rounded-2xl border border-gold/25 bg-obsidian-card p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-ivory/80">Adjust Guests</span>
                    <span className="rounded-full bg-gold px-3 py-0.5 text-obsidian">
                      {snacksGuests} People × ₹{activeSnacksTier.ratePerPerson}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={activeSnacksTier.minPeople}
                    max={activeSnacksTier.maxPeople}
                    step={5}
                    value={snacksGuests}
                    onChange={(e) => setSnacksGuests(Number(e.target.value))}
                    className="w-full accent-[#C89D54] cursor-pointer"
                  />
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-ivory/60">
                      Estimated Snacks Bill
                    </span>
                    <span className="font-display text-2xl font-bold text-gold-light">
                      {formatINR(snacksTotal)}/-
                    </span>
                  </div>
                </div>
              </div>

              {/* 5 Crisp Snacks Combinations */}
              <div className="lg:col-span-7 space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                  <Coffee className="h-3.5 w-3.5 text-saffron-light" />
                  Choose Any 1 of 5 Snacks Combinations
                </p>

                <div className="space-y-2.5">
                  {SNACKS_COMBO_OPTIONS.map((opt) => {
                    const chosen = opt.number === selectedSnacksCombo;
                    return (
                      <button
                        key={opt.number}
                        type="button"
                        onClick={() => setSelectedSnacksCombo(opt.number)}
                        className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                          chosen
                            ? "border-gold bg-gold/15"
                            : "border-gold/20 bg-obsidian-card/85 hover:border-gold/55"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${
                              chosen
                                ? "bg-gold text-obsidian"
                                : "bg-[#2C110A] text-gold-light border border-gold/30"
                            }`}
                          >
                            0{opt.number}
                          </span>
                          <div>
                            <h3 className="font-serif text-base font-bold text-ivory">
                              {opt.title}
                            </h3>
                            <p className="mt-0.5 text-xs text-sandstone-light/85">
                              {opt.items}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            chosen
                              ? "border-gold bg-gold text-obsidian"
                              : "border-ivory/25"
                          }`}
                        >
                          {chosen && <Check className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleBookSnacksMenu}
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-[1.01]"
                >
                  <PackageCheck className="h-4 w-4" />
                  Book Snacks Menu ({snacksGuests} Pax •{" "}
                  {formatINR(snacksTotal)}/-) →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: 9 BOX-PACKED EXECUTIVE VEG TRAYS */}
        {activeTab === "trays" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BOX_PACKED_TRAYS.map((tray) => (
              <div
                key={tray.id}
                className="flex flex-col justify-between rounded-2xl border border-gold/30 bg-obsidian-card p-5 transition hover:border-gold"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {tray.badge && (
                        <span className="inline-block rounded-full bg-gold/15 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-gold-light">
                          {tray.badge}
                        </span>
                      )}
                      <h3 className="mt-1.5 font-serif text-lg font-bold text-ivory">
                        {tray.name}
                      </h3>
                    </div>
                    <span className="font-display text-2xl font-bold text-gold-light shrink-0">
                      ₹{tray.price}/-
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-sandstone-light/80">
                    {tray.items}
                  </p>
                </div>

                <div className="mt-4 flex gap-2 border-t border-gold/15 pt-3">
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
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-gold-gradient py-2 text-xs font-bold text-obsidian hover:brightness-110"
                  >
                    <Plus className="h-3.5 w-3.5" />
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
                        message: `Namaste *${BRAND_INFO.cateringBrandName}*! 🙏\nI need a quote for *${tray.name} (₹${tray.price}/-)*:\nIncludes: ${tray.items}\nArea: ${selectedZone}, Nagpur\nPlease share bulk availability!`,
                      })
                    }
                    className="rounded-xl border border-gold/40 bg-obsidian px-3.5 py-2 text-xs font-semibold text-gold-light hover:bg-gold/15"
                  >
                    Bulk Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
