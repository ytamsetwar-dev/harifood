"use client";

import React, { useEffect, useState } from "react";
import { Clock, Flame, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface WindowState {
  label: string;
  sublabel: string;
  timeRemaining: string;
  tone: "lunch" | "dinner" | "nextday";
}

function parseHHMM(hhmm: string): { h: number; m: number } {
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  return {
    h: Number.isFinite(h) ? h : 11,
    m: Number.isFinite(m) ? m : 30,
  };
}

function formatCountdown(diffMs: number): string {
  const totalSec = Math.max(0, Math.floor(diffMs / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
}

function format12Hour(hhmm: string): string {
  const { h, m } = parseHHMM(hhmm);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function CutoffCountdownBanner() {
  const { kitchenSettings } = useStore();
  const [state, setState] = useState<WindowState>({
    label: "Lunch Booking Window Open",
    sublabel: "Hot Chakki Atta Fulkas & Dal Fry Dispatch",
    timeRemaining: "00h 00m 00s",
    tone: "lunch",
  });

  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const lunchTime = parseHHMM(kitchenSettings.lunchCutoffTime);
      const dinnerTime = parseHHMM(kitchenSettings.dinnerCutoffTime);

      const lunchCutoff = new Date(now);
      lunchCutoff.setHours(lunchTime.h, lunchTime.m, 0, 0);

      const dinnerCutoff = new Date(now);
      dinnerCutoff.setHours(dinnerTime.h, dinnerTime.m, 0, 0);

      if (kitchenSettings.lunchAvailable && now < lunchCutoff) {
        setState({
          label: `Lunch Booking Window (Closes ${format12Hour(kitchenSettings.lunchCutoffTime)})`,
          sublabel: kitchenSettings.todaySpecialTitle,
          timeRemaining: formatCountdown(lunchCutoff.getTime() - now.getTime()),
          tone: "lunch",
        });
      } else if (kitchenSettings.dinnerAvailable && now < dinnerCutoff) {
        setState({
          label: `Dinner Booking Window (Closes ${format12Hour(kitchenSettings.dinnerCutoffTime)})`,
          sublabel: kitchenSettings.todaySpecialTitle,
          timeRemaining: formatCountdown(dinnerCutoff.getTime() - now.getTime()),
          tone: "dinner",
        });
      } else {
        const tomorrowLunch = new Date(lunchCutoff);
        tomorrowLunch.setDate(tomorrowLunch.getDate() + 1);
        setState({
          label: `Next-Day Pre-Booking Open (Tomorrow Lunch ${format12Hour(kitchenSettings.lunchCutoffTime)})`,
          sublabel: "Reserve early for guaranteed fresh morning slot",
          timeRemaining: formatCountdown(tomorrowLunch.getTime() - now.getTime()),
          tone: "nextday",
        });
      }
    };

    compute();
    const interval = setInterval(compute, 1000);
    return () => clearInterval(interval);
  }, [
    kitchenSettings.lunchCutoffTime,
    kitchenSettings.dinnerCutoffTime,
    kitchenSettings.lunchAvailable,
    kitchenSettings.dinnerAvailable,
    kitchenSettings.todaySpecialTitle,
  ]);

  return (
    <div className="sticky top-0 z-50 border-b border-gold/25 bg-[#160806]/95 lg:backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1640px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-10 xl:px-12">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`inline-flex h-2 w-2 shrink-0 rounded-full animate-pulse ${
              state.tone === "lunch"
                ? "bg-emerald-400"
                : state.tone === "dinner"
                ? "bg-saffron"
                : "bg-gold"
            }`}
          />
          <span className="font-semibold text-gold-light truncate">
            {state.label}
          </span>
          <span className="hidden md:inline text-ivory/60">•</span>
          <span className="hidden md:inline-flex items-center gap-1 text-ivory/80 truncate max-w-xs lg:max-w-md">
            <Sparkles className="h-3 w-3 text-saffron shrink-0" />
            Today: {state.sublabel}
          </span>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-gold-light">
            <Clock className="h-3 w-3 text-gold" />
            <span>{state.timeRemaining}</span>
          </div>
          <a
            href="#tiffin"
            className="hidden sm:inline-flex items-center gap-1 rounded-full bg-saffron px-3 py-0.5 text-[11px] font-bold text-obsidian transition hover:bg-saffron-light"
          >
            <Flame className="h-3 w-3" />
            Book Meal
          </a>
        </div>
      </div>
    </div>
  );
}
