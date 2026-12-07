"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Search, Sparkles } from "lucide-react";
import { ALA_CARTE_MENU, AlaCarteItem } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";
import { formatINR } from "@/lib/whatsapp";

type CategoryTab = "all" | "south-indian" | "pizza-fastfood" | "indo-chinese";

const TABS: {
  id: CategoryTab;
  label: string;
  count: string;
  image: string;
  caption: string;
}[] = [
  {
    id: "all",
    label: "Complete Menu",
    count: "33",
    image: "/images/south-indian.jpg",
    caption: "South Indian Live • Fast Food • Indo-Chinese Wok",
  },
  {
    id: "south-indian",
    label: "South Indian",
    count: "12",
    image: "/images/south-indian.jpg",
    caption: "Crisp Benne Dosa, Steamed Idlis & Sambar Vada",
  },
  {
    id: "pizza-fastfood",
    label: "Pizza, Burger & Pasta",
    count: "11",
    image: "/images/hero-banner-4k.jpg",
    caption: "Stone-Baked Veg Pizzas, Grilled Sandwiches & Alfredo Pasta",
  },
  {
    id: "indo-chinese",
    label: "Indo-Chinese",
    count: "10",
    image: "/images/mega-kitchen.jpg",
    caption: "High-Flame Wok Manchurian, Chilli Paneer & Fried Rice",
  },
];

function MenuTastingRow({ item }: { item: AlaCarteItem }) {
  const { addToCart } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const activeVariant = item.variants[selectedVariantIdx] ?? item.variants[0];

  const handleAdd = () => {
    addToCart({
      key: `${item.id}-${activeVariant.label}`,
      id: item.id,
      name: item.name,
      variantLabel: activeVariant.label,
      unitPrice: activeVariant.price,
      category: item.subCategory || item.category,
    });
  };

  return (
    <div className="group flex flex-col justify-between gap-3 py-5 transition sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1 pr-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            title="100% Pure Veg"
            className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border border-emerald-herb"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-herb" />
          </span>
          <h3 className="font-serif text-xl font-bold text-obsidian group-hover:text-gold-dark transition-colors">
            {item.name}
          </h3>
          {item.bestseller && (
            <span className="inline-flex items-center gap-1 rounded-full bg-saffron/12 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-saffron">
              <Sparkles className="h-2.5 w-2.5" />
              Signature
            </span>
          )}
        </div>
        {item.description && (
          <p className="mt-1 text-xs leading-relaxed text-obsidian/65">
            {item.description}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end shrink-0">
        {item.variants.length > 1 ? (
          <div className="inline-flex rounded-full border border-obsidian/15 bg-ivory-warm p-0.5">
            {item.variants.map((variant, idx) => {
              const active = idx === selectedVariantIdx;
              return (
                <button
                  key={variant.label}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                    active
                      ? "bg-obsidian text-gold-light"
                      : "text-obsidian/70 hover:text-obsidian"
                  }`}
                >
                  {variant.label} {formatINR(variant.price)}
                </button>
              );
            })}
          </div>
        ) : (
          <span className="text-xs font-medium text-obsidian/55">
            {activeVariant.label}
          </span>
        )}

        <div className="flex items-center gap-3">
          <span className="font-display text-xl font-bold text-obsidian min-w-[54px] text-right">
            {formatINR(activeVariant.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1 rounded-full bg-obsidian px-4 py-2 text-xs font-bold text-gold-light transition hover:scale-105 hover:bg-gold hover:text-obsidian"
          >
            <Plus className="h-3.5 w-3.5" />
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}

export function AlaCarteMenuSection() {
  const [activeTab, setActiveTab] = useState<CategoryTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const activeMeta = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALA_CARTE_MENU.filter((item) => {
      const matchesTab = activeTab === "all" || item.category === activeTab;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.subCategory?.toLowerCase().includes(q) ?? false) ||
        (item.description?.toLowerCase().includes(q) ?? false);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, searchQuery]);

  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-[#FAF1E4] via-[#F7EAD7] to-[#F2DEC1] text-bronze"
    >
      <HeritageFrieze />
      <div className="mx-auto w-full max-w-[1520px] px-4 py-20 sm:px-8 lg:px-12 sm:py-28 space-y-12">
        {/* Classic Menu Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-obsidian/15 pb-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <BrandLogo variant="light" size={46} showWordmark />
            <h2 className="font-display text-4xl font-bold tracking-tight text-bronze sm:text-5xl">
              Fresh Kitchen{" "}
              <span className="text-terracotta italic font-semibold">
                Signature Menu
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-bronze/80 sm:text-base">
              Exact brochure pricing. Choose 2/4 pcs or Half/Full portions and
              tap <strong>+ ADD</strong> to build your WhatsApp order.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-obsidian/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dosa, paneer, pasta..."
              className="w-full rounded-full border border-obsidian/20 bg-white py-2.5 pl-10 pr-4 text-xs text-obsidian placeholder:text-obsidian/45 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition ${
                  active
                    ? "border-obsidian bg-obsidian text-gold-light shadow-sm"
                    : "border-obsidian/15 bg-white text-obsidian/75 hover:border-gold"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    active
                      ? "bg-gold/20 text-gold-light"
                      : "bg-ivory-warm text-obsidian/60"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial 2-Column Tasting Book Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Sticky 3D Dish Visual Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMeta.id}
                initial={{ opacity: 0, rotateY: -8, scale: 0.96 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 8, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden rounded-[2rem] border border-gold/30 shadow-obsidian"
              >
                <div className="relative aspect-[4/5]">
                  <img
                    src={activeMeta.image}
                    alt={activeMeta.label}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-5 text-ivory">
                    <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold-light">
                      Freshly Prepared To Order
                    </p>
                    <p className="mt-1 font-serif text-2xl font-bold">
                      {activeMeta.label}
                    </p>
                    <p className="mt-1 text-xs text-ivory/75">
                      {activeMeta.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Clean Hairline Menu Rows */}
          <div className="lg:col-span-8 divide-y divide-obsidian/12 rounded-[2rem] border border-obsidian/10 bg-white/80 px-6 py-2 shadow-sm">
            {filteredItems.map((item) => (
              <MenuTastingRow key={item.id} item={item} />
            ))}
            {filteredItems.length === 0 && (
              <div className="py-12 text-center text-sm text-obsidian/60">
                No dishes matched &ldquo;{searchQuery}&rdquo;.
              </div>
            )}
          </div>
        </div>
      </div>
      <Heritage3DCaravanBorder />
      <HeritageFrieze flip />
    </section>
  );
}
