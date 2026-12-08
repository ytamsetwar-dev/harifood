"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  CalendarRange,
  Home,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { DELIVERY_ZONES } from "@/data/menuData";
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
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [mealTiming, setMealTiming] = useState<
    "ASAP / Express" | "Lunch Slot" | "Dinner Slot"
  >("ASAP / Express");

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    const lines = cart
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (${item.variantLabel}) × ${item.quantity} = ${formatINR(item.unitPrice * item.quantity)}`
      )
      .join("\n");

    const message = `Namaste Hari Food Hospitality! 🙏\nI would like to place an order:\n\n${lines}\n\n*Total Items:* ${totalItems}\n*Estimated Total:* ${formatINR(totalAmount)}\n*Timing:* ${mealTiming}\n*Zone:* ${selectedZone}${deliveryAddress ? `\n*Address:* ${deliveryAddress}` : ""}${customerName ? `\n*Name:* ${customerName}` : ""}\n\nPlease confirm preparation & delivery.`;

    void dispatchWhatsAppLead({
      leadType: cart.some((i) => i.category === "Daily Thali")
        ? "tiffin"
        : "a_la_carte",
      customerName: customerName || undefined,
      zone: selectedZone,
      estimatedValue: totalAmount,
      details: cart
        .map((i) => `${i.name} (${i.variantLabel}) x${i.quantity}`)
        .join(", "),
      source: "order_bag_drawer",
      message,
    });

    onClose?.();
  };

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-gold/20 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold-light">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-ivory">
                Your Order Bag
              </h3>
              <p className="text-[11px] text-ivory/55">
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
                className="text-xs font-semibold text-ivory/50 hover:text-saffron-light"
              >
                Clear All
              </button>
            )}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Order Bag"
                className="rounded-full border border-ivory/15 p-1.5 text-ivory/75 hover:border-gold"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Zone & Timing Quick Selectors */}
        <div className="grid grid-cols-1 gap-2.5">
          <div>
            <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-ivory/55">
              Nagpur Delivery Zone
            </label>
            <select
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="w-full rounded-xl border border-gold/25 bg-obsidian px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
            >
              {DELIVERY_ZONES.map((z) => (
                <option key={z.id} value={z.name}>
                  {z.name} ({z.deliveryFee})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {(["ASAP / Express", "Lunch Slot", "Dinner Slot"] as const).map(
              (slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setMealTiming(slot)}
                  className={`rounded-lg border py-1.5 text-[10px] font-semibold transition ${
                    mealTiming === slot
                      ? "border-gold bg-gold/20 text-gold-light"
                      : "border-ivory/10 bg-obsidian text-ivory/65"
                  }`}
                >
                  {slot.replace(" / Express", "")}
                </button>
              )
            )}
          </div>
        </div>

        {/* Cart Items */}
        {cart.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gold/25 bg-obsidian/60 p-6 text-center">
            <p className="font-serif text-lg font-semibold text-ivory/85">
              Your bag is empty
            </p>
            <p className="mt-1 text-xs text-ivory/55">
              Tap <strong>+ ADD</strong> on any Daily Thali, Dosa, Pizza, or
              Indo-Chinese dish to send your instant WhatsApp order.
            </p>
          </div>
        ) : (
          <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex items-start justify-between gap-2 rounded-xl border border-ivory/10 bg-obsidian/80 p-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-ivory truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-gold-light">
                    {item.variantLabel} • {formatINR(item.unitPrice)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, -1)}
                    aria-label="Decrease quantity"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-ivory/15 text-ivory/80 hover:border-gold"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center text-xs font-bold text-ivory">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, 1)}
                    aria-label="Increase quantity"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-ivory/15 text-ivory/80 hover:border-gold"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    aria-label="Remove item"
                    className="ml-1 text-ivory/40 hover:text-saffron-light"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Checkout */}
      {cart.length > 0 && (
        <div className="space-y-2.5 border-t border-gold/20 pt-3">
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your Name (optional)"
            className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2 text-xs text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none"
          />
          <input
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="Hostel / Flat / Landmark (optional)"
            className="w-full rounded-xl border border-ivory/15 bg-obsidian px-3 py-2 text-xs text-ivory placeholder:text-ivory/35 focus:border-gold focus:outline-none"
          />

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-ivory/70">Estimated Total</span>
            <span className="font-display text-2xl font-bold text-gold-light">
              {formatINR(totalAmount)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleWhatsAppCheckout}
            className="w-full rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:brightness-110"
          >
            Order on WhatsApp (+91 9145097535) →
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Clean Floating Executive Order Bag Launcher + Slide-Over Drawer for Desktop & Mobile,
 * keeping full-bleed architectural sections completely spacious and uncluttered.
 */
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
      {/* Global Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed bottom-32 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-gold/50 bg-obsidian/95 px-4 py-2 text-xs font-semibold text-gold-light shadow-gold backdrop-blur-md md:bottom-8"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Floating Order Bag Pill (Bottom-Left) */}
      {totalItems > 0 && (
        <div className="hidden md:block fixed bottom-6 left-6 z-40">
          <button
            type="button"
            onClick={() => setMobileCartOpen(true)}
            className="flex items-center gap-3 rounded-full border border-gold/60 bg-obsidian/95 px-5 py-3 text-xs font-bold text-ivory shadow-gold backdrop-blur-xl transition hover:scale-105"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-gradient text-obsidian">
              <ShoppingBag className="h-3.5 w-3.5" />
            </span>
            <span>
              {totalItems} {totalItems === 1 ? "Item" : "Items"} •{" "}
              <strong className="text-gold-light">
                {formatINR(totalAmount)}
              </strong>
            </span>
            <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-obsidian">
              Order Bag →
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
            className="flex w-full items-center justify-between rounded-2xl bg-gold-gradient px-4 py-3 text-xs font-bold text-obsidian shadow-gold"
          >
            <span>
              {totalItems} {totalItems === 1 ? "Item" : "Items"} |{" "}
              {formatINR(totalAmount)}
            </span>
            <span>Order on WhatsApp →</span>
          </button>
        </div>
      )}

      {/* Mobile Sticky Bottom Navigation Bar (< 768px) */}
      <nav
        aria-label="Mobile Food App Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D6B06A]/20 bg-[#110806]/95 md:hidden"
      >
        <div className="grid grid-cols-5 py-2 text-center text-[10px] font-medium text-[#FAF6EE]/80">
          <Link
            href="/"
            className="flex flex-col items-center gap-1 hover:text-[#E5C585]"
          >
            <Home className="h-4 w-4 text-[#D6B06A]" />
            <span>Home</span>
          </Link>
          <a
            href="/#catering-menus"
            className="flex flex-col items-center gap-1 hover:text-[#E5C585]"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#D6B06A]" />
            <span>Menus</span>
          </a>
          <a
            href="/#catering-calculator"
            className="flex flex-col items-center gap-1 hover:text-[#E5C585]"
          >
            <CalendarRange className="h-4 w-4 text-[#D6B06A]" />
            <span>Quote</span>
          </a>
          <Link
            href="/tiffin"
            className="flex flex-col items-center gap-1 hover:text-[#E5C585]"
          >
            <ShoppingBag className="h-4 w-4 text-[#D6B06A]" />
            <span>Tiffin</span>
          </Link>
          <button
            type="button"
            onClick={() => setWaiterBotOpen(true)}
            className="flex flex-col items-center gap-1 text-[#E5C585]"
          >
            <Bot className="h-4 w-4" />
            <span>Concierge</span>
          </button>
        </div>
      </nav>

      {/* Universal Slide-Over Order Bag Drawer (Desktop right panel / Mobile bottom sheet) */}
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
              className="h-full w-full max-w-md overflow-y-auto border-l border-gold/30 bg-obsidian-card p-6 shadow-obsidian"
            >
              <OrderBagContent onClose={() => setMobileCartOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
