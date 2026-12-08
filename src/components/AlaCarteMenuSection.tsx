"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ArrowDown,
  BookOpen,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ALA_CARTE_MENU, AlaCarteItem, BRAND_INFO } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Heritage3DCaravanBorder,
  HeritageFrieze,
} from "@/components/HeritageFrieze";
import { formatINR } from "@/lib/whatsapp";
import { playPaperTurnSound, unlockPaperAudio } from "@/lib/paperSound";

type BookmarkId =
  | "all"
  | "chef"
  | "under100"
  | "south"
  | "fastfood"
  | "chinese";

const SILK_BOOKMARKS: {
  id: BookmarkId;
  label: string;
  ribbonClass: string;
  desktopStep: number;
  mobileIdx: number;
}[] = [
  {
    id: "all",
    label: "Full Menu",
    ribbonClass: "bg-[#3A190C] border-gold/40 text-gold-light",
    desktopStep: 1,
    mobileIdx: 2,
  },
  {
    id: "chef",
    label: "Chef's Best",
    ribbonClass: "bg-[#8A2312] border-gold text-[#FAF1E4]",
    desktopStep: 1,
    mobileIdx: 3,
  },
  {
    id: "under100",
    label: "Under ₹100",
    ribbonClass: "bg-[#1E6B43] border-emerald-300/70 text-ivory",
    desktopStep: 1,
    mobileIdx: 2,
  },
  {
    id: "south",
    label: "South Indian",
    ribbonClass: "bg-[#A86A1A] border-gold-light text-obsidian",
    desktopStep: 1,
    mobileIdx: 2,
  },
  {
    id: "fastfood",
    label: "Pizza & Pasta",
    ribbonClass: "bg-[#6E1A14] border-gold/80 text-ivory",
    desktopStep: 2,
    mobileIdx: 4,
  },
  {
    id: "chinese",
    label: "Indo-Chinese",
    ribbonClass: "bg-[#4B110E] border-saffron text-saffron-light",
    desktopStep: 3,
    mobileIdx: 6,
  },
];

function getBookmarkMatch(
  item: AlaCarteItem,
  bookmark: BookmarkId
): "match" | "dim" | "neutral" {
  if (bookmark === "all") return "neutral";
  const minPrice = Math.min(...item.variants.map((v) => v.price));
  const hit =
    (bookmark === "chef" && Boolean(item.bestseller)) ||
    (bookmark === "under100" && minPrice <= 100) ||
    (bookmark === "south" && item.category === "south-indian") ||
    (bookmark === "fastfood" && item.category === "pizza-fastfood") ||
    (bookmark === "chinese" && item.category === "indo-chinese");
  return hit ? "match" : "dim";
}

gsap.registerPlugin(ScrollTrigger);

const SOUTH_CLASSIC_IDS = new Set([
  "si-idli",
  "si-fried-idli",
  "si-sambar-vada",
  "si-upma",
  "si-uttapam",
  "si-masala-dosa",
  "si-benne-dosa",
  "si-loni-dosa",
]);

const SOUTH_FUSION_IDS = new Set([
  "si-jini-dosa",
  "si-cheese-dosa",
  "si-paneer-cheese-dosa",
  "si-pizza-hut-dosa",
]);

const INDO_WOK_IDS = new Set([
  "ic-manchurian-gravy",
  "ic-dry-manchurian",
  "ic-manchurian",
  "ic-sweet-manchurian",
  "ic-fried-rice",
  "ic-manchurian-rice",
]);

const INDO_STARTER_IDS = new Set([
  "ic-chilli-paneer",
  "ic-paneer-65",
  "ic-crispy-veg",
  "ic-veg-bhaji",
]);

