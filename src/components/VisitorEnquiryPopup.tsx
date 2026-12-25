"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { BRAND_INFO, DELIVERY_ZONES } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { logWebsiteLead } from "@/lib/supabase";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface OccasionOption {
  id: string;
  label: string;
  defaultGuests: string;
  estValue: number;
}

const OCCASION_OPTIONS: OccasionOption[] = [
  {
    id: "wedding",
    label: "Wedding / Reception",
    defaultGuests: "500+ Plates",
    estValue: 150000,
  },
  {
    id: "short",
    label: "Birthday / Party Combo",
    defaultGuests: "26–50 Pax",
    estValue: 18000,
  },
  {
    id: "snacks",
    label: "Snacks & Hi-Tea",
    defaultGuests: "50–200 Pax",
    estValue: 12000,
  },
  {
    id: "trays",
    label: "Box Veg Trays",
    defaultGuests: "25+ Boxes",
    estValue: 6250,
  },
];

const GUEST_CHIPS = ["15–50", "50–200", "500 Plates", "700+ Plates"];

export function VisitorEnquiryPopup() {
  const { waiterBotOpen, mobileCartOpen, selectedZone, totalItems, showToast } =
    useStore();

  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasionId, setOccasionId] = useState("wedding");
  const [guestRange, setGuestRange] = useState("500 Plates");
  const [eventDate, setEventDate] = useState("");
  const [zone, setZone] = useState(selectedZone);
  const [errorMsg, setErrorMsg] = useState("");

  const mountedAtRef = useRef<number>(Date.now());
  const waiterOrCartBusyRef = useRef(false);

  useEffect(() => {
    setZone(selectedZone);
  }, [selectedZone]);

  useEffect(() => {
    waiterOrCartBusyRef.current =
      waiterBotOpen || mobileCartOpen || totalItems > 0;
  }, [waiterBotOpen, mobileCartOpen, totalItems]);

  const canAutoTrigger = (): boolean => {
    if (typeof window === "undefined") return false;
    if (waiterOrCartBusyRef.current) return false;
    try {
      if (window.localStorage.getItem("hari_popup_submitted") === "true") {
        return false;
      }
      if (window.sessionStorage.getItem("hari_lead_captured") === "true") {
        return false;
      }
      if (window.sessionStorage.getItem("hari_popup_dismissed") === "true") {
        return false;
      }
    } catch {
      // Ignore storage access errors
    }
    return true;
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Trigger for passive/idle visitors after 18s if they didn't engage
    const idleTimer = window.setTimeout(() => {
      if (canAutoTrigger()) {
        setIsOpen(true);
      }
    }, 18000);

    // 2. Desktop exit-intent trigger if visitor moves to close tab after >= 6s
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY > 12) return;
      if (Date.now() - mountedAtRef.current < 6000) return;
      if (canAutoTrigger()) {
        setIsOpen(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.clearTimeout(idleTimer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Close gracefully if user opens Waiter Bot or Cart right as popup opens
  useEffect(() => {
    if (isOpen && (waiterBotOpen || mobileCartOpen)) {
      setIsOpen(false);
    }
  }, [isOpen, waiterBotOpen, mobileCartOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissPopup();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const dismissPopup = () => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem("hari_popup_dismissed", "true");
    } catch {
      // Ignore storage errors
    }
  };

  const selectedOccasion =
    OCCASION_OPTIONS.find((o) => o.id === occasionId) ?? OCCASION_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!customerName.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (digits.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    setErrorMsg("");
    setSubmitting(true);

    const formattedPhone =
      digits.length === 10 ? `+91 ${digits}` : `+${digits}`;

    const detailSummary = [
      `Visitor Enquiry Popup`,
      selectedOccasion.label,
      `${guestRange}`,
      eventDate ? `Event Date: ${eventDate}` : "Date to finalize",
    ].join(" • ");

    await logWebsiteLead({
      leadType: "visitor_enquiry",
      customerName: customerName.trim(),
      phone: formattedPhone,
      zone,
      details: detailSummary,
      estimatedValue: selectedOccasion.estValue,
      source: "idle_visitor_popup",
    });

    setSubmitting(false);
    setSubmitted(true);
    showToast("Thank you! Inquiry sent to Nikhil Sir's Admin Desk.");
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Namaste *Hari Om Caterers (Hari Food Hospitality) - Nagpur*! 🙏\nName: *${customerName.trim() || "Guest"}*\nPhone: ${phone.trim()}\nOccasion: *${selectedOccasion.label}*\nGuests: *${guestRange}*\nArea: ${zone}, Nagpur${eventDate ? `\nEvent Date: ${eventDate}` : ""}\n\nPlease share best catering rates & menu.`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismissPopup}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Event Callback & Catering Enquiry"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#C9A050]/55 bg-[#151210] text-[#FAF8F4] shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
          >
            {/* Top Brand Accent Header */}
            <div className="flex items-center justify-between border-b border-[#C9A050]/20 bg-[#0C0A09] px-5 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/images/hariom-logo-white.png"
                  alt="Hari Om Caterers"
                  style={{
                    filter:
                      "drop-shadow(0 1.5px 0 rgba(201,160,80,0.7)) drop-shadow(0 4px 10px rgba(0,0,0,0.85))",
                  }}
                  className="h-11 w-auto shrink-0 object-contain"
                />
                <div className="min-w-0 leading-tight border-l border-[#C9A050]/30 pl-3">
                  <p className="truncate font-display text-sm font-bold text-[#FAF8F4]">
                    Hari Om Caterers
                  </p>
                  <p className="truncate text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#E5C585]">
                    Hari Food Hospitality • Nagpur
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={dismissPopup}
                aria-label="Close popup"
                className="rounded-full border border-white/15 p-1.5 text-[#FAF8F4]/70 transition hover:border-[#C9A050] hover:text-[#E5C585]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#C9A050]/40 bg-[#C9A050]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E5C585]">
                    <Sparkles className="h-3 w-3" />
                    Free Custom Menu &amp; Plate Rate
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#FAF8F4]">
                    Planning a Nagpur Event?
                  </h2>
                  <p className="mt-1 text-xs text-[#FAF8F4]/70">
                    Leave your number for instant Pure-Veg banquet quotes &amp;
                    date availability from{" "}
                    <strong className="text-[#E5C585]">
                      {BRAND_INFO.managingDirector}
                    </strong>
                    .
                  </p>
                </div>

                {/* Quick Occasion Pills */}
                <div>
                  <label className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-wider text-[#FAF8F4]/60">
                    Occasion
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {OCCASION_OPTIONS.map((occ) => {
                      const active = occ.id === occasionId;
                      return (
                        <button
                          key={occ.id}
                          type="button"
                          onClick={() => {
                            setOccasionId(occ.id);
                            setGuestRange(occ.defaultGuests);
                          }}
                          className={`rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                            active
                              ? "border-[#C9A050] bg-[#C9A050] text-[#0C0A09] font-bold"
                              : "border-white/15 bg-[#0C0A09] text-[#FAF8F4]/80 hover:border-[#C9A050]/50"
                          }`}
                        >
                          {occ.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Guests Chips */}
                <div>
                  <label className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-wider text-[#FAF8F4]/60">
                    Approx Guests / Qty
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {GUEST_CHIPS.map((chip) => {
                      const active = guestRange === chip;
                      return (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => setGuestRange(chip)}
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                            active
                              ? "border-[#C9A050] bg-[#C9A050]/20 text-[#E5C585]"
                              : "border-white/15 bg-[#0C0A09] text-[#FAF8F4]/70 hover:border-white/30"
                          }`}
                        >
                          {chip}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name + Phone + Date + Area */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 text-[#C9A050]" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full rounded-xl border border-white/15 bg-[#0C0A09] py-2.5 pl-8 pr-3 text-xs text-[#FAF8F4] placeholder:text-[#FAF8F4]/40 focus:border-[#C9A050] focus:outline-none"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 text-[#C9A050]" />
                    <input
                      type="tel"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile / WhatsApp *"
                      className="w-full rounded-xl border border-white/15 bg-[#0C0A09] py-2.5 pl-8 pr-3 text-xs text-[#FAF8F4] placeholder:text-[#FAF8F4]/40 focus:border-[#C9A050] focus:outline-none"
                    />
                  </div>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 text-[#C9A050]" />
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      aria-label="Optional event date"
                      className="w-full rounded-xl border border-white/15 bg-[#0C0A09] py-2.5 pl-8 pr-3 text-xs text-[#FAF8F4] focus:border-[#C9A050] focus:outline-none"
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 text-[#C9A050]" />
                    <select
                      value={zone}
                      onChange={(e) => setZone(e.target.value)}
                      aria-label="Nagpur Event Area"
                      className="w-full rounded-xl border border-white/15 bg-[#0C0A09] py-2.5 pl-8 pr-3 text-xs text-[#FAF8F4] focus:border-[#C9A050] focus:outline-none"
                    >
                      {DELIVERY_ZONES.map((z) => (
                        <option key={z.id} value={z.name}>
                          {z.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-amber-400">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-gold-gradient py-3.5 text-xs sm:text-sm font-bold text-[#0C0A09] shadow-gold transition hover:brightness-105 disabled:opacity-60"
                >
                  {submitting
                    ? "Saving Enquiry..."
                    : "Get Free Callback & Rate Card →"}
                </button>

                <button
                  type="button"
                  onClick={dismissPopup}
                  className="block w-full text-center text-[11px] text-[#FAF8F4]/50 hover:text-[#FAF8F4]/80"
                >
                  No thanks, I&apos;m just browsing
                </button>
              </form>
            ) : (
              <div className="p-6 sm:p-7 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-950/60 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#FAF8F4]">
                    Enquiry Received!
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FAF8F4]/75">
                    Thank you,{" "}
                    <strong className="text-[#E5C585]">{customerName}</strong>.
                    Your request for <strong>{selectedOccasion.label}</strong>{" "}
                    has been sent to Nikhil Sir&apos;s catering desk.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient py-3 text-xs font-bold text-[#0C0A09] shadow-gold hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Also Send Instant Message on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="w-full rounded-full border border-white/15 py-2.5 text-xs font-semibold text-[#FAF8F4]/80 hover:border-[#C9A050]"
                  >
                    Continue Exploring Website
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
