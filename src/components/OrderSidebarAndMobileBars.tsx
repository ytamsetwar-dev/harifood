"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  CalendarRange,
  Camera,
  Home,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { BRAND_INFO, DELIVERY_ZONES } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";

function OrderBagContent({ onClose }: { onClose?: () => void }) {
  const {
    cart,
    totalItems,
    totalAmount,
    updateQuantity,
    removeFromCart,
    clearCart,
    selectedZone,
    setSelectedZone,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [venueAddress, setVenueAddress] = useState("");
  const [eventTiming, setEventTiming] = useState<
    "Lunch / Daytime" | "Dinner / Evening" | "Custom Event Slot"
  >("Dinner / Evening");

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    const lines = cart
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (${item.variantLabel}) × ${item.quantity} = ${formatINR(item.unitPrice * item.quantity)}`
      )
      .join("\n");

    const message = `Namaste *${BRAND_INFO.cateringBrandName}* (${BRAND_INFO.name})! 🙏\nI want to order these Box Trays / Catering Items:\n\n${lines}\n\n*Total Quantity:* ${totalItems}\n*Estimated Total:* ${formatINR(totalAmount)}\n*Timing:* ${eventTiming}\n*Nagpur Area:* ${selectedZone}${venueAddress ? `\n*Venue / Address:* ${venueAddress}` : ""}${customerName ? `\n*Name:* ${customerName}` : ""}\n\nPlease confirm dispatch & availability.`;

    void dispatchWhatsAppLead({
      leadType: "bulk_box",
      customerName: customerName || undefined,
      zone: selectedZone,
      estimatedValue: totalAmount,
      details: cart
        .map((i) => `${i.name} (${i.variantLabel}) x${i.quantity}`)
        .join(", "),
      source: "catering_tray_bag",
      message,
    });

    onClose?.();
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#C9A050]/20 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C9A050]/15 text-[#E5C585]">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#FAF8F4]">
                Catering Tray Bag
              </h3>
              <p className="text-[11px] text-[#FAF8F4]/55">
                {totalItems} {totalItems === 1 ? "item" : "items"} ready for
                WhatsApp
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-[#FAF8F4]/50 hover:text-[#E5C585]"
              >
                Clear All
              </button>
            )}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Tray Bag"
                className="rounded-full border border-white/15 p-1.5 text-[#FAF8F4]/75 hover:border-[#C9A050]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Venue Zone & Slot */}
        <div className="grid grid-cols-1 gap-2.5">
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#FAF8F4]/55">
              Nagpur Event Locality
            </label>
            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="w-full rounded-xl border border-[#C9A050]/25 bg-[#0C0A09] px-3 py-2 text-xs text-[#FAF8F4] focus:border-[#C9A050] focus:outline-none"
            >
              {DELIVERY_ZONES.map((z) => (
                <option key={z.id} value={z.name}>
                  {z.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                "Lunch / Daytime",
                "Dinner / Evening",
                "Custom Event Slot",
              ] as const
            ).map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setEventTiming(slot)}
                className={`rounded-lg border py-1.5 text-[10px] font-semibold transition ${
                  eventTiming === slot
                    ? "border-[#C9A050] bg-[#C9A050]/20 text-[#E5C585]"
                    : "border-white/10 bg-[#0C0A09] text-[#FAF8F4]/65"
                }`}
              >
                {slot.split(" / ")[0]}
              </button>
            ))}
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#C9A050]/25 bg-[#0C0A09] p-6 text-center">
            <p className="font-serif text-lg font-semibold text-[#FAF8F4]/85">
              Your tray bag is empty
            </p>
            <p className="mt-1 text-xs text-[#FAF8F4]/55">
              Tap <strong>+ Add Tray</strong> on any Box-Packed Veg Tray or use
              the Event Quote Studio to request custom catering.
            </p>
          </div>
        ) : (
          <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex items-start justify-between gap-2 rounded-xl border border-white/10 bg-[#0C0A09] p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#FAF8F4] truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#E5C585]">
                    {item.variantLabel} • {formatINR(item.unitPrice)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, -1)}
                    aria-label="Decrease quantity"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-white/15 text-[#FAF8F4]/80 hover:border-[#C9A050]"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center text-xs font-bold text-[#FAF8F4]">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, 1)}
                    aria-label="Increase quantity"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-white/15 text-[#FAF8F4]/80 hover:border-[#C9A050]"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    aria-label="Remove item"
                    className="ml-1 text-[#FAF8F4]/40 hover:text-amber-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="space-y-2.5 border-t border-[#C9A050]/20 pt-3">
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Host / Company Name (optional)"
            className="w-full rounded-xl border border-white/15 bg-[#0C0A09] px-3 py-2 text-xs text-[#FAF8F4] placeholder:text-[#FAF8F4]/35 focus:border-[#C9A050] focus:outline-none"
          />
          <input
            type="text"
            value={venueAddress}
            onChange={(e) => setVenueAddress(e.target.value)}
            placeholder="Event Hall / Office / Venue Landmark"
            className="w-full rounded-xl border border-white/15 bg-[#0C0A09] px-3 py-2 text-xs text-[#FAF8F4] placeholder:text-[#FAF8F4]/35 focus:border-[#C9A050] focus:outline-none"
          />

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-[#FAF8F4]/70">Estimated Total</span>
            <span className="font-display text-2xl font-bold text-[#E5C585]">
              {formatINR(totalAmount)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleWhatsAppCheckout}
            className="w-full rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-[#0C0A09] shadow-gold transition hover:brightness-105"
          >
            Send Tray Request ({BRAND_INFO.primaryPhone}) →
          </button>
        </div>
      )}
    </div>
  );
}

export function MobileNavigationAndCart() {
  const {
    totalItems,
    totalAmount,
    mobileCartOpen,
    setMobileCartOpen,
    setWaiterBotOpen,
    toastMessage,
  } = useStore();

  return (
    <>
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-[#C9A050]/50 bg-[#0C0A09]/95 px-4 py-2 text-xs font-semibold text-[#E5C585] shadow-lg md:bottom-8"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Floating Tray Bag */}
      {totalItems > 0 && (
        <div className="hidden md:block fixed bottom-5 left-5 z-40">
          <button
            type="button"
            onClick={() => setMobileCartOpen(true)}
            className="flex items-center gap-3 rounded-full border border-[#C9A050]/55 bg-[#0C0A09]/95 py-2.5 pl-4 pr-2.5 text-xs text-[#FAF8F4] shadow-xl transition hover:border-[#C9A050]"
          >
            <ShoppingBag className="h-4 w-4 text-[#C9A050]" />
            <span>
              {totalItems} {totalItems === 1 ? "Tray" : "Trays"} •{" "}
              <strong className="text-[#E5C585]">
                {formatINR(totalAmount)}
              </strong>
            </span>
            <span className="rounded-full bg-[#C9A050] px-3 py-1 text-[11px] font-bold text-[#0C0A09]">
              Bag →
            </span>
          </button>
        </div>
      )}

      {/* Mobile Floating Live Cart Bar (< 768px) */}
      {totalItems > 0 && (
        <div className="fixed inset-x-3 bottom-[68px] z-40 md:hidden">
          <button
            type="button"
            onClick={() => setMobileCartOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-gold-gradient px-4 py-3 text-xs font-bold text-[#0C0A09] shadow-gold"
          >
            <span>
              {totalItems} {totalItems === 1 ? "Tray" : "Trays"} |{" "}
              {formatINR(totalAmount)}
            </span>
            <span>Request on WhatsApp →</span>
          </button>
        </div>
      )}

      {/* Clean Pure-Catering Mobile Sticky Bottom Bar (< 768px) */}
      <nav
        aria-label="Mobile Catering Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C9A050]/20 bg-[#0C0A09]/95 md:hidden"
      >
        <div className="grid grid-cols-5 py-2 text-center text-[10px] font-medium text-[#FAF8F4]/80">
          <Link
            href="/"
            className="flex flex-col items-center gap-1 hover:text-[#E5C585]"
          >
            <Home className="h-4 w-4 text-[#C9A050]" />
            <span>Home</span>
          </Link>
          <a
            href="/#catering-menus"
            className="flex flex-col items-center gap-1 hover:text-[#E5C585]"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#C9A050]" />
            <span>Menus</span>
          </a>
          <a
            href="/#catering-calculator"
            className="flex flex-col items-center gap-1 hover:text-[#E5C585]"
          >
            <CalendarRange className="h-4 w-4 text-[#C9A050]" />
            <span>Quote</span>
          </a>
          <Link
            href="/gallery"
            className="flex flex-col items-center gap-1 hover:text-[#E5C585]"
          >
            <Camera className="h-4 w-4 text-[#C9A050]" />
            <span>Gallery</span>
          </Link>
          <button
            type="button"
            onClick={() => setWaiterBotOpen(true)}
            className="relative flex flex-col items-center gap-1 text-[#FFE8B3]"
          >
            <span className="relative">
              <Bot className="h-4 w-4 text-[#C9A050]" />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </span>
            <span>Waiter</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileCartOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full max-w-md overflow-y-auto border-l border-[#C9A050]/30 bg-[#151210] p-6 shadow-2xl"
            >
              <OrderBagContent onClose={() => setMobileCartOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