function SingleColMenuRow({
  item,
  compact = false,
  highlightState = "neutral",
}: {
  item: AlaCarteItem;
  compact?: boolean;
  highlightState?: "match" | "dim" | "neutral";
}) {
  const { addToCart } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const activeVariant = item.variants[selectedVariantIdx] ?? item.variants[0];

  const stateClasses =
    highlightState === "match"
      ? "border-l-2 border-l-gold bg-gold/15 px-2 -mx-1 rounded-r-lg shadow-[inset_0_0_18px_rgba(200,157,84,0.12)]"
      : highlightState === "dim"
        ? "opacity-45"
        : "";

  return (
    <div
      className={`group border-b border-gold/15 last:border-b-0 transition-opacity duration-200 ${
        compact ? "py-1 sm:py-1.5" : "py-1.5"
      } ${stateClasses}`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            title="100% Pure Veg"
            className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] border border-emerald-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <h4 className="font-serif text-[13.5px] sm:text-[14.5px] font-semibold tracking-wide text-[#FAF1E4] group-hover:text-gold-light transition-colors truncate">
            {item.name}
          </h4>
          {item.bestseller && (
            <Sparkles className="h-3 w-3 shrink-0 text-saffron-light" />
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="font-display text-xs sm:text-sm font-bold text-gold-light">
            {formatINR(activeVariant.price)}
          </span>
          <button
            type="button"
            onClick={() =>
              addToCart({
                key: `${item.id}-${activeVariant.label}`,
                id: item.id,
                name: item.name,
                variantLabel: activeVariant.label,
                unitPrice: activeVariant.price,
                category: item.subCategory || item.category,
              })
            }
            className="inline-flex items-center gap-0.5 rounded-full border border-gold/50 bg-gold/15 px-2 sm:px-2.5 py-0.5 text-[9.5px] sm:text-[10px] font-bold text-gold-light transition hover:bg-gold hover:text-obsidian"
          >
            <Plus className="h-2.5 w-2.5" />
            ADD
          </button>
        </div>
      </div>

      <div className="mt-0.5 flex flex-wrap items-center justify-between gap-1.5 pl-4">
        {item.description && (
          <p className="text-[9.5px] sm:text-[10px] leading-tight text-sandstone-light/65 line-clamp-1">
            {item.description}
          </p>
        )}

        {item.variants.length > 1 ? (
          <div className="inline-flex rounded-full border border-gold/25 bg-[#2A1008] p-0.5 shrink-0">
            {item.variants.map((variant, idx) => (
              <button
                key={variant.label}
                type="button"
                onClick={() => setSelectedVariantIdx(idx)}
                className={`rounded-full px-1.5 sm:px-2 py-0.5 text-[9px] font-bold transition ${
                  idx === selectedVariantIdx
                    ? "bg-gold text-obsidian"
                    : "text-sandstone-light/70 hover:text-ivory"
                }`}
              >
                {variant.label} {formatINR(variant.price)}
              </button>
            ))}
          </div>
        ) : (
          <span className="text-[9.5px] sm:text-[10px] text-sandstone-light/45 shrink-0">
            {activeVariant.label}
          </span>
        )}
      </div>
    </div>
  );
}

/** Realistic Metallic Spiral Wire-O Rings connecting the center spine */
function SpiralRings({ position = "center" }: { position?: "center" | "left" | "right" }) {
  const posClass =
    position === "center"
      ? "left-1/2 -translate-x-1/2"
      : position === "left"
        ? "-left-3.5"
        : "-right-3.5";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-4 z-40 flex w-7 flex-col justify-evenly items-center ${posClass}`}
    >
      {Array.from({ length: 15 }).map((_, idx) => (
        <div
          key={idx}
          className="h-2 w-full rounded-full bg-gradient-to-b from-[#F0D395] via-[#9E7836] to-[#2B1508] shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        />
      ))}
    </div>
  );
}

/** Ornate printed menu page shell with double-line gold corner frame */
function MenuPageCanvas({
  children,
  pageNumber,
  side = "right",
}: {
  children: React.ReactNode;
  pageNumber: string;
  side?: "left" | "right";
}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between p-2.5 sm:p-3 text-ivory ${
        side === "left"
          ? "rounded-l-xl bg-gradient-to-br from-[#522914] via-[#42200F] to-[#34180B]"
          : "rounded-r-xl bg-gradient-to-bl from-[#522914] via-[#42200F] to-[#34180B]"
      }`}
    >
      {/* Subtle spine gutter shadow */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-y-0 z-10 w-6 sm:w-7 ${
          side === "left"
            ? "right-0 bg-gradient-to-l from-black/35 to-transparent"
            : "left-0 bg-gradient-to-r from-black/35 to-transparent"
        }`}
      />

      <div className="relative flex h-full flex-col justify-between border border-gold/45 p-3.5 sm:p-6">
        <span className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-gold/80" />
        <span className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-gold/80" />
        <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-gold/80" />
        <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-gold/80" />

        <div className="flex-1 overflow-y-auto touch-pan-y no-scrollbar pr-0.5">
          {children}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-gold/20 pt-1.5 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light/70">
          <span>{BRAND_INFO.name}</span>
          <span>{pageNumber}</span>
        </div>
      </div>
    </div>
  );
}

/** Embossed Front Cover Sheet (Exact same single-page physical dimensions!) */
function FrontCoverLeaf({ onOpen }: { onOpen?: () => void }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between rounded-r-2xl rounded-l-md border-2 border-gold/75 bg-gradient-to-br from-[#4D2412] via-[#35170B] to-[#1E0B05] p-3.5 text-center text-ivory shadow-[0_28px_65px_rgba(20,6,4,0.6)] sm:p-7">
      <div className="relative flex h-full flex-col items-center justify-between border border-gold/55 p-4 sm:p-6">
        <span className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-gold/80" />
        <span className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-gold/80" />
        <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-gold/80" />
        <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-gold/80" />

        <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-light">
          100% Pure Vegetarian • Nagpur
        </p>

        <div className="space-y-4">
          <div className="flex justify-center">
            <BrandLogo variant="dark" size={88} showWordmark={false} />
          </div>
          <div>
            <h3 className="font-display text-3xl font-bold tracking-wide text-ivory sm:text-4xl">
              {BRAND_INFO.name}
            </h3>
            <p className="mt-1 font-serif text-lg italic text-gold-light">
              {BRAND_INFO.cateringBrandName} &amp; Daily Mega Kitchen
            </p>
          </div>
          <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <p className="mx-auto max-w-xs text-xs leading-relaxed text-sandstone-light/80">
            South Indian • Pizzas &amp; Burgers • Sandwiches • Pasta •
            Indo-Chinese Wok • Royal Veg Thalis
          </p>
        </div>

        <div className="space-y-3">
          {onOpen && (
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
            >
              <BookOpen className="h-4 w-4" />
              Open Menu Book →
            </button>
          )}
          <p className="text-[10px] text-sandstone-light/55">
            FSSAI Lic. {BRAND_INFO.fssai}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Embossed Thank You Back Cover Sheet (Exact same single-page physical dimensions!) */
function BackCoverLeaf({ onReopen }: { onReopen?: () => void }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between rounded-l-2xl rounded-r-md border-2 border-gold/75 bg-gradient-to-bl from-[#4D2412] via-[#35170B] to-[#1E0B05] p-3.5 text-center text-ivory shadow-[0_28px_65px_rgba(20,6,4,0.6)] sm:p-7">
      <div className="relative flex h-full flex-col items-center justify-between border border-gold/55 p-4 sm:p-6">
        <span className="pointer-events-none absolute left-1.5 top-1.5 h-3 w-3 border-l border-t border-gold/80" />
        <span className="pointer-events-none absolute right-1.5 top-1.5 h-3 w-3 border-r border-t border-gold/80" />
        <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 border-b border-l border-gold/80" />
        <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 border-b border-r border-gold/80" />

        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold-light">
          <HeartHandshake className="h-6 w-6" />
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-gold-light">
            Dhanyawad • Thank You
          </p>
          <h3 className="font-display text-3xl font-bold text-ivory sm:text-4xl">
            Thank You For Visiting
          </h3>
          <p className="font-serif text-base italic text-gold-light">
            {BRAND_INFO.name} • {BRAND_INFO.cateringBrandName}
          </p>
          <div className="mx-auto h-[1px] w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <p className="text-xs leading-relaxed text-sandstone-light/80">
            Plot No. 16, Sarvashree Nagar, Near Ganpati Mandir, Nagpur – 440034
            <br />
            WhatsApp &amp; Orders: {BRAND_INFO.primaryPhone}
          </p>
        </div>

        <div className="flex w-full max-w-xs flex-col gap-2.5">
          <a
            href="/#party-caterers"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-bold text-obsidian shadow-gold transition hover:scale-105"
          >
            Explore Party Catering
            <ArrowDown className="h-4 w-4" />
          </a>
          {onReopen && (
            <button
              type="button"
              onClick={onReopen}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/45 bg-obsidian/70 px-5 py-2.5 text-xs font-semibold text-gold-light transition hover:border-gold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reopen Menu Book
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function AlaCarteMenuSection() {
  const { kitchenSettings, addToCart } = useStore();
  const runwayRef = useRef<HTMLDivElement>(null);
  const mobileRunwayRef = useRef<HTMLDivElement>(null);

  // Desktop steps: 0=Closed Front Cover, 1=Spread1, 2=Spread2, 3=Spread3, 4=Closed Back Cover
  const [settledStep, setSettledStep] = useState<number>(0);
  const [turningInfo, setTurningInfo] = useState<{
    from: number;
    to: number;
    dir: 1 | -1;
    key: number;
  } | null>(null);

  // Mobile single-leaf turning book: 0..8 (Front Cover -> 7 Single-Column Menu Pages -> Back Cover)
  const [mobileSettled, setMobileSettled] = useState<number>(0);
  const [mobileTurning, setMobileTurning] = useState<{
    from: number;
    to: number;
    dir: 1 | -1;
    key: number;
  } | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeBookmark, setActiveBookmark] = useState<BookmarkId>("all");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const soundEnabledRef = useRef<boolean>(true);
  soundEnabledRef.current = soundEnabled;

  // Interactive Corner-Drag Curl State
  const [desktopDrag, setDesktopDrag] = useState<{
    dir: 1 | -1;
    progress: number;
  } | null>(null);
  const [mobileDrag, setMobileDrag] = useState<{
    dir: 1 | -1;
    progress: number;
  } | null>(null);

  const manualLockUntil = useRef<number>(0);
  const mobileManualLockUntil = useRef<number>(0);
  const flipTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileFlipTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const desktopActiveStepRef = useRef<number>(0);
  const mobileActiveIdxRef = useRef<number>(0);
  const turnSeqRef = useRef<number>(0);

  const playFlipIfEnabled = (dir: 1 | -1) => {
    if (soundEnabledRef.current) {
      playPaperTurnSound(dir);
    }
  };

  const triggerStepTurn = (next: number, isManual = true) => {
    const clamped = Math.max(0, Math.min(4, next));
    if (clamped === desktopActiveStepRef.current) return;

    if (isManual) {
      unlockPaperAudio();
      manualLockUntil.current = Date.now() + 1200;
    }

    if (flipTimerRef.current) clearTimeout(flipTimerRef.current);

    const prev = desktopActiveStepRef.current;
    desktopActiveStepRef.current = clamped;
    const dir: 1 | -1 = clamped > prev ? 1 : -1;
    playFlipIfEnabled(dir);

    setTurningInfo({
      from: prev,
      to: clamped,
      dir,
      key: ++turnSeqRef.current,
    });

    flipTimerRef.current = setTimeout(() => {
      setSettledStep(clamped);
      setTurningInfo(null);
    }, 620);
  };

  const triggerMobileTurn = (next: number, isManual = true) => {
    const clamped = Math.max(0, Math.min(8, next));
    if (clamped === mobileActiveIdxRef.current) return;

    if (isManual) {
      unlockPaperAudio();
      mobileManualLockUntil.current = Date.now() + 950;
    }

    if (mobileFlipTimerRef.current) clearTimeout(mobileFlipTimerRef.current);

    const prev = mobileActiveIdxRef.current;
    mobileActiveIdxRef.current = clamped;
    const dir: 1 | -1 = clamped > prev ? 1 : -1;
    playFlipIfEnabled(dir);

    setMobileTurning({
      from: prev,
      to: clamped,
      dir,
      key: ++turnSeqRef.current,
    });

    mobileFlipTimerRef.current = setTimeout(() => {
      setMobileSettled(clamped);
      setMobileTurning(null);
    }, 360);
  };

  const handleBookmarkSelect = (bm: (typeof SILK_BOOKMARKS)[number]) => {
    unlockPaperAudio();
    setSearchQuery("");
    setActiveBookmark(bm.id);
    triggerStepTurn(bm.desktopStep, true);
    triggerMobileTurn(bm.mobileIdx, true);
  };

  // Interactive Corner-Drag Curl Physics (Desktop)
  const startDesktopCornerDrag = (
    e: React.PointerEvent,
    dir: 1 | -1
  ) => {
    const curr = turningInfo ? turningInfo.to : settledStep;
    if ((dir === 1 && curr >= 4) || (dir === -1 && curr <= 0)) return;
    e.preventDefault();
    e.stopPropagation();
    unlockPaperAudio();

    const startX = e.clientX;
    let latestProgress = 0.08;
    setDesktopDrag({ dir, progress: latestProgress });

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const raw = dir === 1 ? -dx / 300 : dx / 300;
      latestProgress = Math.min(0.95, Math.max(0.04, raw + 0.08));
      setDesktopDrag({ dir, progress: latestProgress });
    };

    const finish = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      setDesktopDrag(null);
      if (latestProgress >= 0.24) {
        triggerStepTurn(curr + dir, true);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  };

  // Interactive Corner-Drag & Horizontal Touch Curl Physics (Mobile)
  const mobileTouchStart = useRef<{
    x: number;
    y: number;
    mode: "pending" | "horizontal" | "vertical";
    dir: 1 | -1;
    progress: number;
  } | null>(null);

  const startMobileCornerDrag = (e: React.PointerEvent, dir: 1 | -1) => {
    const curr = mobileTurning ? mobileTurning.to : mobileSettled;
    if ((dir === 1 && curr >= 8) || (dir === -1 && curr <= 0)) return;
    e.preventDefault();
    e.stopPropagation();
    unlockPaperAudio();

    const startX = e.clientX;
    let latestProgress = 0.08;
    setMobileDrag({ dir, progress: latestProgress });

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const raw = dir === 1 ? -dx / 210 : dx / 210;
      latestProgress = Math.min(0.94, Math.max(0.05, raw + 0.08));
      setMobileDrag({ dir, progress: latestProgress });
    };

    const finish = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      setMobileDrag(null);
      if (latestProgress >= 0.2) {
        triggerMobileTurn(curr + dir, true);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  };

  const handleMobileTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    mobileTouchStart.current = {
      x: t.clientX,
      y: t.clientY,
      mode: "pending",
      dir: 1,
      progress: 0,
    };
  };

  const handleMobileTouchMove = (e: React.TouchEvent) => {
    const st = mobileTouchStart.current;
    const t = e.touches[0];
    if (!st || !t) return;
    const dx = t.clientX - st.x;
    const dy = t.clientY - st.y;

    if (st.mode === "pending") {
      if (Math.abs(dy) > Math.abs(dx) * 1.1 && Math.abs(dy) > 8) {
        st.mode = "vertical";
        return;
      }
      if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        const dir: 1 | -1 = dx < 0 ? 1 : -1;
        const curr = mobileTurning ? mobileTurning.to : mobileSettled;
        if ((dir === 1 && curr >= 8) || (dir === -1 && curr <= 0)) {
          st.mode = "vertical";
          return;
        }
        st.mode = "horizontal";
        st.dir = dir;
        unlockPaperAudio();
      }
    }

    if (st.mode === "horizontal") {
      const progress = Math.min(0.94, Math.max(0.04, Math.abs(dx) / 210));
      st.progress = progress;
      setMobileDrag({ dir: st.dir, progress });
    }
  };

  const handleMobileTouchEnd = () => {
    const st = mobileTouchStart.current;
    mobileTouchStart.current = null;
    if (st?.mode === "horizontal") {
      const curr = mobileTurning ? mobileTurning.to : mobileSettled;
      setMobileDrag(null);
      if (st.progress >= 0.2) {
        triggerMobileTurn(curr + st.dir, true);
      }
    } else if (mobileDrag) {
      setMobileDrag(null);
    }
  };

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
      if (mobileFlipTimerRef.current) clearTimeout(mobileFlipTimerRef.current);
    };
  }, []);

  // Desktop Scroll-Driven Physical Page Turning (>= 1024px)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !runwayRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (!runwayRef.current) return;
      ScrollTrigger.create({
        trigger: runwayRef.current,
        start: "top 28%",
        end: "bottom 78%",
        onUpdate: (self) => {
          if (Date.now() < manualLockUntil.current) return;
          const p = self.progress;
          const target =
            p < 0.14 ? 0 : p < 0.36 ? 1 : p < 0.6 ? 2 : p < 0.84 ? 3 : 4;
          if (target === desktopActiveStepRef.current) return;

          if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
          const prev = desktopActiveStepRef.current;
          desktopActiveStepRef.current = target;
          const dir: 1 | -1 = target > prev ? 1 : -1;

          setTurningInfo({
            from: prev,
            to: target,
            dir,
            key: ++turnSeqRef.current,
          });
          playFlipIfEnabled(dir);

          flipTimerRef.current = setTimeout(() => {
            setSettledStep(target);
            setTurningInfo(null);
          }, 620);
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Mobile Ultra-Smooth Passive RAF Scroll Auto-Turn (< 1024px) — Zero GSAP Pin Overhead!
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const evaluateScroll = () => {
      rafId = 0;
      if (window.innerWidth >= 1024) return;
      const el = mobileRunwayRef.current;
      if (!el || Date.now() < mobileManualLockUntil.current) return;

      const rect = el.getBoundingClientRect();
      if (rect.height <= window.innerHeight + 20) return;
      const travel = rect.height - window.innerHeight;
      const scrolled = Math.min(travel, Math.max(0, 56 - rect.top));
      const p = scrolled / travel;

      const target =
        p < 0.06
          ? 0
          : p < 0.17
            ? 1
            : p < 0.29
              ? 2
              : p < 0.41
                ? 3
                : p < 0.54
                  ? 4
                  : p < 0.67
                    ? 5
                    : p < 0.80
                      ? 6
                      : p < 0.92
                        ? 7
                        : 8;

      if (target === mobileActiveIdxRef.current) return;

      if (mobileFlipTimerRef.current) clearTimeout(mobileFlipTimerRef.current);
      const prev = mobileActiveIdxRef.current;
      mobileActiveIdxRef.current = target;
      const dir: 1 | -1 = target > prev ? 1 : -1;

      setMobileTurning({
        from: prev,
        to: target,
        dir,
        key: ++turnSeqRef.current,
      });
      playFlipIfEnabled(dir);

      mobileFlipTimerRef.current = setTimeout(() => {
        setMobileSettled(target);
        setMobileTurning(null);
      }, 360);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    };

    evaluateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isSearching = searchQuery.trim().length > 0;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALA_CARTE_MENU.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.subCategory?.toLowerCase().includes(q) ?? false) ||
        (item.description?.toLowerCase().includes(q) ?? false)
    );
  }, [searchQuery]);

  const southClassics = useMemo(
    () => ALA_CARTE_MENU.filter((i) => SOUTH_CLASSIC_IDS.has(i.id)),
    []
  );
  const southFusion = useMemo(
    () => ALA_CARTE_MENU.filter((i) => SOUTH_FUSION_IDS.has(i.id)),
    []
  );
  const fastFoodItems = useMemo(
    () => ALA_CARTE_MENU.filter((i) => i.category === "pizza-fastfood"),
    []
  );
  const mobilePizzaSandwichItems = useMemo(
    () =>
      fastFoodItems.filter(
        (i) => i.subCategory === "Pizza" || i.subCategory === "Grilled Sandwich"
      ),
    [fastFoodItems]
  );
  const mobileBurgerPastaItems = useMemo(
    () =>
      fastFoodItems.filter(
        (i) => i.subCategory === "Burgers" || i.subCategory === "Pasta"
      ),
    [fastFoodItems]
  );
  const indoWokItems = useMemo(
    () => ALA_CARTE_MENU.filter((i) => INDO_WOK_IDS.has(i.id)),
    []
  );
  const indoStarterItems = useMemo(
    () => ALA_CARTE_MENU.filter((i) => INDO_STARTER_IDS.has(i.id)),
    []
  );

  const thaliHighlights = [
    {
      id: "standard-thali",
      name: "Standard Veg Thali Box",
      price: kitchenSettings.standardThaliPrice,
      desc: "2 Sabzi, Dal Fry, Jeera Rice, 4 Fulka Roti, Salad & Pickle",
    },
    {
      id: "deluxe-thali",
      name: "Deluxe Paneer & Sweet Thali",
      price: kitchenSettings.deluxeThaliPrice,
      desc: "Paneer Sabzi, Dry Veg, Dal Makhani, Pulao, 4 Butter Roti & Sweet",
    },
    {
      id: "pg-trial-meal",
      name: "Student / PG Trial Meal",
      price: kitchenSettings.trialThaliPrice,
      desc: "Taste Ghar Ka Khana before subscribing to monthly plans",
    },
  ];

  // Helper to render ANY Left Half (steps 1..4) or Right Half (steps 0..3) at constant size
  const renderLeftHalf = (step: number): React.ReactNode => {
    if (step === 1) {
      return (
        <MenuPageCanvas pageNumber="Page 01" side="left">
          <div className="flex h-full flex-col justify-center space-y-5 py-6 text-center sm:px-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold-light">
              Namaste &amp; Welcome To
            </p>
            <h3 className="font-display text-3xl font-bold italic leading-snug text-gold-light sm:text-4xl">
              Pure-Veg Royal Flavors
            </h3>
            <div className="mx-auto h-[1px] w-20 bg-gold/60" />
            <div className="mx-auto grid max-w-xs grid-cols-2 gap-2.5 text-left">
              {[
                { k: "100% Pure Veg", v: "Dedicated Kitchen" },
                { k: "Pure Sunflower Oil", v: "Zero Reuse Batch" },
                { k: "MP Chakki Atta", v: "Soft Hot Fulkas" },
                { k: "Sarvashree Nagar", v: "Nagpur • Since Day 1" },
              ].map((badge) => (
                <div
                  key={badge.k}
                  className="rounded-xl border border-gold/25 bg-[#2A1107]/75 px-3 py-2"
                >
                  <p className="text-[11px] font-bold text-gold-light">
                    {badge.k}
                  </p>
                  <p className="text-[9.5px] text-sandstone-light/70">
                    {badge.v}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs italic text-gold-light/85">
              &ldquo;Prepared fresh daily — {BRAND_INFO.managingDirector}&rdquo;
            </p>
          </div>
        </MenuPageCanvas>
      );
    }
    if (step === 2) {
      return (
        <MenuPageCanvas pageNumber="Page 03" side="left">
          <div className="flex items-baseline justify-between border-b border-gold/35 pb-2">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
              Signature Fusion Dosas
            </h3>
            <span className="text-[10px] font-semibold uppercase text-saffron-light">
              Chef&apos;s Special
            </span>
          </div>
          <div className="mt-1">
            {southFusion.map((item) => (
              <SingleColMenuRow
                key={item.id}
                item={item}
                highlightState={getBookmarkMatch(item, activeBookmark)}
              />
            ))}
          </div>

          <div className="mt-4 flex items-baseline justify-between border-b border-gold/35 pb-2">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
              Daily Kitchen Thalis
            </h3>
            <span className="text-[10px] font-semibold uppercase text-emerald-300">
              Lunch &amp; Dinner
            </span>
          </div>
          <div className="mt-1 divide-y divide-gold/15">
            {thaliHighlights.map((t) => {
              const thaliMatched =
                activeBookmark === "all"
                  ? "neutral"
                  : (activeBookmark === "under100" && t.price <= 100) ||
                      (activeBookmark === "chef" && t.id === "deluxe-thali")
                    ? "match"
                    : "dim";
              return (
                <div
                  key={t.id}
                  className={`flex items-center justify-between gap-2 py-2 transition-opacity ${
                    thaliMatched === "match"
                      ? "border-l-2 border-l-gold bg-gold/15 px-2 -mx-1 rounded-r-lg"
                      : thaliMatched === "dim"
                        ? "opacity-45"
                        : ""
                  }`}
                >
                  <div className="min-w-0">
                    <h4 className="font-serif text-[15px] font-semibold text-[#FAF1E4]">
                      {t.name}
                    </h4>
                    <p className="text-[10.5px] text-sandstone-light/65 line-clamp-1">
                      {t.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-display text-sm font-bold text-gold-light">
                      {formatINR(t.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          key: `book-${t.id}`,
                          id: t.id,
                          name: t.name,
                          variantLabel: "Daily Box",
                          unitPrice: t.price,
                          category: "Daily Thali",
                        })
                      }
                      className="inline-flex items-center gap-0.5 rounded-full border border-gold/50 bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold text-gold-light hover:bg-gold hover:text-obsidian"
                    >
                      <Plus className="h-2.5 w-2.5" />
                      ADD
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </MenuPageCanvas>
      );
    }
    if (step === 3) {
      return (
        <MenuPageCanvas pageNumber="Page 05" side="left">
          <div className="flex items-baseline justify-between border-b border-gold/35 pb-2">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
              Indo-Chinese Wok
            </h3>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-saffron-light">
              Half / Full
            </span>
          </div>
          <div className="mt-1">
            {indoWokItems.map((item) => (
              <SingleColMenuRow
                key={item.id}
                item={item}
                highlightState={getBookmarkMatch(item, activeBookmark)}
              />
            ))}
          </div>
        </MenuPageCanvas>
      );
    }
    if (step === 4) {
      return <BackCoverLeaf onReopen={() => triggerStepTurn(1, true)} />;
    }
    return null;
  };

  const renderRightHalf = (step: number): React.ReactNode => {
    if (step === 0) {
      return <FrontCoverLeaf onOpen={() => triggerStepTurn(1, true)} />;
    }
    if (step === 1) {
      return (
        <MenuPageCanvas pageNumber="Page 02" side="right">
          <div className="flex items-baseline justify-between border-b border-gold/35 pb-2">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
              South Indian Delights
            </h3>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
              Fresh Tawa
            </span>
          </div>
          <div className="mt-1">
            {southClassics.map((item) => (
              <SingleColMenuRow
                key={item.id}
                item={item}
                highlightState={getBookmarkMatch(item, activeBookmark)}
              />
            ))}
          </div>
        </MenuPageCanvas>
      );
    }
    if (step === 2) {
      return (
        <MenuPageCanvas pageNumber="Page 04" side="right">
          <div className="flex items-baseline justify-between border-b border-gold/35 pb-2">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
              Pizza, Sandwich, Burger &amp; Pasta
            </h3>
          </div>
          <div className="mt-1">
            {fastFoodItems.map((item) => (
              <SingleColMenuRow
                key={item.id}
                item={item}
                highlightState={getBookmarkMatch(item, activeBookmark)}
              />
            ))}
          </div>
        </MenuPageCanvas>
      );
    }
    if (step === 3) {
      return (
        <MenuPageCanvas pageNumber="Page 06" side="right">
          <div className="flex items-baseline justify-between border-b border-gold/35 pb-2">
            <h3 className="font-display text-xl font-bold uppercase tracking-wider text-gold-light">
              Paneer &amp; Crispy Starters
            </h3>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
              100% Pure Veg
            </span>
          </div>
          <div className="mt-1">
            {indoStarterItems.map((item) => (
              <SingleColMenuRow
                key={item.id}
                item={item}
                highlightState={getBookmarkMatch(item, activeBookmark)}
              />
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-gold/35 bg-[#2A1107]/85 p-4 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
              Events &amp; Parties (25–1,500+ Plates)
            </p>
            <p className="mt-1 font-serif text-lg font-bold text-ivory">
              {BRAND_INFO.cateringBrandName}
            </p>
            <a
              href="/#catering-visualizer"
              className="mt-3 inline-block rounded-full bg-gold-gradient px-4 py-1.5 text-[11px] font-bold text-obsidian"
            >
              Design Live Buffet →
            </a>
          </div>
        </MenuPageCanvas>
      );
    }
    return null;
  };

  // Compute desktop base left & base right during or after single-leaf turn or corner-drag
  const displayStep = turningInfo ? turningInfo.to : settledStep;
  const activeStep = desktopDrag
    ? displayStep
    : displayStep;
  const baseLeftStep = desktopDrag
    ? desktopDrag.dir === -1
      ? Math.max(0, displayStep - 1)
      : displayStep
    : turningInfo && turningInfo.dir === 1
      ? turningInfo.from
      : displayStep;
  const baseRightStep = desktopDrag
    ? desktopDrag.dir === 1
      ? Math.min(4, displayStep + 1)
      : displayStep
    : turningInfo && turningInfo.dir === -1
      ? turningInfo.from
      : displayStep;

  // Constant physical table centering: closed front cover pans left -25% so the right half sits centered;
  // closed back cover pans right +25% so the left half sits centered; open spreads stay at 0%
  const tablePanClass =
    displayStep === 0 && !desktopDrag && !isSearching
      ? "lg:-translate-x-1/4"
      : displayStep === 4 && !desktopDrag && !isSearching
        ? "lg:translate-x-1/4"
        : "lg:translate-x-0";

  const mobileDisplayIdx = mobileTurning ? mobileTurning.to : mobileSettled;

  // Mobile 9 sequential single-column pages (zero internal scroll trapping, buttery scroll auto-flip!)
  const mobilePages: { label: string; render: () => React.ReactNode }[] = [
    {
      label: "Cover",
      render: () => (
        <FrontCoverLeaf onOpen={() => triggerMobileTurn(1, true)} />
      ),
    },
    { label: "01 Welcome", render: () => renderLeftHalf(1) },
    {
      label: "02 South Indian",
      render: () => (
        <MenuPageCanvas pageNumber="Page 02" side="right">
          <div className="flex items-baseline justify-between border-b border-gold/35 pb-1.5">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-gold-light">
              South Indian Delights
            </h3>
            <span className="text-[9.5px] font-semibold uppercase tracking-widest text-emerald-300">
              Fresh Tawa
            </span>
          </div>
          <div className="mt-1">
            {southClassics.map((item) => (
              <SingleColMenuRow
                key={item.id}
                item={item}
                compact
                highlightState={getBookmarkMatch(item, activeBookmark)}
              />
            ))}
          </div>
        </MenuPageCanvas>
      ),
    },
    { label: "03 Dosas & Thalis", render: () => renderLeftHalf(2) },
    {
      label: "04 Pizzas & Grill",
      render: () => (
        <MenuPageCanvas pageNumber="Page 04" side="right">
          <div className="flex items-baseline justify-between border-b border-gold/35 pb-1.5">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-gold-light">
              Pizzas &amp; Sandwiches
            </h3>
            <span className="text-[9.5px] font-semibold uppercase tracking-widest text-saffron-light">
              Fresh Baked
            </span>
          </div>
          <div className="mt-1">
            {mobilePizzaSandwichItems.map((item) => (
              <SingleColMenuRow
                key={item.id}
                item={item}
                compact
                highlightState={getBookmarkMatch(item, activeBookmark)}
              />
            ))}
          </div>
        </MenuPageCanvas>
      ),
    },
    {
      label: "05 Burgers & Pasta",
      render: () => (
        <MenuPageCanvas pageNumber="Page 05" side="right">
          <div className="flex items-baseline justify-between border-b border-gold/35 pb-1.5">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-gold-light">
              Burgers &amp; Pasta
            </h3>
            <span className="text-[9.5px] font-semibold uppercase tracking-widest text-emerald-300">
              100% Veg
            </span>
          </div>
          <div className="mt-1">
            {mobileBurgerPastaItems.map((item) => (
              <SingleColMenuRow
                key={item.id}
                item={item}
                highlightState={getBookmarkMatch(item, activeBookmark)}
              />
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-gold/35 bg-[#2A1107]/85 p-3 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
              100% Pure Sunflower Oil • Fresh Mozzarella
            </p>
          </div>
        </MenuPageCanvas>
      ),
    },
    { label: "06 Indo-Chinese", render: () => renderLeftHalf(3) },
    { label: "07 Starters", render: () => renderRightHalf(3) },
    {
      label: "Thank You",
      render: () => (
        <BackCoverLeaf onReopen={() => triggerMobileTurn(1, true)} />
      ),
    },
  ];

  return (
    <section
      id="menu"
      className="relative bg-gradient-to-b from-[#FAF1E4] via-[#F5E3C8] to-[#EED4AE] text-bronze"
    >
      <HeritageFrieze />

      <div className="mx-auto w-full max-w-[1520px] px-4 pt-16 pb-10 sm:px-8 lg:px-12 sm:pt-24">
        {/* Heading + Quick Search + Paper Flip Sound Toggle */}
        <div className="flex flex-col justify-between gap-4 border-b border-bronze/20 pb-6 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-white/75 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
              <BookOpen className="h-3.5 w-3.5" />
              3D Spiral Menu Book
            </div>
            <h2 className="font-display text-4xl font-bold tracking-tight text-bronze sm:text-5xl">
              Explore Our{" "}
              <span className="text-terracotta italic font-semibold">
                Spiral Menu Book
              </span>
            </h2>
            <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-bronze/75">
              <span className="rounded-full bg-white/75 px-2.5 py-0.5 border border-bronze/15">
                Drag Corner to Curl ↙
              </span>
              <span className="rounded-full bg-white/75 px-2.5 py-0.5 border border-bronze/15">
                Scroll Auto-Flip
              </span>
              <span className="rounded-full bg-white/75 px-2.5 py-0.5 border border-bronze/15">
                Silk Mood Bookmarks
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => {
                unlockPaperAudio();
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playPaperTurnSound(1);
              }}
              aria-label="Toggle Crisp Paper Turn Sound"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2.5 text-xs font-bold transition ${
                soundEnabled
                  ? "border-terracotta bg-terracotta text-ivory shadow-sm"
                  : "border-bronze/20 bg-white text-bronze/70"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span>{soundEnabled ? "Paper Sound ON" : "Muted"}</span>
            </button>

            <div className="relative flex-1 lg:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bronze/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dosa, paneer, pizza..."
                className="w-full rounded-full border border-bronze/20 bg-white py-2.5 pl-10 pr-4 text-xs text-bronze placeholder:text-bronze/45 focus:border-terracotta focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Interactive Mood / Filter Silk Bookmarks Ribbon */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta">
            <Bookmark className="h-3.5 w-3.5" />
            Silk Bookmarks:
          </span>
          {SILK_BOOKMARKS.map((bm) => {
            const active = activeBookmark === bm.id && !isSearching;
            return (
              <button
                key={bm.id}
                type="button"
                onClick={() => handleBookmarkSelect(bm)}
                className={`relative shrink-0 rounded-t-lg rounded-b-sm border px-3.5 py-1.5 text-xs font-bold transition-transform ${
                  bm.ribbonClass
                } ${
                  active
                    ? "-translate-y-0.5 ring-2 ring-terracotta shadow-md"
                    : "opacity-85 hover:opacity-100 hover:-translate-y-0.5"
                }`}
              >
                {bm.label}
              </button>
            );
          })}
        </div>

        {/* DESKTOP PHYSICAL 3D SINGLE-LEAF BOOK (lg+) */}
        <div
          ref={runwayRef}
          className={
            isSearching
              ? "mt-8 hidden lg:block"
              : "relative mt-8 hidden lg:block lg:min-h-[195vh]"
          }
        >
          <div className="sticky top-14 flex flex-col items-center justify-center">
            {/* Desktop Chapter Pills */}
            <div className="mb-5 flex flex-wrap justify-center gap-2">
              {[
                { step: 0, label: "Front Cover" },
                { step: 1, label: "Pages 01–02 • Welcome & South Indian" },
                { step: 2, label: "Pages 03–04 • Dosas, Pizza & Pasta" },
                { step: 3, label: "Pages 05–06 • Indo-Chinese Wok" },
                { step: 4, label: "Back Cover • Thank You" },
              ].map((tab) => {
                const active = !isSearching && displayStep === tab.step;
                return (
                  <button
                    key={tab.step}
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      triggerStepTurn(tab.step, true);
                    }}
                    className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-terracotta bg-terracotta text-ivory shadow-sm"
                        : "border-bronze/20 bg-white/80 text-bronze/80 hover:border-terracotta"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Constant-Size Physical Book Stage (Never Shrinks on Close!) */}
            <div
              style={{ perspective: "2600px" }}
              className={`relative w-full max-w-[1120px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${tablePanClass}`}
            >
              {isSearching ? (
                /* Search Spread */
                <div className="relative grid h-[650px] grid-cols-2 gap-0 rounded-2xl border-2 border-gold/70 bg-[#2A1107] p-2.5 shadow-[0_36px_85px_rgba(28,10,8,0.55)]">
                  <SpiralRings position="center" />
                  <MenuPageCanvas pageNumber="Search Left" side="left">
                    <div className="border-b border-gold/30 pb-2">
                      <h3 className="font-display text-xl font-bold text-gold-light">
                        Search: &ldquo;{searchQuery}&rdquo;
                      </h3>
                    </div>
                    <div className="mt-1">
                      {searchResults
                        .slice(0, Math.ceil(searchResults.length / 2))
                        .map((item) => (
                          <SingleColMenuRow key={item.id} item={item} />
                        ))}
                      {searchResults.length === 0 && (
                        <p className="py-12 text-center text-xs text-sandstone-light/65">
                          No dishes found matching &ldquo;{searchQuery}&rdquo;.
                        </p>
                      )}
                    </div>
                  </MenuPageCanvas>
                  <MenuPageCanvas pageNumber="Search Right" side="right">
                    <div className="border-b border-gold/30 pb-2">
                      <h3 className="font-display text-xl font-bold text-gold-light">
                        Matching Dishes ({searchResults.length})
                      </h3>
                    </div>
                    <div className="mt-1">
                      {searchResults
                        .slice(Math.ceil(searchResults.length / 2))
                        .map((item) => (
                          <SingleColMenuRow key={item.id} item={item} />
                        ))}
                    </div>
                  </MenuPageCanvas>
                </div>
              ) : (
                /* Real Dual-Page Physical Book with Single-Leaf Turning Sheet */
                <div
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative grid h-[740px] w-full grid-cols-2"
                >
                  {/* Spiral Rings: Left edge on Front Cover, Center on Open Spreads, Right edge on Back Cover */}
                  {displayStep === 0 ? (
                    <SpiralRings position="center" />
                  ) : displayStep === 4 ? (
                    <SpiralRings position="center" />
                  ) : (
                    <SpiralRings position="center" />
                  )}

                  {/* BASE LEFT HALF (Static underneath) */}
                  <div className="relative h-full w-full">
                    {baseLeftStep >= 1 && (
                      <div className="relative h-full w-full rounded-l-2xl bg-[#2A1107] p-2 pr-0 shadow-[0_32px_70px_rgba(24,8,4,0.5)]">
                        {renderLeftHalf(baseLeftStep)}
                      </div>
                    )}
                  </div>

                  {/* BASE RIGHT HALF (Static underneath) */}
                  <div className="relative h-full w-full">
                    {baseRightStep <= 3 && (
                      <div className="relative h-full w-full rounded-r-2xl bg-[#2A1107] p-2 pl-0 shadow-[0_32px_70px_rgba(24,8,4,0.5)]">
                        {renderRightHalf(baseRightStep)}
                      </div>
                    )}
                  </div>

                  {/* Interactive Real-Time Corner-Drag Folded Corner Handles (Desktop) */}
                  {!desktopDrag && !turningInfo && displayStep < 4 && (
                    <button
                      type="button"
                      onPointerDown={(e) => startDesktopCornerDrag(e, 1)}
                      aria-label="Drag bottom-right corner to turn next page"
                      style={{ touchAction: "none" }}
                      className="group absolute bottom-2 right-2 z-40 flex h-16 w-16 cursor-grab items-end justify-end overflow-hidden rounded-br-xl active:cursor-grabbing"
                    >
                      <span
                        aria-hidden
                        className="h-14 w-14 translate-x-7 translate-y-7 rotate-45 border-l-2 border-t-2 border-gold bg-gradient-to-br from-[#F5E2BA] via-[#C89D54] to-[#522914] shadow-[0_0_18px_rgba(200,157,84,0.65)] transition-transform duration-200 group-hover:scale-110"
                      />
                      <span className="pointer-events-none absolute bottom-1.5 right-1.5 rounded bg-obsidian/85 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-wider text-gold-light opacity-85 group-hover:opacity-100">
                        Curl ↙
                      </span>
                    </button>
                  )}
                  {!desktopDrag && !turningInfo && displayStep > 0 && (
                    <button
                      type="button"
                      onPointerDown={(e) => startDesktopCornerDrag(e, -1)}
                      aria-label="Drag bottom-left corner to turn previous page"
                      style={{ touchAction: "none" }}
                      className="group absolute bottom-2 left-2 z-40 flex h-16 w-16 cursor-grab items-end justify-start overflow-hidden rounded-bl-xl active:cursor-grabbing"
                    >
                      <span
                        aria-hidden
                        className="h-14 w-14 -translate-x-7 translate-y-7 -rotate-45 border-r-2 border-t-2 border-gold bg-gradient-to-bl from-[#F5E2BA] via-[#C89D54] to-[#522914] shadow-[0_0_18px_rgba(200,157,84,0.65)] transition-transform duration-200 group-hover:scale-110"
                      />
                    </button>
                  )}

                  {/* LIVE CORNERS-DRAG CURLING LEAF OVERLAY (Desktop Real-Time Physics) */}
                  {desktopDrag && (
                    <div
                      style={{
                        transformStyle: "preserve-3d",
                        transformOrigin:
                          desktopDrag.dir === 1
                            ? "left center"
                            : "right center",
                        transform: `rotateY(${
                          desktopDrag.dir === 1
                            ? -desktopDrag.progress * 172
                            : desktopDrag.progress * 172
                        }deg)`,
                      }}
                      className={`pointer-events-none absolute top-0 z-40 h-full w-1/2 ${
                        desktopDrag.dir === 1 ? "left-1/2" : "left-0"
                      }`}
                    >
                      <div
                        style={{ backfaceVisibility: "hidden" }}
                        className="absolute inset-0 overflow-hidden rounded-xl bg-[#2A1107] p-2 shadow-[0_30px_70px_rgba(0,0,0,0.65)]"
                      >
                        {desktopDrag.dir === 1
                          ? renderRightHalf(activeStep)
                          : renderLeftHalf(activeStep)}
                        {/* Dynamic Paper Curl Lighting Band */}
                        <div
                          aria-hidden
                          style={{
                            opacity: Math.sin(desktopDrag.progress * Math.PI) * 0.55,
                          }}
                          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-[#F5E2BA]/25 to-transparent"
                        />
                      </div>
                      <div
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                        className="absolute inset-0 overflow-hidden rounded-xl bg-[#2A1107] p-2 shadow-2xl"
                      >
                        {desktopDrag.dir === 1
                          ? renderLeftHalf(Math.min(4, activeStep + 1))
                          : renderRightHalf(Math.max(0, activeStep - 1))}
                      </div>
                    </div>
                  )}

                  {/* SINGLE 3D FLIPPING PAGE LEAF (Only Right flips Forward, Only Left flips Backward!) */}
                  {turningInfo && !desktopDrag && (
                    <motion.div
                      key={turningInfo.key}
                      initial={{ rotateY: 0 }}
                      animate={{
                        rotateY: turningInfo.dir === 1 ? -180 : 180,
                      }}
                      transition={{
                        duration: 0.62,
                        ease: [0.35, 0.08, 0.25, 1],
                      }}
                      style={{
                        transformStyle: "preserve-3d",
                        transformOrigin:
                          turningInfo.dir === 1
                            ? "left center"
                            : "right center",
                      }}
                      className={`pointer-events-none absolute top-0 z-30 h-full w-1/2 ${
                        turningInfo.dir === 1 ? "left-1/2" : "left-0"
                      }`}
                    >
                      {/* Front Face of Turning Leaf */}
                      <div
                        style={{ backfaceVisibility: "hidden" }}
                        className="absolute inset-0 rounded-xl bg-[#2A1107] p-2 shadow-2xl"
                      >
                        {turningInfo.dir === 1
                          ? renderRightHalf(turningInfo.from)
                          : renderLeftHalf(turningInfo.from)}
                      </div>

                      {/* Back Face of Turning Leaf (Flipped 180deg) */}
                      <div
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                        className="absolute inset-0 rounded-xl bg-[#2A1107] p-2 shadow-2xl"
                      >
                        {turningInfo.dir === 1
                          ? renderLeftHalf(turningInfo.to)
                          : renderRightHalf(turningInfo.to)}
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Prev / Next Controls Below Book */}
              {!isSearching && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    disabled={displayStep === 0}
                    onClick={() => triggerStepTurn(displayStep - 1, true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-bronze/25 bg-white px-5 py-2.5 text-xs font-bold text-bronze shadow-sm transition hover:border-terracotta hover:text-terracotta disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev Page (Left Flip)
                  </button>

                  <span className="rounded-full bg-[#3A190C] px-4 py-1.5 text-[11px] font-bold text-gold-light">
                    {displayStep === 0
                      ? "Front Cover"
                      : displayStep === 4
                        ? "Back Cover (Thank You)"
                        : `Open Spread ${displayStep} of 3`}
                  </span>

                  <button
                    type="button"
                    disabled={displayStep === 4}
                    onClick={() => triggerStepTurn(displayStep + 1, true)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-5 py-2.5 text-xs font-bold text-gold-light shadow-gold transition hover:bg-terracotta hover:text-ivory disabled:opacity-40"
                  >
                    Next Page (Right Flip)
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MOBILE SCROLL-DRIVEN SINGLE-LEAF 3D BOOK (< 1024px — Sticky Runway, 60fps GPU Flip!) */}
        <div
          ref={mobileRunwayRef}
          className={
            isSearching
              ? "mt-6 lg:hidden"
              : "relative mt-6 min-h-[260svh] lg:hidden"
          }
        >
          <div
            className={
              isSearching
                ? "space-y-4"
                : "sticky top-14 z-20 mx-auto w-full max-w-md space-y-3 py-1"
            }
          >
            {!isSearching && (
              <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                {mobilePages.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => triggerMobileTurn(idx, true)}
                    className={`shrink-0 rounded-full border px-3 py-1 text-[10.5px] font-bold transition-colors ${
                      idx === mobileDisplayIdx
                        ? "border-terracotta bg-terracotta text-ivory"
                        : "border-bronze/20 bg-white text-bronze/80"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            <div
              style={{ perspective: "1400px" }}
              className="mx-auto w-full max-w-md"
            >
              {isSearching ? (
                <div className="rounded-2xl border-2 border-gold/65 bg-[#2A1107] p-2 shadow-obsidian">
                  <MenuPageCanvas pageNumber="Search Results" side="right">
                    <div className="border-b border-gold/30 pb-2">
                      <h3 className="font-display text-lg font-bold text-gold-light">
                        Matches ({searchResults.length})
                      </h3>
                    </div>
                    <div className="mt-1">
                      {searchResults.map((item) => (
                        <SingleColMenuRow key={item.id} item={item} />
                      ))}
                      {searchResults.length === 0 && (
                        <p className="py-10 text-center text-xs text-sandstone-light/65">
                          No dishes found matching &ldquo;{searchQuery}&rdquo;.
                        </p>
                      )}
                    </div>
                  </MenuPageCanvas>
                </div>
              ) : (
                <div
                  style={{ transformStyle: "preserve-3d", touchAction: "pan-y" }}
                  onTouchStart={handleMobileTouchStart}
                  onTouchMove={handleMobileTouchMove}
                  onTouchEnd={handleMobileTouchEnd}
                  onTouchCancel={handleMobileTouchEnd}
                  className="relative h-[485px] sm:h-[530px] rounded-2xl border-2 border-gold/65 bg-[#2A1107] p-1.5 shadow-[0_24px_55px_rgba(24,8,4,0.45)]"
                >
                  {/* Realistic Left Spiral Wire-O Rings visible on Mobile too */}
                  <SpiralRings position="left" />

                  {/* Static Base Page Underneath */}
                  <div className="relative h-full w-full overflow-hidden rounded-xl">
                    {mobileDrag
                      ? mobileDrag.dir === 1
                        ? mobilePages[
                            Math.min(8, mobileDisplayIdx + 1)
                          ].render()
                        : mobilePages[mobileDisplayIdx].render()
                      : mobileTurning
                        ? mobileTurning.dir === 1
                          ? mobilePages[mobileTurning.to].render()
                          : mobilePages[mobileTurning.from].render()
                        : mobilePages[mobileSettled].render()}
                  </div>

                  {/* Live Mobile Horizontal / Corner-Drag Peel Leaf */}
                  {mobileDrag && (
                    <div
                      style={{
                        transformOrigin: "left center",
                        transform: `rotateY(${
                          mobileDrag.dir === 1
                            ? -mobileDrag.progress * 105
                            : -(1 - mobileDrag.progress) * 105
                        }deg) translateZ(0)`,
                        opacity:
                          mobileDrag.dir === 1
                            ? 1 - mobileDrag.progress * 0.45
                            : 0.35 + mobileDrag.progress * 0.65,
                        backfaceVisibility: "hidden",
                        willChange: "transform, opacity",
                      }}
                      className="pointer-events-none absolute inset-1.5 z-30 overflow-hidden rounded-xl shadow-2xl"
                    >
                      {mobileDrag.dir === 1
                        ? mobilePages[mobileDisplayIdx].render()
                        : mobilePages[
                            Math.max(0, mobileDisplayIdx - 1)
                          ].render()}
                      <div
                        aria-hidden
                        style={{
                          opacity: Math.sin(mobileDrag.progress * Math.PI) * 0.45,
                        }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-[#F5E2BA]/20 to-transparent"
                      />
                    </div>
                  )}

                  {/* Mobile Folded Dog-Ear Curl Corner Handle */}
                  {!mobileDrag && !mobileTurning && mobileDisplayIdx < 8 && (
                    <button
                      type="button"
                      onPointerDown={(e) => startMobileCornerDrag(e, 1)}
                      aria-label="Drag corner to curl page"
                      style={{ touchAction: "none" }}
                      className="absolute bottom-1.5 right-1.5 z-40 flex h-12 w-12 items-end justify-end overflow-hidden rounded-br-xl"
                    >
                      <span
                        aria-hidden
                        className="h-10 w-10 translate-x-5 translate-y-5 rotate-45 border-l-2 border-t-2 border-gold bg-gradient-to-br from-[#F5E2BA] via-[#C89D54] to-[#522914] shadow-md"
                      />
                    </button>
                  )}

                  {/* Single GPU-Composited 3D Flipping Leaf (Non-blocking, zero lag!) */}
                  {mobileTurning && !mobileDrag && (
                    <motion.div
                      key={mobileTurning.key}
                      initial={
                        mobileTurning.dir === 1
                          ? { rotateY: 0, opacity: 1 }
                          : { rotateY: -96, opacity: 0.25 }
                      }
                      animate={
                        mobileTurning.dir === 1
                          ? { rotateY: -102, opacity: 0 }
                          : { rotateY: 0, opacity: 1 }
                      }
                      transition={{
                        duration: 0.36,
                        ease: [0.32, 0.08, 0.24, 1],
                      }}
                      style={{
                        transformOrigin: "left center",
                        backfaceVisibility: "hidden",
                        willChange: "transform, opacity",
                      }}
                      className="pointer-events-none absolute inset-1.5 z-30 overflow-hidden rounded-xl shadow-2xl"
                    >
                      {mobileTurning.dir === 1
                        ? mobilePages[mobileTurning.from].render()
                        : mobilePages[mobileTurning.to].render()}
                    </motion.div>
                  )}
                </div>
              )}

              {!isSearching && (
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={mobileDisplayIdx === 0}
                    onClick={() => triggerMobileTurn(mobileDisplayIdx - 1, true)}
                    className="inline-flex items-center gap-1 rounded-full border border-bronze/25 bg-white px-3.5 py-2 text-xs font-bold text-bronze disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <div className="text-center">
                    <span className="block text-xs font-bold text-bronze">
                      Page {mobileDisplayIdx + 1} / {mobilePages.length}
                    </span>
                    <span className="block text-[9.5px] font-semibold uppercase tracking-wider text-terracotta/80">
                      Scroll to Turn Page
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={mobileDisplayIdx === mobilePages.length - 1}
                    onClick={() => triggerMobileTurn(mobileDisplayIdx + 1, true)}
                    className="inline-flex items-center gap-1 rounded-full bg-obsidian px-3.5 py-2 text-xs font-bold text-gold-light disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Heritage3DCaravanBorder />
      <HeritageFrieze flip />
    </section>
  );
}
